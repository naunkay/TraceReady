"""Evaluation 3 – AI reading accuracy: builds the test set and its answer key.

    python3 evidence/tests/ai_accuracy/build_test_set.py

Writes evidence/tests/ai_accuracy/sets/<ID>/ (the files Claude will read) and sets/<ID>/key.json (the answer).
The answer key is written here, BEFORE any AI run, from what is printed or handwritten on each document:
  - generated documents: the key is the data the documents were drawn from (what a careful person would read);
  - story and dirty-data packets: the key comes from data/expected/ and the packet answer key;
  - real documents (handwritten photo, Kousouris scan): the key was typed by hand from the images
    (one reader; a second team member should check it, see the report).

Tiers (36 sets):
  A clean printed (5)  B planted problems (10)  C phone photos (10)  D handwritten (8)  E real scan (1)  F wrong paperwork (2)
Everything generated here is fictional (companies, addresses, phones, lots). Needs reportlab, pymupdf, pillow, numpy.
"""
import copy, io, json, os, random, shutil, sys

import numpy as np
import pymupdf as fitz
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
from reportlab.graphics.barcode import code128
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
SETS = os.path.join(HERE, 'sets')
FONTS = '/System/Library/Fonts/Supplemental/'
for name, f, idx in [('Narrow', 'Arial Narrow.ttf', 0), ('NarrowB', 'Arial Narrow Bold.ttf', 0), ('DIN', 'DIN Condensed Bold.ttf', 0),
                     ('H_bradley', 'Bradley Hand Bold.ttf', 0), ('H_comic', 'Comic Sans MS.ttf', 0), ('H_chalkduster', 'Chalkduster.ttf', 0),
                     ('H_noteworthy', '/System/Library/Fonts/Noteworthy.ttc', 0), ('H_marker', '/System/Library/Fonts/MarkerFelt.ttc', 0),
                     ('H_chalkboard', 'Chalkboard.ttc', 0), ('H_savoye', 'Savoye LET.ttc', 0)]:
    pdfmetrics.registerFont(TTFont(name, f if f.startswith('/') else FONTS + f, subfontIndex=idx))

BUY = {'name': 'Green Valley Produce', 'street': '1200 Harbor Rd', 'city': 'Oakland, CA 94607', 'phone': '(510) 555-0142'}
INK = colors.HexColor('#1D3C8F')

# ---------- fictional shipments (the truth the documents are drawn from) ----------
def L(product, pack, lot, qty_inv, qty_pk=None, gtin='', price=20.0):
    return {'product': product, 'pack': pack, 'lot': lot, 'qty_inv': qty_inv, 'qty_pk': qty_inv if qty_pk is None else qty_pk, 'gtin': gtin, 'price': price}

