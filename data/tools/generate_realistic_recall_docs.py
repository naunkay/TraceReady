"""Realistic pictures for the supplier lot reply and the recall replies from the three stores.

  * the supplier's phone photo of the clear Slicer cucumber case label (lot RC-SLC-1109-07), sent with the lot code,
    plus the same kind of photo for the English cucumber label
  * each store's photo of the recalled cases thrown into the trash compactor, with a handwritten "recalled" sign
  * each store's signed product destruction form, scanned

Writes:
  data/documents/previews/label_<lot>.jpg, photo_rpl<n>.jpg, form_rpl<n>.jpg   (the app prefers these over the old .svg)
  data/documents/recall/DestructionForm_<store>_signed.pdf, DestroyedProduct_<store>.jpg
  data/inbox/02, 08, 09, 10 *.eml   the attachments are swapped for the new files

Everything is fictional. Quantities come from data/seed/customers.json. Run from the project root:
    python3 data/tools/generate_realistic_recall_docs.py
Needs: pip install reportlab pymupdf pillow numpy   (macOS fonts are used for the handwriting)
"""
import email, glob, io, json, math, os, random, sys
from email import policy

import numpy as np
import pymupdf
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generate_realistic_documents as D   # label_page, background, perspective, logo, fonts
import generate_realistic_receipts as R    # scan, preview, hand, signature

DATA = R.DATA
PREV = os.path.join(DATA, 'documents', 'previews')
OUTR = os.path.join(DATA, 'documents', 'recall')
FONTS = '/System/Library/Fonts/Supplemental/'
INK = R.INK
LOT = 'RC-SLC-1109-07'
SHORT = {'rpl1': 'FreshWay', 'rpl2': 'Hillcrest', 'rpl3': 'Sunset'}
# per store: what they wrote, when, how the scan came out
FORM = {
    'rpl1': {'time': '08:20', 'witness': 'Marco Diaz', 'tilt': .7, 'date': '12/03/2026', 'title': 'Produce Manager', 'notes': 'All cases pulled from cooler + floor. None sold.'},
    'rpl2': {'time': '15:05', 'witness': 'Ken Watanabe', 'tilt': -.6, 'date': '12/03/2026', 'title': 'Store Manager', 'notes': '3 cs sold 11/14-11/20 before notice. Recall sign posted at register.'},
    'rpl3': {'time': '13:40', 'witness': 'Ana Ruiz', 'tilt': .9, 'date': '12/04/2026', 'title': 'Owner', 'notes': 'Sorry for delay - was off 12/3. All 12 cs destroyed.'},
}


def jpg_bytes(img, q=84):
    b = io.BytesIO(); img.convert('RGB').save(b, 'JPEG', quality=q); return b.getvalue()


def camera(img, seed, warm=1.0, flash=(.4, .3), blur=.8):
    """Phone camera look: uneven light, vignette, grain, slight softness."""
    rnd = np.random.default_rng(seed)
    a = np.asarray(img.convert('RGB')).astype(np.float32)
    H, W = a.shape[:2]
    yy, xx = np.mgrid[0:H, 0:W]
    light = 1.1 - 0.42 * (((xx - W * flash[0]) / W) ** 2 + ((yy - H * flash[1]) / H) ** 2)
    a *= light[..., None]
    a *= np.array([1.0, .985, .95 * warm])
    a += rnd.normal(0, 4.5, (H, W))[..., None]
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur))


# ------------------------------------------------------------------ 1. the supplier's label photo
def label_photo(line, seed):
    """One clear case label on a stretch-wrapped pallet, photographed close up (portrait)."""
    random.seed(seed); np.random.seed(seed)
    W, H = 1700, 2260
    photo = D.background(W, H)
    lab = D.label_page(line, False)
    lw, lh = lab.size
    s = 1.5
    x0, y0 = 230, 130
    pts = [(x0 + 40, y0), (x0 + lw * s * .93, y0 + 36), (x0 + lw * s * .96, y0 + lh * s * .95), (x0 + 6, y0 + lh * s * .97)]
    warped = D.perspective(lab, pts)
    shadow = Image.new('RGBA', warped.size, (0, 0, 0, 0)); shadow.paste((0, 0, 0, 120), mask=warped.split()[3])
    photo.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(16)), (12, 20)); photo.alpha_composite(warped, (0, 0))
    # stretch wrap over the label: soft glare bands
    wrap = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(wrap)
    for _ in range(3):
        y = random.randint(200, H - 200); d.line((0, y, W, y + random.randint(-260, 260)), fill=(255, 255, 255, 34), width=random.randint(40, 110))
    photo.alpha_composite(wrap.filter(ImageFilter.GaussianBlur(30)))
    img = camera(photo, seed, flash=(.45, .35)).rotate(1.2, resample=Image.BICUBIC, fillcolor=(120, 95, 65))
    return img.crop((40, 40, W - 40, H - 40))


