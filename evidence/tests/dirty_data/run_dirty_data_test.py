"""Evaluation 2 – seeded-defect test with dirty data (validation report, section 2).

    python3 evidence/tests/dirty_data/run_dirty_data_test.py

No server or browser needed. For each of the 10 packets in demo_documents/TraceReady_dirty_data_packets.zip
(built by data/tools/generate_dirty_packets.py), the fields printed on the packet's documents are given to
TraceReady's validation rules: backend/checks.py and the FDA Key Data Element (KDE) check in backend/fda.py,
the same code that blocks signing in the prototype. Extraction is not part of this test: the fields below are
what is printed on the documents, typed in once (a misread would show up as a misprinted document).

A packet counts as caught only if the rule that matches the planted problem fires. Any other rule that fires
is reported as an extra flag. The expected rules come from demo_documents/TraceReady_dirty_data_answer_key.md
and are written here before the run.

Writes results.json and results.md next to this file.
"""
import json, os, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, os.path.join(ROOT, 'backend'))
import checks  # noqa: E402
import fda     # noqa: E402

ENG, SLC = 'RC-ENG-1109-02', 'RC-SLC-1109-07'
PACK_DATE = '2026-11-09'
RECEIVED = {ENG: 30, SLC: 48}   # signed receiving record TR-2026-0420 (shipping and recall packets)


def recv_line(product, lot, inv, pk):
    return {'product': product, 'lot': lot, 'qtyInvoice': inv, 'qtyPackingSlip': pk, 'packDate': PACK_DATE}


def receipt(invoice, customer, *lines):
    return {'invoice': invoice, 'customer': customer, 'lines': [{'product': p, 'lot': l, 'qty': q} for p, l, q in lines]}


STORES = [receipt('GVP-30511', 'FreshWay Market #12', ('English cucumbers', ENG, 15), ('Slicer cucumbers', SLC, 20)),
          receipt('GVP-30514', 'Hillcrest Grocery', ('English cucumbers', ENG, 15), ('Slicer cucumbers', SLC, 16)),
          receipt('GVP-30520', 'Sunset Corner Market', ('Slicer cucumbers', SLC, 12))]


def stores(replace):
    return [replace.get(r['customer'], r) for r in STORES]


# What each packet's documents show. '?' = a character that cannot be read; '' = left blank.
PACKETS = [
    {'id': 'P01', 'area': 'Receiving', 'kind': 'receiving', 'expected': ['missing_lot'], 'invoice_no': 'RC-55102',
     'lines': [recv_line('English cucumbers', ENG, 30, 30), recv_line('Slicer cucumbers', 'RC-???-????-??', 48, 48)]},
    {'id': 'P02', 'area': 'Receiving', 'kind': 'receiving', 'expected': ['quantity_conflict'], 'invoice_no': 'RC-55102',
     'lines': [recv_line('English cucumbers', ENG, 30, 30), recv_line('Slicer cucumbers', SLC, 50, 48)]},
    {'id': 'P03', 'area': 'Shipping', 'kind': 'shipping', 'expected': ['no_receiving_record'],
     'receipts': stores({'Sunset Corner Market': receipt('GVP-30520', 'Sunset Corner Market', ('Slicer cucumbers', 'RC-SLC-1109-01', 12))})},
    {'id': 'P04', 'area': 'Shipping', 'kind': 'shipping', 'expected': ['over_shipped'],
     'receipts': stores({'FreshWay Market #12': receipt('GVP-30511', 'FreshWay Market #12', ('English cucumbers', ENG, 15), ('Slicer cucumbers', SLC, 22))})},
    {'id': 'P05', 'area': 'Supplier reply', 'kind': 'supplier', 'expected': ['duplicate_lot'], 'new_lot': 'RC-ENG-1109-02'},
    {'id': 'P06', 'area': 'Supplier reply', 'kind': 'supplier', 'expected': ['pack_date_mismatch'], 'new_lot': 'RC-SLC-1110-07'},
    {'id': 'P07', 'area': 'Recall', 'kind': 'recall', 'expected': ['evidence_does_not_add_up'],
     'contacts': [{'customer': 'Hillcrest Grocery', 'received': 16, 'destroyed': 12, 'sold': 3}]},
    {'id': 'P08', 'area': 'Receiving', 'kind': 'receiving', 'expected': ['missing_kde:ref_doc_number'], 'invoice_no': '',
     'lines': [recv_line('English cucumbers', ENG, 30, 30), recv_line('Slicer cucumbers', SLC, 48, 48)]},
    {'id': 'P09', 'area': 'Receiving', 'kind': 'receiving', 'expected': ['missing_lot', 'quantity_conflict'], 'invoice_no': 'RC-55102',
     'lines': [recv_line('English cucumbers', ENG, 30, 30), recv_line('Slicer cucumbers', 'RC-???-????-??', 50, 48)]},
    {'id': 'P10', 'area': 'Shipping', 'kind': 'shipping', 'expected': ['product_lot_mismatch'],
     'receipts': stores({'FreshWay Market #12': receipt('GVP-30511', 'FreshWay Market #12', ('English cucumbers', SLC, 15), ('Slicer cucumbers', ENG, 20))})},
]