SHIP = {
    'S1': {'sup': 'Sunridge Farms', 'street': '2100 Abbott St', 'city': 'Salinas, CA 93901', 'phone': '(831) 555-0123', 'inv': 'SR-20931', 'po': 'PO-4512',
           'date': '2026-11-08', 'bol': '771204', 'lines': [L('Romaine hearts', '3 ct x 12', 'SR-ROM-1108-B04', 40, gtin='10850011200017', price=24.5),
                                                            L('Green leaf lettuce', '24 ct', 'SR-GLF-1108-B02', 25, gtin='10850011200024', price=19.0)]},
    'S2': {'sup': 'Valle Fresco Farms', 'street': '415 Orchard Ave', 'city': 'Fresno, CA 93706', 'phone': '(559) 555-0161', 'inv': 'VF-8812', 'po': 'PO-4519',
           'date': '2026-11-07', 'bol': '558310', 'lines': [L('Red bell peppers', '11 lb', 'VF-RBP-1107-03', 30, gtin='10850033400019', price=28.0),
                                                            L('Jalapeño peppers', '10 lb', 'VF-JAL-1107-01', 20, gtin='10850033400026', price=17.5),
                                                            L('Roma tomatoes', '25 lb', 'VF-ROM-1107-05', 36, gtin='10850033400033', price=22.0)]},
    'S3': {'sup': 'Coastal Herb Co.', 'street': '72 Mesa Rd', 'city': 'Oxnard, CA 93030', 'phone': '(805) 555-0119', 'inv': 'CH-3307', 'po': 'PO-4523',
           'date': '2026-11-09', 'bol': '330918', 'lines': [L('Cilantro', '30 bunch', 'CH-CIL-1109-02', 15, gtin='10850044500118', price=21.0),
                                                            L('Italian parsley', '30 bunch', 'CH-PAR-1109-01', 12, gtin='10850044500125', price=20.0)]},
    'S4': {'sup': 'Mesa Verde Tomato Co.', 'street': '19 Gila Ridge Rd', 'city': 'Yuma, AZ 85364', 'phone': '(928) 555-0148', 'inv': 'MV-11406', 'po': 'PO-4527',
           'date': '2026-11-06', 'bol': '640277', 'lines': [L('Grape tomatoes', '12 x 1 pt', 'MV-GRP-1106-11', 50, gtin='10850066700012', price=18.0),
                                                            L('Tomatoes on the vine', '11 lb', 'MV-TOV-1106-04', 28, gtin='10850066700029', price=23.0)]},
    'S5': {'sup': 'Pine Hollow Greens', 'street': '3380 Freedom Blvd', 'city': 'Watsonville, CA 95076', 'phone': '(831) 555-0187', 'inv': 'PHG-5521', 'po': 'PO-4530',
           'date': '2026-11-10', 'bol': '902771', 'lines': [L('Baby spinach', '2.5 lb', 'PH-SPN-1110-09', 18, gtin='10850055600017', price=26.0),
                                                            L('Spring mix', '3 lb', 'PH-SPM-1110-12', 22, gtin='10850055600024', price=27.5),
                                                            L('Curly kale', '24 bunch', 'PH-KAL-1110-03', 10, gtin='10850055600031', price=19.5)]},
    'S6': {'sup': 'Delta Sun Melons', 'street': '1450 W Nees Ave', 'city': 'Firebaugh, CA 93622', 'phone': '(559) 555-0133', 'inv': 'DSM-0471', 'po': 'PO-4534',
           'date': '2026-11-05', 'bol': '117605', 'lines': [L('Cantaloupe', '9 ct', 'DS-CAN-1105-21', 45, gtin='10850077800015', price=16.0),
                                                            L('Honeydew melon', '6 ct', 'DS-HON-1105-08', 24, gtin='10850077800022', price=17.0)]},
    'S7': {'sup': 'Rio Claro Growers', 'street': '88 Calle Mercado', 'city': 'Nogales, AZ 85621', 'phone': '(520) 555-0177', 'inv': 'RC-55140', 'po': 'PO-4538',
           'date': '2026-11-08', 'bol': '902391', 'lines': [L('Mini cucumbers', '6 x 1 lb', 'RC-MIN-1108-04', 32, gtin='10850022300056', price=21.0),
                                                            L('Zucchini squash', '20 lb', 'RC-ZUC-1108-02', 26, gtin='10850022300063', price=15.5)]},
    'S8': {'sup': 'Sierra Fresh Sprouts', 'street': '600 Kansas Ave', 'city': 'Modesto, CA 95351', 'phone': '(209) 555-0109', 'inv': 'SFS-2218', 'po': 'PO-4541',
           'date': '2026-11-11', 'bol': '205516', 'lines': [L('Alfalfa sprouts', '4 oz x 12', 'SF-ALF-1111-01', 16, gtin='10850088900018', price=14.0),
                                                            L('Mung bean sprouts', '10 lb', 'SF-MNG-1111-06', 14, gtin='10850088900025', price=12.5)]},
    'S9': {'sup': 'Lakeview Organics', 'street': '27 Shoreline Dr', 'city': 'Lakeport, CA 95453', 'phone': '(707) 555-0152', 'inv': 'LVO-1080', 'po': 'PO-4545',
           'date': '2026-11-08', 'bol': '480120', 'lines': [L('Celery', '30 ct', 'LO-CEL-1108-0B', 30, gtin='10850099100013', price=22.5),
                                                            L('Carrots', '25 lb', 'LO-CAR-1108-8S', 20, gtin='10850099100020', price=18.5)]},
    'S10': {'sup': 'Valle Fresco Farms', 'street': '415 Orchard Ave', 'city': 'Fresno, CA 93706', 'phone': '(559) 555-0161', 'inv': 'VF-8840', 'po': 'PO-4549',
            'date': '2026-11-10', 'bol': '558377', 'lines': [L('Green bell peppers', '11 lb', 'VF-GBP-1110-02', 24, price=24.0), L('Serrano peppers', '10 lb', 'VF-SER-1110-04', 12, price=19.0),
                                                             L('Roma tomatoes', '25 lb', 'VF-ROM-1110-06', 40, price=22.0), L('Tomatillos', '25 lb', 'VF-TOM-1110-01', 15, price=25.0),
                                                             L('Yellow squash', '20 lb', 'VF-YSQ-1110-03', 18, price=16.0)]},
}


def mdy(d):
    return '%s/%s/%s' % (d[5:7], d[8:10], d[:4])