# ------------------------------------------------------------------ 2. destroyed product photo
def cucumber(length, width, rnd, crushed=False):
    """A slicer cucumber seen from above: dark green, faint light stripes, a highlight, small bumps."""
    L, Wd = int(length), int(width)
    v, u = np.mgrid[-1:1:complex(0, Wd), -1:1:complex(0, L)]
    r = (np.abs(u) ** 2.4 + v ** 2)
    alpha = np.clip((1 - r) * 18, 0, 1)
    base = np.array([34, 74, 30], np.float32) if not crushed else np.array([70, 110, 45], np.float32)
    shade = (0.55 + 0.75 * np.clip(1 - np.abs(v + .25), 0, 1))[..., None]
    stripes = (1 + .12 * np.clip(np.sin(v * 9 + np.sin(u * 3) * .4), 0, 1))[..., None]
    col = base * shade * stripes
    col += np.array([60, 55, 10]) * np.clip(1 - np.abs(u + .92) * 8, 0, 1)[..., None]      # pale stem end
    col += rnd.normal(0, 6, (Wd, L))[..., None]
    if crushed:   # smashed: pale flesh and seeds showing
        flesh = np.clip(1 - (u ** 2 * 1.3 + (v * 1.4) ** 2), 0, 1)[..., None]
        col = col * (1 - flesh * .8) + np.array([205, 215, 160]) * flesh * .8
    a = np.dstack([np.clip(col, 0, 255), alpha * 255]).astype(np.uint8)
    img = Image.fromarray(a, 'RGBA')
    d = ImageDraw.Draw(img)
    if not crushed:
        for _ in range(int(L * Wd / 900)):   # small bumps
            x, y = rnd.uniform(.08, .92) * L, rnd.uniform(.2, .8) * Wd
            d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=(30, 60, 26, 70))
    img = img.filter(ImageFilter.GaussianBlur(1.2))
    if crushed:
        for _ in range(18):
            x, y = rnd.uniform(.3, .7) * L, rnd.uniform(.4, .6) * Wd
            d.ellipse((x - 6, y - 3, x + 6, y + 3), fill=(232, 228, 196, 200))
    return img


def case_print(w, h, store_seed):
    """Front of a Rio Claro carton: printed brand and product, plus the white case label with the lot."""
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=(w, h))
    c.setFillColor(colors.HexColor('#B9925E')); c.rect(0, 0, w, h, stroke=0, fill=1)
    D.logo(c, 14, h - 52, 1.1)
    c.setFillColor(D.GREEN); c.setFont('DIN', 30); c.drawString(62, h - 44, 'RIO CLARO GROWERS')
    c.setFont('DIN', 22); c.drawString(14, h - 80, 'SLICER CUCUMBERS  ·  24 CT  ·  FANCY')
    c.setFont('Helvetica', 9); c.drawString(14, h - 96, 'Nogales, AZ  ·  Keep refrigerated 34-38 °F  ·  Product of USA')
    # case label sticker
    lx, ly, lw, lh = w - 196, 12, 184, 92
    c.setFillColor(colors.white); c.rect(lx, ly, lw, lh, stroke=0, fill=1)
    c.setFillColor(colors.black); c.setFont('Helvetica-Bold', 9); c.drawString(lx + 6, ly + lh - 13, 'SLICER CUCUMBERS 24 CT')
    c.setFont('Helvetica', 7); c.drawString(lx + 6, ly + lh - 24, 'GTIN (01) 10850022300049   PACK 11/09/26')
    c.setFont('Helvetica', 7); c.drawString(lx + 6, ly + lh - 37, 'LOT')
    c.setFont('Helvetica-Bold', 15); c.drawString(lx + 24, ly + lh - 39, LOT)
    from reportlab.graphics.barcode import code128
    bc = code128.Code128('10' + LOT, barHeight=26, barWidth=.75); bc.drawOn(c, lx + 2, ly + 8)
    c.showPage(); c.save()
    pix = pymupdf.open(stream=buf.getvalue(), filetype='pdf')[0].get_pixmap(dpi=150)
    return Image.frombytes('RGB', (pix.width, pix.height), pix.samples).convert('RGBA')


