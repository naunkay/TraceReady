"""Realistic signed delivery receipts (proof of delivery) for the three store deliveries in the story.

Each one is Green Valley Produce's own delivery invoice, signed and stamped by the store when the goods
arrived, then scanned and e-mailed back. The quantities and lots come from data/seed/shipments.json.

Writes:
  data/documents/shipping/POD_<invoice>_<store>_signed.pdf   the scanned receipt
  data/documents/previews/pod_<invoice>.jpg                  the thumbnail shown in the app
  data/inbox/*.eml                                           the store e-mails get the new PDF and preview attached

Everything is fictional. Run from the project root:  python3 data/tools/generate_realistic_receipts.py
Needs: pip install reportlab pymupdf pillow numpy   (macOS fonts are used for the handwriting)
"""
import email, glob, io, json, os, random
from email import policy

import numpy as np
import pymupdf
from PIL import Image, ImageFilter, ImageEnhance
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DATA = os.path.join(ROOT, 'data')
FONTS = '/System/Library/Fonts/Supplemental/'
pdfmetrics.registerFont(TTFont('Hand', FONTS + 'Bradley Hand Bold.ttf'))

INK = colors.HexColor('#1D3C8F')
GV = colors.HexColor('#1F6F5C')
PRICE = {'English cucumbers': 24.95, 'Slicer cucumbers': 22.50}
ITEM = {'English cucumbers': ('CU-ENG-12', 'Cucumbers, English 12 ct'), 'Slicer cucumbers': ('CU-SLC-24', 'Cucumbers, Slicer 24 ct')}
# per store: who signed, arrival time, delivery temperature, stamp colour, an optional handwritten note, scan tilt
STORE = {
    'GVP-30511': {'time': '07:42', 'temp': '36', 'stamp': '#B3261E', 'note': '', 'tilt': .6, 'route': '12', 'driver': 'D. Nguyen'},
    'GVP-30514': {'time': '09:15', 'temp': '37', 'stamp': '#1D3C8F', 'note': 'All ok - thanks!', 'tilt': -.8, 'route': '12', 'driver': 'D. Nguyen'},
    'GVP-30520': {'time': '06:58', 'temp': '35', 'stamp': '#2E7D32', 'note': 'rec\'d 12 cs', 'tilt': .9, 'route': '7', 'driver': 'S. Patel'},
}


def load(name):
    with open(os.path.join(DATA, 'seed', name), encoding='utf-8') as f:
        return json.load(f)


company = load('company.json')['location']
customers = {c['c']: c for c in load('customers.json')}
shipments = load('shipments.json')['shipments']


def gv_logo(c, x, y):
    """Fictional mark: a green rounded square with a leaf."""
    c.saveState(); c.setFillColor(GV); c.roundRect(x, y, 30, 30, 7, stroke=0, fill=1)
    c.setFillColor(colors.white); p = c.beginPath(); p.moveTo(x + 8, y + 8)
    p.curveTo(x + 8, y + 22, x + 18, y + 25, x + 24, y + 24); p.curveTo(x + 24, y + 14, x + 18, y + 8, x + 8, y + 8)
    c.drawPath(p, stroke=0, fill=1)
    c.setStrokeColor(GV); c.setLineWidth(1.2); c.line(x + 9, y + 9, x + 20, y + 20); c.restoreState()


def hand(c, x, y, text, size=13, angle=0, color=INK):
    c.saveState(); c.setFillColor(color); c.translate(x, y); c.rotate(angle); c.setFont('Hand', size); c.drawString(0, 0, text); c.restoreState()


def signature(c, x, y, w, seed):
    rnd = random.Random(seed)
    c.saveState(); c.setStrokeColor(INK); c.setLineWidth(1.2); c.setLineCap(1)
    p = c.beginPath(); p.moveTo(x, y); px = x
    while px < x + w:
        nx = px + rnd.uniform(7, 16)
        p.curveTo(px + rnd.uniform(-3, 6), y + rnd.uniform(5, 16), nx - rnd.uniform(0, 8), y + rnd.uniform(-9, 5), nx, y + rnd.uniform(-2, 3))
        px = nx
    c.drawPath(p, stroke=1, fill=0); c.restoreState()


