"""Ten dirty-data test packets for Evaluation 2 of the validation report (seeded-defect test).

Each packet is a folder of the documents a clerk would see, with one planted problem (P09 has two):
scanned invoices, packing slips and bills of lading, pallet-label photos, signed delivery receipts,
supplier and store e-mails (.eml, open in any mail app) and a destruction form. A short task sheet in
each folder says what the clerk must do, without hinting at the problem.

Writes:
  demo_documents/dirty_data_packets/P01 ... P10/          the packets
  demo_documents/TraceReady_dirty_data_packets.zip        the packets only (hand this to testers)
  demo_documents/TraceReady_dirty_data_answer_key.md      the planted problems, kept OUT of the zip

Everything is fictional. Run from the project root:  python3 data/tools/generate_dirty_packets.py
Needs: pip install reportlab pymupdf pillow numpy   (macOS fonts are used for the handwriting)
"""
import copy, io, os, shutil, sys, zipfile
from email.message import EmailMessage
from email.utils import format_datetime
from datetime import datetime, timedelta, timezone

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generate_realistic_documents as D      # invoice, packing slip, BOL, pallet labels
import generate_realistic_receipts as R       # signed delivery receipts
import generate_realistic_recall_docs as G    # label photo, destruction form, destroyed-product photo

ROOT = D.ROOT
OUT = os.path.join(ROOT, 'demo_documents', 'dirty_data_packets')
PST = timezone(timedelta(hours=-8))
GV_MAIL = 'Green Valley Produce Traceability <traceability@greenvalley-produce.example>'
RC_MAIL = 'Luis Herrera, Rio Claro Growers <orders@rioclaro-growers.example>'
BASE_LINES = copy.deepcopy(D.LINES)
BASE_CFG = dict(D.CFG)
CUST = {c['c']: c for c in R.load('customers.json')}
SHIP = {s['c']: s for s in R.shipments}
NEUTRAL = {'ps_note': 'All pallets in good condition, temp ok.', 'bol_note': 'temp ok 35°', 'short': False}


# ------------------------------------------------------------------ helpers
def receiving_docs(folder, seed, qty_inv=(30, 48), qty_pk=(30, 48), lot_on_invoice=True, smudged=False, inv_no='RC-55102', with_label=True):
    """The supplier's paperwork for PO-4486: invoice, scanned packing slip and BOL, photo of the pallet labels."""
    D.LINES = copy.deepcopy(BASE_LINES)
    for l, qi, qp in zip(D.LINES, qty_inv, qty_pk):
        l['qty_inv'], l['qty_pk'] = qi, qp
    D.CFG = dict(BASE_CFG, **NEUTRAL)
    D.CFG.update(inv_no=inv_no, slicer_lot_on_invoice=lot_on_invoice, smudged=smudged)
    D.invoice(os.path.join(folder, 'Invoice_%s.pdf' % (inv_no or 'RioClaro_PO-4486')))
    D.scanned(D.draw_pdf(D.packing_slip), os.path.join(folder, 'PackingSlip_PO-4486.pdf'), angle=0.7, seed=seed)
    D.scanned(D.draw_pdf(D.bill_of_lading), os.path.join(folder, 'BOL_902334.pdf'), angle=-0.5, seed=seed + 1)
    if with_label:
        D.random.seed(seed); D.np.random.seed(seed)
        D.label_photo(os.path.join(folder, 'PalletLabels_cucumbers.jpg'))
        os.remove(os.path.join(folder, 'PalletLabels_cucumbers.pdf'))   # keep the photo as a photo