def sign_img(lines, seed):
    """Handwritten marker sign on printer paper, taped on."""
    W, H = 1040, 640
    img = Image.new('RGBA', (W, H), (246, 244, 236, 255)); d = ImageDraw.Draw(img)
    f1 = ImageFont.truetype(FONTS + 'Bradley Hand Bold.ttf', 80); f2 = ImageFont.truetype(FONTS + 'Bradley Hand Bold.ttf', 76)
    rnd = random.Random(seed)
    y = 40
    for i, (txt, red) in enumerate(lines):
        f = f1 if i == 0 else f2
        d.text((50 + rnd.uniform(-10, 10), y), txt, font=f, fill=(185, 30, 30) if red else (25, 25, 30))
        y += 150 if i == 0 else 108
    d.line((60, 168, 960, 160), fill=(185, 30, 30), width=8)
    for (x, yy) in ((W // 2 - 70, -20), (W // 2 - 70, H - 40)):    # tape
        d.rectangle((x, yy, x + 140, yy + 60), fill=(240, 236, 210, 170))
    return img


def destroyed_photo(cu, seed):
    """Recalled cases dumped in the store's trash compactor bin, with the 'recalled' sign on top."""
    rnd = np.random.default_rng(seed); random.seed(seed)
    W, H = 2400, 1800
    # dark steel bin: grey-green with streaks and rust
    a = np.zeros((H, W, 3), np.float32); a[:] = (70, 78, 72)
    a += rnd.normal(0, 8, (H, W))[..., None]
    a += (np.sin(np.arange(W) / 23.0) * 6)[None, :, None]
    for _ in range(40):
        x = rnd.integers(0, W); a[:, max(0, x - 3):x + 3] *= rnd.uniform(.85, 1.1)
    photo = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2)).convert('RGBA')
    d = ImageDraw.Draw(photo)
    for _ in range(25):
        x, y, r = rnd.uniform(0, W), rnd.uniform(0, H), rnd.uniform(10, 60)
        d.ellipse((x - r, y - r * .6, x + r, y + r * .6), fill=(120, 70, 35, 60))
    # black trash-bag folds at the bottom
    bag = Image.new('RGBA', (W, H), (0, 0, 0, 0)); bd = ImageDraw.Draw(bag)
    for _ in range(26):
        x, y = rnd.uniform(-200, W), rnd.uniform(H * .55, H + 100)
        bd.ellipse((x, y, x + rnd.uniform(300, 700), y + rnd.uniform(160, 380)), fill=(22, 22, 24, 255))
    for _ in range(30):
        x, y = rnd.uniform(0, W), rnd.uniform(H * .6, H)
        bd.line((x, y, x + rnd.uniform(60, 200), y + rnd.uniform(-40, 40)), fill=(90, 90, 96, 120), width=int(rnd.uniform(4, 10)))
    photo.alpha_composite(bag.filter(ImageFilter.GaussianBlur(6)))
    # cartons, crushed and tilted
    face = case_print(560, 260, seed)
    spots = [(140, 560, -14), (1000, 470, 9), (1560, 760, -6)] if cu['destroyed'] >= 15 else [(260, 560, -10), (1280, 640, 7)]
    for i, (x, y, ang) in enumerate(spots):
        f = face.resize((int(face.width * 1.15), int(face.height * 1.15)))
        fw, fh = f.size
        sk = rnd.uniform(-60, 60)
        pts = [(30 + max(0, sk), 20), (fw + 30 - rnd.uniform(0, 40), 40 + rnd.uniform(-20, 20)), (fw + 50, fh + 50), (30 + max(0, -sk), fh + 30)]
        wf = D.perspective(f, pts).rotate(ang, expand=True, resample=Image.BICUBIC)
        # crease: a darker diagonal across the crushed carton
        cr = Image.new('RGBA', wf.size, (0, 0, 0, 0)); cd = ImageDraw.Draw(cr)
        cx = rnd.uniform(.3, .6) * wf.width
        cd.line((cx, 0, cx + rnd.uniform(-120, 120), wf.height), fill=(40, 25, 10, 90), width=14)
        wf = Image.alpha_composite(wf, Image.composite(cr.filter(ImageFilter.GaussianBlur(5)), Image.new('RGBA', wf.size, (0, 0, 0, 0)), wf.split()[3]))
        # carton top/inside: darker band with cucumbers in it
        sh = Image.new('RGBA', wf.size, (0, 0, 0, 0)); sh.paste((0, 0, 0, 140), mask=wf.split()[3])
        photo.alpha_composite(sh.filter(ImageFilter.GaussianBlur(22)), (x + 18, y + 26))
        photo.alpha_composite(wf, (x, y))
        for _ in range(7):   # cucumbers piled on the open top of the carton
            cimg = cucumber(rnd.uniform(480, 600), rnd.uniform(120, 150), rnd, crushed=rnd.random() < .12)
            cimg = cimg.rotate(rnd.uniform(-30, 30) + ang, expand=True, resample=Image.BICUBIC)
            px, py = int(x + rnd.uniform(-60, wf.width - 400)), int(y - rnd.uniform(60, 200))
            csh = Image.new('RGBA', cimg.size, (0, 0, 0, 0)); csh.paste((0, 0, 0, 120), mask=cimg.split()[3])
            photo.alpha_composite(csh.filter(ImageFilter.GaussianBlur(8)), (px + 8, py + 12)); photo.alpha_composite(cimg, (px, py))
    # loose and smashed cucumbers spilled everywhere
    for _ in range(22):
        crushed = rnd.random() < .25
        cimg = cucumber(rnd.uniform(460, 600), rnd.uniform(115, 150), rnd, crushed).rotate(rnd.uniform(0, 360), expand=True, resample=Image.BICUBIC)
        px, py = int(rnd.uniform(-200, W - 200)), int(rnd.uniform(H * .45, H - 120))
        csh = Image.new('RGBA', cimg.size, (0, 0, 0, 0)); csh.paste((0, 0, 0, 120), mask=cimg.split()[3])
        photo.alpha_composite(csh.filter(ImageFilter.GaussianBlur(8)), (px + 8, py + 12)); photo.alpha_composite(cimg, (px, py))
    # the sign
    initials = ''.join(w[0] for w in cu['contact'].split())
    sg = sign_img([('RECALLED - DESTROY', True), ('Slicer cuc. lot', False), (LOT, False),
                   ('%d cs  %s  %s' % (cu['destroyed'], FORM[cu['rk']]['date'][:5].lstrip('0'), initials), False)], seed)
    sg = D.perspective(sg, [(20, 40), (sg.width - 30, 0), (sg.width + 10, sg.height - 10), (0, sg.height + 20)]).rotate(rnd.uniform(-8, 8), expand=True, resample=Image.BICUBIC)
    ssh = Image.new('RGBA', sg.size, (0, 0, 0, 0)); ssh.paste((0, 0, 0, 130), mask=sg.split()[3])
    sx, sy = int(W * .55 - sg.width / 2 + rnd.uniform(-200, 200)), 70
    photo.alpha_composite(ssh.filter(ImageFilter.GaussianBlur(14)), (sx + 16, sy + 22)); photo.alpha_composite(sg, (sx, sy))
    return camera(photo, seed, warm=.97, flash=(.5, .35), blur=1.5).rotate(-.8, resample=Image.BICUBIC, fillcolor=(40, 40, 40)).crop((30, 30, W - 30, H - 30))


