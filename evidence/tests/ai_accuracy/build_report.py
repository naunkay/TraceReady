"""Builds evidence/reports/TraceReady_AI_Accuracy_Report.pdf from results.json (run run_ai_accuracy.py score first).

    python3 evidence/tests/ai_accuracy/build_report.py
"""
import glob, json, os, statistics
from PIL import Image
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import Image as RLImage, KeepTogether, PageBreak, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
OUT = os.path.join(ROOT, 'evidence', 'reports', 'TraceReady_AI_Accuracy_Report.pdf')
TMP = os.path.join(HERE, '_figs'); os.makedirs(TMP, exist_ok=True)
PRICE_IN, PRICE_OUT = 4.0, 20.0   # claude-opus-5-5, USD per million tokens

R = json.load(open(os.path.join(HERE, 'results.json'), encoding='utf-8'))
SM, SETS = R['summary'], R['sets']
O = SM['overall']
KEYS = {d: json.load(open(os.path.join(HERE, 'sets', d, 'key.json'), encoding='utf-8')) for d in os.listdir(os.path.join(HERE, 'sets')) if os.path.isdir(os.path.join(HERE, 'sets', d))}
RAW = [json.load(open(p, encoding='utf-8')) for p in sorted(glob.glob(os.path.join(HERE, 'raw', '*.json')))]
SECS = [r['seconds'] for r in RAW]
TIN = sum(r['usage']['input_tokens'] for r in RAW); TOUT = sum(r['usage']['output_tokens'] for r in RAW)
COST = TIN / 1e6 * PRICE_IN + TOUT / 1e6 * PRICE_OUT

# distinct items in the answer keys (each read 3 times)
kl = [l for k in KEYS.values() if k['expect_lines'] for l in k['lines']]
N_LINES = len(kl); N_READ = sum(l['lot_status'] == 'readable' for l in kl); N_UNREAD = N_LINES - N_READ
N_PK = sum(l['qty_packing_slip'] is not None for l in kl)
N_CONFLICT = sum(l['qty_packing_slip'] is not None and l['qty_packing_slip'] != l['qty_invoice'] for l in kl)
N_SETS = sum(1 for k in KEYS.values() if k['expect_lines'])

ss = getSampleStyleSheet()
B = ParagraphStyle('b', parent=ss['BodyText'], fontName='Helvetica', fontSize=9.5, leading=13.5, alignment=TA_LEFT, spaceAfter=6)
SMALL = ParagraphStyle('s', parent=B, fontSize=8, leading=10.5, textColor=colors.HexColor('#555555'))
CELL = ParagraphStyle('c', parent=B, fontSize=8.3, leading=10.5, spaceAfter=0)
CELLB = ParagraphStyle('cb', parent=CELL, fontName='Helvetica-Bold')
H1 = ParagraphStyle('h1', parent=ss['Heading1'], fontName='Helvetica-Bold', fontSize=17, spaceAfter=10)
H2 = ParagraphStyle('h2', parent=ss['Heading2'], fontName='Helvetica-Bold', fontSize=12.5, spaceBefore=10, spaceAfter=6)
H3 = ParagraphStyle('h3', parent=ss['Heading3'], fontName='Helvetica-Bold', fontSize=10.5, spaceBefore=6, spaceAfter=4)


def P(t, st=B):
    return Paragraph(t, st)


def pc(t):
    return '%.1f%%' % (100.0 * t[0] / t[1]) if t[1] else 'n/a'


def frac(t):
    return '%d / %d (%s)' % (t[0], t[1], pc(t))


def table(rows, widths, head=True, bold_last=False):
    data = [[P(str(c), CELLB if (head and i == 0) or (bold_last and i == len(rows) - 1) else CELL) for c in r] for i, r in enumerate(rows)]
    t = Table(data, colWidths=widths, repeatRows=1 if head else 0)
    st = [('VALIGN', (0, 0), (-1, -1), 'TOP'), ('LINEBELOW', (0, 0), (-1, 0), 0.8, colors.black), ('LINEBELOW', (0, 1), (-1, -1), 0.25, colors.HexColor('#cccccc')),
          ('TOPPADDING', (0, 0), (-1, -1), 4), ('BOTTOMPADDING', (0, 0), (-1, -1), 4), ('LEFTPADDING', (0, 0), (-1, -1), 3)]
    t.setStyle(TableStyle(st))
    return t