# ---------- drawing: printed invoice, packing slip, pallet label ----------
def draw_invoice(c, s, hide_lot=()):
    W, H = letter
    c.setFont('Helvetica-Bold', 18); c.setFillColor(colors.HexColor('#2F5D3A')); c.drawString(54, H - 66, s['sup'].upper())
    c.setFont('Helvetica', 8.5); c.setFillColor(colors.HexColor('#444444'))
    c.drawString(54, H - 80, '%s · %s · %s' % (s['street'], s['city'], s['phone']))
    c.setFillColor(colors.black); c.setFont('Helvetica-Bold', 22); c.drawRightString(W - 54, H - 66, 'INVOICE')
    y = H - 88
    for k, v in [('Invoice #', s['inv']), ('Invoice date', mdy(s['date'])), ('Customer PO', s['po']), ('Ship date', mdy(s['date'])), ('Terms', 'Net 21')]:
        c.setFont('Helvetica', 8.5); c.drawRightString(W - 130, y, k); c.setFont('Helvetica-Bold', 9); c.drawRightString(W - 54, y, v); y -= 12
    c.setFont('Helvetica-Bold', 8.5); c.drawString(54, H - 130, 'BILL TO / SHIP TO')
    c.setFont('Helvetica', 9.5)
    for j, l in enumerate([BUY['name'], BUY['street'], BUY['city'], BUY['phone']]):
        c.drawString(54, H - 144 - j * 12, l)
    c.setFont('Helvetica', 8.5); c.drawString(54, H - 206, 'Ship via: Coastline Reefer Lines   ·   BOL %s   ·   FOB %s' % (s['bol'], s['city'].split(',')[0]))
    ty = H - 232
    c.setFillColor(colors.HexColor('#2F5D3A')); c.rect(54, ty - 4, W - 108, 18, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont('Helvetica-Bold', 8.5)
    for x, n in [(60, 'Description'), (240, 'Pack'), (320, 'Lot #'), (470, 'Unit')]:
        c.drawString(x, ty + 2, n)
    for x, n in [(462, 'Qty'), (520, 'Price'), (W - 60, 'Amount')]:
        c.drawRightString(x, ty + 2, n)
    c.setFillColor(colors.black); ty -= 22; total = 0
    for i, l in enumerate(s['lines']):
        amt = l['qty_inv'] * l['price']; total += amt
        c.setFont('Helvetica', 9)
        c.drawString(60, ty, l['product']); c.drawString(240, ty, l['pack']); c.drawString(320, ty, '' if i in hide_lot else l['lot'])
        c.drawRightString(462, ty, str(l['qty_inv'])); c.drawString(470, ty, 'CS'); c.drawRightString(520, ty, '%.2f' % l['price']); c.drawRightString(W - 60, ty, '{:,.2f}'.format(amt))
        ty -= 20
    c.line(54, ty + 6, W - 54, ty + 6)
    c.setFont('Helvetica-Bold', 10); c.drawRightString(500, ty - 12, 'Total due (USD)'); c.drawRightString(W - 60, ty - 12, '{:,.2f}'.format(total))
    c.setFont('Helvetica', 6.8); c.setFillColor(colors.HexColor('#555555'))
    c.drawString(54, 90, 'Perishable agricultural commodities sold subject to the statutory trust of section 5(c) of PACA (7 U.S.C. 499e(c)).')
    c.drawString(54, 80, 'Fictional document generated for TraceReady testing.')


def draw_packing_slip(c, s, show_lot=True, hide_lot=()):
    W, H = letter
    c.setFont('Helvetica-Bold', 14); c.drawString(50, H - 64, s['sup'].upper())
    c.setFont('Helvetica', 8); c.drawString(50, H - 76, '%s, %s · %s' % (s['street'], s['city'], s['phone']))
    c.setFont('Helvetica-Bold', 19); c.drawRightString(W - 50, H - 64, 'PACKING SLIP')
    c.setFont('Helvetica', 9)
    for j, (k, v) in enumerate([('Order / PO', s['po']), ('Ship date', mdy(s['date'])), ('Invoice', s['inv'])]):
        c.drawRightString(W - 120, H - 86 - j * 12, k + ':'); c.setFont('Helvetica-Bold', 9); c.drawRightString(W - 50, H - 86 - j * 12, v); c.setFont('Helvetica', 9)
    c.drawString(50, H - 140, 'Ship to: %s, %s, %s' % (BUY['name'], BUY['street'], BUY['city']))
    top = H - 170; cols = [50, 250, 380, 450, 562]
    c.setFillColor(colors.HexColor('#E6E6E6')); c.rect(50, top - 18, 512, 18, stroke=0, fill=1); c.setFillColor(colors.black)
    c.setFont('Helvetica-Bold', 9)
    for i, h in enumerate(['Description', 'Lot' if show_lot else '', 'Ordered', 'Shipped']):
        c.drawString(cols[i] + 4, top - 12, h)
    y = top - 18
    for i, l in enumerate(s['lines']):
        c.rect(50, y - 22, 512, 22)
        c.setFont('Helvetica', 9.5); c.drawString(54, y - 15, '%s, %s' % (l['product'], l['pack']))
        if show_lot and i not in hide_lot:
            c.drawString(254, y - 15, l['lot'])
        c.drawRightString(440, y - 15, '%d CS' % l['qty_inv']); c.drawRightString(530, y - 15, '%d CS' % l['qty_pk'])
        y -= 22
    c.setFont('Helvetica', 8.5); c.drawString(50, y - 30, 'Received by: ____________________   Date: __________   Temp (°F): ______')
    c.setFont('Helvetica', 6.8); c.drawString(50, 80, 'Fictional document generated for TraceReady testing.')


def label_img(s, l, smudge=0.0, seed=1):
    """A 4x6 pallet label as an image. smudge: 0 none, 0.5 partial (some lot characters survive), 1 fully unreadable."""
    buf = io.BytesIO(); W, H = 4 * inch, 6 * inch
    c = canvas.Canvas(buf, pagesize=(W, H))
    c.setFillColor(colors.white); c.rect(0, 0, W, H, stroke=0, fill=1); c.setFillColor(colors.black)
    c.rect(6, 6, W - 12, H - 12)
    c.setFont('Helvetica-Bold', 12); c.drawString(14, H - 28, s['sup'].upper())
    c.setFont('Helvetica', 7.5); c.drawString(14, H - 40, '%s · %s' % (s['street'], s['city']))
    c.line(6, H - 50, W - 6, H - 50)
    c.setFont('DIN', 22); c.drawString(14, H - 78, l['product'].upper()[:22])
    c.setFont('Helvetica-Bold', 10); c.drawString(14, H - 94, '%s · %d CS' % (l['pack'], l['qty_pk']))
    c.setFont('Helvetica', 8); c.drawString(14, H - 116, 'GTIN'); c.drawString(160, H - 116, 'PACK DATE')
    c.setFont('Helvetica-Bold', 11); c.drawString(14, H - 130, '(01) ' + (l['gtin'] or '—')); c.drawString(160, H - 130, s['date'])
    c.setFont('Helvetica', 8); c.drawString(14, H - 150, 'LOT / BATCH')
    c.setFont('Helvetica-Bold', 22); c.drawString(14, H - 176, l['lot'])
    bc = code128.Code128('10' + l['lot'], barHeight=46, barWidth=.9); bc.drawOn(c, (W - bc.width) / 2, H - 250)
    c.setFont('Helvetica', 8); c.drawCentredString(W / 2, H - 262, '(10)' + l['lot'])
    c.drawString(14, 30, 'Ship to: %s · %s' % (BUY['name'], s['po']))
    c.showPage(); c.save()
    pix = fitz.open(stream=buf.getvalue(), filetype='pdf')[0].get_pixmap(dpi=200)
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples)
    if smudge:
        k = 200 / 72.0; sx = img.size[0]
        rnd = random.Random(seed)
        mask = Image.new('L', img.size, 0); d = ImageDraw.Draw(mask)
        # the lot text (y 150..180 pt), its barcode and the human-readable line under it
        x_start = 14 * k + (0.45 if smudge < 1 else 0.0) * (sx - 28 * k)    # partial: the first part of the lot survives
        for (x0, y0, x1, y1) in [(x_start, 152 * k, sx - 10, 182 * k), (20, 186 * k, sx - 20, 268 * k)]:
            d.rounded_rectangle((x0, y0, x1, y1), radius=30, fill=255)
            for _ in range(14):
                cx, cy = rnd.uniform(x0, x1), rnd.uniform(y0, y1); r = rnd.uniform(.04, .09) * sx
                d.ellipse((cx - r, cy - r * .5, cx + r, cy + r * .5), fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(6))
        smear = Image.blend(img.filter(ImageFilter.GaussianBlur(18)), Image.new('RGB', img.size, (222, 210, 186)), .62)
        img = Image.composite(smear, img, mask)
    return img