# ------------------------------------------------------------------ 3. destruction form
def form(c, cu):
    f = FORM[cu['rk']]; loc = cu['loc']
    W, H = letter
    # store letterhead
    c.setFillColor(colors.HexColor('#33424F')); c.setFont('Helvetica-Bold', 17); c.drawString(50, H - 58, loc['name'])
    c.setFont('Helvetica', 9); c.drawString(50, H - 72, '%s, %s, %s %s   ·   %s' % (loc['street'], loc['city'], loc['state'], loc['zip'], loc['phone']))
    c.setLineWidth(1.4); c.line(50, H - 82, W - 50, H - 82)
    c.setFillColor(colors.black); c.setFont('Helvetica-Bold', 15); c.drawString(50, H - 112, 'PRODUCT DESTRUCTION / DISPOSAL RECORD')
    c.setFont('Helvetica', 8.5); c.drawString(50, H - 126, 'Complete one form per recalled lot. Return a signed copy and a photo to the supplier that sent the recall notice.')
    # recall reference
    y = H - 150
    def field(x, y, w, label, value, size=14, dy=4):
        c.setFont('Helvetica', 7.5); c.setFillColor(colors.HexColor('#444444')); c.drawString(x, y + 18, label.upper())
        c.setStrokeColor(colors.black); c.setLineWidth(.5); c.line(x, y, x + w, y)
        if value:
            R.hand(c, x + 4, y + dy, value, size)
    c.setFillColor(colors.HexColor('#EEF0EE')); c.rect(50, y - 60, W - 100, 64, stroke=0, fill=1); c.setFillColor(colors.black)
    c.setFont('Helvetica-Bold', 9); c.drawString(58, y - 10, 'RECALL REFERENCE')
    field(58, y - 44, 200, 'Recall notice from', 'Green Valley Produce')
    field(272, y - 44, 130, 'Notice received', f['date'] if cu['rk'] != 'rpl3' else '12/03/2026')
    field(416, y - 44, 138, 'Reason', 'Salmonella (supplier)', 12)
    # product
    y -= 88
    c.setFont('Helvetica-Bold', 9); c.drawString(50, y, 'PRODUCT'); y -= 36
    field(50, y, 230, 'Product description', 'Slicer cucumbers 24 ct')
    field(294, y, 150, 'Lot code (TLC)', LOT, 13)
    field(458, y, 104, 'Pack date', '11/09/2026', 13)
    y -= 46
    field(50, y, 150, 'Brand / grower', 'Rio Claro Growers', 13)
    field(214, y, 110, 'Delivered on', '%s/%s/%s' % (cu['d'][5:7], cu['d'][8:10], cu['d'][:4]), 13)
    field(338, y, 110, 'Invoice #', cu['inv'], 13)
    field(462, y, 100, 'Unit', 'Case (24 ct)', 12)
    # quantities table
    y -= 50
    c.setFont('Helvetica-Bold', 9); c.drawString(50, y, 'QUANTITIES'); y -= 12
    rows = [('A', 'Cases received from Green Valley Produce', cu['q']), ('B', 'Cases sold to customers before the recall notice', cu['sold']),
            ('C', 'Cases destroyed (must equal A - B)', cu['destroyed']), ('D', 'Cases still on hand after destruction', 0)]
    for i, (k, label, v) in enumerate(rows):
        yy = y - i * 28
        c.setLineWidth(.6); c.rect(50, yy - 24, W - 100, 28)
        c.setFont('Helvetica-Bold', 10); c.drawString(58, yy - 14, k)
        c.setFont('Helvetica', 10); c.drawString(78, yy - 14, label)
        c.line(W - 150, yy - 24, W - 150, yy + 4)
        R.hand(c, W - 118, yy - 17, str(v), 16)
    y -= 4 * 28 + 34
    # method
    c.setFont('Helvetica-Bold', 9); c.drawString(50, y, 'METHOD OF DESTRUCTION'); y -= 22
    opts = ['Compactor / landfill', 'Returned to supplier', 'Rendering / animal feed', 'Other: ____________']
    for i, o in enumerate(opts):
        x = 50 + i * 130
        c.setLineWidth(.8); c.rect(x, y - 2, 10, 10)
        c.setFont('Helvetica', 9.5); c.drawString(x + 15, y, o)
        if i == 0:   # hand-drawn check
            c.saveState(); c.setStrokeColor(INK); c.setLineWidth(1.8); c.setLineCap(1)
            p = c.beginPath(); p.moveTo(x - 1, y + 4); p.lineTo(x + 4, y - 3); p.lineTo(x + 14, y + 13); c.drawPath(p, stroke=1, fill=0); c.restoreState()
    y -= 40
    field(50, y, 120, 'Date destroyed', f['date'], 13)
    field(184, y, 80, 'Time', f['time'], 13)
    field(278, y, 140, 'Product unfit / denatured?', 'Yes - crushed', 12)
    field(432, y, 130, 'Photo taken?', 'Yes - attached', 12)
    y -= 46
    c.setFont('Helvetica', 7.5); c.setFillColor(colors.HexColor('#444444')); c.drawString(50, y + 18, 'NOTES'); c.setFillColor(colors.black)
    c.line(50, y, W - 50, y); c.line(50, y - 22, W - 50, y - 22)
    R.hand(c, 54, y + 4, f['notes'], 12)
    # signatures
    y -= 70
    c.setFont('Helvetica', 8.5)
    c.drawString(50, y + 50, 'I certify that the product listed above was removed from sale and destroyed as described.')
    field(50, y, 190, 'Signed (store)', '', 13); R.signature(c, 60, y + 8, 120, sum(map(ord, cu['contact'])))
    field(254, y, 150, 'Print name / title', '%s, %s' % (cu['contact'], f['title']), 11)
    field(418, y, 144, 'Date', f['date'], 13)
    y -= 46
    field(50, y, 190, 'Witness', '', 13); R.signature(c, 60, y + 8, 90, sum(map(ord, f['witness'])))
    field(254, y, 150, 'Print name', f['witness'], 12)
    c.setFont('Helvetica', 7); c.setFillColor(colors.HexColor('#555555'))
    c.drawString(50, 32, 'Keep this record for 2 years (FSMA 204).   Form SD-7 rev 03/25   ·   %s' % loc['name'])