def thumb(path, name, box=(700, 700), crop=None):
    im = Image.open(path).convert('RGB')
    if crop:
        w, h = im.size; im = im.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
    im.thumbnail(box); out = os.path.join(TMP, name + '.jpg'); im.save(out, quality=85)
    return out


def fig_img(path, w):
    im = Image.open(path); return RLImage(path, width=w, height=w * im.size[1] / im.size[0])


def page_no(c, d):
    c.setFont('Helvetica', 8); c.drawRightString(letter[0] - 0.8 * inch, 0.5 * inch, str(d.page))


tier_names = {'A clean printed': 'A. Clean printed', 'B planted problems': 'B. Planted problems', 'C phone photos': 'C. Phone photos',
              'D handwritten': 'D. Handwritten', 'E real scan': 'E. Real scan'}
tier_desc = {
    'A clean printed': ('5', 'The demo story set plus 4 new clean digital invoice + packing slip sets (suppliers S1–S4).'),
    'B planted problems': ('10', 'Dirty-data packets P01, P02, P08, P09 and 6 new: missing lot, half-smudged label, 26 vs 24 cases, 16 vs 15 plus missing lot, look-alike characters (0/O, 8/B, 5/S), five product lines.'),
    'C phone photos': ('10', 'Invoice and packing slip as phone photos: 5 normal, 5 poor (dim, blurred, glare, low resolution, heavy JPEG compression).'),
    'D handwritten': ('8', '1 real phone photo of a hand-filled invoice + 7 invoices written in 7 different handwriting fonts and photographed.'),
    'E real scan': ('1', 'A real 6-page black-and-white court filing that contains three old handwritten Kousouris Bros. delivery tickets (12 product lines).'),
    'F wrong paperwork': ('2', 'No shipment at all: court claim-form pages only, and our own project report (mentions lots and cases). Correct answer: no lines.'),
}
cons_sets = SM['consistent_sets']
read_rate_line = 'Average %.1f s per read (median %.1f s, range %.1f–%.1f s)' % (statistics.mean(SECS), statistics.median(SECS), min(SECS), max(SECS))

story = []
story.append(P('TraceReady — AI Reading Accuracy Report', H1))
story.append(P('Evaluation 3 · Model: claude-opus-5-5 (the model the app uses) · Run on December 4, 2026 · %d reads of %d test sets' % (len(RAW), len(KEYS)), SMALL))
story.append(Spacer(1, 6))
summary_rows = [['Result', 'Value'],
                ['Product lines found', frac(O['lines_found'])],
                ['Readable lot codes read exactly', frac(O['lot_readable_exact'])],
                ['Unreadable or missing lot codes marked unreadable (sent to supplier request)', frac(O['lot_unreadable_flagged'])],
                ['Lot codes confidently wrong or invented', '%d' % (O['lot_confidently_wrong'] + O['lot_invented'])],
                ['Invoice / packing-slip quantities right', '%s / %s' % (frac(O['qty_invoice']), frac(O['qty_packing_slip']))],
                ['Supplier, PO, invoice number, ship date right', '%s' % frac((sum(O['header_' + f][0] for f in ('supplier', 'po', 'invoice', 'ship_date')), sum(O['header_' + f][1] for f in ('supplier', 'po', 'invoice', 'ship_date'))))],
                ['Reads with an error that would reach signing without a flag', '%d of %d' % (O['unflagged_reads'], O['reads'])],
                ['Wrong paperwork correctly returned with no lines', '%d of %d reads' % (sum(w['lines_returned'].count(0) for w in SM['wrong_paperwork']), sum(len(w['lines_returned']) for w in SM['wrong_paperwork']))],
                ['Time and cost per read', '%.1f s average · about $%.3f' % (statistics.mean(SECS), COST / len(RAW))]]
story.append(table(summary_rows, [4.3 * inch, 2.4 * inch]))
story.append(Spacer(1, 8))
story.append(P('<b>Question.</b> When a receiving clerk uploads supplier paperwork and presses <i>Read with AI</i>, how often does TraceReady read the fields that go into the FDA record correctly, and when it cannot read something, does it say so instead of guessing?'))
story.append(P('<b>Short answer.</b> On %d test sets (%d distinct product lines, each read 3 times), Claude read every readable lot code, quantity and header field correctly. Every lot code that could not be read was marked unreadable instead of guessed, so TraceReady routed it to the supplier request. In one read of the real handwritten scan, Claude could not read a product name (Peaches) and wrote "illegible" in its place. That is a visible flag, not a silent error. No read produced an error that would reach the signature unflagged. This sample is small and mostly made by us (section 5), so the result shows the reader is reliable on this kind of paperwork, not that it never makes mistakes. The human check before signing stays in place.' % (N_SETS, N_LINES)))