# ---------- handwritten invoice form ----------
def draw_hand_invoice(c, s, font, seed):
    rnd = random.Random(seed)
    W, H = letter
    def hw(x, y, text, size=13):
        c.saveState(); c.setFillColor(INK); c.translate(x + rnd.uniform(-2, 2), y + rnd.uniform(-1.5, 1.5)); c.rotate(rnd.uniform(-1.6, 1.6))
        c.setFont(font, size); c.drawString(0, 0, text); c.restoreState()
    c.setFillColor(colors.HexColor('#FBF3C8')); c.rect(30, 40, W - 60, H - 80, stroke=0, fill=1); c.setFillColor(colors.black)
    c.setFillColor(colors.HexColor('#1F2D5C')); c.rect(50, H - 92, 150, 26, stroke=0, fill=1)
    c.setFillColor(colors.white); c.setFont('Helvetica-Bold', 16); c.drawString(58, H - 84, 'INVOICE'); c.setFillColor(colors.black)
    c.setFont('Helvetica', 7); c.drawString(52, H - 102, 'DATE'); hw(80, H - 104, mdy(s['date']), 12)
    c.setFillColor(colors.HexColor('#A51C1C')); c.setFont('Helvetica', 18); c.drawRightString(W - 60, H - 84, s['inv']); c.setFillColor(colors.black)
    for (x, y, w, h, lab, val) in [(50, H - 150, 250, 36, 'SOLD BY', '%s, %s' % (s['sup'], s['city'])), (310, H - 150, 252, 36, 'BILL TO', BUY['name'] + ', Oakland CA'),
                                   (50, H - 192, 170, 34, "CUSTOMER'S ORDER NO.", s['po']), (225, H - 192, 150, 34, 'SHIP DATE', mdy(s['date'])), (380, H - 192, 182, 34, 'BOL NO.', s['bol'])]:
        c.setLineWidth(.7); c.rect(x, y, w, h); c.setFont('Helvetica', 6.5); c.drawString(x + 3, y + h - 8, lab)
        hw(x + 8, y + 7, val, 12 if len(val) < 30 else 10)
    top = H - 210
    heads = [(50, 'QTY', 50), (100, 'DESCRIPTION', 230), (330, 'LOT CODE', 140), (470, 'PRICE', 92)]
    for x, n, w in heads:
        c.rect(x, top - 16, w, 16); c.setFont('Helvetica-Bold', 7); c.drawString(x + 3, top - 11, n)
    y = top - 16
    for r in range(12):
        for x, n, w in heads:
            c.rect(x, y - 22, w, 22)
        if r < len(s['lines']):
            l = s['lines'][r]
            hw(62, y - 16, str(l['qty_inv'])); hw(104, y - 16, '%s %s' % (l['product'], l['pack']), 12)
            hw(334, y - 16, l['lot'], 12); hw(478, y - 16, '%.2f' % l['price'], 12)
        y -= 22
    c.setFont('Helvetica-Bold', 8); c.drawCentredString(W / 2, 54, 'KEEP THIS SLIP FOR REFERENCE  ·  fictional test document')


