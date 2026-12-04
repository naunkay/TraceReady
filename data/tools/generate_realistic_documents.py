"""Realistic-looking supplier documents for the live demo (Rio Claro Growers, PO-4486).

Writes demo_documents/rio_claro_PO-4486/:
  Invoice_RC-55102.pdf          digital invoice e-mailed by the supplier
  PackingSlip_PO-4486.pdf       paper packing slip, scanned at the dock, with handwritten notes
  BOL_902334.pdf                paper bill of lading, signed by the driver and receiver, scanned
  PalletLabels_cucumbers.jpg    phone photo of the two pallet labels (one lot code is smudged), also as .pdf

Everything is fictional (companies, addresses, phone numbers, lots). The content matches the story in
data/seed/receiving_shipment.json: English cucumbers 30 CS lot RC-ENG-1109-02; Slicer cucumbers invoiced 50 CS,
48 CS on the packing slip, lot code missing from the paperwork and smudged on the pallet label.

Run from the project root:  python3 data/tools/generate_realistic_documents.py
Needs: pip install reportlab pymupdf pillow numpy   (macOS fonts are used for the handwriting)
"""
import io, os, random

import pymupdf as fitz  # PyMuPDF: turns the drawn pages into images for the scanned look
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
from reportlab.graphics.barcode import code128
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'demo_documents', 'rio_claro_PO-4486')
os.makedirs(OUT, exist_ok=True)
random.seed(4486)
np.random.seed(4486)

FONTS = '/System/Library/Fonts/Supplemental/'
pdfmetrics.registerFont(TTFont('Hand', FONTS + 'Bradley Hand Bold.ttf'))
pdfmetrics.registerFont(TTFont('Narrow', FONTS + 'Arial Narrow.ttf'))
pdfmetrics.registerFont(TTFont('NarrowB', FONTS + 'Arial Narrow Bold.ttf'))
pdfmetrics.registerFont(TTFont('DIN', FONTS + 'DIN Condensed Bold.ttf'))

# ---------- the shipment ----------
SUP = {'name': 'Rio Claro Growers', 'llc': 'Rio Claro Growers, LLC', 'street': '88 Calle Mercado', 'city': 'Nogales, AZ 85621',
       'phone': '(520) 555-0177', 'email': 'orders@rioclaro-growers.example', 'paca': '20261184', 'web': 'rioclaro-growers.example'}
BUY = {'name': 'Green Valley Produce', 'street': '1200 Harbor Rd', 'city': 'Oakland, CA 94607', 'phone': '(510) 555-0142',
       'dock': 'Receiving Dock 3', 'ap': 'ap@greenvalley-produce.example'}
CARRIER = {'name': 'Coastline Reefer Lines', 'scac': 'CRLX', 'trailer': 'RF-53118', 'seal': '0457721', 'pro': '7781-24093', 'driver': 'M. Salazar'}
LINES = [
    {'code': 'CU-ENG-12', 'desc': 'Cucumbers, English (seedless)', 'pack': '12 ct carton', 'lot': 'RC-ENG-1109-02', 'qty_inv': 30, 'qty_pk': 30,
     'price': 18.50, 'gtin': '10850022300032', 'lbs': 13, 'product': 'ENGLISH CUCUMBERS', 'count': '12 CT'},
    {'code': 'CU-SLC-24', 'desc': 'Cucumbers, Slicer, Fancy', 'pack': '24 ct carton', 'lot': 'RC-SLC-1109-07', 'qty_inv': 50, 'qty_pk': 48,
     'price': 16.25, 'gtin': '10850022300049', 'lbs': 28, 'product': 'SLICER CUCUMBERS', 'count': '24 CT'},
]
# what the paperwork shows; the defaults are the demo story (slicer lot missing, invoice 50 vs 48 at the dock).
# data/tools/generate_dirty_packets.py changes these to plant other problems.
CFG = {'inv_no': 'RC-55102', 'slicer_lot_on_invoice': False, 'smudged': True, 'short': True,
       'ps_note': 'Slicers counted 48 cs at dock (inv says 50) - 2 short. No lot # on slicer paperwork.',
       'bol_note': 'temp ok 35°  slicers 2 short'}
GREEN = colors.HexColor('#2F6B3A')
INK = colors.HexColor('#1D3C8F')  # ballpoint blue


def logo(c, x, y, s=1.0):
    """Fictional mark: a sun over a river."""
    c.saveState()
    c.setFillColor(colors.HexColor('#E3A72F')); c.circle(x + 18 * s, y + 22 * s, 11 * s, stroke=0, fill=1)
    c.setStrokeColor(GREEN); c.setLineWidth(3 * s)
    for dy in (6, 13):
        p = c.beginPath(); p.moveTo(x, y + dy * s)
        p.curveTo(x + 12 * s, y + (dy + 6) * s, x + 24 * s, y + (dy - 6) * s, x + 36 * s, y + dy * s)
        c.drawPath(p, stroke=1, fill=0)
    c.restoreState()