story.append(P('1 What was tested', H2))
story.append(P('The test calls <font face="Courier">backend/reader.py</font>, the same code that runs when <i>Read with AI</i> is pressed in the app, with the same prompt, schema, model and settings, unchanged. Each test set is one delivery: the files a clerk would upload, plus an answer key typed before the run. Each set was read 3 times to see whether the answer changes between runs.'))
rows = [['Tier', 'Sets', 'What is in it']]
for t in ['A clean printed', 'B planted problems', 'C phone photos', 'D handwritten', 'E real scan', 'F wrong paperwork']:
    rows.append([tier_names.get(t, 'F. Wrong paperwork'), tier_desc[t][0], tier_desc[t][1]])
rows.append(['Total', str(len(KEYS)), '%d product lines with an answer key: %d readable lot codes, %d missing or unreadable, %d packing-slip quantities (%d differ from the invoice).' % (N_LINES, N_READ, N_UNREAD, N_PK, N_CONFLICT)])
story.append(table(rows, [1.3 * inch, 0.5 * inch, 4.9 * inch], bold_last=True))
story.append(P('Table 1. Test sets. All suppliers, people and lots in tiers A–D are invented. Sets are in <font face="Courier">evidence/tests/ai_accuracy/sets/</font>, generated by <font face="Courier">build_test_set.py</font>.', SMALL))

f1 = thumb(os.path.join(HERE, 'sets/C10/invoice.jpg'), 'c10', crop=(0, 0, 1, 0.55))
f2 = thumb(os.path.join(HERE, 'sets/D08/invoice_photo.jpg'), 'd08', crop=(0, 0, 1, 0.55))
f3 = thumb(os.path.join(HERE, 'sets/B06/label_1.jpg'), 'b06')
f4 = thumb(os.path.join(HERE, 'sets/D01/handwritten_invoice.jpg'), 'd01')
w = 1.6 * inch
figs = Table([[fig_img(f1, w), fig_img(f2, w), fig_img(f3, w * 0.75), fig_img(f4, w * 1.25)],
              [P('C10: poor photo (dim, blurred, glare)', SMALL), P('D08: cursive handwriting font', SMALL), P('B06: half-smudged lot', SMALL), P('D01: real hand-filled invoice', SMALL)]],
             colWidths=[1.7 * inch, 1.7 * inch, 1.3 * inch, 2.1 * inch])
figs.setStyle(TableStyle([('VALIGN', (0, 0), (-1, -1), 'TOP')]))
story.append(KeepTogether([Spacer(1, 4), figs, P('Figure 1. Examples of the harder inputs (cropped).', SMALL)]))

story.append(P('2 How answers were scored', H2))
story.append(P('Every field that goes into a signed FDA record was compared with the answer key. A field counts as <b>flagged</b> when TraceReady would stop and ask a person, and as an <b>unflagged error</b> when a wrong value could reach the signature without any warning.'))
rows = [['Field', 'Correct', 'Flagged (safe)', 'Unflagged error'],
        ['Lot code, readable on paper', 'Exactly the printed code', 'Marked with "?" or left blank (goes to the supplier request: extra work, but safe)', 'A different code without "?"'],
        ['Lot code, missing or smudged', 'Marked with "?" or blank (only the visible characters kept)', '–', 'Any code filled in that cannot be read (invented)'],
        ['Invoice and packing-slip quantity', 'Exact number', 'Packing-slip quantity left blank', 'Wrong number, unless the quantity rule still flags the line'],
        ['Supplier, PO, invoice no., ship date', 'Same value (punctuation ignored)', 'Left blank', 'A different value, or a value where the paper has none'],
        ['Product line', 'Found (name matched)', 'Name written as "illegible"', 'Line missing, or a line that is not on the paper']]
story.append(table(rows, [1.6 * inch, 1.6 * inch, 1.9 * inch, 1.6 * inch]))
story.append(P('Table 2. Scoring rules, written into <font face="Courier">run_ai_accuracy.py</font> before the run. The AI\'s lines were also passed through TraceReady\'s own problem rules (<font face="Courier">checks.receiving_problems</font>) and compared with the same rules run on the answer key.', SMALL))