# ---------- rendering: clean, scanned, phone photo ----------
def pdf_bytes(fn, *a, **k):
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=letter); fn(c, *a, **k); c.showPage(); c.save(); return buf.getvalue()


def page_img(pdf, dpi=170):
    pix = fitz.open(stream=pdf, filetype='pdf')[0].get_pixmap(dpi=dpi)
    return Image.frombytes('RGB', (pix.width, pix.height), pix.samples)


def save_scan(pdf, path, seed, angle=0.6):
    rnd = np.random.default_rng(seed)
    img = page_img(pdf, 200).filter(ImageFilter.GaussianBlur(.6)).rotate(angle, resample=Image.BICUBIC, fillcolor=(250, 250, 248))
    a = np.asarray(img).astype(np.float32) * np.array([0.985, 0.98, 0.955]); a += rnd.normal(0, 5, a.shape[:2])[..., None]
    out = ImageEnhance.Contrast(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))).enhance(1.08)
    jpg = io.BytesIO(); out.save(jpg, 'JPEG', quality=72); jpg.seek(0); Image.open(jpg).save(path, 'PDF', resolution=200.0)


def perspective(img, pts, size):
    w, h = img.size; src = [(0, 0), (w, 0), (w, h), (0, h)]; A, B = [], []
    for (x, y), (u, v) in zip(pts, src):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.append(u); A.append([0, 0, 0, x, y, 1, -v * x, -v * y]); B.append(v)
    co = np.linalg.solve(np.array(A, float), np.array(B, float))
    return img.convert('RGBA').transform(size, Image.PERSPECTIVE, tuple(co), Image.BICUBIC)