def hand(c, x, y, text, size=13, angle=0, color=INK):
    c.saveState(); c.setFillColor(color); c.translate(x, y); c.rotate(angle)
    c.setFont('Hand', size); c.drawString(0, 0, text); c.restoreState()


def signature(c, x, y, w, seed, color=INK):
    """A scribbled signature made of random loops."""
    rnd = random.Random(seed)
    c.saveState(); c.setStrokeColor(color); c.setLineWidth(1.1); c.setLineCap(1)
    p = c.beginPath(); p.moveTo(x, y)
    px = x
    while px < x + w:
        nx = px + rnd.uniform(8, 18)
        p.curveTo(px + rnd.uniform(-4, 6), y + rnd.uniform(4, 14), nx - rnd.uniform(0, 8), y + rnd.uniform(-8, 6), nx, y + rnd.uniform(-2, 3))
        px = nx
    c.drawPath(p, stroke=1, fill=0)
    c.line(x + w * .1, y - 5, x + w * .9, y - 3)
    c.restoreState()


def box(c, x, y, w, h, label=None, fill=None):
    c.saveState()
    if fill:
        c.setFillColor(fill); c.rect(x, y, w, h, stroke=0, fill=1)
    c.setStrokeColor(colors.black); c.setLineWidth(.6); c.rect(x, y, w, h)
    if label:
        c.setFont('NarrowB', 7); c.setFillColor(colors.black); c.drawString(x + 3, y + h - 8, label.upper())
    c.restoreState()