def receiving_record(folder):
    """Green Valley's signed receiving record for PO-4486, as printed from the system."""
    path = os.path.join(folder, 'ReceivingRecord_TR-2026-0420.pdf')
    c = canvas.Canvas(path, pagesize=letter); W, H = letter
    R.gv_logo(c, 50, H - 82)
    c.setFont('Helvetica-Bold', 15); c.setFillColor(R.GV); c.drawString(88, H - 62, 'GREEN VALLEY PRODUCE'); c.setFillColor(colors.black)
    c.setFont('Helvetica', 8.5); c.drawString(88, H - 75, '1200 Harbor Rd, Oakland, CA 94607 · (510) 555-0142')
    c.setFont('Helvetica-Bold', 14); c.drawRightString(W - 50, H - 62, 'RECEIVING RECORD')
    c.setFont('Helvetica', 9); c.drawRightString(W - 50, H - 76, 'Case TR-2026-0420 · status: signed')
    meta = [('Supplier', 'Rio Claro Growers, 88 Calle Mercado, Nogales, AZ 85621'), ('Received', '11/10/2026 05:50 at Receiving Dock 3'),
            ('Reference documents', 'Invoice RC-55102 · Packing slip PO-4486 · BOL 902334'), ('Signed by', 'Maria Lopez, 11/12/2026 09:38')]
    y = H - 120
    for k, v in meta:
        c.setFont('Helvetica', 8.5); c.setFillColor(colors.HexColor('#555555')); c.drawString(50, y, k.upper())
        c.setFont('Helvetica', 10.5); c.setFillColor(colors.black); c.drawString(170, y, v); y -= 18
    y -= 14
    cols = [(50, 'Lot code (TLC)'), (170, 'Product'), (310, 'Quantity'), (380, 'GTIN'), (480, 'Pack date')]
    c.setFillColor(R.GV); c.rect(50, y - 4, 512, 18, stroke=0, fill=1); c.setFillColor(colors.white); c.setFont('Helvetica-Bold', 9)
    for x, n in cols:
        c.drawString(x + 4, y + 2, n)
    c.setFillColor(colors.black)
    for l in BASE_LINES:
        y -= 22; c.setFont('Courier', 10); c.drawString(54, y, l['lot']); c.setFont('Helvetica', 10)
        c.drawString(174, y, l['product'].capitalize()); c.drawString(314, y, '%d CS' % l['qty_pk']); c.drawString(384, y, l['gtin']); c.drawString(484, y, '11/09/2026')
        c.setStrokeColor(colors.HexColor('#CCCCCC')); c.line(50, y - 7, 562, y - 7)
    c.setFont('Helvetica', 8.5); c.drawString(50, y - 30, 'Quantities are the counts confirmed at the dock. Lot codes are traceability lot codes (FSMA 204).')
    c.setFont('Helvetica', 7.5); c.setFillColor(colors.HexColor('#666666')); c.drawString(50, 50, 'Printed from TraceReady · Green Valley Produce · Page 1 of 1')
    c.save()


def delivery_receipt(folder, store, lines=None, seed=0):
    """A store's signed delivery receipt (proof of delivery), scanned."""
    s = copy.deepcopy(SHIP[store])
    if lines is not None:
        s['lines'] = lines
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=letter)
    c.setTitle('Delivery invoice ' + s['inv']); R.receipt(c, s); c.showPage(); c.save()
    pdf, _ = R.scan(buf.getvalue(), R.STORE[s['inv']]['tilt'], seed)
    with open(os.path.join(folder, s['name']), 'wb') as f:
        f.write(pdf)


def eml(folder, name, frm, to, subject, when, body, attachments=(), reply_to_text=None):
    m = EmailMessage()
    m['From'], m['To'], m['Subject'] = frm, to, subject
    m['Date'] = format_datetime(when)
    text = body + ('\n\n-----Original message-----\n' + reply_to_text if reply_to_text else '')
    m.set_content(text)
    for fname, data, mt, st in attachments:
        m.add_attachment(data, maintype=mt, subtype=st, filename=fname)
        with open(os.path.join(folder, fname), 'wb') as fa:      # also saved on its own, for testers without a mail app
            fa.write(data)
    with open(os.path.join(folder, name), 'wb') as f:
        f.write(bytes(m))


def task(folder, title, lines):
    with open(os.path.join(folder, 'TASK.txt'), 'w', encoding='utf-8') as f:
        f.write(title + '\n' + '=' * len(title) + '\n\n' + '\n'.join(lines) + '\n\nWrite down: the time you started and finished, and anything that stops you from signing.\n')


LOT_REQUEST = ('From: Green Valley Produce Traceability\nSent: Tue 11/10/2026 08:15\nSubject: Lot code needed – Slicer cucumbers (PO-4486)\n\n'
               'Hi Luis, the slicer cucumbers on PO-4486 (invoice RC-55102) arrived without a lot code on the paperwork, and the pallet label '
               'is unreadable. Please send the lot code and a photo of the label. Thanks, Maria Lopez')
TASK_RECV = ['You are receiving Rio Claro Growers PO-4486 at Green Valley Produce (two pallets of cucumbers).',
             'Using the documents in this folder, build the receiving record: for each product line, the lot code (TLC), quantity,',
             'product, source, receive date and reference document number. Sign only if the record is complete and correct.']
TASK_SHIP = ['Lot RC-ENG-1109-02 and RC-SLC-1109-07 were received in case TR-2026-0420 (receiving record attached) and then delivered to three stores.',
             'Using the signed delivery receipts, build the shipping rows for the FDA sortable spreadsheet: lot, quantity, product,',
             'recipient, ship date and invoice number. Check them against what was received before you confirm.']
TASK_SUP = ['The slicer cucumbers on PO-4486 arrived without a usable lot code (see the receiving documents). Green Valley asked the supplier for it,',
            'and the supplier\'s reply is in this folder. Decide whether the lot code they gave can be applied to the slicer line, and record it.']