def stamp(c, x, y, store, date, color, angle):
    """Round 'RECEIVED' rubber stamp, slightly faded."""
    c.saveState(); c.translate(x, y); c.rotate(angle)
    col = colors.HexColor(color); c.setStrokeColor(col); c.setFillColor(col); c.setStrokeAlpha(.75); c.setFillAlpha(.75)
    c.setLineWidth(2.2); c.circle(0, 0, 52); c.setLineWidth(1); c.circle(0, 0, 33)
    name = store.upper()[:22]
    c.setFont('Helvetica-Bold', 7)
    span = min(150.0, 9.5 * len(name))
    for i, ch in enumerate(name):   # text around the top of the ring
        a = 90 + span / 2 - i * (span / max(1, len(name) - 1))
        c.saveState(); c.rotate(a - 90); c.drawCentredString(0, 40, ch); c.restoreState()
    c.setFont('Helvetica-Bold', 9.5); c.drawCentredString(0, 8, 'RECEIVED')
    c.setFont('Helvetica-Bold', 8); c.drawCentredString(0, -4, date)
    c.setFont('Helvetica', 5.5); c.drawCentredString(0, -14, 'RECEIVING DEPT')
    c.restoreState()


def receipt(c, s):
    W, H = letter
    cu = customers[s['c']]; loc = cu['loc']; st = STORE[s['inv']]
    y4, m, d = s['d'].split('-'); date = '%s/%s/%s' % (m, d, y4)
    gv_logo(c, 50, H - 82)
    c.setFont('Helvetica-Bold', 15); c.setFillColor(GV); c.drawString(88, H - 62, company['name'].upper()); c.setFillColor(colors.black)
    c.setFont('Helvetica', 8); c.drawString(88, H - 74, 'Wholesale fresh produce · %s, %s, %s %s' % (company['street'], company['city'], company['state'], company['zip']))
    c.drawString(88, H - 84, 'Tel %s · orders@greenvalley-produce.example' % company['phone'])
    c.setFont('Helvetica-Bold', 16); c.drawRightString(W - 50, H - 62, 'DELIVERY INVOICE')
    c.setFont('Helvetica', 8.5); c.drawRightString(W - 50, H - 74, 'Proof of delivery – customer copy')
    for j, (k, v) in enumerate([('Invoice #', s['inv']), ('Delivery date', date), ('Route / stop', '%s / %d' % (st['route'], int(s['inv'][-1]) + 1)),
                                ('Driver', st['driver']), ('Truck', 'GV-T%s' % st['route'].zfill(2)), ('Terms', 'Net 14')]):
        c.setFont('Helvetica', 8.5); c.drawRightString(W - 120, H - 92 - j * 12, k)
        c.setFont('Helvetica-Bold', 8.5); c.drawRightString(W - 50, H - 92 - j * 12, v)
    # sold to / deliver to
    for i, (title, lines) in enumerate([('SOLD TO', [loc['name'], 'Attn: Produce Manager', loc['street'], '%s, %s %s' % (loc['city'], loc['state'], loc['zip'])]),
                                        ('DELIVER TO', [loc['name'] + ' – back dock', loc['street'], '%s, %s %s' % (loc['city'], loc['state'], loc['zip']), 'Contact: %s %s' % (cu['contact'], loc['phone'])])]):
        x = 50 + i * 262
        c.setFillColor(colors.HexColor('#E7EFEC')); c.rect(x, H - 186, 250, 15, stroke=0, fill=1)
        c.setFillColor(GV); c.setFont('Helvetica-Bold', 8); c.drawString(x + 5, H - 182, title); c.setFillColor(colors.black)
        c.setFont('Helvetica', 9.5)
        for k, l in enumerate(lines):
            c.drawString(x + 5, H - 200 - k * 12, l)
    c.setFont('Helvetica', 8.5); c.drawString(50, H - 262, 'Customer PO: %s     Customer #: %s     Salesperson: Ana Ruiz'
                                              % ('FW-%s' % s['inv'][-3:] if 'Fresh' in s['c'] else ('HG-88%s' % s['inv'][-2:] if 'Hill' in s['c'] else 'SC-%s' % s['inv'][-4:]),
                                                 {'FreshWay Market #12': 'C-1012', 'Hillcrest Grocery': 'C-1047', 'Sunset Corner Market': 'C-1063'}[s['c']]))
    # lines
    top = H - 282
    cols = [(50, 'Item'), (108, 'Description'), (232, 'Lot # (TLC)'), (392, 'Ordered'), (440, 'Shipped'), (490, 'Price'), (562, 'Amount')]
    c.setFillColor(GV); c.rect(50, top - 4, 512, 16, stroke=0, fill=1); c.setFillColor(colors.white); c.setFont('Helvetica-Bold', 8)
    for x, n in cols:
        (c.drawRightString if n in ('Ordered', 'Shipped', 'Price', 'Amount') else c.drawString)(x - 4 if n in ('Ordered', 'Shipped', 'Price', 'Amount') else x + 4, top + 1, n)
    c.setFillColor(colors.black)
    y = top - 20; total = 0; cases = 0
    for p, lot, q in s['lines']:
        code, desc = ITEM[p]; amt = q * PRICE[p]; total += amt; cases += q
        c.setFont('Helvetica', 9)
        c.drawString(54, y, code); c.drawString(112, y, desc); c.setFont('Courier', 9); c.drawString(236, y, lot); c.setFont('Helvetica', 9)
        c.drawRightString(388, y, '%d CS' % q); c.drawRightString(436, y, '%d CS' % q)
        c.drawRightString(486, y, '%.2f' % PRICE[p]); c.drawRightString(558, y, '{:,.2f}'.format(amt))
        c.setStrokeColor(colors.HexColor('#CCCCCC')); c.line(50, y - 6, 562, y - 6)
        y -= 20
    for k in range(3 - len(s['lines'])):
        c.line(50, y - 6, 562, y - 6); y -= 20
    c.setFont('Helvetica', 9); c.drawString(54, y - 4, 'Total cases: %d' % cases)
    for k, v, b in [('Subtotal', total, False), ('Delivery', 0, False), ('Invoice total', total, True)]:
        y -= 14; c.setFont('Helvetica-Bold' if b else 'Helvetica', 9.5 if b else 9)
        c.drawRightString(486, y, k); c.drawRightString(558, y, '{:,.2f}'.format(v))
    c.setFont('Helvetica', 7.5)
    c.drawString(50, y - 22, 'Lot numbers are traceability lot codes (FSMA 204). Keep this receipt for 2 years. Report quality claims within 24 hours of delivery.')
    # receiving block
    by = 190
    c.setStrokeColor(colors.black); c.setLineWidth(.8); c.rect(50, by - 70, 512, 108)
    c.setFont('Helvetica-Bold', 8); c.drawString(56, by + 28, 'RECEIVED IN GOOD CONDITION – CUSTOMER SIGNATURE REQUIRED')
    c.setFont('Helvetica', 9)
    c.drawString(56, by + 6, 'Signature:'); c.line(104, by + 4, 300, by + 4)
    c.drawString(316, by + 6, 'Print name:'); c.line(368, by + 4, 556, by + 4)
    c.drawString(56, by - 20, 'Date:'); c.line(82, by - 22, 170, by - 22)
    c.drawString(180, by - 20, 'Time:'); c.line(206, by - 22, 260, by - 22)
    c.drawString(270, by - 20, 'Product temp (°F):'); c.line(352, by - 22, 400, by - 22)
    c.drawString(56, by - 46, 'Exceptions / notes:'); c.line(140, by - 48, 556, by - 48)
    signature(c, 116, by + 8, 110, hash(cu['contact']) % 1000)
    hand(c, 376, by + 7, cu['contact'], 14, 1)
    hand(c, 88, by - 19, date[:6] + y4[2:], 12); hand(c, 210, by - 19, st['time'], 12); hand(c, 360, by - 19, st['temp'], 12)
    if st['note']:
        hand(c, 148, by - 45, st['note'], 12, .5)
    stamp(c, 478, by + 52, loc['name'], date, st['stamp'], random.Random(s['inv']).uniform(-14, 14))
    c.setFont('Helvetica', 7); c.drawString(50, 100, 'White – Green Valley Produce   ·   Yellow – customer   ·   Pink – driver        Form GV-DI-4 rev 01/26')


