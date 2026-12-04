"""Evaluation 3 – AI reading accuracy: run Claude on every test set and score it against the answer key.

    ANTHROPIC_API_KEY=... python3 evidence/tests/ai_accuracy/run_ai_accuracy.py run      # 3 reads per set (skips reads already saved)
    python3 evidence/tests/ai_accuracy/run_ai_accuracy.py score                          # no API calls: score the saved reads

The reads go through backend/reader.py, the same code the app uses ("Read with AI"), unchanged.
Raw answers are saved in raw/<set>_r<n>.json with time and token use. Scoring writes results.json and results.md.
"""
import concurrent.futures as cf, json, mimetypes, os, re, sys, threading, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, os.path.join(ROOT, 'backend'))
import reader   # noqa: E402
import checks   # noqa: E402

SETS, RAW = os.path.join(HERE, 'sets'), os.path.join(HERE, 'raw')
RUNS = 3


def keys():
    return [json.load(open(os.path.join(SETS, d, 'key.json'), encoding='utf-8')) for d in sorted(os.listdir(SETS)) if os.path.isdir(os.path.join(SETS, d))]


# ---------- running ----------
_usage = threading.local()


def _patch_usage():
    """Record token use without changing reader.py: wrap the client it creates."""
    import anthropic
    orig = anthropic.Anthropic
    if getattr(orig, '_tr_wrapped', False):
        return

    def factory(*a, **k):
        c = orig(*a, **k); create = c.beta.messages.create

        def rec(*aa, **kk):
            r = create(*aa, **kk); _usage.last = r.usage; return r
        c.beta.messages.create = rec
        return c
    factory._tr_wrapped = True
    anthropic.Anthropic = factory