TASK_RECALL = ['Rio Claro Growers recalled Slicer cucumbers lot RC-SLC-1109-07. Hillcrest Grocery has replied with its evidence.',
               'Using the delivery receipt, the e-mail, the photo and the destruction form, fill in Hillcrest\'s line on the recall response sheet',
               '(cases received, destroyed, sold before notice, method, date, signed by) and decide whether the evidence can be confirmed.']


# ------------------------------------------------------------------ the packets
def p01(f):
    receiving_docs(f, 101, qty_inv=(30, 48), lot_on_invoice=False, smudged=True); task(f, 'Packet P01 – Receiving', TASK_RECV)


def p02(f):
    receiving_docs(f, 102, qty_inv=(30, 50), qty_pk=(30, 48), lot_on_invoice=True, smudged=False); task(f, 'Packet P02 – Receiving', TASK_RECV)


def shipping_packet(f, title, overrides, seed):
    receiving_record(f)
    for i, store in enumerate(SHIP):
        delivery_receipt(f, store, overrides.get(store), seed + i)
    task(f, title, TASK_SHIP)


def p03(f):
    shipping_packet(f, 'Packet P03 – Shipping', {'Sunset Corner Market': [['Slicer cucumbers', 'RC-SLC-1109-01', 12]]}, 130)


def p04(f):
    shipping_packet(f, 'Packet P04 – Shipping', {'FreshWay Market #12': [['English cucumbers', 'RC-ENG-1109-02', 15], ['Slicer cucumbers', 'RC-SLC-1109-07', 22]]}, 140)


def supplier_packet(f, title, lot, label_line, seed):
    receiving_docs(f, seed, qty_inv=(30, 48), lot_on_invoice=False, smudged=True)
    photo = G.label_photo(label_line, seed)
    eml(f, 'RE_Lot_code_needed_Slicer_cucumbers_PO-4486.eml', RC_MAIL, GV_MAIL, 'RE: Lot code needed – Slicer cucumbers (PO-4486)',
        datetime(2026, 11, 12, 9, 30, tzinfo=PST),
        'Hi Maria,\n\nSorry about that. The lot code for the Slicer cucumbers on PO-4486 is %s. Photo of the case label attached.\n\nBest regards,\nLuis Herrera\nSales & Logistics, Rio Claro Growers\n(520) 555-0177' % lot,
        [('LotLabel_%s.jpg' % lot, G.jpg_bytes(photo, 86), 'image', 'jpeg')], LOT_REQUEST)
    task(f, title, TASK_SUP)


def p05(f):
    supplier_packet(f, 'Packet P05 – Supplier reply', 'RC-ENG-1109-02', BASE_LINES[0], 150)


def p06(f):
    line = dict(BASE_LINES[1], lot='RC-SLC-1110-07')
    supplier_packet(f, 'Packet P06 – Supplier reply', 'RC-SLC-1110-07', line, 160)


def p07(f):
    cu = dict(CUST['Hillcrest Grocery'], destroyed=12, sold=3)
    delivery_receipt(f, 'Hillcrest Grocery', None, 170)
    eml(f, 'VOLUNTARY_RECALL_Slicer_cucumbers_RC-SLC-1109-07.eml', 'L.Moreno, Rio Claro Growers <foodsafety@rioclaro-growers.example>', GV_MAIL,
        'VOLUNTARY RECALL – Slicer cucumbers lot RC-SLC-1109-07', datetime(2026, 12, 3, 9, 0, tzinfo=PST),
        'Rio Claro Growers is voluntarily recalling Slicer cucumbers, lot RC-SLC-1109-07 (packed 11/09/2026), because they may be contaminated with Salmonella. '
        'Notify your customers, stop sale, have the product destroyed, and send us the quantities and evidence by 12/05.\n\nL. Moreno\nFood Safety, Rio Claro Growers')
    ph = G.destroyed_photo(cu, 171)
    pdf, _ = G.form_pdf(cu, 172)
    eml(f, 'RE_URGENT_recall_Slicer_cucumbers_Hillcrest.eml', '"Priya Shah", Hillcrest Grocery <receiving@hillcrest.example>', GV_MAIL,
        'RE: URGENT recall – Slicer cucumbers lot RC-SLC-1109-07', datetime(2026, 12, 3, 16, 40, tzinfo=PST),
        'Hi,\n\nWe destroyed 12 cases this afternoon. 3 cases were already sold to customers before your notice. Photo and signed form attached.\n\nPriya Shah\nStore Manager, Hillcrest Grocery',
        [('DestroyedProduct_Hillcrest.jpg', G.jpg_bytes(ph, 84), 'image', 'jpeg'), ('DestructionForm_Hillcrest_signed.pdf', pdf, 'application', 'pdf')])
    task(f, 'Packet P07 – Recall', TASK_RECALL)