story.append(P('3 Results', H2))
rows = [['Tier', 'Reads', 'Lines found', 'Lots right or flagged', 'Lots wrong / invented', 'Quantities right', 'All critical fields right', 'Silent errors']]
for t, v in SM['tiers'].items():
    rows.append([tier_names[t], v['reads'], pc(v['lines_found']), pc(v['lot_correct_or_flagged']), '%d / %d' % (v['lot_confidently_wrong'], v['lot_invented']),
                 pc((v['qty_invoice'][0] + v['qty_packing_slip'][0], v['qty_invoice'][1] + v['qty_packing_slip'][1])), pc(v['critical_correct']), v['unflagged_reads']])
rows.append(['All', O['reads'], frac(O['lines_found']), frac(O['lot_correct_or_flagged']), '%d / %d' % (O['lot_confidently_wrong'], O['lot_invented']),
             pc((O['qty_invoice'][0] + O['qty_packing_slip'][0], O['qty_invoice'][1] + O['qty_packing_slip'][1])), frac(O['critical_correct']), O['unflagged_reads']])
story.append(table(rows, [1.1 * inch, 0.5 * inch, 0.95 * inch, 0.95 * inch, 0.75 * inch, 0.8 * inch, 0.95 * inch, 0.7 * inch], bold_last=True))
story.append(P('Table 3. Results by tier (3 reads per set; tier F is in section 3.3). "Critical fields" counts every lot, quantity and header field scored, plus each product line as found or missed.', SMALL))

story.append(P('3.1 Lot codes', H3))
story.append(P('All %d readable lot codes were read exactly, in every run, including the photographed, handwritten and look-alike sets. In B09, LO-CEL-1108-0B and LO-CAR-1108-8S were read with the zero, the letter B, the eight and the S correct every time. No readable lot was marked unreadable, so no unneeded supplier emails would be sent.' % O['lot_readable_total']))
story.append(P('All %d missing or smudged lot codes were marked unreadable. Claude never filled in a lot that was not on the paper. Where part of a code was visible, it kept only those characters and replaced the rest with "?". On the half-smudged cantaloupe label (B06) it read <font face="Courier">DS-CAN-11??-??</font>. On the demo pallet label it copied the printed <font face="Courier">RC-C?L-11?9-0?</font> exactly. In both cases TraceReady flags <i>missing lot</i> and drafts the supplier request, which is the intended behaviour.' % O['lot_unreadable_flagged'][1]))
story.append(P('3.2 Quantities and conflicts', H3))
story.append(P('Every invoice quantity (%d) and packing-slip quantity (%d) was read correctly. Run through TraceReady\'s problem rules, the AI\'s reading flagged exactly the same problems as the answer key in %s reads. That includes every planted quantity conflict (50 vs 48, 26 vs 24, 16 vs 15) and every missing lot. On the real hand-filled invoice (D01), the paper shows 50 ordered and 48 shipped. Claude recorded the 48 billed and wrote the 50 in its notes. This matches how a clerk would read it.' % (O['qty_invoice'][1], O['qty_packing_slip'][1], frac(O['rules_same_as_truth']))))
story.append(P('3.3 Wrong paperwork', H3))
story.append(P('Both sets that contain no shipment returned no product lines in all %d reads. Each time, Claude explained in its notes what the file actually was (a bankruptcy proof of claim; a TraceReady project report) and asked for the real invoice, packing slip and bill of lading. TraceReady shows this note instead of an empty receiving record.' % sum(len(w['lines_returned']) for w in SM['wrong_paperwork'])))
story.append(P('3.4 The one weak spot: the real handwritten scan', H3))
story.append(P('E01 is the hardest set: three old, handwritten Kousouris Bros. delivery tickets inside a 6-page black-and-white court filing. All 12 lines, quantities and invoice numbers (08573, 08378, 07393) were read in all 3 runs. In run 1, the single-case "Peaches" line was returned as <i>"Handwritten item (illegible, under Watermelon)"</i> with the correct quantity. Runs 2 and 3 read "Peach". This is the only set whose answer changed between runs (%d of %d sets gave the same scored answer every time). Because Claude labelled the name illegible instead of inventing one, a clerk would see it in step 2 and correct it before signing. Faint handwriting on old scans is where the reader is least certain. The confidence flag on that line is what keeps it safe.' % (cons_sets[0], cons_sets[1])))