def scan(pdf_bytes, tilt, seed):
    """Make a drawn page look like a phone scan; returns (pdf bytes, preview image)."""
    rnd = np.random.default_rng(seed)
    pix = pymupdf.open(stream=pdf_bytes, filetype='pdf')[0].get_pixmap(dpi=200)
    img = Image.frombytes('RGB', (pix.width, pix.height), pix.samples).filter(ImageFilter.GaussianBlur(.6))
    img = img.rotate(tilt, resample=Image.BICUBIC, fillcolor=(250, 249, 245))
    a = np.asarray(img).astype(np.float32) * np.array([0.99, 0.985, 0.96])
    h, w = a.shape[:2]
    a += rnd.normal(0, 5, (h, w))[..., None]
    a *= (np.linspace(1.0, 0.94, w)[None, :, None] * np.linspace(0.97, 1.0, h)[:, None, None])
    out = ImageEnhance.Contrast(Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))).enhance(1.07)
    jpg = io.BytesIO(); out.save(jpg, 'JPEG', quality=72); jpg.seek(0)
    pdf = io.BytesIO(); Image.open(jpg).save(pdf, 'PDF', resolution=200.0)
    return pdf.getvalue(), out


def preview(img):
    """Thumbnail: top of the page (header, lines and signature area), on a light grey background."""
    w, h = img.size
    crop = img.crop((0, 0, w, int(h * .86))); crop.thumbnail((900, 900), Image.LANCZOS)
    bg = Image.new('RGB', (crop.width + 36, crop.height + 36), (233, 230, 223)); bg.paste(crop, (18, 18))
    return bg


