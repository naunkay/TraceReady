"""Adds more past (completed) records to data/seed/history.json so the History filters have something to show:
receiving cases with shipments, two FDA records requests and two recalls, from October 2026 (before the story).

Running it again replaces the records it added before (matched by case number); the original records stay.
Everything is fictional. Run from the project root:  python3 data/tools/add_history_records.py
"""
import csv, io, json, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SEED = os.path.join(ROOT, 'data', 'seed')


def load(n):
    with open(os.path.join(SEED, n), encoding='utf-8') as f:
        return json.load(f)


DESC = load('product_descriptions.json')
OUR = load('company.json')['location']
CUST = {c['c']: c for c in load('customers.json')}
SRC = {
    'Sunridge Farms': {'name': 'Sunridge Farms', 'phone': '(831) 555-0123', 'street': '2100 Abbott St', 'city': 'Salinas', 'state': 'CA', 'zip': '93901', 'country': 'USA'},
    'Valle Fresco Farms': {'name': 'Valle Fresco Farms', 'phone': '(559) 555-0161', 'street': '415 Orchard Ave', 'city': 'Fresno', 'state': 'CA', 'zip': '93706', 'country': 'USA'},
    'Coastal Herb Co.': {'name': 'Coastal Herb Co.', 'phone': '(805) 555-0119', 'street': '72 Mesa Rd', 'city': 'Oxnard', 'state': 'CA', 'zip': '93030', 'country': 'USA'},
    'Rio Claro Growers': {'name': 'Rio Claro Growers', 'phone': '(520) 555-0177', 'street': '88 Calle Mercado', 'city': 'Nogales', 'state': 'AZ', 'zip': '85621', 'country': 'USA'},
}


def t(s):
    return {'$t': s + ':00'}


def mdy(d):
    return '%s/%s/%s' % (d[5:7], d[8:10], d[:4])


def prod(p):
    d = DESC.get(p, ['', '', '', ''])
    return [p, '', d[0], d[1], d[2], d[3]]


def loc(l):
    return [l['name'], l['phone'], l['street'], l['city'], l['state'], l['zip'], l['country']]


def to_csv(head, rows):
    b = io.StringIO(); w = csv.writer(b, lineterminator='\n'); w.writerow(head); w.writerows(rows); return b.getvalue().strip()