def form_pdf(cu, seed):
    buf = io.BytesIO(); c = canvas.Canvas(buf, pagesize=letter)
    c.setTitle('Product destruction record - ' + cu['c']); form(c, cu); c.showPage(); c.save()
    return R.scan(buf.getvalue(), FORM[cu['rk']]['tilt'], seed)


# ------------------------------------------------------------------ e-mails
def swap_attachment(old_prefix, new_name, data, maintype, subtype):
    """Replace the attachment whose filename starts with old_prefix (any extension) in the inbox e-mail."""
    for path in sorted(glob.glob(os.path.join(DATA, 'inbox', '*.eml'))):
        with open(path, 'rb') as f:
            msg = email.message_from_binary_file(f, policy=policy.default)
        for part in msg.iter_attachments():
            fn = part.get_filename() or ''
            if fn.rsplit('.', 1)[0] == old_prefix:
                part.set_content(data, maintype=maintype, subtype=subtype, disposition='attachment', filename=new_name)
                with open(path, 'wb') as f:
                    f.write(msg.as_bytes(policy=policy.SMTP))
                return os.path.basename(path)
    return None


def page_preview(img):
    """Whole scanned page (signatures included) on a light grey background."""
    im = img.convert('RGB').copy(); im.thumbnail((900, 1160), Image.LANCZOS)
    bg = Image.new('RGB', (im.width + 36, im.height + 36), (233, 230, 223)); bg.paste(im, (18, 18))
    return bg