def update_eml(name, pdf, prev_jpg):
    """Swap the receipt PDF and its preview inside the store's e-mail in data/inbox/."""
    for path in glob.glob(os.path.join(DATA, 'inbox', '*.eml')):
        with open(path, 'rb') as f:
            msg = email.message_from_binary_file(f, policy=policy.default)
        names = [p.get_filename() for p in msg.iter_attachments()]
        if name not in names:
            continue
        for part in msg.iter_attachments():
            fn = part.get_filename()
            if fn == name:
                part.set_content(pdf, maintype='application', subtype='pdf', disposition='attachment', filename=name)
            elif fn and fn.startswith(name[:-4] + '_preview'):
                part.set_content(prev_jpg, maintype='image', subtype='jpeg', disposition='attachment', filename=name[:-4] + '_preview.jpg')
        with open(path, 'wb') as f:
            f.write(msg.as_bytes(policy=policy.SMTP))
        return os.path.basename(path)
    return None


if __name__ == '__main__':
    for i, s in enumerate(shipments):
        buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=letter)
        c.setTitle('Delivery invoice ' + s['inv']); c.setAuthor(company['name'])
        receipt(c, s); c.showPage(); c.save()
        pdf, img = scan(buf.getvalue(), STORE[s['inv']]['tilt'], i + 10)
        with open(os.path.join(DATA, 'documents', 'shipping', s['name']), 'wb') as f:
            f.write(pdf)
        pv = io.BytesIO(); preview(img).save(pv, 'JPEG', quality=84)
        with open(os.path.join(DATA, 'documents', 'previews', 'pod_%s.jpg' % s['inv']), 'wb') as f:
            f.write(pv.getvalue())
        old = os.path.join(DATA, 'documents', 'previews', 'pod_%s.svg' % s['inv'])
        if os.path.exists(old):
            os.remove(old)                                  # the app now shows the .jpg
        eml = update_eml(s['name'], pdf, pv.getvalue())
        print('%-38s %5d KB   preview pod_%s.jpg   e-mail %s' % (s['name'], len(pdf) // 1024, s['inv'], eml))