def kde_missing(cte, rec):
    """fda.compliance() on one event, without a database: which required Key Data Elements are blank."""
    return [c for c in fda.REQUIRED[cte] if not str(rec.get(c) or '').strip()]


def run(p):
    rules = []
    if p['kind'] == 'receiving':
        rules += [x['rule'] for x in checks.receiving_problems(p['lines'])]
        for ln in p['lines']:   # the receiving event this line would become in the FDA spreadsheet
            ev = {'tlc': '' if checks.lot_unreadable(ln['lot']) else ln['lot'], 'quantity': ln['qtyPackingSlip'], 'unit_of_measure': 'CS',
                  'product_name': ln['product'], 'prev_source_name': 'Rio Claro Growers', 'received_at_name': 'Green Valley Produce',
                  'receive_date': '11/10/2026', 'tlc_source_name': 'Rio Claro Growers', 'ref_doc_type': 'Invoice', 'ref_doc_number': p['invoice_no']}
            # a missing lot is already reported by missing_lot; report the other blank KDEs
            rules += ['missing_kde:' + c for c in kde_missing('receiving', ev) if c != 'tlc']
    elif p['kind'] == 'shipping':
        rules += [x['rule'] for x in checks.shipment_problems(RECEIVED, p['receipts'])]
    elif p['kind'] == 'supplier':
        r = checks.supplier_lot_problem(p['new_lot'], 'Slicer cucumbers', PACK_DATE, [ENG])
        rules += [r] if r else []
    elif p['kind'] == 'recall':
        rules += [x['rule'] for x in checks.recall_problems(p['contacts'])]
    return sorted(set(rules), key=rules.index)


if __name__ == '__main__':
    results = []
    for p in PACKETS:
        t0 = time.perf_counter(); fired = run(p); ms = (time.perf_counter() - t0) * 1000
        caught = all(e in fired for e in p['expected'])
        extra = [r for r in fired if r not in p['expected']]
        results.append({'packet': p['id'], 'area': p['area'], 'expected': p['expected'], 'fired': fired, 'extra': extra,
                        'result': 'Caught' if caught else 'Missed', 'ms': round(ms, 3)})
        print('%-4s %-15s expected %-40s fired %-40s %s' % (p['id'], p['area'], ', '.join(p['expected']), ', '.join(fired) or 'nothing', results[-1]['result']))
    n = sum(r['result'] == 'Caught' for r in results)
    print('\nCaught %d of %d packets · extra flags: %d · slowest check %.3f ms' % (n, len(results), sum(len(r['extra']) for r in results), max(r['ms'] for r in results)))
    with open(os.path.join(HERE, 'results.json'), 'w', encoding='utf-8') as f:
        json.dump({'caught': n, 'total': len(results), 'packets': results}, f, indent=2)
    with open(os.path.join(HERE, 'results.md'), 'w', encoding='utf-8') as f:
        f.write('# Dirty-data test – results\n\nGenerated by run_dirty_data_test.py. Caught **%d of %d** packets.\n\n' % (n, len(results)))
        f.write('| Packet | Area | Expected rule | What TraceReady flagged | Result | Time (ms) |\n|---|---|---|---|---|---|\n')
        for r in results:
            f.write('| %s | %s | %s | %s | %s | %.3f |\n' % (r['packet'], r['area'], ', '.join(r['expected']).replace('_', ' '),
                                                        ', '.join(r['fired']).replace('_', ' ') or 'nothing', r['result'], r['ms']))