story.append(P('4 Speed and cost', H2))
rows = [['Measure', 'Value'], ['Reads', '%d (all succeeded, no errors or timeouts)' % len(RAW)], ['Time per read', read_rate_line],
        ['Tokens', '%s input + %s output (%s / %s per read)' % (format(TIN, ','), format(TOUT, ','), format(TIN // len(RAW), ','), format(TOUT // len(RAW), ','))],
        ['Cost', '$%.2f for the whole test, about $%.3f per delivery (claude-opus-5-5 at $%.0f / $%.0f per million input / output tokens)' % (COST, COST / len(RAW), PRICE_IN, PRICE_OUT)],
        ['At 20 deliveries a day', 'about $%.0f a month (22 working days)' % (COST / len(RAW) * 20 * 22)]]
story.append(table(rows, [1.6 * inch, 5.1 * inch]))
story.append(P('Table 4. Time is wall-clock per call from this laptop, 4 calls at a time. Tokens are from the API\'s usage report on every call.', SMALL))
story.append(P('Compared with Evaluation 1, where reading and typing one delivery by hand took 28.6 minutes on average, a read takes seconds and costs a few cents. The person\'s time goes to checking the flagged fields instead of typing.'))

story.append(P('5 Limits of this test', H2))
lim = [
    '<b>Small sample: a zero error count does not mean zero errors.</b> The %d product lines were read 3 times each, but the three runs of the same paper are not independent. Counting distinct items, the "rule of three" gives a 95%% upper bound on the true error rate of about 3/n: up to %.1f%% for readable lot codes (n = %d), %.1f%% for product lines and quantities (n = %d), and %.0f%% for unreadable lot codes (n = %d). So the test shows the true error rate is most likely below these levels; it cannot show it is zero.' % (N_LINES, 300.0 / N_READ, N_READ, 300.0 / N_LINES, N_LINES, 300.0 / N_UNREAD, N_UNREAD),
    '<b>Most documents were made by us.</b> Tiers A–D were generated with clean layouts and computer fonts, even when photographed or blurred. Only D01 and E01 are real. Real supplier paperwork has more layouts, stamps, staples, creases and handwriting styles. The next step is a pilot with 50–100 real deliveries from a distributor, keyed by a second person.',
    '<b>Answer keys typed by one reader.</b> The keys for D01 and E01 were read by one person. In E01, three handwritten quantities had to be checked against the invoice totals (148 + 90 + 51 = 289). A teammate should check both keys.',
    '<b>Same model, same day.</b> All reads used claude-opus-5-5 with the app\'s current prompt. A change to either should be followed by a re-run (<font face="Courier">run_ai_accuracy.py run</font>, about 10 minutes and $5).',
    '<b>Not tested here:</b> very long PDFs (the app rejects files over 100 pages with a clear message), non-English paperwork, and reading signed delivery receipts and destruction forms (shipping and recall), which use the same reader with a different schema.',
]
for x in lim:
    story.append(P('• ' + x))

story.append(P('6 What this means for TraceReady', H2))
story.append(P('The reading step does what the design depends on. It reads what is printed, and when it cannot read a lot code or product name, it says so. That uncertainty turns into a flagged problem and a supplier request instead of a wrong value in the FDA record. The test found no case where the AI was confident and wrong. TraceReady still keeps a person in the loop: the clerk reviews every read field in step 2, and nothing becomes a record until a named person signs. This evaluation supports that design. It does not remove the need for it.'))

story.append(P('How to reproduce', H3))
story.append(P('<font face="Courier">python3 evidence/tests/ai_accuracy/build_test_set.py</font> (test sets and keys) → <font face="Courier">ANTHROPIC_API_KEY=… python3 evidence/tests/ai_accuracy/run_ai_accuracy.py run</font> (108 reads, saved in raw/) → <font face="Courier">… run_ai_accuracy.py score</font> (results.json, results.md, with every error listed) → <font face="Courier">… build_report.py</font> (this PDF). Scoring needs no API key, because it uses the saved reads.', SMALL))

doc = SimpleDocTemplate(OUT, pagesize=letter, leftMargin=0.9 * inch, rightMargin=0.9 * inch, topMargin=0.8 * inch, bottomMargin=0.8 * inch,
                        title='TraceReady — AI Reading Accuracy Report', author='Jenny, Norhelia, Gift, Jessie, LinLin')
doc.build(story, onFirstPage=page_no, onLaterPages=page_no)
print(OUT)
import shutil; shutil.rmtree(TMP, ignore_errors=True)