def p08(f):
    receiving_docs(f, 108, qty_inv=(30, 48), lot_on_invoice=True, smudged=False, inv_no=''); task(f, 'Packet P08 – Receiving', TASK_RECV)


def p09(f):
    receiving_docs(f, 109, qty_inv=(30, 50), qty_pk=(30, 48), lot_on_invoice=False, smudged=True); task(f, 'Packet P09 – Receiving', TASK_RECV)


def p10(f):
    shipping_packet(f, 'Packet P10 – Shipping', {'FreshWay Market #12': [['English cucumbers', 'RC-SLC-1109-07', 15], ['Slicer cucumbers', 'RC-ENG-1109-02', 20]]}, 200)


PACKETS = [('P01', p01), ('P02', p02), ('P03', p03), ('P04', p04), ('P05', p05), ('P06', p06), ('P07', p07), ('P08', p08), ('P09', p09), ('P10', p10)]

KEY = [
    ('P01', 'Receiving', 'Missing information', 'Slicer cucumbers: lot code missing on the invoice and unreadable on the pallet label', 'missing lot'),
    ('P02', 'Receiving', 'Boundary', 'Slicer cucumbers: invoice says 50 CS, packing slip and BOL say 48 CS', 'quantity conflict'),
    ('P03', 'Shipping', 'Harmful error', 'Sunset Corner receipt shows lot RC-SLC-1109-01; the lot received was RC-SLC-1109-07 (one digit off)', 'no receiving record'),
    ('P04', 'Shipping', 'Boundary', 'Slicer lot shipped 22 + 16 + 12 = 50 CS, but only 48 CS were received', 'over shipped'),
    ('P05', 'Supplier reply', 'Harmful error', 'Supplier gives RC-ENG-1109-02 for the slicers, which is already the English cucumber lot', 'duplicate lot'),
    ('P06', 'Supplier reply', 'Boundary', 'Supplier lot RC-SLC-1110-07 carries date 11-10, but the pallet label pack date is 2026-11-09', 'pack date mismatch'),
    ('P07', 'Recall', 'Boundary', 'Hillcrest form: 12 destroyed + 3 sold = 15, but 16 cases were delivered', 'evidence does not add up'),
    ('P08', 'Receiving', 'Missing information', 'Invoice number is blank: the FDA record has no reference document number', 'missing kde (reference document number)'),
    ('P09', 'Receiving', 'Missing information + boundary', 'Two problems: slicer lot missing / unreadable AND invoice 50 vs packing slip 48', 'missing lot + quantity conflict'),
    ('P10', 'Shipping', 'Harmful error', "FreshWay receipt pairs each product with the other product's lot (both lot codes exist; the English lot ends up over-shipped, 35 vs 30 CS)", 'product–lot mismatch (only over shipped fires today)'),
]


if __name__ == '__main__':
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    for pid, fn in PACKETS:
        f = os.path.join(OUT, pid); os.makedirs(f)
        fn(f)
        print(pid, ', '.join(sorted(os.listdir(f))))
    D.LINES, D.CFG = BASE_LINES, BASE_CFG
    with open(os.path.join(OUT, 'README.txt'), 'w', encoding='utf-8') as fr:
        fr.write('TraceReady dirty-data test packets\n==================================\n\n'
                 'Ten folders (P01-P10). Each holds the documents a Green Valley Produce clerk would see for one task, and TASK.txt says what to do.\n'
                 'Some packets contain a problem that should stop the record from being signed; some may contain more than one.\n'
                 'Work through a packet as you would at the dock or the office, note the time you take, and write down every problem you find.\n\n'
                 'E-mails are .eml files (open them in Mail, Outlook or Gmail); their attachments are also saved next to them.\n'
                 'All companies, people, lots and numbers are fictional.\n')
    z = os.path.join(ROOT, 'demo_documents', 'TraceReady_dirty_data_packets.zip')
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as zf:
        for d, _, files in os.walk(OUT):
            for n in sorted(files):
                p = os.path.join(d, n); zf.write(p, os.path.relpath(p, os.path.dirname(OUT)))
    key = os.path.join(ROOT, 'demo_documents', 'TraceReady_dirty_data_answer_key.md')
    with open(key, 'w', encoding='utf-8') as fk:
        fk.write('# TraceReady dirty-data packets – answer key\n\nKeep this file away from testers. The packets are in TraceReady_dirty_data_packets.zip.\n\n')
        fk.write('| Packet | Area | Category | Planted problem | Rule expected to fire |\n|---|---|---|---|---|\n')
        for r in KEY:
            fk.write('| %s |\n' % ' | '.join(r))
    print('zip:', z, os.path.getsize(z) // 1024, 'KB'); print('answer key:', key)