# ---------- 1. invoice (digital PDF) ----------
def invoice(path):
    c = canvas.Canvas(path, pagesize=letter)
    c.setTitle('Invoice ' + (CFG['inv_no'] or '(no number)')); c.setAuthor(SUP['llc'])
    W, H = letter
    logo(c, 54, H - 92, 1.3)
    c.setFont('Helvetica-Bold', 19); c.setFillColor(GREEN); c.drawString(108, H - 70, SUP['name'].upper())
    c.setFont('Helvetica', 8.5); c.setFillColor(colors.HexColor('#444444'))
    c.drawString(108, H - 83, 'Grower · Packer · Shipper of fresh vegetables')
    c.drawString(108, H - 95, '%s · %s · %s' % (SUP['street'], SUP['city'], SUP['phone']))
    c.drawString(108, H - 106, '%s · PACA License #%s' % (SUP['email'], SUP['paca']))
    c.setFillColor(colors.black); c.setFont('Helvetica-Bold', 24); c.drawRightString(W - 54, H - 72, 'INVOICE')
    rows = [('Invoice #', CFG['inv_no']), ('Invoice date', '11/09/2026'), ('Customer PO', 'PO-4486'), ('Ship date', '11/09/2026'),
            ('Terms', 'Net 21'), ('Due date', '11/30/2026'), ('Sales rep', 'L. Herrera')]
    y = H - 92
    for k, v in rows:
        c.setFont('Helvetica', 8.5); c.setFillColor(colors.HexColor('#555555')); c.drawRightString(W - 130, y, k)
        c.setFont('Helvetica-Bold', 9); c.setFillColor(colors.black); c.drawRightString(W - 54, y, v); y -= 12
    # bill to / ship to
    y0 = H - 210
    for i, (title, lines) in enumerate([('BILL TO', [BUY['name'], 'Attn: Accounts Payable', BUY['street'], BUY['city'], BUY['ap']]),
                                        ('SHIP TO', [BUY['name'], BUY['dock'], BUY['street'], BUY['city'], BUY['phone']])]):
        x = 54 + i * 255
        c.setFillColor(colors.HexColor('#EEF3EE')); c.rect(x, y0, 240, 16, stroke=0, fill=1)
        c.setFillColor(GREEN); c.setFont('Helvetica-Bold', 8.5); c.drawString(x + 6, y0 + 5, title)
        c.setFillColor(colors.black); c.setFont('Helvetica', 9.5)
        for j, l in enumerate(lines):
            c.drawString(x + 6, y0 - 14 - j * 12, l)
    c.setFont('Helvetica', 8.5)
    c.drawString(54, y0 - 86, 'Ship via: %s (%s)   ·   Trailer %s   ·   BOL 902334   ·   FOB Nogales, AZ' % (CARRIER['name'], CARRIER['scac'], CARRIER['trailer']))
    # table
    ty = y0 - 112
    c.setFillColor(GREEN); c.rect(54, ty - 4, W - 108, 18, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont('Helvetica-Bold', 8.5)
    for x, n in [(60, 'Item code'), (124, 'Description'), (280, 'Pack'), (344, 'Lot #'), (460, 'Unit')]:
        c.drawString(x, ty + 2, n)
    for x, n in [(450, 'Qty'), (512, 'Price'), (W - 60, 'Amount')]:
        c.drawRightString(x, ty + 2, n)
    c.setFillColor(colors.black)
    total = 0
    ty -= 22
    for i, l in enumerate(LINES):
        amt = l['qty_inv'] * l['price']; total += amt
        if i % 2:
            c.setFillColor(colors.HexColor('#F6F8F6')); c.rect(54, ty - 5, W - 108, 18, stroke=0, fill=1); c.setFillColor(colors.black)
        c.setFont('Helvetica', 9)
        c.drawString(60, ty, l['code']); c.drawString(124, ty, l['desc']); c.drawString(280, ty, l['pack'])
        c.drawString(344, ty, l['lot'] if (i == 0 or CFG['slicer_lot_on_invoice']) else '')  # in the story the supplier left the slicer lot off
        c.drawRightString(450, ty, str(l['qty_inv'])); c.drawString(460, ty, 'CS')
        c.drawRightString(512, ty, '%.2f' % l['price']); c.drawRightString(W - 60, ty, '{:,.2f}'.format(amt))
        ty -= 20
    c.setStrokeColor(colors.HexColor('#BBBBBB')); c.line(54, ty + 6, W - 54, ty + 6)
    fuel = 45.00
    for k, v, b in [('Subtotal', total, False), ('Fuel surcharge', fuel, False), ('Total due (USD)', total + fuel, True)]:
        ty -= 16
        c.setFont('Helvetica-Bold' if b else 'Helvetica', 10 if b else 9)
        c.drawRightString(500, ty, k); c.drawRightString(W - 60, ty, '{:,.2f}'.format(v))
    c.setFont('Helvetica', 8.5); c.drawString(54, ty + 32, 'Total cases: %d   ·   Pallets: 2' % sum(l['qty_inv'] for l in LINES))
    # notes, remit, PACA clause
    ny = ty - 50
    c.setFont('Helvetica-Bold', 8.5); c.drawString(54, ny, 'Remit to'); c.drawString(320, ny, 'Notes')
    c.setFont('Helvetica', 8.5)
    for j, l in enumerate([SUP['llc'], 'PO Box 1450', 'Nogales, AZ 85628', 'ACH details on request: ' + SUP['email']]):
        c.drawString(54, ny - 12 - j * 11, l)
    for j, l in enumerate(['Product shipped at 34 °F. Claims must be reported', 'within 24 hours of arrival with photos.',
                           'Country of origin: USA (Arizona).']):
        c.drawString(320, ny - 12 - j * 11, l)
    c.setFont('Helvetica', 6.8); c.setFillColor(colors.HexColor('#555555'))
    t = c.beginText(54, 96); t.setLeading(8.5)
    for l in ['The perishable agricultural commodities listed on this invoice are sold subject to the statutory trust authorized by section 5(c) of the',
              'Perishable Agricultural Commodities Act, 1930 (7 U.S.C. 499e(c)). The seller of these commodities retains a trust claim over these',
              'commodities, all inventories of food or other products derived from these commodities, and any receivables or proceeds from the sale',
              'of these commodities until full payment is received. Past-due balances accrue interest at 1.5% per month.']:
        t.textLine(l)
    c.drawText(t)
    c.setFont('Helvetica', 8); c.drawCentredString(W / 2, 46, 'Thank you for your business  ·  %s  ·  Page 1 of 1' % SUP['web'])
    c.save()


# ---------- 2. packing slip (paper, scanned) ----------
def packing_slip(c):
    W, H = letter
    logo(c, 50, H - 86, 1.0)
    c.setFont('Helvetica-Bold', 15); c.drawString(94, H - 66, SUP['name'].upper())
    c.setFont('Helvetica', 8); c.drawString(94, H - 78, '%s, %s · %s' % (SUP['street'], SUP['city'], SUP['phone']))
    c.setFont('Helvetica-Bold', 20); c.drawRightString(W - 50, H - 66, 'PACKING SLIP')
    c.setFont('Helvetica', 9)
    for j, (k, v) in enumerate([('Order / PO', 'PO-4486'), ('Ship date', '11/09/2026'), ('Load #', 'L-11-0931'), ('Invoice', CFG['inv_no'])]):
        c.drawRightString(W - 120, H - 86 - j * 12, k + ':'); c.setFont('Helvetica-Bold', 9); c.drawRightString(W - 50, H - 86 - j * 12, v); c.setFont('Helvetica', 9)
    box(c, 50, H - 205, 250, 72, 'Ship from'); box(c, 312, H - 205, 250, 72, 'Ship to')
    c.setFont('Helvetica', 9.5)
    for j, l in enumerate([SUP['name'] + ' packhouse', SUP['street'], SUP['city'], 'Shipping office ' + SUP['phone']]):
        c.drawString(56, H - 150 - j * 12, l)
    for j, l in enumerate([BUY['name'] + ' – ' + BUY['dock'], BUY['street'], BUY['city'], 'Receiving ' + BUY['phone']]):
        c.drawString(318, H - 150 - j * 12, l)
    c.drawString(50, H - 222, 'Carrier: %s   Trailer: %s   Seal: %s   Temp: 34 °F' % (CARRIER['name'], CARRIER['trailer'], CARRIER['seal']))
    # table
    top = H - 240; cols = [50, 120, 330, 410, 470, 562]
    heads = ['Item', 'Description', 'Ordered', 'Shipped', 'Received']
    box(c, 50, top - 18, 512, 18, fill=colors.HexColor('#E6E6E6'))
    c.setFont('Helvetica-Bold', 9)
    for i, h in enumerate(heads):
        c.drawString(cols[i] + 4, top - 12, h)
    y = top - 18
    for l in LINES + [None, None, None]:
        box(c, 50, y - 24, 512, 24)
        for x in cols[1:-1]:
            c.setLineWidth(.6); c.line(x, y - 24, x, y)
        if l:
            c.setFont('Helvetica', 9.5)
            c.drawString(54, y - 16, l['code']); c.drawString(124, y - 16, '%s, %s' % (l['desc'], l['pack']))
            c.drawRightString(400, y - 16, '%d CS' % l['qty_inv']); c.drawRightString(460, y - 16, '%d CS' % l['qty_pk'])
        y -= 24
    c.setFont('Helvetica-Bold', 9.5); c.drawRightString(400, y - 14, 'Total %d CS' % sum(l['qty_inv'] for l in LINES)); c.drawRightString(460, y - 14, '%d CS' % sum(l['qty_pk'] for l in LINES))
    c.setFont('Helvetica', 8.5)
    c.drawString(50, y - 40, 'Packed and checked by: ______________________      Pallets: 2      Pallet IDs: 00 0850022 3000418 77 / 00 0850022 3000419 74')
    hand(c, 160, y - 38, 'R. Peña', 11, 2, colors.HexColor('#222222'))
    # special instructions
    box(c, 50, y - 130, 512, 70, 'Special instructions')
    c.setFont('Helvetica', 9)
    c.drawString(58, y - 88, 'Keep refrigerated 34 °F. Deliver to Receiving Dock 3, appointment 05:30 Tue 11/10. Call (510) 555-0142 on arrival.')
    c.drawString(58, y - 101, 'Pallet labels carry GS1-128 barcodes with GTIN, pack date and lot. Report shortages within 24 hours.')
    # handwritten received quantities (Received column, rows 1 and 2)
    r1, r2 = top - 18 - 16, top - 42 - 16
    hand(c, 486, r1, str(LINES[0]['qty_pk']), 14); hand(c, 486, r2, str(LINES[1]['qty_pk']), 14)
    c.saveState(); c.setStrokeColor(INK); c.setLineWidth(1.2)
    if CFG['short']:
        c.ellipse(478, r2 - 6, 512, r2 + 15)
    p = c.beginPath(); p.moveTo(514, r1 + 4); p.lineTo(520, r1 - 1); p.lineTo(532, r1 + 12); c.drawPath(p)   # check mark
    if not CFG['short']:
        p = c.beginPath(); p.moveTo(514, r2 + 4); p.lineTo(520, r2 - 1); p.lineTo(532, r2 + 12); c.drawPath(p)
    c.restoreState()
    if CFG['short']:
        hand(c, 516, r2, '2 short', 10, 4)
    # receiving section, filled in by hand at the dock
    rb = 150
    box(c, 50, rb, 512, 120, 'Receiving (consignee use)')
    c.setFont('Helvetica', 9)
    c.drawString(58, rb + 90, 'Condition:')
    for x, lab in [(110, 'Good'), (170, 'Damaged'), (250, 'Short'), (310, 'Over')]:
        c.rect(x, rb + 88, 9, 9); c.drawString(x + 13, rb + 90, lab)
    c.drawString(58, rb + 64, 'Pulp temp (°F):'); c.line(126, rb + 62, 176, rb + 62)
    c.drawString(196, rb + 64, 'Received by:'); c.line(252, rb + 62, 380, rb + 62)
    c.drawString(396, rb + 64, 'Date:'); c.line(422, rb + 62, 552, rb + 62)
    c.drawString(58, rb + 38, 'Notes:'); c.line(88, rb + 36, 552, rb + 36)
    c.drawString(58, rb + 14, 'Receiver signature:'); c.line(140, rb + 12, 330, rb + 12)
    hand(c, 109, rb + 89, 'x', 13)
    if CFG['short']:
        hand(c, 249, rb + 89, 'x', 13)
    hand(c, 138, rb + 65, '35', 13); hand(c, 262, rb + 65, 'J. Ortiz', 13, 1); hand(c, 440, rb + 65, '11/10/26  05:50', 12, 1)
    hand(c, 92, rb + 39, CFG['ps_note'], 11, .5)
    signature(c, 160, rb + 16, 110, 7)
    c.setFont('Helvetica', 7); c.drawString(50, 132, 'Receiver signature acknowledges the quantities and condition noted above.   Form PS-200 rev 03/24')


# ---------- 3. bill of lading (paper, scanned) ----------
def bill_of_lading(c):
    W, H = letter
    c.setFont('Helvetica-Bold', 13); c.drawCentredString(W / 2, H - 50, 'STRAIGHT BILL OF LADING – SHORT FORM – ORIGINAL – NOT NEGOTIABLE')
    c.setFont('Helvetica', 8); c.drawString(40, H - 64, 'Date: 11/09/2026'); c.drawRightString(W - 40, H - 64, 'Page 1 of 1')
    L, R, Wd = 40, W / 2 + 4, W / 2 - 44
    box(c, L, H - 140, Wd, 68, 'Ship from'); box(c, R, H - 140, Wd, 68, 'Bill of lading number')
    c.setFont('Helvetica', 9)
    for j, l in enumerate([SUP['llc'], SUP['street'], SUP['city'], 'SID#: RCG-0931     FOB: [x]']):
        c.drawString(L + 6, H - 94 - j * 11, l)
    c.setFont('Courier-Bold', 18); c.drawString(R + 8, H - 104, '902334')
    bc = code128.Code128('902334', barHeight=22, barWidth=1.1); bc.drawOn(c, R + 120, H - 112)
    box(c, L, H - 212, Wd, 68, 'Ship to'); box(c, R, H - 212, Wd, 68, 'Carrier')
    c.setFont('Helvetica', 9)
    for j, l in enumerate([BUY['name'], BUY['dock'], BUY['street'], BUY['city'] + '     Location #: GVP-OAK']):
        c.drawString(L + 6, H - 166 - j * 11, l)
    for j, l in enumerate(['Carrier name: ' + CARRIER['name'], 'SCAC: %s     Pro #: %s' % (CARRIER['scac'], CARRIER['pro']),
                           'Trailer #: %s     Seal #: %s' % (CARRIER['trailer'], CARRIER['seal']), 'Reefer set point: 34 °F  Continuous']):
        c.drawString(R + 6, H - 166 - j * 11, l)
    box(c, L, H - 268, Wd, 52, 'Third party freight charges bill to'); box(c, R, H - 268, Wd, 52, 'Freight charge terms')
    c.drawString(L + 6, H - 238, BUY['name'] + ', Accounts Payable'); c.drawString(L + 6, H - 249, BUY['street'] + ', ' + BUY['city'])
    c.drawString(R + 6, H - 238, 'Prepaid [ ]     Collect [ ]     3rd Party [x]'); c.drawString(R + 6, H - 249, 'Customer order: PO-4486')
    # commodity table
    top = H - 290
    heads = [(L, 'Handling units', 70), (L + 70, 'Pkg qty', 50), (L + 120, 'Type', 40), (L + 160, 'Weight (lb)', 66), (L + 226, 'HM', 24),
             (L + 250, 'Commodity description', 228), (L + 478, 'NMFC #', 54)]
    for x, h, w in heads:
        box(c, x, top - 18, w, 18, fill=colors.HexColor('#E6E6E6')); c.setFont('Helvetica-Bold', 7.5); c.drawString(x + 3, top - 12, h)
    q0, q1 = LINES[0]['qty_pk'], LINES[1]['qty_pk']; w0, w1 = q0 * LINES[0]['lbs'], q1 * LINES[1]['lbs']
    rows = [('1 PLT', str(q0), 'CS', '{:,}'.format(w0), '', 'Fresh English cucumbers 12 ct – PO-4486', '049310'),
            ('1 PLT', str(q1), 'CS', '{:,}'.format(w1), '', 'Fresh slicer cucumbers 24 ct – PO-4486', '049310'),
            ('', '', '', '', '', '', ''), ('', '', '', '', '', '', '')]
    y = top - 18
    for r in rows:
        for (x, h, w), v in zip(heads, r):
            box(c, x, y - 18, w, 18); c.setFont('Helvetica', 8.5); c.drawString(x + 4, y - 12, v)
        y -= 18
    c.setFont('Helvetica-Bold', 8.5); c.drawString(L + 4, y - 14, 'Grand total:  2 PLT   %d CS   {:,} lb'.format(w0 + w1) % (q0 + q1))
    c.setFont('Helvetica', 6.8)
    t = c.beginText(L, y - 34); t.setLeading(8.2)
    for l in ['RECEIVED, subject to individually determined rates or contracts that have been agreed upon in writing between the carrier and shipper, if',
              'applicable, otherwise to the rates, classifications and rules established by the carrier and available to the shipper on request. Perishable –',
              'keep refrigerated at 34 °F. Shipper certifies the trailer was pre-cooled and in clean, sanitary condition at loading (FSMA sanitary transportation).']:
        t.textLine(l)
    c.drawText(t)
    # customer order information
    oy = y - 84
    oc = [(L, 'Customer order number', 150), (L + 150, '# Pkgs', 60), (L + 210, 'Weight', 70), (L + 280, 'Pallet / slip (circle one)', 120), (L + 400, 'Additional shipper info', 132)]
    c.setFont('Helvetica-Bold', 8); c.drawString(L, oy + 6, 'CUSTOMER ORDER INFORMATION')
    for x, h, w in oc:
        box(c, x, oy - 18, w, 18, fill=colors.HexColor('#E6E6E6')); c.setFont('Helvetica-Bold', 7.5); c.drawString(x + 3, oy - 12, h)
    for r in [('PO-4486  (English cucumbers)', str(q0), '{:,}'.format(w0), 'Y   /   N', 'Load L-11-0931'), ('PO-4486  (Slicer cucumbers)', str(q1), '{:,}'.format(w1), 'Y   /   N', 'Pallet 2 of 2'),
              ('Grand total', str(q0 + q1), '{:,}'.format(w0 + w1), '', '')]:
        oy -= 18
        for (x, h, w), v in zip(oc, r):
            box(c, x, oy - 18, w, 18); c.setFont('Helvetica-Bold' if r[0] == 'Grand total' else 'Helvetica', 8.5); c.drawString(x + 4, oy - 12, v)
    for k in (1, 2):
        c.saveState(); c.setStrokeColor(colors.HexColor('#222222')); c.ellipse(L + 302, oy - 12 + (3 - k) * 18 - 4, L + 318, oy - 12 + (3 - k) * 18 + 9); c.restoreState()
    box(c, L, oy - 92, W - 80, 60, 'Special instructions')
    c.setFont('Helvetica', 8.5)
    c.drawString(L + 6, oy - 58, 'Reefer continuous at 34 °F – do not cycle. Deliver Tue 11/10 05:30, Green Valley Produce Receiving Dock 3.')
    c.drawString(L + 6, oy - 70, 'Driver to remain with load until count is signed. Temperature recorder in rear of trailer, left side.')
    # signatures
    sy = 150
    for i, (title, sub) in enumerate([('Shipper signature / date', 'Loaded by shipper · counted by shipper'),
                                      ('Carrier signature / pickup date', 'Driver: received in apparent good order'),
                                      ('Consignee signature / date received', 'Received subject to count and inspection')]):
        x = L + i * 180
        box(c, x, sy - 70, 172, 92, title)
        c.setFont('Helvetica', 6.8); c.drawString(x + 4, sy - 64, sub)
    signature(c, L + 14, sy - 10, 90, 3); hand(c, L + 110, sy - 34, '11/9/26', 11)
    signature(c, L + 194, sy - 6, 80, 11); hand(c, L + 194, sy - 34, 'M. Salazar  11/9/26  18:40', 10)
    signature(c, L + 374, sy - 8, 70, 7); hand(c, L + 374, sy - 34, 'J. Ortiz  11/10/26  05:52', 10, 1)
    hand(c, L + 374, sy - 50, CFG['bol_note'], 9.5, 1)
    c.setFont('Helvetica', 7); c.drawString(L, 60, 'Emergency contact: ' + SUP['phone'] + '   ·   This bill of lading is not negotiable.')


# ---------- scanning effect ----------
def draw_pdf(fn):
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=letter); fn(c); c.showPage(); c.save()
    return buf.getvalue()


