"""Read real receiving documents with Claude.

Uploaded files (PDF invoices, packing slips, bills of lading, photos of pallet labels) are sent to the
Claude API in one request; Claude returns the receiving record as JSON that follows SCHEMA below.

Needs the Anthropic Python SDK (pip install anthropic) and an API key in ANTHROPIC_API_KEY.
The rest of the app keeps working without them; only "Read with AI" is unavailable.
"""
import base64, json, os, re

MODEL = os.environ.get('TRACEREADY_MODEL', 'claude-opus-5-5')
IMAGE_TYPES = {'image/jpeg', 'image/png', 'image/gif', 'image/webp'}
PDF = 'application/pdf'
SUPPORTED = IMAGE_TYPES | {PDF}

_s = {'type': 'string'}
_int_or_null = {'anyOf': [{'type': 'integer'}, {'type': 'null'}]}
SCHEMA = {
    'type': 'object',
    'additionalProperties': False,
    'required': ['supplier', 'supplier_street', 'supplier_city', 'supplier_state', 'supplier_zip', 'supplier_country',
                 'supplier_phone', 'supplier_email', 'po', 'bol', 'invoice', 'ship_date', 'receive_date', 'received_by',
                 'packer', 'carrier', 'lines', 'documents', 'notes'],
    'properties': {
        'supplier': _s, 'supplier_street': _s, 'supplier_city': _s, 'supplier_state': _s, 'supplier_zip': _s,
        'supplier_country': _s, 'supplier_phone': _s, 'supplier_email': _s,
        'po': _s, 'bol': _s, 'invoice': _s,
        'ship_date': _s, 'receive_date': _s, 'received_by': _s, 'packer': _s, 'carrier': _s,
        'lines': {'type': 'array', 'items': {
            'type': 'object', 'additionalProperties': False,
            'required': ['product', 'lot', 'qty_invoice', 'qty_packing_slip', 'unit', 'gtin', 'pack_date'],
            'properties': {'product': _s, 'lot': _s, 'qty_invoice': _int_or_null, 'qty_packing_slip': _int_or_null,
                           'unit': _s, 'gtin': _s, 'pack_date': _s}}},
        'documents': {'type': 'array', 'items': {
            'type': 'object', 'additionalProperties': False, 'required': ['file', 'kind'],
            'properties': {'file': {'type': 'integer'},
                           'kind': {'type': 'string', 'enum': ['inv', 'pk', 'bol', 'lbl', 'other']}}}},
        'notes': _s,
    },
}

PROMPT = """These files arrived with one inbound produce shipment at our warehouse (Green Valley Produce, Oakland, CA).
They are numbered in the order given: file 0, file 1, and so on. Read them and fill in the receiving record for FSMA 204.

Rules:
- Use only what is printed or handwritten on the documents. Never guess or invent a value. Write "" when a text field is not on any document.
- Dates as YYYY-MM-DD. ship_date is the ship / invoice date; receive_date is the date the shipment was received or signed for, if shown.
- One entry in "lines" per product (one per lot when a product has several lots), in the order they appear on the invoice.
- Record every product line printed or handwritten on any invoice, delivery ticket, packing slip or bill of lading in the files, even when the papers are scanned, handwritten, old, addressed to another customer, spread over several invoices, or bundled with other paperwork (a claim form, a letter, an envelope). Never leave "lines" empty because a document looks unrelated to this shipment: record its lines and say what looks wrong in "notes". Leave "lines" empty only when no file lists any product.
- When there are several invoices, write all invoice numbers in "invoice" separated by ", ", and use the earliest date as ship_date.
- "lot" is the traceability lot code for that line, from any document (invoice, packing slip or pallet label). If the lot code is missing everywhere, write "". If it is present but some characters are unreadable (smudged, cut off, blurry), copy what you can read and put "?" for each unreadable character, for example "RC-S?C-11?9-07". Do not fill in characters you cannot actually read.
- qty_invoice is the quantity on the invoice; qty_packing_slip is the quantity on the packing slip (or the bill of lading if there is no packing slip). Use null when that document is missing or does not list the line. Do not copy one into the other.
- unit as printed (for example CS for cases). gtin and pack_date come from pallet or case labels when shown.
- packer is the farm or packhouse that packed the product (often on the pallet label); write "" if not shown.
- "documents": for every file, say what it is: inv = invoice, pk = packing slip, bol = bill of lading, lbl = pallet or case label (or a photo of one), other = anything else. A file of several pages that contains an invoice is inv.
- "notes": one or two short sentences about anything a receiving clerk should double-check (illegible fields, documents that disagree, a file that does not belong to this shipment). Write "" if nothing.
"""


class ReaderError(Exception):
    """A problem the person can fix (no key, unsupported file); the message is shown on screen."""

MAX_PDF_PAGES = 100                  # Claude API limit per PDF
MAX_REQUEST_BYTES = 30 * 1024 * 1024  # files after base64 encoding; the API limit is 32 MB per request