def write_preview(key, img, size=1000):
    im = img.convert('RGB').copy(); im.thumbnail((size, size), Image.LANCZOS)
    with open(os.path.join(PREV, key + '.jpg'), 'wb') as f:
        f.write(jpg_bytes(im, 84))
    old = os.path.join(PREV, key + '.svg')
    if os.path.exists(old):
        os.remove(old)


if __name__ == '__main__':
    os.makedirs(OUTR, exist_ok=True)
    customers = R.load('customers.json')
    # 1. labels
    for i, line in enumerate(D.LINES):
        img = label_photo(line, 70 + i)
        write_preview('label_' + line['lot'], img)
        if line['lot'] == LOT:
            print('LotLabel  e-mail', swap_attachment('LotLabel_' + LOT, 'LotLabel_%s.jpg' % LOT, jpg_bytes(img, 86), 'image', 'jpeg'))
    exp = os.path.join(DATA, 'expected', 'supplier_lot_reply.json')
    with open(exp, encoding='utf-8') as f:
        j = json.load(f)
    j['evidence'] = 'LotLabel_%s.jpg' % LOT
    with open(exp, 'w', encoding='utf-8') as f:
        json.dump(j, f, indent=2); f.write('\n')
    # 2 + 3. per store
    for i, cu in enumerate(customers):
        rk, short = cu['rk'], SHORT[cu['rk']]
        ph = destroyed_photo(cu, 80 + i)
        write_preview('photo_' + rk, ph)
        with open(os.path.join(OUTR, 'DestroyedProduct_%s.jpg' % short), 'wb') as f:
            f.write(jpg_bytes(ph, 84))
        e1 = swap_attachment('DestroyedProduct_' + short, 'DestroyedProduct_%s.jpg' % short, jpg_bytes(ph, 84), 'image', 'jpeg')
        pdf, scanimg = form_pdf(cu, 90 + i)
        write_preview('form_' + rk, page_preview(scanimg))
        with open(os.path.join(OUTR, 'DestructionForm_%s_signed.pdf' % short), 'wb') as f:
            f.write(pdf)
        e2 = swap_attachment('DestructionForm_%s_signed' % short, 'DestructionForm_%s_signed.pdf' % short, pdf, 'application', 'pdf')
        print('%-10s photo -> %s   form -> %s' % (short, e1, e2))