# receiving cases: (id, supplier, created, recv done, owner, signer, [(lot, product, qty)], ship or None)
# ship = (ship case id, confirmed at, confirmed by, [(lot, customer, qty, date, invoice)])
RECV = [
    ('TR-2026-0338', 'Coastal Herb Co.', '2026-10-01T07:40', '2026-10-01T08:15', 'David Kim', 'David Kim',
     [('CH-CIL-1001-02', 'Cilantro', 15), ('CH-GON-1001-04', 'Green onions', 10)],
     ('TR-2026-0339', '2026-10-02T14:05', 'Ana Ruiz', [('CH-CIL-1001-02', 'FreshWay Market #12', 8, '2026-10-02', 'GVP-30102'), ('CH-GON-1001-04', 'FreshWay Market #12', 5, '2026-10-02', 'GVP-30102'),
                                                         ('CH-CIL-1001-02', 'Sunset Corner Market', 7, '2026-10-02', 'GVP-30104')])),
    ('TR-2026-0352', 'Sunridge Farms', '2026-10-09T07:35', '2026-10-09T09:10', 'David Kim', 'Maria Lopez',
     [('SR-ROM-1009-B04', 'Romaine hearts 3ct', 48)],
     ('TR-2026-0353', '2026-10-10T15:20', 'Ana Ruiz', [('SR-ROM-1009-B04', 'FreshWay Market #12', 20, '2026-10-10', 'GVP-30188'), ('SR-ROM-1009-B04', 'Hillcrest Grocery', 16, '2026-10-10', 'GVP-30190'),
                                                         ('SR-ROM-1009-B04', 'Sunset Corner Market', 12, '2026-10-10', 'GVP-30193')])),
    ('TR-2026-0361', 'Valle Fresco Farms', '2026-10-15T08:02', '2026-10-15T08:47', 'Ana Ruiz', 'Maria Lopez',
     [('VF-BP-1014-03', 'Red bell peppers', 30), ('VF-JAL-1014-01', 'Jalapeño peppers', 20)],
     ('TR-2026-0362', '2026-10-16T13:30', 'Ana Ruiz', [('VF-BP-1014-03', 'Hillcrest Grocery', 12, '2026-10-16', 'GVP-30221'), ('VF-JAL-1014-01', 'Hillcrest Grocery', 8, '2026-10-16', 'GVP-30221'),
                                                         ('VF-BP-1014-03', 'Sunset Corner Market', 10, '2026-10-16', 'GVP-30224')])),
    ('TR-2026-0372', 'Sunridge Farms', '2026-10-21T07:20', '2026-10-21T08:05', 'David Kim', 'Maria Lopez',
     [('SR-SPN-1020-07', 'Baby spinach 2.5 lb', 25)], None),
    ('TR-2026-0388', 'Rio Claro Growers', '2026-10-27T07:55', '2026-10-27T10:12', 'Ana Ruiz', 'Maria Lopez',
     [('RC-ENG-1026-01', 'English cucumbers', 40), ('RC-SLC-1026-03', 'Slicer cucumbers', 30)],
     ('TR-2026-0389', '2026-10-28T16:40', 'Ana Ruiz', [('RC-ENG-1026-01', 'FreshWay Market #12', 15, '2026-10-28', 'GVP-30297'), ('RC-SLC-1026-03', 'FreshWay Market #12', 10, '2026-10-28', 'GVP-30297'),
                                                         ('RC-ENG-1026-01', 'Hillcrest Grocery', 12, '2026-10-28', 'GVP-30299'), ('RC-SLC-1026-03', 'Hillcrest Grocery', 10, '2026-10-28', 'GVP-30299')])),
]
# FDA records requests: (id, supplier, lots, created, completed, owner, signer)
FDA = [
    ('FDA-2026-0009', 'Sunridge Farms', ['SR-ROM-1009-B04'], '2026-10-20T09:05', '2026-10-20T11:40', 'Maria Lopez', 'Maria Lopez'),
    ('FDA-2026-0010', 'Valle Fresco Farms', ['VF-BP-1014-03'], '2026-10-30T13:10', '2026-10-31T09:30', 'Ana Ruiz', 'Maria Lopez'),
]
# recalls: (id, supplier, lot, created, notice sent, completed, owner, signer, {customer: (destroyed, sold, reply at, calls)})
RECALL = [
    ('INC-2026-0004', 'Coastal Herb Co.', 'CH-CIL-1001-02', '2026-10-05T10:00', '2026-10-05T10:25', '2026-10-07T14:25', 'David Kim', 'David Kim',
     {'FreshWay Market #12': (8, 0, '2026-10-05 15:10', 0), 'Sunset Corner Market': (5, 2, '2026-10-06 11:45', 1)}),
    ('INC-2026-0005', 'Sunridge Farms', 'SR-ROM-1009-B04', '2026-10-21T08:30', '2026-10-21T09:00', '2026-10-24T16:10', 'Maria Lopez', 'Maria Lopez',
     {'FreshWay Market #12': (18, 2, '2026-10-21 13:20', 0), 'Hillcrest Grocery': (16, 0, '2026-10-21 16:05', 0), 'Sunset Corner Market': (12, 0, '2026-10-22 10:30', 2)}),
]