def scanned(pdf_bytes, path, angle, seed):
    rnd = np.random.default_rng(seed)
    page = fitz.open(stream=pdf_bytes, filetype='pdf')[0]
    pix = page.get_pixmap(dpi=200)
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    img = img.filter(ImageFilter.GaussianBlur(.6))
    img = img.rotate(angle, resample=Image.BICUBIC, expand=False, fillcolor=(250, 250, 248))
    a = np.asarray(img).astype(np.float32)
    h, w = a.shape[:2]
    a = a * np.array([0.985, 0.98, 0.955])                              # slightly warm paper
    a += rnd.normal(0, 5, a.shape[:2])[..., None]                        # scanner noise
    shade = np.linspace(1.0, 0.95, w)[None, :, None] * np.linspace(0.98, 1.0, h)[:, None, None]
    a *= shade                                                            # uneven lid lighting
    a[:, :int(w * 0.012)] *= 0.82                                         # shadow at the edge
    out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
    out = ImageEnhance.Contrast(out).enhance(1.08)
    jpg = io.BytesIO(); out.save(jpg, 'JPEG', quality=72); jpg.seek(0)
    Image.open(jpg).save(path, 'PDF', resolution=200.0)


# ---------- 4. pallet labels, photographed ----------
def label_page(l, smudged):
    buf = io.BytesIO(); W, H = 4 * inch, 6 * inch
    c = canvas.Canvas(buf, pagesize=(W, H))
    c.setFillColor(colors.white); c.rect(0, 0, W, H, stroke=0, fill=1); c.setFillColor(colors.black)
    c.setLineWidth(1.2); c.rect(6, 6, W - 12, H - 12)
    logo(c, 14, H - 50, .9)
    c.setFont('Helvetica-Bold', 13); c.drawString(54, H - 30, SUP['name'].upper())
    c.setFont('Helvetica', 7.5); c.drawString(54, H - 41, 'Packed by %s packhouse · %s' % (SUP['name'], SUP['city']))
    c.line(6, H - 56, W - 6, H - 56)
    c.setFont('DIN', 26); c.drawString(14, H - 86, l['product'])
    c.setFont('Helvetica-Bold', 11); c.drawString(14, H - 102, '%s · %d CS · Product of USA' % (l['count'], l['qty_pk']))
    c.line(6, H - 112, W - 6, H - 112)
    c.setFont('Helvetica', 8); c.drawString(14, H - 126, 'GTIN'); c.drawString(150, H - 126, 'PACK DATE')
    c.setFont('Helvetica-Bold', 12); c.drawString(14, H - 140, '(01) ' + l['gtin']); c.drawString(150, H - 140, 'NOV 09 2026')
    c.setFont('Helvetica', 8); c.drawString(14, H - 158, 'LOT / BATCH')
    c.setFont('Helvetica-Bold', 24); c.drawString(14, H - 184, l['lot'])
    c.line(6, H - 196, W - 6, H - 196)
    data = '01%s13261109' % l['gtin']
    bc = code128.Code128(data, barHeight=52, barWidth=.95); bc.drawOn(c, (W - bc.width) / 2, H - 262)
    c.setFont('Helvetica', 8.5); c.drawCentredString(W / 2, H - 274, '(01)%s(13)261109' % l['gtin'])
    bc2 = code128.Code128('10' + l['lot'], barHeight=46, barWidth=.95); bc2.drawOn(c, (W - bc2.width) / 2, H - 336)
    c.drawCentredString(W / 2, H - 348, '(10)' + l['lot'])
    c.line(6, 62, W - 6, 62)
    c.setFont('Helvetica', 7.5); c.drawString(14, 48, 'Keep refrigerated 34 °F · Ship to: %s, %s' % (BUY['name'], BUY['city'].split(',')[0]))
    c.drawString(14, 36, 'PO-4486 · Load L-11-0931 · Pallet %s of 2' % ('1' if not smudged else '2'))
    c.setFont('Helvetica-Bold', 9); c.drawString(14, 20, 'SSCC (00) 0 0850022 30004%s' % ('18 77' if not smudged else '19 74'))
    c.showPage(); c.save()
    pix = fitz.open(stream=buf.getvalue(), filetype='pdf')[0].get_pixmap(dpi=220)
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples).convert('RGBA')
    if smudged:  # wet, rubbed patch over the lot code and the lot barcode
        sx, sy = img.size
        k = 220 / 72.0                                            # points -> pixels
        mask = Image.new('L', img.size, 0); d = ImageDraw.Draw(mask)
        rnd = random.Random(9)
        for (x0, x1, y0, y1, n) in [(150, sx - 30, 158 * k, 190 * k, 22), (30, sx - 30, 284 * k, 356 * k, 30)]:
            d.rounded_rectangle((x0, y0, x1, y1), radius=40, fill=255)   # solid core: nothing readable underneath
            for _ in range(n):
                cx, cy = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
                r = rnd.uniform(.05, .11) * sx
                d.ellipse((cx - r, cy - r * .55, cx + r, cy + r * .55), fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(8))
        smear = img.filter(ImageFilter.GaussianBlur(16))
        smear = Image.blend(smear, Image.new('RGBA', img.size, (222, 210, 186, 255)), .6)   # washed-out ink, damp paper
        img = Image.composite(smear, img, mask)
        stain = Image.new('RGBA', img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(stain)
        for _ in range(18):
            cx, cy = rnd.uniform(.1, .95) * sx, rnd.uniform(140 * k, 360 * k)
            r = rnd.uniform(.05, .12) * sx
            d.ellipse((cx - r, cy - r * .7, cx + r, cy + r * .7), fill=(140, 110, 60, rnd.randint(20, 50)))
        img = Image.alpha_composite(img, stain.filter(ImageFilter.GaussianBlur(16)))
        # a few surviving ink streaks so it looks rubbed, not erased
        d = ImageDraw.Draw(img)
        for _ in range(9):
            x = rnd.uniform(.35, .9) * sx; y = rnd.uniform(160 * k, 186 * k)
            d.line((x, y, x + rnd.uniform(10, 40), y + rnd.uniform(-3, 3)), fill=(70, 66, 60, 150), width=rnd.randint(3, 7))
    return img


def background(w, h):
    """Corrugated cardboard with stretch wrap highlights."""
    a = np.zeros((h, w, 3), np.float32)
    a[:] = (176, 140, 96)
    a += np.random.normal(0, 7, (h, w))[..., None]
    a += (np.sin(np.arange(w) / 9.0) * 5)[None, :, None]                 # corrugation ribs
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    wrap = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(wrap)
    for i in range(7):
        y = random.randint(0, h); d.line((0, y, w, y + random.randint(-200, 200)), fill=(255, 255, 255, 40), width=random.randint(20, 70))
    wrap = wrap.filter(ImageFilter.GaussianBlur(25))
    return Image.alpha_composite(img.convert('RGBA'), wrap)


def perspective(img, pts):
    """Warp img so its corners land on pts (tl, tr, br, bl) in a canvas of the same bounding size."""
    w, h = img.size
    src = [(0, 0), (w, 0), (w, h), (0, h)]
    A, B = [], []
    for (x, y), (u, v) in zip(pts, src):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.append(u)
        A.append([0, 0, 0, x, y, 1, -v * x, -v * y]); B.append(v)
    coeffs = np.linalg.solve(np.array(A, float), np.array(B, float))
    W = int(max(p[0] for p in pts)) + 1; H = int(max(p[1] for p in pts)) + 1
    return img.transform((W, H), Image.PERSPECTIVE, tuple(coeffs), Image.BICUBIC)


def label_photo(path):
    W, H = 3024, 2268  # phone camera, landscape
    photo = background(W, H)
    for i, (l, smudged) in enumerate([(LINES[0], False), (LINES[1], CFG['smudged'])]):
        lab = label_page(l, smudged)
        lw, lh = lab.size
        s = 1.55
        x0 = 230 + i * 1430; y0 = 160 + i * 40
        pts = [(x0 + 30, y0 + 10), (x0 + lw * s * .9, y0 + 50), (x0 + lw * s * .92, y0 + lh * s * .93), (x0, y0 + lh * s * .96)]
        warped = perspective(lab, pts)
        shadow = Image.new('RGBA', warped.size, (0, 0, 0, 0))
        shadow.paste((0, 0, 0, 110), mask=warped.split()[3])
        shadow = shadow.filter(ImageFilter.GaussianBlur(18))
        photo.alpha_composite(shadow, (14, 22)); photo.alpha_composite(warped, (0, 0))
    a = np.asarray(photo.convert('RGB')).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    light = 1.08 - 0.28 * (((xx - W * .35) / W) ** 2 + ((yy - H * .3) / H) ** 2)  # flash hot spot + vignette
    a *= light[..., None]
    a += np.random.normal(0, 4, (H, W))[..., None]
    img = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.9))
    img = img.rotate(-1.4, resample=Image.BICUBIC, fillcolor=(120, 95, 65))
    img.save(path, 'JPEG', quality=86)
    img.save(path[:-4] + '.pdf', 'PDF', resolution=300.0)  # the same photo as a PDF


if __name__ == '__main__':
    invoice(os.path.join(OUT, 'Invoice_RC-55102.pdf'))
    scanned(draw_pdf(packing_slip), os.path.join(OUT, 'PackingSlip_PO-4486.pdf'), angle=0.7, seed=1)
    scanned(draw_pdf(bill_of_lading), os.path.join(OUT, 'BOL_902334.pdf'), angle=-0.5, seed=2)
    label_photo(os.path.join(OUT, 'PalletLabels_cucumbers.jpg'))
    for f in sorted(os.listdir(OUT)):
        print('%-30s %6d KB' % (f, os.path.getsize(os.path.join(OUT, f)) // 1024))