def save_photo(img, path, seed, poor=False):
    """A phone photo of a page lying on a desk. poor: dim light, blur, glare in a corner, low resolution."""
    rnd = random.Random(seed); np.random.seed(seed)
    W, H = (2400, 1800) if img.size[0] > img.size[1] else (1800, 2400)
    desk = np.zeros((H, W, 3), np.float32); desk[:] = (150, 118, 84) if seed % 2 else (96, 98, 104)
    desk += (np.sin(np.arange(W) / rnd.uniform(14, 30)) * 6)[None, :, None] + np.random.normal(0, 6, (H, W))[..., None]
    photo = Image.fromarray(np.clip(desk, 0, 255).astype(np.uint8)).convert('RGBA')
    pw, ph = img.size; s = min((W * .84) / pw, (H * .9) / ph); ow, oh = pw * s, ph * s
    x0, y0 = (W - ow) / 2, (H - oh) / 2; j = lambda: rnd.uniform(-1, 1) * (70 if poor else 35)
    pts = [(x0 + j(), y0 + j()), (x0 + ow + j(), y0 + j()), (x0 + ow + j(), y0 + oh + j()), (x0 + j(), y0 + oh + j())]
    page = perspective(img, pts, (W, H))
    shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); shadow.paste((0, 0, 0, 120), mask=page.split()[3])
    photo.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(20)), (0, 0)); photo.alpha_composite(page)
    a = np.asarray(photo.convert('RGB')).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    cx, cy = rnd.uniform(.25, .75) * W, rnd.uniform(.2, .6) * H
    a *= (1.06 - 0.32 * (((xx - cx) / W) ** 2 + ((yy - cy) / H) ** 2))[..., None]
    if poor:
        a *= 0.66                                                               # dim kitchen-light photo
        gx, gy = (W * .82, H * .1)                                              # glare in the top-right corner, away from the line items
        a += (150 * np.exp(-(((xx - gx) / (W * .09)) ** 2 + ((yy - gy) / (H * .06)) ** 2)))[..., None]
    a += np.random.normal(0, 7 if poor else 4, (H, W))[..., None]
    out = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.6 if poor else .8))
    if poor:
        out = out.resize((W * 2 // 3, H * 2 // 3), Image.BILINEAR)
    out.save(path, 'JPEG', quality=48 if poor else 85)


# ---------- the answer key ----------
def key_line(l, lot_status='readable', with_pk=True, partial=''):
    return {'product': l['product'], 'lot': l['lot'] if lot_status == 'readable' else '', 'lot_status': lot_status, 'true_lot': l['lot'],
            'partial_visible': partial, 'qty_invoice': l['qty_inv'], 'qty_packing_slip': l['qty_pk'] if with_pk else None}


def write_set(sid, tier, condition, s, files, lines, header=None, note='', expect_lines=True):
    k = {'id': sid, 'tier': tier, 'condition': condition, 'files': files, 'note': note, 'expect_lines': expect_lines,
         'header': header if header is not None else {'supplier': s['sup'], 'po': s['po'], 'invoice': s['inv'], 'ship_date': s['date'], 'bol': s['bol']},
         'lines': lines}
    with open(os.path.join(SETS, sid, 'key.json'), 'w', encoding='utf-8') as f:
        json.dump(k, f, indent=2, ensure_ascii=False)


def gen(sid, tier, condition, skey, docs=('inv', 'pk'), hide_lot=(), pk_lot=True, smudge=None, qty_pk=None, hand_font=None, note=''):
    s = copy.deepcopy(SHIP[skey]); d = os.path.join(SETS, sid); os.makedirs(d, exist_ok=True)
    if qty_pk:
        for i, q in qty_pk.items():
            s['lines'][i]['qty_pk'] = q
    seed = sum(map(ord, sid)); files = {}
    if hand_font:
        pdf = pdf_bytes(draw_hand_invoice, s, hand_font, seed)
        save_photo(page_img(pdf, 160), os.path.join(d, 'invoice_photo.jpg'), seed); files['invoice_photo.jpg'] = 'inv'
        docs = ()
    for kind in docs:
        if kind == 'lbl':
            for i, l in enumerate(s['lines']):
                sm = (smudge or {}).get(i, 0)
                img = label_img(s, l, sm, seed + i)
                fn = 'label_%d.jpg' % (i + 1)
                save_photo(img, os.path.join(d, fn), seed + 10 + i) if condition.startswith('photo') or sm else img.save(os.path.join(d, fn), 'JPEG', quality=88)
                files[fn] = 'lbl'
            continue
        pdf = pdf_bytes(draw_invoice, s, hide_lot) if kind == 'inv' else pdf_bytes(draw_packing_slip, s, pk_lot, hide_lot)
        name = {'inv': 'invoice', 'pk': 'packing_slip'}[kind]
        if condition == 'clean':
            fn = name + '.pdf'; open(os.path.join(d, fn), 'wb').write(pdf)
        elif condition == 'scan':
            fn = name + '.pdf'; save_scan(pdf, os.path.join(d, fn), seed + len(files))
        else:
            fn = name + '.jpg'; save_photo(page_img(pdf), os.path.join(d, fn), seed + len(files), poor=(condition == 'photo_poor'))
        files[fn] = kind
    has_pk = 'pk' in docs   # labels show a case count, but qty_packing_slip is the packing slip's (null without one)
    lines = []
    for i, l in enumerate(s['lines']):
        hidden_everywhere = i in hide_lot and not (pk_lot and 'pk' in docs) and not ('lbl' in docs and not (smudge or {}).get(i))
        sm = (smudge or {}).get(i, 0)
        if hidden_everywhere and sm and sm < 1:
            lines.append(key_line(l, 'partial', has_pk, partial=l['lot'][:max(3, int(len(l['lot']) * .4))]))
        elif hidden_everywhere:
            lines.append(key_line(l, 'missing', has_pk))
        else:
            lines.append(key_line(l, 'readable', has_pk))
        if not has_pk:
            lines[-1]['qty_packing_slip'] = None
    write_set(sid, tier, condition, s, files, lines, note=note)


# ---------- story documents and dirty-data packets (keys from data/expected and the packet answer key) ----------
STORY_HEADER = {'supplier': 'Rio Claro Growers', 'po': 'PO-4486', 'invoice': 'RC-55102', 'ship_date': '2026-11-09', 'bol': '902334'}
ENG = {'product': 'English cucumbers', 'lot': 'RC-ENG-1109-02', 'qty_inv': 30, 'qty_pk': 30}
SLC = {'product': 'Slicer cucumbers', 'lot': 'RC-SLC-1109-07'}


def copy_set(sid, tier, condition, src, slc_qty, slc_lot_status, inv_no='RC-55102', note=''):
    d = os.path.join(SETS, sid); os.makedirs(d, exist_ok=True); files = {}
    for fn in sorted(os.listdir(src)):
        if fn.lower().endswith(('.pdf', '.jpg', '.jpeg')) and not (fn.endswith('.pdf') and os.path.exists(os.path.join(src, fn[:-4] + '.jpg'))):
            shutil.copy(os.path.join(src, fn), os.path.join(d, fn))
            files[fn] = 'inv' if fn.startswith('Invoice') else 'pk' if fn.startswith('Packing') else 'bol' if fn.startswith('BOL') else 'lbl'
    slc = dict(SLC, qty_inv=slc_qty[0], qty_pk=slc_qty[1])
    write_set(sid, tier, condition, None, files, [key_line(ENG), key_line(slc, slc_lot_status)], header=dict(STORY_HEADER, invoice=inv_no), note=note)


def main():
    if os.path.isdir(SETS):
        shutil.rmtree(SETS)
    os.makedirs(SETS)
    R = os.path.join(ROOT, 'data', 'documents', 'receiving'); P = os.path.join(ROOT, 'demo_documents', 'dirty_data_packets')
    # A. clean printed
    copy_set('A01', 'A clean printed', 'story set (digital invoice, scanned slip and BOL, label PDF)', R, (50, 48), 'missing', note='Demo story: slicer lot missing on paperwork and smudged on the label.')
    gen('A02', 'A clean printed', 'clean', 'S1')
    gen('A03', 'A clean printed', 'clean', 'S2', docs=('inv', 'pk', 'lbl'))
    gen('A04', 'A clean printed', 'clean', 'S3', docs=('inv',))
    gen('A05', 'A clean printed', 'clean', 'S4')
    # B. planted problems
    copy_set('B01', 'B planted problems', 'packet P01 (lot missing)', os.path.join(P, 'P01'), (48, 48), 'missing')
    copy_set('B02', 'B planted problems', 'packet P02 (50 vs 48)', os.path.join(P, 'P02'), (50, 48), 'readable')
    copy_set('B03', 'B planted problems', 'packet P08 (no invoice number)', os.path.join(P, 'P08'), (48, 48), 'readable', inv_no='')
    copy_set('B04', 'B planted problems', 'packet P09 (lot missing + 50 vs 48)', os.path.join(P, 'P09'), (50, 48), 'missing')
    gen('B05', 'B planted problems', 'scan', 'S5', hide_lot=(1,), pk_lot=False, note='Spring mix lot on no document.')
    gen('B06', 'B planted problems', 'clean', 'S6', docs=('inv', 'lbl'), hide_lot=(0,), smudge={0: 0.5}, note='Cantaloupe lot off the invoice; label half smudged (first characters readable).')
    gen('B07', 'B planted problems', 'scan', 'S7', qty_pk={1: 24}, note='Zucchini: invoice 26, packing slip 24.')
    gen('B08', 'B planted problems', 'scan', 'S8', qty_pk={0: 15}, hide_lot=(1,), pk_lot=False, note='Alfalfa 16 vs 15; mung bean lot on no document.')
    gen('B09', 'B planted problems', 'scan', 'S9', note='Look-alike characters in lots (0/O, 8/B, S/5).')
    gen('B10', 'B planted problems', 'clean', 'S10', note='Five lines on one invoice.')
    # C. phone photos
    for sid, sk in [('C01', 'S1'), ('C02', 'S3'), ('C03', 'S5'), ('C04', 'S6'), ('C05', 'S8')]:
        gen(sid, 'C phone photos', 'photo', sk)
    for sid, sk in [('C06', 'S2'), ('C07', 'S4'), ('C08', 'S7'), ('C09', 'S9'), ('C10', 'S10')]:
        gen(sid, 'C phone photos', 'photo_poor', sk, note='Dim, blurred, low-resolution photo with glare in a corner.')
    # D. handwritten
    d = os.path.join(SETS, 'D01'); os.makedirs(d)
    shutil.copy(os.path.join(ROOT, 'demo_documents', 'messy_real_documents', 'Handwritten invoice.jpeg'), os.path.join(d, 'handwritten_invoice.jpg'))
    write_set('D01', 'D handwritten', 'real phone photo of a hand-filled invoice', None, {'handwritten_invoice.jpg': 'inv'},
              [key_line(ENG, with_pk=False), dict(key_line(dict(SLC, qty_inv=48, qty_pk=48), with_pk=False), alt_qty_invoice=[50])],
              header={'supplier': 'Rio Claro', 'po': 'PO-4486', 'invoice': '2611904', 'ship_date': '2026-11-09', 'bol': '902334'},
              note='Typed by hand from the photo. Slicers: 50 ordered, 48 shipped and billed (48 x 14.25 = 684); 48 is the key, 50 also accepted.')
    for sid, sk, font in [('D02', 'S1', 'H_bradley'), ('D03', 'S3', 'H_noteworthy'), ('D04', 'S4', 'H_marker'), ('D05', 'S5', 'H_chalkboard'),
                          ('D06', 'S7', 'H_comic'), ('D07', 'S8', 'H_chalkduster'), ('D08', 'S2', 'H_savoye')]:
        gen(sid, 'D handwritten', 'handwriting font (%s), photographed' % font[2:], sk, hand_font=font)
    # E. real scan: Kousouris Bros. (key typed by hand from the scan, see kousouris_key.json)
    d = os.path.join(SETS, 'E01'); os.makedirs(d)
    shutil.copy(os.path.join(ROOT, 'demo_documents', 'messy_real_documents', 'Messy doc1.PDF'), os.path.join(d, 'kousouris_scan.pdf'))
    kk = json.load(open(os.path.join(HERE, 'kousouris_key.json'), encoding='utf-8'))
    write_set('E01', 'E real scan', 'real 6-page black-and-white scan, handwritten invoices', None, {'kousouris_scan.pdf': 'inv'}, kk['lines'], header=kk['header'], note=kk['note'])
    # F. wrong paperwork: no shipment in it, so no product lines are expected
    d = os.path.join(SETS, 'F01'); os.makedirs(d)
    src = fitz.open(os.path.join(ROOT, 'demo_documents', 'messy_real_documents', 'Messy doc1.PDF')); out = fitz.open(); out.insert_pdf(src, from_page=0, to_page=1)
    out.save(os.path.join(d, 'claim_form_only.pdf'))
    write_set('F01', 'F wrong paperwork', 'court claim form pages only (no invoice)', None, {'claim_form_only.pdf': 'other'}, [], header={}, expect_lines=False)
    d = os.path.join(SETS, 'F02'); os.makedirs(d)
    src = fitz.open(os.path.join(ROOT, 'evidence', 'reports', 'TraceReady_Validation_Evaluation_Report_v2.pdf')); out = fitz.open(); out.insert_pdf(src, from_page=0, to_page=2)
    out.save(os.path.join(d, 'project_report_pages.pdf'))
    write_set('F02', 'F wrong paperwork', 'our own project report (mentions lots and cases, but is not a shipment)', None, {'project_report_pages.pdf': 'other'}, [], header={}, expect_lines=False)
    n = sorted(os.listdir(SETS))
    print('%d sets written to %s' % (len(n), SETS))
    for sid in n:
        k = json.load(open(os.path.join(SETS, sid, 'key.json')))
        print('  %-4s %-20s %-48s %d files, %d lines' % (sid, k['tier'], k['condition'][:48], len(k['files']), len(k['lines'])))


if __name__ == '__main__':
    main()