def pdf_pages(path):
    """Page count of a PDF, or None if it cannot be told. Uses PyMuPDF or pypdf if installed, else a byte scan."""
    try:
        import pymupdf
        with pymupdf.open(path) as d:
            return len(d)
    except Exception:
        pass
    try:
        import pypdf
        return len(pypdf.PdfReader(path).pages)
    except Exception:
        pass
    with open(path, 'rb') as f:
        raw = f.read()
    counts = [int(n) for n in re.findall(rb'/Type\s*/Pages\b[^>]*?/Count\s+(\d+)', raw)]
    counts += [int(n) for n in re.findall(rb'/Count\s+(\d+)[^>]*?/Type\s*/Pages\b', raw)]
    return max(counts) if counts else None


def check_files(files):
    """Stop before calling the API when a file is too long or the upload is too big, with a message the person can act on."""
    total = 0
    for name, ctype, path in files:
        if ctype not in SUPPORTED:
            raise ReaderError('%s: only PDF, JPG, PNG, GIF and WebP files can be read. Convert it (for example HEIC photos to JPG) and upload again.' % name)
        size = os.path.getsize(path)
        total += (size + 2) // 3 * 4
        if ctype == PDF:
            n = pdf_pages(path)
            if n and n > MAX_PDF_PAGES:
                raise ReaderError('%s has %d pages; Claude can read at most %d pages per PDF. Upload only the pages for this shipment '
                                  '(invoice, packing slip, bill of lading, labels), usually 1 to 10 pages.' % (name, n, MAX_PDF_PAGES))
    if total > MAX_REQUEST_BYTES:
        raise ReaderError('These files are %.0f MB together; Claude can take about %d MB at once. Upload fewer or smaller files '
                          '(for example, photos at a lower resolution, or only the pages for this shipment).'
                          % (sum(os.path.getsize(p) for _, _, p in files) / 1048576, MAX_REQUEST_BYTES * 3 // 4 // 1048576))



def status():
    try:
        import anthropic  # noqa: F401
    except ImportError:
        return {'ready': False, 'reason': 'The Anthropic Python SDK is not installed. Run: pip install anthropic'}
    if not (os.environ.get('ANTHROPIC_API_KEY') or os.environ.get('ANTHROPIC_AUTH_TOKEN')):
        return {'ready': False, 'reason': 'No API key. Start the server with ANTHROPIC_API_KEY set, for example: ANTHROPIC_API_KEY=sk-ant-... python3 backend/app.py'}
    return {'ready': True, 'reason': '', 'model': MODEL}


def read(files):
    """files: list of (name, media_type, path). Returns the record as a dict that follows SCHEMA."""
    check_files(files)
    st = status()
    if not st['ready']:
        raise ReaderError(st['reason'])
    import anthropic

    content = []
    for i, (name, ctype, path) in enumerate(files):
        if ctype not in SUPPORTED:
            raise ReaderError('%s: only PDF, JPG, PNG, GIF and WebP files can be read. Convert it (for example HEIC photos to JPG) and upload again.' % name)
        with open(path, 'rb') as f:
            data = base64.standard_b64encode(f.read()).decode('ascii')
        content.append({'type': 'text', 'text': 'File %d: %s' % (i, name)})
        if ctype == PDF:
            content.append({'type': 'document', 'source': {'type': 'base64', 'media_type': PDF, 'data': data}})
        else:
            content.append({'type': 'image', 'source': {'type': 'base64', 'media_type': ctype, 'data': data}})
    content.append({'type': 'text', 'text': PROMPT})

    client = anthropic.Anthropic()
    try:
        resp = client.beta.messages.create(
            model=MODEL,
            max_tokens=16000,
            betas=['server-side-fallback-2026-07-01'],
            fallbacks='default',  # if a safety check declines, the API retries on a fallback model
            output_config={'effort': 'medium', 'format': {'type': 'json_schema', 'schema': SCHEMA}},
            messages=[{'role': 'user', 'content': content}],
        )
    except anthropic.AuthenticationError:
        raise ReaderError('The Anthropic API key was rejected. Check ANTHROPIC_API_KEY.')
    except anthropic.PermissionDeniedError:
        raise ReaderError('This API key is not allowed to use %s.' % MODEL)
    except anthropic.RateLimitError:
        raise ReaderError('The Claude API is busy (rate limit). Wait a minute and try again.')
    except anthropic.BadRequestError as e:
        raise ReaderError('Claude could not read these files: %s' % e.message)
    except anthropic.APIConnectionError:
        raise ReaderError('Could not reach the Claude API. Check the internet connection.')
    except anthropic.APIStatusError as e:
        raise ReaderError('Claude API error (%s). Try again in a moment.' % e.status_code)

    if resp.stop_reason == 'refusal':
        raise ReaderError('Claude declined to read these files.')
    if resp.stop_reason == 'max_tokens':
        raise ReaderError('The answer was cut off. Try uploading fewer files at once.')
    text = next((b.text for b in resp.content if b.type == 'text'), '')
    try:
        out = json.loads(text)
    except ValueError:
        raise ReaderError('Claude returned an answer that could not be read. Try again.')
    out['model'] = resp.model
    return out