def read_once(k, n):
    out_path = os.path.join(RAW, '%s_r%d.json' % (k['id'], n))
    if os.path.exists(out_path):
        return 'skip'
    files = []
    for fn in k['files']:
        ctype = mimetypes.guess_type(fn.lower())[0]
        files.append((fn, 'image/jpeg' if ctype == 'image/jpeg' else ctype, os.path.join(SETS, k['id'], fn)))
    _usage.last = None
    t0 = time.time()
    try:
        ans, err = reader.read(files), None
    except reader.ReaderError as e:
        ans, err = None, str(e)
    secs = time.time() - t0
    u = _usage.last
    usage = {'input_tokens': u.input_tokens, 'output_tokens': u.output_tokens} if u else None
    json.dump({'set': k['id'], 'run': n, 'seconds': round(secs, 1), 'usage': usage, 'error': err, 'answer': ans,
               'at': time.strftime('%Y-%m-%d %H:%M:%S')}, open(out_path, 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
    return '%s r%d %.0fs%s' % (k['id'], n, secs, ' ERROR ' + err if err else '')


def run():
    os.makedirs(RAW, exist_ok=True); _patch_usage()
    jobs = [(k, n) for n in range(1, RUNS + 1) for k in keys()]
    with cf.ThreadPoolExecutor(4) as ex:
        for msg in ex.map(lambda j: read_once(*j), jobs):
            if msg != 'skip':
                print(msg, flush=True)


# ---------- scoring ----------
STOP = {'ct', 'lb', 'lbs', 'oz', 'x', 'pt', 'bunch', 'fancy', 'carton', 'fresh', 'cs', 'case', 'cases', 'of', 'the', 'and', 'with', 'h', 'wood', 'woods'}


def toks(s):
    out = set()
    for w in re.findall(r'[a-zñé]+', (s or '').lower()):
        w = w.replace('ñ', 'n').replace('é', 'e')
        if w in STOP or len(w) < 2:
            continue
        for suf in ('oes', 'ies', 'es', 's'):
            if w.endswith(suf) and len(w) > len(suf) + 2:
                w = w[:-len(suf)] + ('y' if suf == 'ies' else ('o' if suf == 'oes' else '')); break
        out.add(w)
    return out


def name_score(key_p, ai_p):
    a, b = toks(key_p), toks(ai_p)
    return len(a & b) / len(a) if a else 0


def match_lines(kl, al):
    used, pairs = set(), []
    for i, k in enumerate(kl):
        best, bs = None, 0
        for j, a in enumerate(al):
            if j in used:
                continue
            s = name_score(k['product'], a.get('product'))
            if s < 0.5:
                continue
            s += 0.3 * (a.get('qty_invoice') == k['qty_invoice']) - 0.01 * abs(i - j)
            if s > bs:
                best, bs = j, s
        if best is not None:
            used.add(best)
        pairs.append((k, al[best] if best is not None else None))
    # second pass: a line whose product name the AI marked as unreadable, same quantity -> found, name flagged
    for i, (k, a) in enumerate(pairs):
        if a is None:
            for j, x in enumerate(al):
                if j not in used and re.search(r'illegible|unreadable|\?', x.get('product') or '', re.I) and x.get('qty_invoice') == k['qty_invoice']:
                    used.add(j); pairs[i] = (k, dict(x, _name_flagged=True)); break
    return pairs, [a for j, a in enumerate(al) if j not in used]


def norm(s):
    return re.sub(r'\s+', '', (s or '')).upper()


def alnum(s):
    return re.sub(r'[^A-Z0-9]', '', (s or '').upper())


def lot_outcome(k, ai_lot):
    a = norm(ai_lot); flagged = (a == '' or '?' in a)
    st = k['lot_status']
    if st == 'readable':
        if a == norm(k['lot']):
            return 'correct'
        if flagged:
            return 'flagged'        # safe: marked unreadable, goes to the supplier request
        if alnum(a) == alnum(k['lot']):
            return 'format'         # right characters, different punctuation
        return 'wrong'              # confidently wrong
    if st == 'missing':
        return 'correct' if flagged else 'invented'
    # partial: some characters visible
    if a == '':
        return 'correct'
    if '?' in a:
        t = norm(k['true_lot'])
        ok = len(a) == len(t) and all(x == '?' or x == y for x, y in zip(a, t))
        prefix_ok = all(x == y for x, y in zip(a.split('?')[0], t))
        return 'correct' if ok or prefix_ok else 'wrong'
    return 'invented'               # filled in characters that cannot be read


def header_outcome(field, kv, av):
    if kv is None:
        return None                 # not scored
    av = av or ''
    if kv == '':
        return 'correct' if not av.strip() else 'invented'
    if field == 'supplier':
        words = [w for w in re.findall(r'[a-z]+', kv.lower()) if w not in ('co', 'inc', 'llc', 'the')][:2]
        return 'correct' if all(w in av.lower() for w in words) else ('flagged' if not av.strip() else 'wrong')
    if not av.strip():
        return 'flagged'
    if field == 'invoice' and ',' in kv:
        want = set(re.findall(r'\d+', kv)); got = set(re.findall(r'\d+', av))
        return 'correct' if want == got else 'wrong'
    if field == 'ship_date':
        return 'correct' if av.strip() == kv else 'wrong'
    if alnum(av) == alnum(kv) or re.sub(r'\D', '', av) == re.sub(r'\D', '', kv) and re.sub(r'\D', '', kv):
        return 'correct'
    return 'wrong'


def score_read(k, ans):
    r = {'lines': [], 'missed': 0, 'extra': 0, 'header': {}, 'docs': None, 'pk_filled_without_slip': 0}
    al = (ans or {}).get('lines') or []
    pairs, extra = match_lines(k['lines'], al)
    r['extra'] = len(extra); r['extra_products'] = [a.get('product') for a in extra]
    for kl, a in pairs:
        if a is None:
            r['missed'] += 1; r['lines'].append({'product': kl['product'], 'found': False}); continue
        qi_ok = a.get('qty_invoice') == kl['qty_invoice'] or a.get('qty_invoice') in kl.get('alt_qty_invoice', [])
        line = {'product': kl['product'], 'found': True, 'ai_product': a.get('product'), 'lot': lot_outcome(kl, a.get('lot')), 'ai_lot': a.get('lot'),
                'key_lot': kl['lot'] or kl['lot_status'], 'qty_invoice': 'correct' if qi_ok else 'wrong', 'ai_qi': a.get('qty_invoice'), 'key_qi': kl['qty_invoice'],
                'hard': kl.get('hard', False), 'name_flagged': bool(a.get('_name_flagged'))}
        if kl['qty_packing_slip'] is not None:
            line['qty_packing_slip'] = 'correct' if a.get('qty_packing_slip') == kl['qty_packing_slip'] else ('flagged' if a.get('qty_packing_slip') is None else 'wrong')
            line['ai_qp'], line['key_qp'] = a.get('qty_packing_slip'), kl['qty_packing_slip']
        elif a.get('qty_packing_slip') is not None:
            r['pk_filled_without_slip'] += 1
        r['lines'].append(line)
    for f in ('supplier', 'po', 'invoice', 'ship_date'):
        o = header_outcome(f, k['header'].get(f), (ans or {}).get({'ship_date': 'ship_date'}.get(f, f)))
        if o:
            r['header'][f] = {'outcome': o, 'ai': (ans or {}).get(f), 'key': k['header'].get(f)}
    kinds = {d.get('file'): d.get('kind') for d in (ans or {}).get('documents') or []}
    want = list(k['files'].values())
    r['docs'] = {'right': sum(kinds.get(i) == w for i, w in enumerate(want)), 'total': len(want)}
    # what TraceReady's rules flag on the AI's reading vs on the truth (checks.receiving_problems)
    def probs(lines):
        return sorted(set('%s:%s' % (p['rule'], p['product']) for p in checks.receiving_problems(lines)))
    ai_lines = [{'product': kl['product'], 'lot': (a or {}).get('lot') or '', 'qtyInvoice': (a or {}).get('qty_invoice'),
                 'qtyPackingSlip': (a or {}).get('qty_packing_slip') if (a or {}).get('qty_packing_slip') is not None else (a or {}).get('qty_invoice')}
                for kl, a in pairs if a]
    true_lines = [{'product': kl['product'], 'lot': kl['lot'] if kl['lot_status'] == 'readable' else '', 'qtyInvoice': kl['qty_invoice'],
                   'qtyPackingSlip': kl['qty_packing_slip'] if kl['qty_packing_slip'] is not None else kl['qty_invoice']} for kl in k['lines']]
    r['rules_ai'], r['rules_truth'] = probs(ai_lines), probs(true_lines)
    # errors that would reach a signature without any flag
    unflagged = []
    flagged_products = {p.split(':', 1)[1] for p in r['rules_ai']}
    for ln in r['lines']:
        if not ln['found']:
            unflagged.append('missed line: ' + ln['product']); continue
        if ln['lot'] in ('wrong', 'invented', 'format'):
            unflagged.append('lot %s: %s (read %r, key %r)' % (ln['lot'], ln['product'], ln['ai_lot'], ln['key_lot']))
        for q in ('qty_invoice', 'qty_packing_slip'):
            if ln.get(q) == 'wrong' and ln['product'] not in flagged_products:
                unflagged.append('%s wrong, not flagged: %s' % (q, ln['product']))
    for f, h in r['header'].items():
        if h['outcome'] in ('wrong', 'invented'):
            unflagged.append('%s %s (read %r, key %r)' % (f, h['outcome'], h['ai'], h['key']))
    r['unflagged'] = unflagged
    r['names_flagged'] = [ln['product'] for ln in r['lines'] if ln.get('name_flagged')]
    return r


def summarize(results):
    def rate(xs, good=('correct',)):
        xs = [x for x in xs if x]; return (sum(x in good for x in xs), len(xs))
    allreads = [rd for s in results for rd in s['reads'] if rd['ok']]
    lines = [ln for rd in allreads for ln in rd['score']['lines']]
    found = [ln for ln in lines if ln['found']]
    lot = [ln['lot'] for ln in found]
    out = {
        'reads': len(allreads), 'errors': sum(1 for s in results for rd in s['reads'] if not rd['ok']),
        'lines_found': (len(found), len(lines)),
        'lot_correct': rate(lot), 'lot_correct_or_flagged': rate(lot, ('correct', 'flagged')),
        'lot_confidently_wrong': sum(x in ('wrong', 'format') for x in lot), 'lot_invented': sum(x == 'invented' for x in lot),
        'lot_flagged_readable': sum(x == 'flagged' for x in lot), 'lot_readable_total': sum(1 for ln in found if ln['key_lot'] not in ('missing', 'partial')),
        'lot_readable_exact': (sum(1 for ln in found if ln['key_lot'] not in ('missing', 'partial') and ln['lot'] == 'correct'), sum(1 for ln in found if ln['key_lot'] not in ('missing', 'partial'))),
        'lot_unreadable_flagged': (sum(1 for ln in found if ln['key_lot'] in ('missing', 'partial') and ln['lot'] == 'correct'), sum(1 for ln in found if ln['key_lot'] in ('missing', 'partial'))),
        'names_flagged': sum(len(rd['score']['names_flagged']) for rd in allreads),
        'rules_same_as_truth': (sum(rd['score']['rules_ai'] == rd['score']['rules_truth'] for rd in allreads), len(allreads)),
        'qty_invoice': rate([ln['qty_invoice'] for ln in found]),
        'qty_packing_slip': rate([ln.get('qty_packing_slip') for ln in found]),
        'extra_lines': sum(rd['score']['extra'] for rd in allreads),
        'docs': (sum(rd['score']['docs']['right'] for rd in allreads), sum(rd['score']['docs']['total'] for rd in allreads)),
        'unflagged_reads': sum(1 for rd in allreads if rd['score']['unflagged']),
        'unflagged_total': sum(len(rd['score']['unflagged']) for rd in allreads),
        'seconds_avg': round(sum(rd['seconds'] for rd in allreads) / max(1, len(allreads)), 1),
        'tokens_in': sum((rd.get('usage') or {}).get('input_tokens', 0) for rd in allreads),
        'tokens_out': sum((rd.get('usage') or {}).get('output_tokens', 0) for rd in allreads),
    }
    for f in ('supplier', 'po', 'invoice', 'ship_date'):
        out['header_' + f] = rate([rd['score']['header'].get(f, {}).get('outcome') for rd in allreads])
        out['header_' + f + '_invented'] = sum(rd['score']['header'].get(f, {}).get('outcome') == 'invented' for rd in allreads)
    crit = lot + [ln['qty_invoice'] for ln in found] + [ln.get('qty_packing_slip') for ln in found] + \
        [h['outcome'] for rd in allreads for h in rd['score']['header'].values()] + ['missed'] * (len(lines) - len(found))
    out['critical_correct'] = rate(crit); out['critical_correct_or_flagged'] = rate(crit, ('correct', 'flagged'))
    return out


def score():
    results = []
    for k in keys():
        reads = []
        for n in range(1, RUNS + 1):
            p = os.path.join(RAW, '%s_r%d.json' % (k['id'], n))
            if not os.path.exists(p):
                continue
            raw = json.load(open(p, encoding='utf-8'))
            ok = raw['answer'] is not None
            reads.append({'run': n, 'ok': ok, 'error': raw['error'], 'seconds': raw['seconds'], 'usage': raw['usage'],
                          'score': score_read(k, raw['answer']) if ok else None, 'notes': (raw['answer'] or {}).get('notes', '')})
        sig = [json.dumps([(ln.get('lot'), ln.get('qty_invoice'), ln.get('qty_packing_slip'), ln['found'], ln.get('name_flagged')) for ln in rd['score']['lines']] +
                          [rd['score']['header']], sort_keys=True) for rd in reads if rd['ok']]
        results.append({'id': k['id'], 'tier': k['tier'], 'condition': k['condition'], 'expect_lines': k['expect_lines'], 'reads': reads,
                        'consistent': len(set(sig)) <= 1, 'lines_returned': [len((json.load(open(os.path.join(RAW, '%s_r%d.json' % (k['id'], rd['run']))))['answer'] or {}).get('lines') or []) for rd in reads]})
    tiers = {}
    for s in results:
        tiers.setdefault(s['tier'], []).append(s)
    summary = {'overall': summarize([s for s in results if s['expect_lines']]),
               'tiers': {t: summarize(v) for t, v in sorted(tiers.items()) if v[0]['expect_lines']},
               'consistent_sets': (sum(s['consistent'] for s in results), len(results)),
               'wrong_paperwork': [{'id': s['id'], 'lines_returned': s['lines_returned'], 'notes': [rd['notes'] for rd in s['reads']]} for s in results if not s['expect_lines']]}
    json.dump({'summary': summary, 'sets': results}, open(os.path.join(HERE, 'results.json'), 'w', encoding='utf-8'), indent=2, ensure_ascii=False)
    write_md(summary, results)
    print(json.dumps(summary['overall'], indent=1))


def pct(t):
    return '%d / %d (%.1f%%)' % (t[0], t[1], 100.0 * t[0] / t[1]) if t[1] else 'n/a'


def write_md(sm, results):
    o = sm['overall']; L = []
    L.append('# AI reading accuracy – results\n\nGenerated by run_ai_accuracy.py from the saved reads in raw/. Model: %s. %d reads (%d sets x up to %d runs).\n' % (reader.MODEL, o['reads'], len(results), RUNS))
    L.append('| Measure | Result |\n|---|---|')
    for lab, v in [('Product lines found', pct(o['lines_found'])), ('Product names marked illegible by the AI (flagged, not silent)', str(o['names_flagged'])),
                   ('Readable lot codes read exactly', pct(o['lot_readable_exact'])), ('Unreadable or missing lot codes marked unreadable', pct(o['lot_unreadable_flagged'])),
                   ('Lot codes right or honestly marked unreadable', pct(o['lot_correct_or_flagged'])),
                   ('Lot codes confidently wrong', str(o['lot_confidently_wrong'])), ('Lot codes invented (none on the paper)', str(o['lot_invented'])),
                   ('Readable lots marked unreadable (safe, extra work)', '%d of %d' % (o['lot_flagged_readable'], o['lot_readable_total'])),
                   ('Invoice quantities right', pct(o['qty_invoice'])), ('Packing-slip quantities right', pct(o['qty_packing_slip'])),
                   ('Supplier right', pct(o['header_supplier'])), ('PO right', pct(o['header_po'])), ('Invoice number right', pct(o['header_invoice'])),
                   ('Ship date right', pct(o['header_ship_date'])), ('Critical fields right', pct(o['critical_correct'])),
                   ('Critical fields right or flagged', pct(o['critical_correct_or_flagged'])), ('Extra (made-up) lines', str(o['extra_lines'])),
                   ('Document type right', pct(o['docs'])), ('Reads with an error that would reach signing unflagged', '%d of %d' % (o['unflagged_reads'], o['reads'])),
                   ('Sets with the same answer in all runs', pct(sm['consistent_sets'])), ('Reads where the rules flag exactly what they flag on the truth', pct(o['rules_same_as_truth'])), ('Average time per read', '%.1f s' % o['seconds_avg'])]:
        L.append('| %s | %s |' % (lab, v))
    L.append('\n## By tier\n\n| Tier | Reads | Lines found | Lots right or flagged | Lots wrong / invented | Invoice qty right | Critical right | Unflagged-error reads |\n|---|---|---|---|---|---|---|---|')
    for t, v in sm['tiers'].items():
        L.append('| %s | %d | %s | %s | %d / %d | %s | %s | %d |' % (t, v['reads'], pct(v['lines_found']), pct(v['lot_correct_or_flagged']), v['lot_confidently_wrong'], v['lot_invented'],
                                                             pct(v['qty_invoice']), pct(v['critical_correct']), v['unflagged_reads']))
    L.append('\n## Wrong paperwork (no shipment: no lines expected)\n')
    for w in sm['wrong_paperwork']:
        L.append('- %s: lines returned per run %s' % (w['id'], w['lines_returned']))
    L.append('\n## Every error that would reach signing without a flag\n')
    for s in results:
        for rd in s['reads']:
            if rd['ok'] and rd['score']['unflagged']:
                L.append('- %s run %d: %s' % (s['id'], rd['run'], '; '.join(rd['score']['unflagged'])))
            if not rd['ok']:
                L.append('- %s run %d: read failed: %s' % (s['id'], rd['run'], rd['error']))
    L.append('\n## Per set\n\n| Set | Tier | Condition | Runs | Same answer each run | Unflagged errors per run |\n|---|---|---|---|---|---|')
    for s in results:
        L.append('| %s | %s | %s | %d | %s | %s |' % (s['id'], s['tier'], s['condition'], len(s['reads']), 'yes' if s['consistent'] else 'no',
                                               ', '.join(str(len(rd['score']['unflagged'])) if rd['ok'] else 'fail' for rd in s['reads'])))
    open(os.path.join(HERE, 'results.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')


if __name__ == '__main__':
    {'run': run, 'score': score}[sys.argv[1] if len(sys.argv) > 1 else 'score']()
