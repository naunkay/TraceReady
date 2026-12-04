/* TraceReady – upload your own receiving documents.
 *
 * Step 1 gets an "Upload your documents" card next to the sample folder. Files go to the server
 * (POST /api/uploads); "Read with AI" sends them to Claude (POST /api/read), which returns the
 * receiving record. That record becomes the case's scenario (SC['u…']), so Steps 2–5 (check,
 * verify, sign, FDA export) run on the real data. Step 2 shows the real files as the evidence,
 * and Step 4 lets you type the lot code the supplier sends back.
 */
(function () {
  add({
    upTitle: ['Upload your documents', '上傳你的文件', 'Sube tus documentos'],
    upSub: ['Invoice, packing slip, bill of lading and photos of the pallet labels for one shipment. PDF, JPG or PNG.', '同一批貨的發票、裝箱單、提單和棧板標籤照片。PDF、JPG 或 PNG。', 'Factura, lista de empaque, conocimiento de embarque y fotos de las etiquetas de un envío. PDF, JPG o PNG.'],
    upChoose: ['Choose files', '選擇檔案', 'Elegir archivos'],
    upDrop: ['or drag them here', '或拖曳到這裡', 'o arrástralos aquí'],
    upRemove: ['Remove', '移除', 'Quitar'],
    upRead: ['Read with AI', '用 AI 讀取', 'Leer con IA'],
    upReading: ['Claude is reading the documents… (up to a minute)', 'Claude 正在讀取文件…（最多約一分鐘）', 'Claude está leyendo los documentos… (hasta un minuto)'],
    upOr: ['Or try the sample shipment', '或試試範例貨運', 'O prueba el envío de ejemplo'],
    upOffline: ['Uploading your own files needs the server: run python3 backend/app.py and open http://localhost:8000.', '上傳自己的檔案需要伺服器：執行 python3 backend/app.py 並開啟 http://localhost:8000。', 'Para subir tus archivos se necesita el servidor: ejecuta python3 backend/app.py y abre http://localhost:8000.'],
    upNoAi: ['AI reading is not set up', 'AI 讀取尚未設定', 'La lectura con IA no está configurada'],
    upNoLines: ['No product lines were found in these documents. Check that they belong to one inbound shipment.', '這些文件裡找不到品項。請確認它們屬於同一批進貨。', 'No se encontraron productos en estos documentos. Verifica que sean de un mismo envío.'],
    upFailed: ['Upload failed', '上傳失敗', 'Error al subir'],
    upReadBy: ['Read by {m}', '由 {m} 讀取', 'Leído por {m}'],
    upNotes: ['AI notes', 'AI 備註', 'Notas de la IA'],
    upCheck: ['Check every field against the document before signing. The AI can misread.', '簽名前請逐一對照文件核對每個欄位，AI 可能讀錯。', 'Revisa cada campo con el documento antes de firmar. La IA puede equivocarse.'],
    upOpen: ['Open in new tab', '在新分頁開啟', 'Abrir en otra pestaña'],
    k_other: ['Other document', '其他文件', 'Otro documento'],
    lotInT: ['Lot code the supplier sent for {product}', '供應商提供的 {product} 批號', 'Lote enviado por el proveedor para {product}'],
    lotInSub: ['When the supplier replies, type the lot code from their email or label photo.', '供應商回覆後，輸入他們 email 或標籤照片上的批號。', 'Cuando el proveedor responda, escribe el lote de su correo o foto de la etiqueta.'],
    lotInBtn: ['Use this lot code', '使用這個批號', 'Usar este lote'],
    mailHint: ['Opens your email app with this message', '會開啟你的郵件程式並帶入這封信', 'Abre tu app de correo con este mensaje'],
    mManual: ['Lot code for {product} received from the supplier: {lot}', '收到供應商提供的 {product} 批號：{lot}', 'Lote de {product} recibido del proveedor: {lot}']
  });

  var AI = { ready: false, reason: '', model: '' };
  function refreshStatus() {
    fetch('/api/read/status').then(function (r) { return r.json(); }).then(function (s) { AI = s; render0(); }).catch(function () {});
  }
  setTimeout(refreshStatus, 300);

  function realOf(c) { if (!c.real) c.real = { files: [], reading: false, err: '' }; return c.real; }
  function isReal(c) { return !!(c && c.scen && SC[c.scen] && SC[c.scen].real); }
  function extOf(name) { var m = /\.([A-Za-z0-9]+)$/.exec(name || ''); return m ? m[1].toUpperCase().slice(0, 4) : 'FILE'; }
  function kb(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
  function L() { var li = LANGS.indexOf(S.lang), t = {}; for (var k in T) t[k] = T[k][li]; return t; }

  // ---------- uploading ----------
  function addFiles(list) {
    var c = C(); if (!c || (c.scen && !isReal(c)) || c.grouped) return;
    var R = realOf(c); R.err = '';
    Array.prototype.forEach.call(list, function (file) {
      var f = { key: Math.random().toString(36).slice(2), name: file.name, type: file.type, size: file.size, ext: extOf(file.name), pct: 0, srv: null, err: '' };
      R.files.push(f);
      var x = new XMLHttpRequest();
      x.open('POST', '/api/uploads');
      x.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
      x.setRequestHeader('X-File-Name', encodeURIComponent(file.name));
      x.upload.onprogress = function (e) { if (e.lengthComputable) { f.pct = Math.round(e.loaded * 100 / e.total); render(); } };
      x.onload = function () {
        var r = {}; try { r = JSON.parse(x.responseText); } catch (e) { /* not JSON */ }
        if (x.status === 200 && r.id) { f.srv = r; f.pct = 100; } else f.err = r.error || (L().upFailed + ' (' + x.status + ')');
        render0();
      };
      x.onerror = function () { f.err = L().upFailed; render0(); };
      x.send(file);
    });
    if (!c.tStart) c.tStart = nowG();
    render0();
  }
  root.addEventListener('change', function (e) { if (e.target.id === 'realFile') addFiles(e.target.files); });
  root.addEventListener('dragover', function (e) { var z = e.target.closest && e.target.closest('#realDrop'); if (z) { e.preventDefault(); z.classList.add('over'); } });
  root.addEventListener('dragleave', function (e) { var z = e.target.closest && e.target.closest('#realDrop'); if (z) z.classList.remove('over'); });
  root.addEventListener('drop', function (e) { var z = e.target.closest && e.target.closest('#realDrop'); if (z) { e.preventDefault(); addFiles(e.dataTransfer.files); } });

  // ---------- reading with Claude ----------
  function readNow() {
    var c = C(), R = realOf(c), ok = R.files.filter(function (f) { return f.srv; });
    if (!ok.length || R.reading) return;
    R.reading = true; R.err = ''; render0();
    fetch('/api/read', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ok.map(function (f) { return f.srv.id; }) }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status)); return j; }); })
      .then(function (rec) {
        R.reading = false;
        if (!rec.lines || !rec.lines.length) { R.err = L().upNoLines; render0(); return; }
        var key = 'u' + c.id;
        SC[key] = scenarioFrom(rec, ok);
        c.scen = key; c.open = key;
        ok.forEach(function (f) { c.up[f.srv.id] = 100; });
        c.grouped = true; c.created = nowG(); c.lastUpdate = c.created; c.step = 2;
        c.docId = SC[key].files[0].kind; c.realDoc = 0; c.sel = 'supplier'; c.hk = '';
        log(c, c.owner, 'a_group'); log(c, 'TraceReady', 'a_extract');
        render0();
      })
      .catch(function (e) { R.reading = false; R.err = e.message; render0(); });
  }
  function scenarioFrom(r, files) {
    var kind = {}; (r.documents || []).forEach(function (d) { kind[d.file] = d.kind; });
    var place = [r.supplier_city, r.supplier_state].filter(Boolean).join(', ');
    var sc = {
      real: true, model: r.model, notes: r.notes || '',
      supplier: r.supplier, addr: place, po: r.po, bol: r.bol, inv: r.invoice, ship: r.ship_date, recv: r.receive_date,
      signer: r.received_by, packer: r.packer, email: r.supplier_email,
      loc: { name: r.supplier, phone: r.supplier_phone, street: r.supplier_street, city: r.supplier_city, state: r.supplier_state, zip: r.supplier_zip, country: r.supplier_country },
      files: files.map(function (f, i) { return { id: f.srv.id, name: f.name, kind: kind[i] || 'other', ext: f.ext, url: f.srv.url, type: f.srv.type }; }),
      lines: r.lines.map(function (l) {
        var qi = l.qty_invoice != null ? l.qty_invoice : (l.qty_packing_slip != null ? l.qty_packing_slip : 0);
        var qp = l.qty_packing_slip != null ? l.qty_packing_slip : qi;
        return { p: l.product, lot: l.lot || '', realLot: '', qi: qi, qp: qp, unit: l.unit || 'CS', gtin: l.gtin || '', pack: l.pack_date || '' };
      })
    };
    sc.lines.forEach(function (ln) { ln.missingLot = lotUnreadable(ln.lot); ln.conflict = ln.qi !== ln.qp; });
    return sc;
  }

  // ---------- Step 1 ----------
  function realCard(t, tp, c) {
    var R = realOf(c), H = [];
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px"><div><h2 style="margin:0;font-size:20px">' + esc(t.upTitle) + '</h2><div style="margin-top:4px;font-size:15px;color:#5B636B">' + esc(t.upSub) + '</div></div>');
    if (!window.TR || !TR.online) {
      H.push('<div style="background:#FEF3C7;border-radius:10px;padding:12px 14px;font-size:15px;color:#7A3E06">' + esc(t.upOffline) + '</div></section>');
      return H.join('');
    }
    H.push('<label id="realDrop" class="dropz"><input type="file" id="realFile" multiple accept=".pdf,.jpg,.jpeg,.png,.gif,.webp,application/pdf,image/*" style="position:absolute;width:1px;height:1px;opacity:0">' +
      '<svg width="36" height="36" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 27V9m0 0l-7 7m7-7l7 7M8 30v3h24v-3" stroke="#1F6F5C" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<span class="btn sm" style="pointer-events:none">' + esc(t.upChoose) + '</span><span style="color:#5B636B;font-size:15px">' + esc(t.upDrop) + '</span></label>');
    R.files.forEach(function (f, i) {
      var w = f.err ? 100 : f.pct;
      H.push('<div class="frow"><span class="ficon">' + esc(f.ext) + '</span><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;gap:8px;font-size:15px"><span style="font-weight:600;word-break:break-all">' + esc(f.name) + '</span><span style="color:' + (f.err ? '#912018' : '#5B636B') + ';white-space:nowrap">' + esc(f.err ? f.err : (f.srv ? t.uploaded + ' · ' + kb(f.size) : w + '%')) + '</span></div><div class="bar"><span style="width:' + w + '%;' + (f.err ? 'background:#D92D20' : '') + '"></span></div></div>' +
        '<button type="button" class="btn ghost sm" ' + (R.reading ? 'disabled' : '') + ' ' + A(function () { R.files.splice(i, 1); render0(); }) + '>' + esc(t.upRemove) + '</button></div>');
    });
    var ready = R.files.length && R.files.every(function (f) { return f.srv || f.err; }) && R.files.some(function (f) { return f.srv; });
    if (R.files.length && !AI.ready) H.push('<div role="alert" style="background:#FEF3C7;border-radius:10px;padding:12px 14px;font-size:15px;color:#7A3E06"><strong>' + esc(t.upNoAi) + '.</strong> ' + esc(AI.reason || '') + '</div>');
    if (R.err) H.push('<div role="alert" style="background:#FEE4E2;border-radius:10px;padding:12px 14px;font-size:15px;color:#912018">⚠ ' + esc(R.err) + '</div>');
    if (R.reading) H.push('<div style="display:flex;align-items:center;gap:10px;font-size:16px;color:#1F6F5C"><span class="spin"></span>' + esc(t.upReading) + '</div>');
    else if (R.files.length) H.push('<div style="display:flex;justify-content:flex-end"><button type="button" class="btn" ' + (ready && AI.ready ? '' : 'disabled') + ' ' + A(readNow) + '>' + esc(t.upRead) + ' →</button></div>');
    H.push('</section>');
    return H.join('');
  }
  var _step1 = step1;
  step1 = function (t, tp, c) {
    if (c.scen && !isReal(c)) return _step1(t, tp, c);       // using the sample folder
    if (isReal(c)) return realCard(t, tp, c) + '<div style="display:flex;justify-content:flex-end"><button type="button" class="btn" ' + A(function () { upd(function (x) { x.step = 2; }); }) + '>' + esc(t.cont) + ' →</button></div>';
    var started = realOf(c).files.length > 0;
    return realCard(t, tp, c) + (started ? '' : '<div class="lbl" style="margin-top:4px">' + esc(t.upOr) + '</div>' + _step1(t, tp, c));
  };

  // ---------- Step 2: the evidence is the real file ----------
  var _step2 = step2;
  step2 = function (t, tp, c) {
    var html = _step2(t, tp, c);
    if (!isReal(c)) return html;
    var sc = SC[c.scen], cut = html.indexOf('<section class="card"', html.indexOf('<section class="card"') + 1);
    var idx = sc.files[c.realDoc] && sc.files[c.realDoc].kind === c.docId ? c.realDoc : -1;
    if (idx < 0) sc.files.forEach(function (f, i) { if (idx < 0 && f.kind === c.docId) idx = i; });
    if (idx < 0) idx = c.realDoc || 0;
    var f = sc.files[idx], H = [];
    H.push('<section class="card" style="flex:1 1 480px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><h2 style="margin:0;font-size:20px">' + esc(t.evidence) + '</h2><span class="chip ok">' + esc(fmt(t.upReadBy, { m: sc.model || 'Claude' })) + '</span></div>');
    H.push('<div style="font-size:14px;color:#7A3E06;background:#FEF3C7;border-radius:8px;padding:8px 12px">' + esc(t.upCheck) + '</div>');
    if (sc.notes) H.push('<div style="font-size:15px;background:#F4F5F2;border-radius:8px;padding:10px 12px"><strong>' + esc(t.upNotes) + ':</strong> ' + esc(sc.notes) + '</div>');
    H.push('<div style="display:flex;gap:8px;flex-wrap:wrap">');
    sc.files.forEach(function (g, i) { H.push('<button type="button" class="tab ' + (i === idx ? 'on' : '') + '" title="' + esc(g.name) + '" ' + A(function () { upd(function (x) { x.realDoc = i; x.docId = g.kind; x.hk = ''; }); }) + '>' + esc(t['k_' + g.kind] || g.kind) + '</button>'); });
    H.push('</div><div style="display:flex;justify-content:space-between;gap:8px;font-size:14px;color:#5B636B"><span style="word-break:break-all">' + esc(f.name) + '</span><a href="' + esc(f.url) + '" target="_blank" rel="noopener">' + esc(t.upOpen) + '</a></div>');
    if (f.type === 'application/pdf') H.push('<iframe src="' + esc(f.url) + '#view=FitH" title="' + esc(f.name) + '" style="width:100%;height:680px;border:1px solid #D5D9D5;border-radius:8px;background:#fff"></iframe>');
    else H.push('<img src="' + esc(f.url) + '" alt="' + esc(f.name) + '" style="display:block;width:100%;height:auto;border:1px solid #D5D9D5;border-radius:8px">');
    H.push('</section></div>');
    return cut > 0 ? html.slice(0, cut) + H.join('') : html;
  };

  // ---------- Step 4: "Send request" also opens the email app with the draft ----------
  // The case still moves to "waiting" in the app; the email app shows that the request can go out for real.
  function mailtoFor(c, p, t) {
    var sc = SC[c.scen], v = { product: p.ln.p, po: sc.po, recv: sc.recv, qty: p.ln.qp, supplier: sc.supplier, lot: p.ln.realLot };
    return 'mailto:' + encodeURIComponent(sc.email || '') + '?subject=' + encodeURIComponent(fmt(t.mSubj, v)) + '&body=' + encodeURIComponent(fmt(t.mReq, v));
  }
  function withMailto(html, t, c) {
    var from = 0;
    probsOf(c).forEach(function (p) {
      if (p.kind !== 'miss' || lotOf(c, p.id).stage !== 'draft') return;
      var m = new RegExp('<button type="button" class="btn" (data-a="\\d+")>' + esc(t.sendReq).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</button>').exec(html.slice(from));
      if (!m) return;
      var at = from + m.index, btn = '<button type="button" class="btn" ' + m[1] + ' data-mailto="' + esc(mailtoFor(c, p, t)) + '">' + esc(t.sendReq) + '</button>';
      var hint = '<span style="margin-left:10px;font-size:14px;color:#5B636B">' + esc(t.mailHint) + '</span>';
      html = html.slice(0, at) + btn + hint + html.slice(at + m[0].length);
      from = at + btn.length + hint.length;
    });
    return html;
  }
  root.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-mailto]');
    if (!el || el.disabled) return;
    var a = document.createElement('a'); a.href = el.getAttribute('data-mailto'); a.style.display = 'none';
    document.body.appendChild(a); a.click(); a.remove();   // opens Mail / Outlook / Gmail with the message filled in
  }, true);

  // ---------- demo supplier replies for uploaded cases ----------
  // An uploaded case joins the story like the sample one: after "Send request" the supplier first answers
  // "still checking", then (after a follow-up) sends the lot code with a label photo, each with a NEW notice.
  var _mainCase = mainCase;
  mainCase = function () {
    var first = null, open = null;
    for (var k in S.cases) {
      var c = S.cases[k];
      if (!c.grouped || !(c.scen === 's2' || isReal(c))) continue;
      first = first || c; if (!c.signed && !open) open = c;
    }
    return open || first || _mainCase();
  };
  function missId(c) { var p = probsOf(c).filter(function (x) { return x.kind === 'miss'; })[0]; return p ? p.id : 'm1'; }
  function demoLot(c, ln) {
    var known = (SC.s2.lines || []).filter(function (o) { return o.gtin && o.gtin === ln.gtin && o.realLot; })[0];
    if (known) return known.realLot;                          // the demo documents use the story's GTINs
    var sc = SC[c.scen], words = (sc.supplier || 'XX').replace(/[^A-Za-z ]/g, '').split(/\s+/).filter(Boolean);
    var pre = (words[0] || 'X')[0] + (words[1] || words[0] || 'X')[0];
    var key = (ln.p || 'LOT').replace(/^(cucumbers?|peppers?|tomatoes?|lettuce),?\s*/i, '').replace(/[^A-Za-z]/g, '').slice(0, 3) || 'LOT';
    var d = (ln.pack || sc.ship || '').replace(/-/g, '');
    return (pre + '-' + key + '-' + (d.length === 8 ? d.slice(4) : '0000') + '-07').toUpperCase();
  }
  EVENTS[0].ok = function () { var c = mainCase(), l = c && lotOf(c, missId(c)); return !!c && l.stage === 'waiting' && l.replies === 0; };
  EVENTS[0].run = function (ts) { var c = mainCase(); S.clock = ts; supplierReply(c, missId(c), false); c.unread = true; };
  EVENTS[1].ok = function () { var c = mainCase(), l = c && lotOf(c, missId(c)); return !!c && l.stage === 'waiting' && l.replies >= 1; };
  EVENTS[1].run = function (ts) {
    var c = mainCase(), id = missId(c), ln = SC[c.scen].lines[+id.slice(1)];
    if (!ln.realLot) ln.realLot = demoLot(c, ln);
    S.clock = ts; supplierReply(c, id, true); c.unread = true;
  };

  // ---------- Step 4: type in the lot code the supplier sends (uploaded cases outside the story) ----------
  var _step4 = step4;
  step4 = function (t, tp, li, c) {
    var html = withMailto(_step4(t, tp, li, c), t, c);
    if (!isReal(c) || mainCase() === c) return html;      // the story sends the demo replies for this case
    var H = [];
    probsOf(c).forEach(function (p) {
      if (p.kind !== 'miss') return;
      var l = lotOf(c, p.id);
      if (l.stage !== 'waiting' && l.stage !== 'update') return;
      var id = 'lotIn_' + p.i;
      H.push('<div class="card" style="display:flex;flex-direction:column;gap:10px"><div style="font-size:18px;font-weight:700">' + esc(fmt(t.lotInT, { product: p.ln.p })) + '</div><div style="font-size:15px;color:#4A535C">' + esc(t.lotInSub) + '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap"><input id="' + id + '" type="text" autocomplete="off" placeholder="' + esc(p.ln.lot || 'ABC-1109-07') + '" style="flex:1 1 220px;min-height:44px;padding:0 12px;border:1px solid #C9CEC9;border-radius:10px;font-size:17px;font-family:\'Courier New\',monospace">' +
        '<button type="button" class="btn" ' + A(function () {
          var v = (document.getElementById(id).value || '').trim().toUpperCase(); if (!v) return;
          var now = nowG(); p.ln.realLot = v; l.replies++; l.thread.push({ from: 'sup', kind: 'mManual', ts: now }); l.stage = 'gotlot';
          c.audit.push({ ts: now, who: SC[c.scen].supplier, k: 'a_gotlot', o: { product: p.ln.p } }); c.lastUpdate = now; render0();
        }) + '>' + esc(t.lotInBtn) + '</button></div></div>');
    });
    var mark = '<div class="card" style="display:flex;flex-direction:column;gap:12px;border-width:2px;border-color:#1B2128">';
    var at = html.indexOf(mark);
    return H.length && at > 0 ? html.slice(0, at) + H.join('') + html.slice(at) : html;
  };

  render0();
})();