recs, recv_rows, ship_rows, lot_info = [], {}, {}, {}
for cid, sup, created, done, owner, signer, lines, ship in RECV:
    src = SRC[sup]
    rows = [[lot, q, 'CS'] + prod(p) + loc(src) + loc(OUR) + [mdy(created[:10])] + loc(src) + ['', 'Invoice', 'INV-' + cid[-4:], '', '', cid, 'Reviewed and signed', owner, created.replace('T', ' ')]
            for lot, p, q in lines]
    for r in rows:
        recv_rows.setdefault(r[0], []).append(r[:36])
    r = {'type': 'recv', 'lots': ', '.join(l[0] for l in lines), 'id': cid, 'supplier': sup, 'products': ', '.join(dict.fromkeys(l[1] for l in lines)),
         'created': t(created), 'completed': t(done), 'owner': owner, 'signer': signer,
         'csv': to_csv(['Case', 'Supplier', 'Products', 'Owner', 'Created', 'Completed', 'Signed by'], [[cid, sup, ', '.join(l[1] for l in lines), owner, created.replace('T', ' '), done.replace('T', ' '), signer]]),
         'lineQty': {l[0]: l[2] for l in lines}, 'src': src, 'lotProd': {l[0]: l[1] for l in lines},
         'tabs': [{'n': 'tabRecv', 'rows': rows}]}
    for lot, p, q in lines:
        lot_info[lot] = (p, src, cid)
    if ship:
        sid, ts, by, out = ship
        r['recvDone'], r['completed'] = r['completed'], t(ts)
        r['ship'] = {'id': sid, 'ts': t(ts), 'owner': by, 'by': by}
        r['shipments'] = {}
        for lot, cu, q, d, inv in out:
            c = CUST[cu]
            r['shipments'].setdefault(lot, []).append({'d': d, 'c': cu, 'inv': inv, 'q': q, 'loc': c['loc']})
            ship_rows.setdefault(lot, []).append([lot, q, 'CS'] + prod(lot_info[lot][0]) + loc(c['loc']) + loc(OUR) + [mdy(d)] + loc(src) + ['', 'Invoice', inv, '', ''])
    recs.append(r)

for fid, sup, lots, created, done, owner, signer in FDA:
    sr = [x for l in lots for x in ship_rows.get(l, [])]
    rr = [x for l in lots for x in recv_rows.get(l, [])]
    recs.append({'type': 'fda', 'id': fid, 'lots': ', '.join(lots), 'supplier': sup, 'products': ', '.join(dict.fromkeys(lot_info[l][0] for l in lots)),
                 'created': t(created), 'completed': t(done), 'owner': owner, 'signer': signer, 'lineQty': {},
                 'csv': '',
                 'tabs': [{'n': 'tabShip', 'rows': sr}, {'n': 'tabRecv', 'rows': rr}]})

ship_by_lot = {}
for r in recs:
    for lot, outs in (r.get('shipments') or {}).items():
        ship_by_lot[lot] = outs
for iid, sup, lot, created, sent, done, owner, signer, replies in RECALL:
    resp, inc = [], []
    for o in ship_by_lot[lot]:
        cu = CUST[o['c']]; d, s, at, calls = replies[o['c']]
        short = o['c'].split(' ')[0]
        resp.append([o['c'], lot, o['q'], d, s, 'Compactor / landfill', mdy(at[:10]), cu['contact'], '%s_reply.eml; %s_photo.jpg; %s_destruction_form.pdf' % (short, short, short), 'Confirmed'])
        l = cu['loc']
        inc.append([iid, lot, o['c'], cu['contact'], l['phone'], l['street'], l['city'], l['state'], l['zip'], mdy(o['d']), o['inv'], o['q'], sent.replace('T', ' '), calls, at, d, s, 'Photo + signed form'])
    recs.append({'type': 'recall', 'id': iid, 'lots': lot, 'supplier': sup, 'products': lot_info[lot][0], 'created': t(created), 'completed': t(done),
                 'owner': owner, 'signer': signer, 'lineQty': {}, 'csv': '',
                 'tabs': [{'n': 'sheetTab', 'rows': resp}, {'n': 'logTab', 'rows': inc}]})

path = os.path.join(SEED, 'history.json')
h = load('history.json')
mine = {r['id'] for r in recs}
keep = [r for r in h['records'] if r['id'] not in mine]
# newest first, like the story adds them
h['records'] = sorted(keep + recs, key=lambda r: r['completed']['$t'], reverse=True)
with open(path, 'w', encoding='utf-8') as f:
    json.dump(h, f, indent=2, ensure_ascii=False); f.write('\n')
print('history.json: %d records (%d added)' % (len(h['records']), len(recs)))
for r in h['records']:
    print('  %-14s %-7s %-20s %s' % (r['id'], r['type'], r['supplier'], r['products']))
