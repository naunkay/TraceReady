/* TraceReady – web page engine.
 * Screens, story events, translations (EN / 中文 / ES), signature pad and FDA tables.
 * The built-in values are the same as the files in data/seed/; when the page is served by
 * backend/app.py, js/api.js replaces them with what the server loads from data/ and saves
 * every change to the database. The first screen is drawn by api.js once that is done.
 */

var LANGS = ['en', 'zh', 'es'];
var T = {
  demo: ['Demo', '示範', 'Demo'],
  language: ['Language', '語言', 'Idioma'],
  restart: ['Restart', '重新開始', 'Reiniciar'],
  st1: ['Upload', '上傳文件', 'Subir'],
  st2: ['Extract', '擷取資料', 'Extraer'],
  st3: ['Check', '找出問題', 'Revisar'],
  st4: ['Verify', '人工確認', 'Verificar'],
  st5: ['Export', '匯出與成效', 'Exportar'],
  stepOf: ['Step', '步驟', 'Paso'],
  h1: ['Upload receiving documents', '上傳收貨文件', 'Subir documentos de recepción'],
  sub1: ['A shipment just arrived. Upload the papers that came with it.', '一車貨剛到倉庫，把隨貨來的單據傳上來。', 'Acaba de llegar un envío. Sube los documentos que vinieron con él.'],
  h2: ['Extract and organize', '自動擷取、整理成表', 'Extraer y organizar'],
  sub2: ['TraceReady fills in the record. Click any value to see where it came from.', 'TraceReady 自動填好紀錄。點任一個值，就能看到它出自哪份文件。', 'TraceReady completa el registro. Haz clic en un valor para ver de dónde salió.'],
  h3: ['Find missing or conflicting data', '找出缺漏或矛盾的資料', 'Detectar datos faltantes o contradictorios'],
  sub3: ['Rules check the record. TraceReady flags problems but never guesses an answer.', '規則自動檢查紀錄。系統只標出問題，絕不自己猜答案。', 'Las reglas revisan el registro. TraceReady marca problemas, pero nunca adivina.'],
  h4: ['Verify and approve', '人工確認與簽核', 'Verificar y aprobar'],
  sub4: ['A person decides. Every change is saved with who, when and why.', '由人做決定。每次修改都記下誰、何時、為什麼。', 'Una persona decide. Cada cambio guarda quién, cuándo y por qué.'],
  h5: ['Export and show the value', '匯出與成效', 'Exportar y mostrar el valor'],
  sub5: ['Download the reviewed record and see what this run measured.', '下載已審核的紀錄，看看這次實際量到的成效。', 'Descarga el registro revisado y mira lo que se midió.'],
  demoFiles: ['Supplier documents', '供應商文件', 'Documentos del proveedor'],
  pickFolder: ['Pick one scenario folder', '選一個劇本資料夾', 'Elige una carpeta de escenario'],
  s1t: ['S1 · Clean receipt', 'S1 · 一筆乾淨的收貨', 'S1 · Recepción sin problemas'],
  s1d: ['Cucumbers and peppers. Everything matches.', '小黃瓜與甜椒，所有資料都對得上。', 'Pepinos y pimientos. Todo coincide.'],
  s2t: ['S2 · Missing lot code', 'S2 · 缺少批號', 'S2 · Falta código de lote'],
  s2d: ['Tomatoes and cilantro. A lot code is missing and a quantity conflicts.', '番茄與香菜：缺一個批號，還有一個數量對不上。', 'Tomates y cilantro. Falta un código de lote y una cantidad no coincide.'],
  s3t: ['S3 · FDA request', 'S3 · FDA 調閱紀錄', 'S3 · Solicitud de la FDA'],
  s3d: ['Romaine. The FDA asks for the records of one lot.', '蘿蔓萵苣：FDA 要求調閱某一批的紀錄。', 'Lechuga romana. La FDA pide los registros de un lote.'],
  upload: ['Upload', '上傳', 'Subir'],
  uploading: ['Uploading…', '上傳中…', 'Subiendo…'],
  uploaded: ['Uploaded', '已上傳', 'Subido'],
  uploadAll: ['Upload all', '全部上傳', 'Subir todo'],
  locked: ['Restart to switch scenario', '要換劇本請按「重新開始」', 'Reinicia para cambiar de escenario'],
  caseTitle: ['Receiving case', '收貨案件', 'Caso de recepción'],
  dropEmpty: ['Files you upload appear here.', '上傳的文件會出現在這裡。', 'Los archivos que subas aparecerán aquí.'],
  groupTitle: ['These files belong to one receiving case', '這些文件屬於同一筆收貨', 'Estos archivos pertenecen a un mismo caso de recepción'],
  matchedBy: ['Matched by', '比對依據', 'Coinciden por'],
  confirmGroup: ['Confirm and continue', '確認並繼續', 'Confirmar y continuar'],
  k_inv: ['Invoice', '發票', 'Factura'],
  k_pk: ['Packing slip', '裝箱單', 'Lista de empaque'],
  k_bol: ['Bill of lading', '提單', 'Conocimiento de embarque'],
  k_lbl: ['Pallet label photo', '棧板標籤照片', 'Foto de etiqueta de tarima'],
  k_csv: ['Outbound deliveries', '出貨紀錄', 'Entregas salientes'],
  record: ['Extracted record', '擷取出的紀錄', 'Registro extraído'],
  evidence: ['Source document', '原始文件', 'Documento de origen'],
  supplier: ['Supplier', '供應商', 'Proveedor'],
  poL: ['PO number', '採購單號', 'Orden de compra'],
  shipL: ['Ship date', '出貨日', 'Fecha de envío'],
  recvL: ['Received date', '收貨日', 'Fecha de recepción'],
  sourceL: ['Lot code source', '批號來源', 'Origen del código de lote'],
  productL: ['Product', '品項', 'Producto'],
  lotL: ['Lot code', '批號', 'Código de lote'],
  qtyL: ['Quantity', '數量', 'Cantidad'],
  unitL: ['Unit', '單位', 'Unidad'],
  lines: ['Products', '品項明細', 'Productos'],
  legOk: ['Found', '已找到', 'Encontrado'],
  legCheck: ['Needs review', '需要確認', 'Requiere revisión'],
  legNf: ['Not found', '找不到', 'No encontrado'],
  highlighted: ['Highlighted: where this value was read', '黃色標示：這個值被讀取的位置', 'Resaltado: donde se leyó este valor'],
  next2: ['Check for problems', '檢查問題', 'Buscar problemas'],
  missing: ['Missing', '缺漏', 'Faltante'],
  conflicting: ['Conflicting', '矛盾', 'Contradictorio'],
  unreadable: ['Unreadable', '無法辨識', 'Ilegible'],
  noProblems: ['No problems found', '沒有發現問題', 'No se encontraron problemas'],
  noProbSub: ['Every required field was found and all documents agree.', '所有必要欄位都找到了，各文件內容一致。', 'Se encontraron todos los campos y los documentos coinciden.'],
  p1t: ['Roma tomatoes: quantity does not match', '羅馬番茄：數量對不上', 'Tomates roma: la cantidad no coincide'],
  p1n: ['TraceReady shows both values and does not pick one.', '系統同時列出兩個數字，不替你選。', 'TraceReady muestra ambos valores y no elige.'],
  p2t: ['Cilantro: lot code not found', '香菜：找不到批號', 'Cilantro: no se encontró el código de lote'],
  p2d: ['Not on the invoice or packing slip, and the label photo is too smudged to read.', '發票和裝箱單上都沒有，標籤照片也模糊到無法辨識。', 'No está en la factura ni en la lista de empaque, y la foto de la etiqueta está demasiado borrosa.'],
  next3a: ['Review problems', '開始處理', 'Revisar problemas'],
  next3b: ['Go to approval', '前往簽核', 'Ir a aprobación'],
  whichQty: ['Which quantity was actually received?', '實際收到的是哪個數量？', '¿Qué cantidad se recibió realmente?'],
  reasonL: ['Reason', '原因', 'Motivo'],
  rDock: ['Dock count', '碼頭清點', 'Conteo en muelle'],
  rSup: ['Supplier confirmed', '供應商確認', 'Confirmado por el proveedor'],
  rOther: ['Other', '其他', 'Otro'],
  save: ['Save decision', '儲存決定', 'Guardar decisión'],
  resolved: ['Resolved', '已解決', 'Resuelto'],
  draftReq: ['Draft supplier request', '產生補件信', 'Redactar solicitud al proveedor'],
  sendReq: ['Send request', '寄出', 'Enviar solicitud'],
  emailTo: ['To', '收件人', 'Para'],
  emailSubj: ['Subject', '主旨', 'Asunto'],
  emailSubjV: ['Lot code needed: cilantro, PO-4486', '請提供批號：香菜，PO-4486', 'Se necesita código de lote: cilantro, PO-4486'],
  emailBody: ['Hello Rio Claro team,\nOur receipt for PO-4486 on 2026-11-10 includes 12 CS of cilantro without a readable lot code. Please reply with the lot code and a photo of the case label.\nThank you,\nGreen Valley Produce', '您好 Rio Claro 團隊：\n我們在 2026-11-10 收到的 PO-4486 中，有 12 箱香菜沒有可辨識的批號。請回覆批號，並附上箱子標籤的照片。\n謝謝，\nGreen Valley Produce', 'Hola equipo de Rio Claro:\nNuestra recepción de la PO-4486 del 2026-11-10 incluye 12 CS de cilantro sin un código de lote legible. Por favor respondan con el código de lote y una foto de la etiqueta.\nGracias,\nGreen Valley Produce'],
  waiting: ['Waiting for supplier. This item stays unresolved until a lot code is verified.', '等待供應商回覆。在確認批號之前，這一項維持「未解決」。', 'Esperando al proveedor. Queda sin resolver hasta verificar el código de lote.'],
  simReply: ['Simulate supplier reply', '模擬供應商回信', 'Simular respuesta del proveedor'],
  replyFrom: ['Reply from Rio Claro Growers', 'Rio Claro Growers 回信', 'Respuesta de Rio Claro Growers'],
  replyBody: ['The cilantro lot code is RC-CIL-1109-02. Label photo attached.', '香菜的批號是 RC-CIL-1109-02，附上標籤照片。', 'El código de lote del cilantro es RC-CIL-1109-02. Adjuntamos foto de la etiqueta.'],
  applyLot: ['Verify and apply lot code', '確認並套用批號', 'Verificar y aplicar código de lote'],
  nothingFix: ['Nothing to fix', '沒有需要處理的項目', 'Nada que corregir'],
  qaTitle: ['QA approval', '品管簽核', 'Aprobación de calidad'],
  qaReviewer: ['Reviewer: Maria Lopez, QA supervisor', '簽核人：Maria Lopez（品管主管）', 'Revisora: Maria Lopez, supervisora de calidad'],
  qaLeft: ['Resolve all problems first', '請先解決所有問題', 'Primero resuelve todos los problemas'],
  approve: ['Approve record', '核准紀錄', 'Aprobar registro'],
  approvedBy: ['Approved by Maria Lopez', '已由 Maria Lopez 核准', 'Aprobado por Maria Lopez'],
  audit: ['Audit trail', '稽核軌跡', 'Historial de auditoría'],
  next4: ['Continue to export', '前往匯出', 'Continuar a exportar'],
  fileTitle: ['Reviewed traceability file', '已審核的追溯檔案', 'Archivo de trazabilidad revisado'],
  fileSub: ['Includes traceability fields, review status and audit history.', '包含追溯欄位、審核狀態與稽核紀錄。', 'Incluye campos de trazabilidad, estado de revisión e historial.'],
  download: ['Download CSV', '下載 CSV', 'Descargar CSV'],
  valueTitle: ['What this run showed', '這次示範量到的成效', 'Lo que mostró esta prueba'],
  mTime: ['Time from upload to approval', '從上傳到核准的時間', 'Tiempo desde la subida hasta la aprobación'],
  mCaught: ['Planted problems caught', '抓到的預埋問題', 'Problemas sembrados detectados'],
  mBase: ['Manual time for the same case', '人工處理同一筆的時間', 'Tiempo manual para el mismo caso'],
  mBaseV: ['Not measured yet', '尚未測量', 'Aún no medido'],
  noneP: ['0 planted · 0 false alarms', '未預埋問題 · 0 次誤報', '0 sembrados · 0 falsas alarmas'],
  measured: ['Measured in this demo', '本次示範實測', 'Medido en esta demo'],
  assumption: ['Assumption: validate with customers', '假設：需向客戶驗證', 'Supuesto: validar con clientes'],
  fdaTitle: ['FDA records request', 'FDA 調閱紀錄', 'Solicitud de registros de la FDA'],
  fdaAsk: ['The FDA asks for all records of romaine lot SR-ROM-1104-A12 within 24 hours.', 'FDA 要求在 24 小時內提供蘿蔓批號 SR-ROM-1104-A12 的所有紀錄。', 'La FDA pide todos los registros del lote de romana SR-ROM-1104-A12 en 24 horas.'],
  findLot: ['Trace this lot', '追溯這一批', 'Rastrear este lote'],
  cameFrom: ['Came from', '來自', 'Vino de'],
  ourWh: ['Our warehouse', '我們的倉庫', 'Nuestro almacén'],
  wentTo: ['Went to', '送往', 'Se envió a'],
  exportFda: ['Export for FDA', '匯出給 FDA', 'Exportar para la FDA'],
  preparedIn: ['Prepared in', '準備時間', 'Preparado en'],
  fdaFile: ['Sortable spreadsheet', '可排序試算表', 'Hoja de cálculo ordenable'],
  tryS3: ['Want to see an FDA request? Restart and pick S3.', '想看 FDA 調閱紀錄？按「重新開始」選 S3。', '¿Quieres ver una solicitud de la FDA? Reinicia y elige S3.'],
  again: ['Run another scenario', '換一個劇本', 'Probar otro escenario'],
  evRecv: ['Receiving', '收貨', 'Recepción'],
  evShip: ['Shipping', '出貨', 'Envío'],
  colEvent: ['Event', '事件', 'Evento'],
  colDate: ['Date', '日期', 'Fecha'],
  colFromTo: ['From → to', '來源 → 去向', 'Origen → destino'],
  colRef: ['Reference', '參考文件', 'Referencia'],
  colStatus: ['Status', '狀態', 'Estado'],
  reviewed: ['Reviewed', '已審核', 'Revisado'],
  who_you: ['You (office)', '你（辦公室）', 'Tú (oficina)'],
  who_sys: ['TraceReady', 'TraceReady', 'TraceReady'],
  who_qa: ['Maria Lopez (QA)', 'Maria Lopez（品管）', 'Maria Lopez (calidad)'],
  who_sup: ['Rio Claro Growers', 'Rio Claro Growers', 'Rio Claro Growers'],
  a_group: ['Confirmed the files as one receiving case', '確認這些文件屬於同一筆收貨', 'Confirmó los archivos como un caso de recepción'],
  a_extract: ['Extracted the record from the documents', '從文件擷取出紀錄', 'Extrajo el registro de los documentos'],
  a_flag: ['Checked the record. Problems flagged: ', '檢查紀錄，標出問題數：', 'Revisó el registro. Problemas marcados: '],
  a_qty: ['Set Roma tomato quantity to ', '將羅馬番茄數量設為 ', 'Fijó la cantidad de tomate roma en '],
  a_send: ['Sent lot code request to supplier', '寄出補件信給供應商', 'Envió solicitud de código de lote al proveedor'],
  a_reply: ['Replied with cilantro lot code', '回覆香菜批號', 'Respondió con el código de lote del cilantro'],
  a_lot: ['Verified and applied cilantro lot RC-CIL-1109-02', '確認並套用香菜批號 RC-CIL-1109-02', 'Verificó y aplicó el lote de cilantro RC-CIL-1109-02'],
  a_approve: ['Approved the record', '核准紀錄', 'Aprobó el registro'],
  qtySum: ['Saved: 48 CS · reason: ', '已儲存：48 箱 · 原因：', 'Guardado: 48 CS · motivo: '],
  qtySum50: ['Saved: 50 CS · reason: ', '已儲存：50 箱 · 原因：', 'Guardado: 50 CS · motivo: '],
  lotSum: ['Lot code added: RC-CIL-1109-02 (verified from supplier reply)', '已加入批號：RC-CIL-1109-02（依供應商回信確認）', 'Lote agregado: RC-CIL-1109-02 (verificado con la respuesta del proveedor)']
};
var TIP = {
  demoData: ['All companies, lots and numbers in this demo are fictitious.', '這個示範裡所有公司、批號和數字都是虛構的。', 'Todas las empresas, lotes y cifras de esta demo son ficticias.'],
  lang: ['Switch the demo language.', '切換示範的語言。', 'Cambia el idioma de la demo.'],
  restart: ['Clear everything and start over from step 1.', '清除所有進度，從第 1 步重新開始。', 'Borra todo y vuelve al paso 1.'],
  steps: ['The five steps of one receiving case. The dark circle is where you are now.', '一筆收貨的五個步驟，深色圓圈是目前所在的步驟。', 'Los cinco pasos de un caso de recepción. El círculo oscuro es el paso actual.'],
  demoFiles: ['Documents a produce distributor receives with a delivery.', '蔬果經銷商收貨時會拿到的文件。', 'Documentos de ejemplo que recibe un pequeño distribuidor con una entrega.'],
  scenario: ['A scenario is one prepared story with its own set of files.', '劇本＝一個預先準備好的情境，各有自己的一組文件。', 'Un escenario es una historia preparada con sus propios archivos.'],
  upload: ['Simulates sending this file to TraceReady.', '模擬把這份文件傳給 TraceReady。', 'Simula enviar este archivo a TraceReady.'],
  uploadAll: ['Uploads every file in this folder at once.', '一次上傳此資料夾裡的所有文件。', 'Sube todos los archivos de esta carpeta a la vez.'],
  case: ['All documents for one delivery from one supplier, handled together as one unit.', '同一供應商、同一次送貨的所有文件，當成一個案件一起處理。', 'Todos los documentos de una entrega de un proveedor, tratados como una unidad.'],
  matched: ['Numbers printed on every document that show they belong together.', '每份文件上都印有的編號，用來判斷它們屬於同一批。', 'Números impresos en cada documento que muestran que van juntos.'],
  confirm: ['A person confirms the grouping. TraceReady only suggests it.', '由人確認分組，系統只負責建議。', 'Una persona confirma la agrupación. TraceReady solo la sugiere.'],
  k_inv: ['The supplier’s bill: products, quantities, prices, and sometimes lot codes.', '供應商的請款單：品項、數量、價格，有時也有批號。', 'La factura del proveedor: productos, cantidades, precios y a veces códigos de lote.'],
  k_pk: ['A list of what was packed in the shipment and how many of each.', '這批貨實際裝了哪些東西、各幾箱的清單。', 'Lista de lo que se empacó en el envío y cuántas unidades de cada uno.'],
  k_bol: ['Bill of lading: the carrier’s shipping document, with ship date and the signed receipt.', '提單：運輸公司的運送單據，有出貨日期和收貨簽名。', 'Conocimiento de embarque: documento del transportista con fecha de envío y recibo firmado.'],
  k_lbl: ['A photo of the label on the pallet or case. It usually shows the lot code and the packer.', '棧板或箱子上標籤的照片，通常印有批號和包裝廠。', 'Foto de la etiqueta de la tarima o caja. Suele mostrar el lote y el empacador.'],
  k_csv: ['Our own record of which customers we later sent this product to.', '我們自己的出貨紀錄：這批貨後來送給了哪些客戶。', 'Nuestro registro de a qué clientes enviamos después este producto.'],
  record: ['One organized record built from the documents, with one row per product.', '從文件整理出來的紀錄，每個品項一列。', 'Un registro ordenado a partir de los documentos, una fila por producto.'],
  ok: ['Read clearly and matches the other documents.', '讀得清楚，且與其他文件一致。', 'Se leyó bien y coincide con los otros documentos.'],
  check: ['Documents disagree or the reading is uncertain. A person must decide.', '文件之間不一致或讀取不確定，需要由人判斷。', 'Los documentos no coinciden o la lectura es dudosa. Debe decidir una persona.'],
  nf: ['Not on any document. TraceReady leaves it blank instead of guessing.', '所有文件上都沒有。系統留空，不會亂猜。', 'No está en ningún documento. TraceReady lo deja vacío en vez de adivinar.'],
  supplier: ['The business that sent us this shipment.', '寄這批貨給我們的公司。', 'La empresa que nos envió este cargamento.'],
  po: ['Purchase order: the number we used when we ordered from the supplier.', '採購單號：我們向供應商下單時的編號。', 'Orden de compra: el número que usamos al pedir al proveedor.'],
  ship: ['The date the supplier shipped the food.', '供應商出貨的日期。', 'La fecha en que el proveedor envió el alimento.'],
  recv: ['The date the food arrived at our warehouse.', '貨到我們倉庫的日期。', 'La fecha en que el alimento llegó a nuestro almacén.'],
  source: ['Where the lot code was assigned, usually the packer. The FDA requires this.', '批號是在哪裡被編上的，通常是包裝廠。FDA 規定要記錄。', 'Dónde se asignó el código de lote, normalmente el empacador. La FDA lo exige.'],
  product: ['What the food is, as written on the documents.', '文件上寫的食品名稱。', 'Qué alimento es, según los documentos.'],
  lot: ['Traceability lot code (TLC): the ID of one batch of food, used to trace it. The FDA requires it.', '追溯批號（TLC）：某一批食品的編號，用來追蹤它。FDA 規定必須記錄。', 'Código de lote de trazabilidad (TLC): identifica un lote para rastrearlo. La FDA lo exige.'],
  qty: ['How much was received.', '收到多少。', 'Cuánto se recibió.'],
  unit: ['CS = case (one box).', 'CS＝箱。', 'CS = caja.'],
  evidence: ['The original document. The highlighted spot is where the value was read.', '原始文件，黃色標示的位置就是讀取該值的地方。', 'El documento original. Lo resaltado es donde se leyó el valor.'],
  next: ['Go to the next step.', '前往下一步。', 'Ir al siguiente paso.'],
  missing: ['A required item that is not on any document.', '必要資料在所有文件上都找不到。', 'Un dato obligatorio que no aparece en ningún documento.'],
  conflicting: ['Two documents give different values for the same thing.', '兩份文件對同一件事寫了不同的值。', 'Dos documentos dan valores distintos para lo mismo.'],
  unreadable: ['Text that is on the document but cannot be read reliably.', '文件上有字，但無法可靠辨識。', 'Texto que está en el documento pero no se puede leer con fiabilidad.'],
  reason: ['Why you chose this value. It is saved in the audit trail.', '你選這個值的理由，會存進稽核軌跡。', 'Por qué elegiste este valor. Se guarda en el historial.'],
  save: ['Saves your decision and marks this problem resolved.', '儲存你的決定，並把這個問題標為已解決。', 'Guarda tu decisión y marca el problema como resuelto.'],
  draft: ['Writes an email asking the supplier for the missing lot code.', '自動寫好一封信，請供應商提供缺少的批號。', 'Redacta un correo pidiendo al proveedor el código de lote faltante.'],
  send: ['Sends the email (simulated) and tracks the request.', '寄出信件（模擬），並追蹤回覆狀態。', 'Envía el correo (simulado) y sigue la solicitud.'],
  sim: ['Demo only: pretends the supplier has answered.', '僅供示範：假裝供應商已經回信。', 'Solo demo: simula que el proveedor respondió.'],
  apply: ['A person checks the reply first, then the lot code is added to the record.', '由人先檢查回信內容，批號才會寫進紀錄。', 'Una persona revisa la respuesta y luego se agrega el lote al registro.'],
  qa: ['Quality assurance: the food-safety lead who signs off the record.', '品管（QA）：負責食品安全、最後簽核紀錄的人。', 'Aseguramiento de calidad: el responsable de inocuidad que aprueba el registro.'],
  approve: ['Locks the record as reviewed. Any later change needs a new approval.', '把紀錄鎖定為已審核；之後再修改需要重新簽核。', 'Bloquea el registro como revisado. Cambios posteriores requieren nueva aprobación.'],
  audit: ['A log of who did what, and when. Nothing changes silently.', '記錄誰在何時做了什麼，任何修改都看得到。', 'Registro de quién hizo qué y cuándo. Nada cambia en silencio.'],
  file: ['A spreadsheet of the reviewed record that you can keep or send.', '已審核紀錄的試算表，可以保存或寄出。', 'Una hoja de cálculo del registro revisado para guardar o enviar.'],
  download: ['Saves the file as CSV, which opens in Excel.', '存成 CSV 檔，可以用 Excel 開啟。', 'Guarda el archivo como CSV, que se abre en Excel.'],
  measured: ['A number timed or counted during this demo session.', '在這次示範中實際計時或計數的數字。', 'Un número medido o contado durante esta sesión.'],
  assumption: ['Not measured yet. It must be checked with real customers before we claim it.', '尚未實測，必須先向真實客戶驗證才能對外宣稱。', 'Aún no medido. Debe validarse con clientes reales antes de afirmarlo.'],
  time: ['Clock time from the first upload to QA approval in this session.', '這次從第一次上傳到品管核准所花的時間。', 'Tiempo desde la primera subida hasta la aprobación de calidad en esta sesión.'],
  caught: ['How many of the problems planted in the demo data were flagged.', '示範資料中預先埋入的問題，被抓出了幾個。', 'Cuántos de los problemas sembrados en los datos se detectaron.'],
  base: ['How long the same work takes by hand today. We will measure it in pilots.', '目前用人工做同樣的事要多久，會在試行時測量。', 'Cuánto tarda hoy el mismo trabajo a mano. Se medirá en pilotos.'],
  fda: ['Under the FDA Food Traceability Rule, records must be provided within 24 hours of an FDA request.', '依 FDA 食品追溯規則，FDA 要求時必須在 24 小時內提供紀錄。', 'Según la regla de trazabilidad de la FDA, los registros deben entregarse en 24 horas tras la solicitud.'],
  trace: ['Shows one step back (who sent it to us) and one step forward (who we sent it to).', '往前追一步（誰給我們的），往後追一步（我們給了誰）。', 'Muestra un paso atrás (quién nos lo envió) y uno adelante (a quién lo enviamos).'],
  exportFda: ['Builds the FDA spreadsheet for this lot.', '產生這個批號要交給 FDA 的試算表。', 'Genera la hoja para la FDA de este lote.'],
  sortable: ['An electronic spreadsheet the FDA can sort and filter, one row per event.', 'FDA 可以排序、篩選的電子試算表，每個事件一列。', 'Una hoja electrónica que la FDA puede ordenar y filtrar, una fila por evento.'],
  again: ['Start over and pick a different scenario.', '重新開始，選另一個劇本。', 'Empieza de nuevo y elige otro escenario.']
};
var OUR = 'Green Valley Produce, 1200 Harbor Rd, Oakland, CA';
var SC = {
  s1: { supplier: 'Valle Fresco Farms', addr: 'Watsonville, CA', po: 'PO-4471', bol: 'BOL-778120', inv: 'VF-20931', ship: '2026-11-07', recv: '2026-11-08', signer: 'J. Ortiz', packer: 'Valle Fresco Farms packhouse, Watsonville, CA',
    lines: [
      { p: 'English cucumbers', lot: 'VF-CU-1107-03', qi: 40, qp: 40, unit: 'CS', gtin: '10850011200014', pack: '2026-11-07' },
      { p: 'Red bell peppers', lot: 'VF-BP-1107-11', qi: 30, qp: 30, unit: 'CS', gtin: '10850011200021', pack: '2026-11-07' }
    ],
    files: [
      { id: 's1a', name: 'Invoice_VF-20931.pdf', kind: 'inv', ext: 'PDF' },
      { id: 's1b', name: 'PackingSlip_PO-4471.pdf', kind: 'pk', ext: 'PDF' },
      { id: 's1c', name: 'BOL_778120.pdf', kind: 'bol', ext: 'PDF' },
      { id: 's1d', name: 'PalletLabels_photo.jpg', kind: 'lbl', ext: 'JPG' }
    ] },
  s2: { supplier: 'Rio Claro Growers', addr: 'Nogales, AZ', po: 'PO-4486', bol: 'BOL-902334', inv: 'RC-55102', ship: '2026-11-09', recv: '2026-11-10', signer: 'J. Ortiz', packer: 'Rio Claro Growers packhouse, Nogales, AZ',
    lines: [
      { p: 'Roma tomatoes', lot: 'RC-TOM-1109-07', qi: 50, qp: 48, unit: 'CS', gtin: '10850022300018', pack: '2026-11-09', conflict: true },
      { p: 'Cilantro', lot: '', qi: 12, qp: 12, unit: 'CS', gtin: '10850022300025', pack: '2026-11-09', missingLot: true }
    ],
    files: [
      { id: 's2a', name: 'Invoice_RC-55102.pdf', kind: 'inv', ext: 'PDF' },
      { id: 's2b', name: 'PackingSlip_PO-4486.pdf', kind: 'pk', ext: 'PDF' },
      { id: 's2c', name: 'BOL_902334.pdf', kind: 'bol', ext: 'PDF' },
      { id: 's2d', name: 'PalletLabel_cilantro.jpg', kind: 'lbl', ext: 'JPG' }
    ] },
  s3: { supplier: 'Sunridge Farms', addr: 'Salinas, CA', po: 'PO-4492', bol: 'BOL-445019', inv: 'SR-118870', ship: '2026-11-04', recv: '2026-11-05', signer: 'K. Chen', packer: 'Sunridge Farms packhouse, Salinas, CA',
    lines: [
      { p: 'Romaine hearts 3ct', lot: 'SR-ROM-1104-A12', qi: 60, qp: 60, unit: 'CS', gtin: '10850033400015', pack: '2026-11-04' }
    ],
    out: [
      { d: '2026-11-06', c: 'Bayview Bistro', inv: 'GVP-30411', q: 20 },
      { d: '2026-11-06', c: 'Lotus Kitchen', inv: 'GVP-30415', q: 25 },
      { d: '2026-11-07', c: 'Harbor Deli', inv: 'GVP-30422', q: 15 }
    ],
    files: [
      { id: 's3a', name: 'Invoice_SR-118870.pdf', kind: 'inv', ext: 'PDF' },
      { id: 's3b', name: 'PackingSlip_PO-4492.pdf', kind: 'pk', ext: 'PDF' },
      { id: 's3c', name: 'BOL_445019.pdf', kind: 'bol', ext: 'PDF' },
      { id: 's3d', name: 'PalletLabel_romaine.jpg', kind: 'lbl', ext: 'JPG' },
      { id: 's3e', name: 'Outbound_deliveries_Nov.csv', kind: 'csv', ext: 'CSV' }
    ] }
};

function freshState(lang) {
  return { lang: lang || 'en', step: 1, scen: null, open: 's1', up: {}, tStart: 0, tApproved: 0,
    docId: 'inv', hk: 'supplier', sel: 'supplier',
    qtyChoice: 0, qtyReason: '', qtySaved: false, lotStage: 'open', approved: false,
    audit: [], fdaStage: 'idle', fdaStart: 0, fdaMs: 0 };
}
function pad(n) { return n < 10 ? '0' + n : String(n); }
function clock(ms) { var d = new Date(ms); return pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }
function dur(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + pad(s % 60); }
function csvCell(v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function toCsv(rows) { return rows.map(function (r) { return r.map(csvCell).join(','); }).join('\n'); }

function buildDocs(sc) {
  var docs = {};
  docs.inv = { title: 'INVOICE', no: '# ' + sc.inv, cols: 'grid-template-columns: 2fr 1.6fr .6fr .6fr',
    meta: [{ l: 'From', v: sc.supplier + ', ' + sc.addr, hk: 'supplier' }, { l: 'Bill to', v: OUR }, { l: 'PO', v: sc.po, hk: 'po' }, { l: 'Invoice date', v: sc.ship }],
    head: ['Item', 'Lot', 'Qty', 'Unit'],
    rows: sc.lines.map(function (ln, i) { return { c: [ln.p, ln.lot && !ln.missingLot ? ln.lot : '—', String(ln.qi), ln.unit], hk: 'line' + i }; }),
    foot: 'Terms: Net 21' };
  docs.pk = { title: 'PACKING SLIP', no: sc.po, cols: 'grid-template-columns: 2.4fr .8fr .8fr',
    meta: [{ l: 'Ship from', v: sc.supplier }, { l: 'Ship to', v: 'Green Valley Produce – Oakland warehouse' }],
    head: ['Item', 'Qty', 'Unit'],
    rows: sc.lines.map(function (ln, i) { return { c: [ln.p, String(ln.qp), ln.unit], hk: 'qty' + i }; }),
    foot: 'Packed and checked by shipping dept.' };
  docs.bol = { title: 'BILL OF LADING', no: sc.bol, cols: 'grid-template-columns: 2.4fr .8fr .8fr',
    meta: [{ l: 'Shipper', v: sc.supplier + ', ' + sc.addr }, { l: 'Consignee', v: OUR }, { l: 'Carrier', v: 'Coastline Reefer Lines' }, { l: 'Ship date', v: sc.ship, hk: 'ship' }, { l: 'Received', v: sc.recv + ' · signed ' + sc.signer, hk: 'recv' }],
    head: ['Description', 'Pieces', 'Unit'],
    rows: sc.lines.map(function (ln) { return { c: [ln.p, String(ln.qp), ln.unit], hk: '' }; }),
    foot: 'Reefer set point: 34 °F' };
  docs.lbl = { title: 'PALLET LABEL (PHOTO)', no: '', cols: 'grid-template-columns: 1.5fr 1.6fr 1.6fr 1fr',
    meta: [{ l: 'Packed by', v: sc.packer, hk: 'source' }],
    head: ['Product', 'GTIN', 'Lot', 'Pack date'],
    rows: sc.lines.map(function (ln, i) { return { c: [ln.p, ln.gtin, ln.missingLot ? 'RC-C?L-11?9-0?' : ln.lot, ln.pack], hk: 'lot' + i, smudge: !!ln.missingLot }; }),
    foot: 'Photo taken at receiving dock' };
  if (sc.out) {
    docs.csv = { title: 'Outbound_deliveries_Nov.csv', no: '', cols: 'grid-template-columns: 1.1fr 1.3fr 1fr 1.3fr 1.6fr .5fr',
      meta: [{ l: 'Exported from', v: 'Green Valley warehouse system' }],
      head: ['Date', 'Customer', 'Invoice', 'Product', 'Lot', 'Qty'],
      rows: sc.out.map(function (o) { return { c: [o.d, o.c, o.inv, 'Romaine hearts 3ct', 'SR-ROM-1104-A12', String(o.q)], hk: '' }; }),
      foot: '' };
  }
  return docs;
}


// ---------- extra data & strings ----------
SC.s1.email = 'orders@vallefresco.example';
SC.s2.email = 'orders@rioclaro-growers.example';
SC.s3.email = 'orders@sunridge.example';
SC.s2.lines[1].realLot = 'RC-CIL-1109-02';
SC.x1 = { supplier: 'Mesa Azul Farms', addr: 'Yuma, AZ', po: 'PO-4478', bol: 'BOL-610552', inv: 'MA-7741', ship: '2026-11-10', recv: '2026-11-11', signer: 'J. Ortiz', packer: 'Mesa Azul Farms packhouse, Yuma, AZ', email: 'sales@mesaazul.example',
  lines: [
    { p: 'Jalapeño peppers', lot: '', realLot: 'MA-JAL-1110-04', qi: 20, qp: 20, unit: 'CS', gtin: '10850044500012', pack: '2026-11-10', missingLot: true },
    { p: 'Green onions', lot: 'MA-GON-1110-02', qi: 15, qp: 15, unit: 'CS', gtin: '10850044500029', pack: '2026-11-10' }
  ],
  files: [{ id: 'x1a', name: 'Invoice_MA-7741.pdf', kind: 'inv', ext: 'PDF' }, { id: 'x1b', name: 'PackingSlip_PO-4478.pdf', kind: 'pk', ext: 'PDF' }, { id: 'x1c', name: 'BOL_610552.pdf', kind: 'bol', ext: 'PDF' }, { id: 'x1d', name: 'PalletLabel_jalapeno.jpg', kind: 'lbl', ext: 'JPG' }] };
SC.x2 = { supplier: 'Bright Leaf Co.', addr: 'Santa Maria, CA', po: 'PO-4481', bol: 'BOL-733018', inv: 'BL-30217', ship: '2026-11-11', recv: '2026-11-12', signer: 'K. Chen', packer: 'Bright Leaf Co. packhouse, Santa Maria, CA', email: 'ops@brightleaf.example',
  lines: [{ p: 'Baby spinach 2.5 lb', lot: '', realLot: 'BL-SPN-1111-09', qi: 18, qp: 18, unit: 'CS', gtin: '10850055600017', pack: '2026-11-11', missingLot: true }],
  files: [{ id: 'x2a', name: 'Invoice_BL-30217.pdf', kind: 'inv', ext: 'PDF' }, { id: 'x2b', name: 'PackingSlip_PO-4481.pdf', kind: 'pk', ext: 'PDF' }, { id: 'x2c', name: 'BOL_733018.pdf', kind: 'bol', ext: 'PDF' }, { id: 'x2d', name: 'PalletLabel_spinach.jpg', kind: 'lbl', ext: 'JPG' }] };
var TEAM = ['Ana Ruiz', 'David Kim', 'Maria Lopez'];
// location descriptions (fictitious) — split the way FDA's template splits them
var OURLOC = { name: 'Green Valley Produce', phone: '(510) 555-0142', street: '1200 Harbor Rd', city: 'Oakland', state: 'CA', zip: '94607', country: 'USA' };
SC.s1.loc = { name: 'Valle Fresco Farms', phone: '(831) 555-0190', street: '455 Riverside Rd', city: 'Watsonville', state: 'CA', zip: '95076', country: 'USA' };
SC.s2.loc = { name: 'Rio Claro Growers', phone: '(520) 555-0177', street: '88 Calle Mercado', city: 'Nogales', state: 'AZ', zip: '85621', country: 'USA' };
SC.s3.loc = { name: 'Sunridge Farms', phone: '(831) 555-0123', street: '2100 Abbott St', city: 'Salinas', state: 'CA', zip: '93901', country: 'USA' };
SC.x1.loc = { name: 'Mesa Azul Farms', phone: '(928) 555-0164', street: '610 County 12th St', city: 'Yuma', state: 'AZ', zip: '85364', country: 'USA' };
SC.x2.loc = { name: 'Bright Leaf Co.', phone: '(805) 555-0108', street: '75 Betteravia Rd', city: 'Santa Maria', state: 'CA', zip: '93454', country: 'USA' };
var DESC = {
  'English cucumbers': ['Cucumbers', 'English', '12 ct', 'Carton'], 'Red bell peppers': ['Peppers', 'Red bell', '11 lb', 'Carton'],
  'Roma tomatoes': ['Tomatoes', 'Roma', '25 lb', 'Carton'], 'Cilantro': ['Herbs', 'Cilantro', '30 bunches', 'Carton'],
  'Romaine hearts 3ct': ['Lettuce', 'Romaine hearts', '12 x 3 ct', 'Carton'], 'Jalapeño peppers': ['Peppers', 'Jalapeño', '25 lb', 'Carton'],
  'Green onions': ['Green onions', 'Scallion', '48 bunches', 'Carton'], 'Baby spinach 2.5 lb': ['Leafy greens', 'Baby spinach', '4 x 2.5 lb', 'Carton']
};
SC.s3.out = [
  { d: '2026-11-06', c: 'FreshWay Market #12', inv: 'GVP-30411', q: 25, loc: { name: 'FreshWay Market #12', phone: '(510) 555-0188', street: '3300 Broadway', city: 'Oakland', state: 'CA', zip: '94611', country: 'USA' } },
  { d: '2026-11-06', c: 'Hillcrest Grocery', inv: 'GVP-30415', q: 20, loc: { name: 'Hillcrest Grocery', phone: '(415) 555-0136', street: '940 Hillcrest Ave', city: 'San Francisco', state: 'CA', zip: '94112', country: 'USA' } },
  { d: '2026-11-07', c: 'Bayview Bistro', inv: 'GVP-30422', q: 10, loc: { name: 'Bayview Bistro', phone: '(510) 555-0119', street: '15 Marina Way', city: 'Alameda', state: 'CA', zip: '94501', country: 'USA' } }
];
function locCols(l) { return [l.name, l.phone, l.street, l.city, l.state, l.zip, l.country]; }
function mdy(iso) { return iso.slice(5, 7) + '/' + iso.slice(8, 10) + '/' + iso.slice(0, 4); }
function prodCols(p) { var d = DESC[p] || ['', '', '', '']; return [p, '', d[0], d[1], d[2], d[3]]; }
var LOCH = ['Business Name', 'Phone Number', 'Street Address or Geographic Coordinates', 'City', 'State or Region', 'ZIP or Postal Code', 'Country'];
var PRODH = ['Product Description - Product Name', 'Product Description - Brand Name (if applicable)', 'Product Description - Commodity (if applicable)', 'Product Description - Variety (if applicable)', 'Product Description - Packaging Size', 'Product Description - Packaging Style'];
function pre(p, a) { return a.map(function (x) { return p + ' - ' + x; }); }
var TLCSRC_H = pre('Location Description for the Traceability Lot Code Source', LOCH).concat(['Traceability Lot Code Source Reference', 'Reference Document Type', 'Reference Document Number', 'Reference Document Type2', 'Reference Document Number2']);
var RECV_H = ['Traceability Lot Code', 'Quantity', 'Unit of Measure'].concat(PRODH, pre('Location Description for the Immediate Previous Source (other than a transporter)', LOCH), pre('Location Description for where the Food was Received', LOCH), ['Date you Received the Food (mm/dd/yyyy)'], TLCSRC_H);
var SHIP_H = ['Traceability Lot Code', 'Quantity', 'Unit of Measure'].concat(PRODH, pre('Location Description for the Immediate Subsequent Recipient (other than a transporter)', LOCH), pre('Location Description for the Location from which you Shipped the Food', LOCH), ['Shipping Date (mm/dd/yyyy)'], TLCSRC_H);
function recvRow(sc, lot, p, q, unit) { return [lot, q, unit].concat(prodCols(p), locCols(sc.loc), locCols(OURLOC), [mdy(sc.recv)], locCols(sc.loc), ['', 'Invoice', sc.inv, 'Bill of Lading', sc.bol]); }
function shipRow(o, sc3) { return ['SR-ROM-1104-A12', o.q, 'CS'].concat(prodCols('Romaine hearts 3ct'), locCols(o.loc), locCols(OURLOC), [mdy(o.d)], locCols(sc3.loc), ['', 'Invoice', o.inv, '', '']); }
function labelImg(sc, ln) {
  var lot = ln.realLot || ln.lot, bars = '', x = 24;
  for (var i = 0; i < 46; i++) { var w = 1 + ((lot.charCodeAt(i % lot.length) + i * 7) % 3); bars += '<rect x="' + x + '" y="232" width="' + w + '" height="56" fill="#111"/>'; x += w + 2 + (i % 4 === 0 ? 2 : 0); }
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320"><rect width="420" height="320" fill="#d9d4c7"/><g transform="rotate(-2 210 160)"><rect x="12" y="12" width="396" height="296" rx="6" fill="#fffef8" stroke="#888"/>' +
    '<text x="24" y="44" font-family="Arial" font-size="15" font-weight="700" fill="#111">' + sc.loc.name.toUpperCase() + '</text><text x="24" y="62" font-family="Arial" font-size="11" fill="#333">' + sc.loc.street + ', ' + sc.loc.city + ', ' + sc.loc.state + ' ' + sc.loc.zip + '</text>' +
    '<line x1="24" y1="74" x2="396" y2="74" stroke="#111"/><text x="24" y="102" font-family="Arial" font-size="22" font-weight="700" fill="#111">' + ln.p + '</text>' +
    '<text x="24" y="128" font-family="Arial" font-size="12" fill="#333">GTIN ' + ln.gtin + '   ·   Packed ' + ln.pack + '</text>' +
    '<rect x="24" y="146" width="372" height="64" fill="none" stroke="#111" stroke-width="2"/><text x="36" y="170" font-family="Arial" font-size="12" font-weight="700" fill="#111">LOT / TLC</text><text x="36" y="200" font-family="Courier New" font-size="26" font-weight="700" fill="#111">' + lot + '</text>' +
    bars + '<text x="24" y="302" font-family="Courier New" font-size="10" fill="#111">(01)' + ln.gtin + '(13)' + ln.pack.slice(2).replace(/-/g, '') + '(10)' + lot + '</text></g></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function add(o) { for (var k in o) T[k] = o[k]; }
function addTip(o) { for (var k in o) TIP[k] = o[k]; }
add({
  a_flag: ['Checked the record. Problems flagged: {n}', '檢查紀錄，標出問題數：{n}', 'Revisó el registro. Problemas marcados: {n}'],
  st5: ['Sign & export', '簽名與匯出', 'Firmar y exportar'],
  h5: ['Sign and export', '電子簽名與匯出', 'Firmar y exportar'],
  sub5: ['Sign to complete the case. The signed record is saved to History.', '簽名後案件就完成，簽好的紀錄會存進歷史紀錄。', 'Firma para completar el caso. El registro firmado se guarda en el Historial.'],
  navFlow: ['Current case', '目前案件', 'Caso actual'],
  navCases: ['Cases in progress', '處理中案件', 'Casos en curso'],
  navHist: ['History', '歷史紀錄', 'Historial'],
  newCase: ['New case', '新增案件', 'Nuevo caso'],
  back: ['Back', '上一步', 'Atrás'],
  cont: ['Continue', '繼續', 'Continuar'],
  casesSub: ['Cases waiting on a supplier stay open here until every required document arrives.', '還在等供應商回覆的案件會留在這裡，直到收齊所有必要資料。', 'Los casos que esperan al proveedor quedan aquí hasta recibir todos los documentos.'],
  colCase: ['Case #', '案件編號', 'N.º de caso'],
  colCreated: ['Created', '建立日期', 'Creado'],
  colOwner: ['Owner', '負責人', 'Responsable'],
  colCompleted: ['Completed', '完成日期', 'Completado'],
  colSigner: ['Signed by', '簽名人', 'Firmado por'],
  colSummary: ['Supplier · products', '供應商 · 品項', 'Proveedor · productos'],
  openBtn: ['Open', '開啟', 'Abrir'],
  viewBtn: ['View', '查看', 'Ver'],
  stUpdate: ['New update', '有新進度', 'Nueva actualización'],
  stPending: ['Pending', '處理中', 'Pendiente'],
  stDone: ['Complete', '已完成', 'Completado'],
  noCases: ['No cases yet. Start a new case.', '目前沒有案件，請新增案件。', 'Aún no hay casos. Crea uno nuevo.'],
  demoSim: ['Demo: simulate an incoming supplier email', '示範：模擬收到供應商來信', 'Demo: simular un correo entrante del proveedor'],
  simFor: ['Email arrives for ', '模擬來信：', 'Llega un correo para '],
  noWaiting: ['No case is waiting for a supplier right now.', '目前沒有等待供應商回覆的案件。', 'Ningún caso espera respuesta del proveedor ahora.'],
  ownerL: ['Owner', '負責人', 'Responsable'],
  caseL: ['Case', '案件', 'Caso'],
  saveLeave: ['Save and go to case list', '儲存並回到案件列表', 'Guardar e ir a la lista de casos'],
  simNoLot: ['Simulate reply: no lot code yet', '模擬回信：還沒有批號', 'Simular respuesta: aún sin lote'],
  simLot: ['Simulate reply with lot code', '模擬回信：附上批號', 'Simular respuesta con código de lote'],
  sendFollow: ['Send follow-up', '再寄一封追蹤信', 'Enviar seguimiento'],
  threadL: ['Email thread', '往來信件', 'Hilo de correos'],
  stillOpen: ['No lot code yet. The case stays open until it arrives.', '還沒拿到批號，收到之前案件維持「處理中」。', 'Aún sin código de lote. El caso sigue abierto hasta recibirlo.'],
  readyTitle: ['Ready for sign-off', '準備簽核', 'Listo para firmar'],
  toSign: ['Continue to sign-off', '前往簽名', 'Continuar a la firma'],
  notReady: ['This case cannot be completed until every problem is resolved.', '所有問題解決之前，這個案件無法完成。', 'El caso no se puede completar hasta resolver todos los problemas.'],
  sigTitle: ['Electronic signature', '電子簽名', 'Firma electrónica'],
  sigName: ['Full name', '姓名', 'Nombre completo'],
  sigDraw: ['Sign in the box', '請在框內簽名', 'Firma dentro del recuadro'],
  sigClear: ['Clear', '清除', 'Borrar'],
  sigConfirm: ['I confirm this traceability record is accurate and complete.', '我確認這份追溯紀錄正確且完整。', 'Confirmo que este registro de trazabilidad es correcto y completo.'],
  signBtn: ['Sign and complete', '簽名並完成', 'Firmar y completar'],
  doneTitle: ['Case completed', '案件已完成', 'Caso completado'],
  savedHist: ['The signed record is saved in History.', '簽名紀錄已存入歷史紀錄。', 'El registro firmado se guardó en el Historial.'],
  histSub: ['Completed, signed records. Pick a date to find records created or completed that day.', '已完成並簽名的紀錄。選擇日期，就能找出當天建立或完成的紀錄。', 'Registros completados y firmados. Elige una fecha para ver los creados o completados ese día.'],
  pickDate: ['Date', '日期', 'Fecha'],
  showAll: ['Show all', '顯示全部', 'Mostrar todo'],
  noRecords: ['No records on this date.', '這一天沒有紀錄。', 'No hay registros en esta fecha.'],
  close: ['Close', '關閉', 'Cerrar'],
  sigOnFile: ['Signature on file', '存檔簽名', 'Firma registrada'],
  pConfT: ['{product}: quantity does not match', '{product}：數量對不上', '{product}: la cantidad no coincide'],
  pMissT: ['{product}: lot code not found', '{product}：找不到批號', '{product}: no se encontró el código de lote'],
  mSubj: ['Lot code needed: {product}, {po}', '請提供批號：{product}，{po}', 'Se necesita código de lote: {product}, {po}'],
  mReq: ['Hello {supplier} team,\nOur receipt for {po} on {recv} includes {qty} CS of {product} without a readable lot code. Please reply with the lot code and a photo of the case label.\nThank you,\nGreen Valley Produce', '您好 {supplier} 團隊：\n我們在 {recv} 收到的 {po} 中，有 {qty} 箱 {product} 沒有可辨識的批號。請回覆批號，並附上箱子標籤的照片。\n謝謝，\nGreen Valley Produce', 'Hola equipo de {supplier}:\nNuestra recepción de {po} del {recv} incluye {qty} CS de {product} sin código de lote legible. Por favor respondan con el código de lote y una foto de la etiqueta.\nGracias,\nGreen Valley Produce'],
  mFollow: ['Hello again,\nWe still need the lot code for {product} on {po}. We cannot complete this record until we receive it.\nThank you,\nGreen Valley Produce', '您好：\n我們仍需要 {po} 中 {product} 的批號，收到之前這筆紀錄無法完成。\n謝謝，\nGreen Valley Produce', 'Hola de nuevo:\nTodavía necesitamos el código de lote de {product} en {po}. No podemos completar el registro hasta recibirlo.\nGracias,\nGreen Valley Produce'],
  mNoLot: ['We are checking with our packhouse and will send the lot code for {product} soon.', '我們正在跟包裝廠確認，很快會提供 {product} 的批號。', 'Estamos consultando con el empacador y pronto enviaremos el código de lote de {product}.'],
  mLot: ['The lot code for {product} is {lot}. Label photo attached.', '{product} 的批號是 {lot}，附上標籤照片。', 'El código de lote de {product} es {lot}. Adjuntamos foto de la etiqueta.'],
  qtySaved2: ['Saved: {q} CS · reason: {r}', '已儲存：{q} 箱 · 原因：{r}', 'Guardado: {q} CS · motivo: {r}'],
  lotApplied: ['Lot code added: {lot} (verified from supplier reply)', '已加入批號：{lot}（依供應商回信確認）', 'Lote agregado: {lot} (verificado con la respuesta del proveedor)'],
  whichQty2: ['Which quantity of {product} was actually received?', '{product} 實際收到的是哪個數量？', '¿Qué cantidad de {product} se recibió realmente?'],
  a_qty2: ['Set {product} quantity to {q} CS ({r})', '將 {product} 數量設為 {q} 箱（{r}）', 'Fijó la cantidad de {product} en {q} CS ({r})'],
  a_send2: ['Sent lot code request for {product}', '寄出 {product} 的批號補件信', 'Envió solicitud de lote de {product}'],
  a_follow: ['Sent follow-up for {product}', '寄出 {product} 的追蹤信', 'Envió seguimiento de {product}'],
  a_nolot: ['Replied: still checking, no lot code yet', '回信：仍在確認，尚未提供批號', 'Respondió: aún revisando, sin lote'],
  a_gotlot: ['Replied with lot code for {product}', '回覆 {product} 的批號', 'Respondió con el lote de {product}'],
  a_lot2: ['Verified and applied lot {lot}', '確認並套用批號 {lot}', 'Verificó y aplicó el lote {lot}'],
  a_sign: ['Signed and completed the case', '簽名並完成案件', 'Firmó y completó el caso'],
  a_owner: ['Owner set to {o}', '負責人設為 {o}', 'Responsable: {o}'],
  copy: ['Copy CSV', '複製 CSV', 'Copiar CSV'],
  copied: ['Copied. Paste it into Excel or a .csv file.', '已複製，可貼到 Excel 或存成 .csv 檔。', 'Copiado. Pégalo en Excel o en un archivo .csv.'],
  copyFail: ['Copy was blocked by the browser. Select the table text instead.', '瀏覽器擋住了複製，請直接選取表格文字。', 'El navegador bloqueó la copia. Selecciona el texto de la tabla.'],
  fileSub: ['Includes traceability fields, signature and audit history.', '包含追溯欄位、簽名與稽核紀錄。', 'Incluye campos de trazabilidad, firma e historial.'],
  mTime: ['Time from upload to signature', '從上傳到簽名的時間', 'Tiempo desde la subida hasta la firma'],
  nowL: ['Now', '目前', 'Ahora'],
  colWhy: ['Description', '說明', 'Descripción'],
  noOpen: ['No open cases. Completed cases are in History.', '目前沒有處理中的案件，已完成的案件請到歷史紀錄查看。', 'No hay casos abiertos. Los completados están en el Historial.'],
  casesSub: ['Only open cases are listed. Completed cases move to History.', '這裡只列出還沒完成的案件，完成後會移到歷史紀錄。', 'Solo se listan casos abiertos. Los completados pasan al Historial.'],
  rConf: ['{product}: quantity conflict (invoice {qi} vs packing slip {qp} CS), a person must decide', '{product}：數量矛盾（發票 {qi} 箱 vs 裝箱單 {qp} 箱），需由人決定', '{product}: cantidad contradictoria (factura {qi} vs lista {qp} CS), debe decidir una persona'],
  rMissOpen: ['{product}: missing lot code, request to supplier not sent yet', '{product}：缺批號，尚未寄出補件信', '{product}: falta lote, aún no se envió la solicitud'],
  rMissWait: ['{product}: missing lot code, waiting for supplier reply (request #{n} sent {date})', '{product}：缺批號，等待供應商回信（第 {n} 封請求，{date} 寄出）', '{product}: falta lote, esperando respuesta (solicitud #{n} enviada {date})'],
  rMissUpd: ['{product}: missing lot code, new message from supplier but no lot code yet', '{product}：缺批號，供應商來信了，但還沒提供批號', '{product}: falta lote, nuevo mensaje del proveedor pero aún sin lote'],
  rMissGot: ['{product}: missing lot code, supplier sent the lot code and photo, needs verification', '{product}：缺批號，供應商已寄來批號與照片，需要核對', '{product}: falta lote, el proveedor envió lote y foto, falta verificar'],
  rEarly: ['Documents uploaded, review in progress (step {n} of 5)', '文件已上傳，審核進行中（第 {n} / 5 步）', 'Documentos subidos, revisión en curso (paso {n} de 5)'],
  rReady: ['All problems resolved, waiting for signature', '問題都已解決，等待簽名', 'Todo resuelto, esperando firma'],
  stg1: ['Uploading documents', '上傳文件中', 'Subiendo documentos'],
  stg2: ['Reviewing extracted data', '檢查擷取的資料', 'Revisando datos extraídos'],
  stg3: ['Checking for problems', '檢查問題中', 'Buscando problemas'],
  stgFix: ['Resolving problems', '處理問題中', 'Resolviendo problemas'],
  stgWait: ['Waiting for supplier reply', '等待供應商回信', 'Esperando respuesta del proveedor'],
  stgUpd: ['Supplier replied: your action needed', '供應商已回信：需要你處理', 'El proveedor respondió: requiere tu acción'],
  stgGot: ['Lot code received: check the photo', '已收到批號：請核對照片', 'Lote recibido: revisa la foto'],
  stgReady: ['Ready for sign-off', '可以簽核', 'Listo para firmar'],
  stgSign: ['Waiting for signature', '等待簽名', 'Esperando firma'],
  stgDone: ['Completed', '已完成', 'Completado'],
  attachL: ['Attachment', '附件', 'Adjunto'],
  viewPhoto: ['View photo', '查看照片', 'Ver foto'],
  hidePhoto: ['Hide photo', '收起照片', 'Ocultar foto'],
  lotOnPhoto: ['Lot code on the photo', '照片上的批號', 'Código de lote en la foto'],
  fdaNote: ['Built in FDA’s sortable spreadsheet layout: one tab per event, one column per data element (36 columns each). Key: CS = case (carton).', '依 FDA 可排序試算表的格式：每種事件一個分頁，每個資料欄位一欄（每頁 36 欄）。代號說明：CS＝箱。', 'Con el formato de hoja ordenable de la FDA: una pestaña por evento, una columna por dato (36 columnas). Clave: CS = caja.'],
  tabRecv: ['Receiving tab', '收貨分頁', 'Pestaña de recepción'],
  tabShip: ['Shipping tab', '出貨分頁', 'Pestaña de envío'],
  copyRecv: ['Copy Receiving tab', '複製收貨分頁', 'Copiar pestaña de recepción'],
  copyShip: ['Copy Shipping tab', '複製出貨分頁', 'Copiar pestaña de envío'],
  colCity: ['City, state', '城市、州', 'Ciudad, estado'],
  colPhone: ['Phone', '電話', 'Teléfono'],
  colShipTo: ['Shipped to', '送往', 'Enviado a'],
  colFromSrc: ['Received from', '來源', 'Recibido de'],
  fileSub: ['Receiving records in FDA template columns, plus review status, signature and audit history.', '依 FDA 範本欄位整理的收貨紀錄，加上審核狀態、簽名與稽核紀錄。', 'Registros de recepción con las columnas de la FDA, más estado, firma e historial.']
});
addTip({
  attach: ['The file the supplier sent. Check that the lot code on it is readable before you apply it.', '供應商寄來的檔案，套用前請確認上面的批號清楚可讀。', 'El archivo del proveedor. Verifica que el lote se lea bien antes de aplicarlo.'],
  fdaFmt: ['FDA’s own template is optional, but it shows the expected layout: each event on its own tab, each address split into separate columns.', 'FDA 的範本不是強制使用，但它示範了預期的格式：每種事件一個分頁，地址拆成多個欄位。', 'La plantilla de la FDA es opcional, pero muestra el formato esperado: cada evento en su pestaña, cada dirección en columnas separadas.'],
  why: ['Why the case is still open: what problem it has and what is happening with it now.', '案件為什麼還沒完成：有什麼問題、目前進展到哪裡。', 'Por qué el caso sigue abierto: qué problema tiene y qué está pasando ahora.'],
  navCases: ['Only open cases. New updates go to the top. Completed cases move to History.', '只列出處理中的案件。有新進度的排最上面，完成後移到歷史紀錄。', 'Solo casos abiertos. Las novedades arriba. Los completados pasan al Historial.'],
  now: ['Where this case stands right now.', '這個案件目前進行到哪裡。', 'En qué punto está el caso ahora.']
});
addTip({
  navFlow: ['The case you are working on now.', '你現在正在處理的案件。', 'El caso en el que trabajas ahora.'],
  navCases: ['Every open case in one list. New updates go to the top, completed cases to the bottom.', '所有案件的清單。有新進度的排最上面，已完成的排最下面。', 'Todos los casos en una lista. Las novedades arriba, los completados abajo.'],
  navHist: ['Signed, completed records. Search them by date.', '已簽名完成的紀錄，可以依日期查詢。', 'Registros firmados y completados. Búscalos por fecha.'],
  newCase: ['Start a new receiving case from step 1.', '從第 1 步開始一個新的收貨案件。', 'Empieza un nuevo caso de recepción desde el paso 1.'],
  back: ['Go back one step. Nothing you did is lost.', '回到上一步，已做的內容都會保留。', 'Vuelve un paso. No se pierde nada.'],
  caseNo: ['The ID TraceReady gives each receiving case.', 'TraceReady 給每個收貨案件的編號。', 'El número que TraceReady da a cada caso.'],
  created: ['When the case was opened (files confirmed as one case).', '案件建立的時間（確認文件屬於同一筆時）。', 'Cuándo se abrió el caso.'],
  owner: ['The person responsible for finishing this case.', '負責把這個案件完成的人。', 'La persona responsable de terminar el caso.'],
  status: ['New update: something arrived, such as a supplier email. Pending: still waiting or unresolved. Complete: signed and saved.', '有新進度：收到新東西，例如供應商來信。處理中：還在等或尚未解決。已完成：已簽名並存檔。', 'Nueva actualización: llegó algo, como un correo. Pendiente: en espera o sin resolver. Completado: firmado y guardado.'],
  demoSim: ['Demo only: pretends a supplier email has arrived, so you can see the case jump to the top.', '僅供示範：假裝收到供應商來信，可以看到該案件跳到最上面。', 'Solo demo: simula que llegó un correo y el caso sube al primer lugar.'],
  saveLeave: ['Keeps the case open and goes to the case list. You can come back any time.', '案件保持處理中，先回到案件列表，之後隨時可以回來。', 'Mantiene el caso abierto y vuelve a la lista.'],
  simNoLot: ['Demo only: the supplier answers but has no lot code yet.', '僅供示範：供應商回信了，但還沒有批號。', 'Solo demo: el proveedor responde pero aún sin lote.'],
  simLot: ['Demo only: the supplier answers with the lot code.', '僅供示範：供應商回信並附上批號。', 'Solo demo: el proveedor responde con el lote.'],
  follow: ['Sends another email asking again for the missing lot code.', '再寄一封信，繼續請供應商提供批號。', 'Envía otro correo pidiendo de nuevo el lote.'],
  thread: ['Every email sent and received for this problem, oldest first.', '這個問題所有寄出和收到的信，由舊到新。', 'Todos los correos de este problema, del más antiguo al más nuevo.'],
  toSign: ['Opens the signature page. Only possible when every problem is resolved.', '前往簽名頁，所有問題解決後才能按。', 'Abre la firma. Solo cuando todo esté resuelto.'],
  sig: ['Your typed name plus a drawn signature confirm the record. It is saved with the date and time.', '輸入姓名並手寫簽名來確認紀錄，會連同日期時間一起保存。', 'Tu nombre y firma confirman el registro. Se guarda con fecha y hora.'],
  sigName: ['Type the signer’s full name.', '輸入簽名人的全名。', 'Escribe el nombre completo de quien firma.'],
  sigPad: ['Draw your signature with a mouse, trackpad or finger.', '用滑鼠、觸控板或手指寫下簽名。', 'Dibuja tu firma con el mouse, panel táctil o dedo.'],
  sigClear: ['Erases the signature so you can sign again.', '清除簽名，重新再簽。', 'Borra la firma para volver a firmar.'],
  sigConfirm: ['A required statement that you checked the record.', '必勾選的聲明，表示你已檢查過紀錄。', 'Declaración obligatoria de que revisaste el registro.'],
  signBtn: ['Completes the case and saves it to History. Needs a name, a signature and the check box.', '完成案件並存入歷史紀錄。需要姓名、簽名和勾選確認。', 'Completa el caso y lo guarda. Requiere nombre, firma y la casilla.'],
  histDate: ['Shows records created or completed on this date.', '顯示這一天建立或完成的紀錄。', 'Muestra registros creados o completados en esta fecha.'],
  showAll: ['Clears the date and shows every record.', '清除日期，顯示所有紀錄。', 'Quita la fecha y muestra todo.'],
  view: ['Opens the full record with its signature.', '打開完整紀錄與簽名。', 'Abre el registro completo con su firma.'],
  openCase: ['Opens this case where you left off.', '打開這個案件，回到上次停下的步驟。', 'Abre el caso donde lo dejaste.'],
  completed: ['When the case was signed and completed.', '案件簽名完成的時間。', 'Cuándo se firmó y completó el caso.'],
  signer: ['The person who signed the record.', '在紀錄上簽名的人。', 'La persona que firmó el registro.'],
  download: ['Copies the file as CSV text. Paste it into Excel or save it as a .csv file.', '把檔案以 CSV 文字複製起來，可貼進 Excel 或存成 .csv 檔。', 'Copia el archivo como texto CSV. Pégalo en Excel o guárdalo como .csv.'],
  time: ['Clock time from the first upload to the signature, for this case.', '這個案件從第一次上傳到簽名所花的時間。', 'Tiempo desde la primera subida hasta la firma.']
});

// ---------- helpers ----------
function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] == null ? '' : o[k]; }); }
function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function ymd(ts) { var d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function stamp(ts) { var d = new Date(ts); return ymd(ts) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
function at(y, m, d, h, mi) { return new Date(y, m - 1, d, h, mi).getTime(); }
function smudge(lot) { return lot.split('').map(function (c, i) { return i % 3 === 2 && c !== '-' ? '?' : c; }).join(''); }
function docsFor(sc) {
  var d = buildDocs(sc);
  d.inv.rows.forEach(function (r, i) { r.c[1] = sc.lines[i].missingLot ? '—' : sc.lines[i].lot; });
  d.lbl.rows.forEach(function (r, i) { if (sc.lines[i].missingLot) r.c[2] = smudge(sc.lines[i].realLot); });
  return d;
}
function probsOf(c) {
  var out = [];
  SC[c.scen].lines.forEach(function (ln, i) {
    if (ln.conflict) out.push({ id: 'c' + i, kind: 'conf', i: i, ln: ln });
    if (ln.missingLot) out.push({ id: 'm' + i, kind: 'miss', i: i, ln: ln });
  });
  return out;
}
function isResolved(c, p) { return p.kind === 'conf' ? !!(c.res[p.id] && c.res[p.id].saved) : (lotOf(c, p.id).stage === 'applied'); }
function lotOf(c, id) { if (!c.lot[id]) c.lot[id] = { stage: 'open', thread: [], replies: 0 }; return c.lot[id]; }
function statusOf(c) { return c.signed ? 'done' : (c.unread ? 'update' : 'pending'); }
function newCaseObj() {
  var id = 'TR-2026-0' + S.nextNo; S.nextNo++;
  return { id: id, scen: null, open: 's2', up: {}, step: 1, grouped: false, owner: TEAM[0], created: 0, sel: 'supplier', docId: 'inv', hk: 'supplier',
    res: {}, lot: {}, audit: [], unread: false, lastUpdate: 0, flagged: false, signed: null, tStart: 0, tDone: 0, fdaStage: 'idle', fdaStart: 0, fdaMs: 0,
    sigName: '', sigPts: [], sigOk: false };
}
function seedCase(id, scen, owner, created, extra) {
  var c = newCaseObj(); S.nextNo--; c.id = id; c.scen = scen; c.owner = owner; c.created = created; c.tStart = created; c.grouped = true; c.flagged = true; c.step = 4;
  SC[scen].files.forEach(function (f) { c.up[f.id] = 100; });
  c.audit = [{ ts: created, who: owner, k: 'a_group' }, { ts: created + 1000, who: 'TraceReady', k: 'a_extract' }, { ts: created + 2000, who: 'TraceReady', k: 'a_flag', o: { n: 1 } }];
  extra(c);
  return c;
}
function recordFromCase(c) {
  var sc = SC[c.scen];
  return { type: 'recv', lots: finalLines(c).map(function (f) { return f.lot; }).join(', '), id: c.id, caseId: c.id, supplier: sc.supplier, products: sc.lines.map(function (l) { return l.p; }).join(', '), created: c.created, completed: c.signed.ts, owner: c.owner, signer: c.signed.name, sig: c.signed.img, csv: caseCsv(c) };
}
function finalLines(c) {
  return SC[c.scen].lines.map(function (ln, i) {
    var lot = ln.missingLot ? (lotOf(c, 'm' + i).stage === 'applied' ? ln.realLot : '') : ln.lot;
    var r = c.res['c' + i];
    var q = ln.conflict ? (r && r.saved ? r.q : '') : ln.qi;
    return { p: ln.p, lot: lot, q: q, unit: ln.unit };
  });
}
function auditText(a, t) {
  var o = Object.assign({}, a.o || {});
  if (o.r) o.r = t[o.r];
  return fmt(t[a.k] || T[a.k][0], o);
}
function caseCsv(c) {
  var sc = SC[c.scen], en = {}; for (var k in T) en[k] = T[k][0];
  var hist = c.audit.map(function (a) { return stamp(a.ts) + ' ' + a.who + ': ' + auditText(a, en); }).join(' | ');
  var rows = [RECV_H.concat(['Case', 'Review status', 'Owner', 'Created', 'Completed', 'Signed by', 'Audit history'])];
  finalLines(c).forEach(function (f) { rows.push(recvRow(sc, f.lot, f.p, f.q, f.unit).concat([c.id, c.signed ? 'Reviewed and signed' : 'Open', c.owner, stamp(c.created), c.signed ? stamp(c.signed.ts) : '', c.signed ? c.signed.name : '', hist])); });
  return toCsv(rows);
}

// ---------- state ----------
var S = { lang: 'en', view: 'flow', cur: null, cases: {}, nextNo: 420, hist: [], histDate: '', histOpen: null, copied: '' };
(function seed() {
  var c1 = seedCase('TR-2026-0412', 'x1', 'David Kim', at(2026, 11, 11, 8, 40), function (c) {
    var l = lotOf(c, 'm0'); l.stage = 'waiting'; l.thread.push({ from: 'us', kind: 'mReq', ts: at(2026, 11, 11, 9, 5) });
    c.audit.push({ ts: at(2026, 11, 11, 9, 5), who: 'David Kim', k: 'a_send2', o: { product: 'Jalapeño peppers' } });
    c.lastUpdate = at(2026, 11, 11, 9, 5);
  });
  var c2 = seedCase('TR-2026-0415', 'x2', 'Ana Ruiz', at(2026, 11, 12, 7, 55), function (c) {
    var l = lotOf(c, 'm0'); l.stage = 'update'; l.replies = 1;
    l.thread.push({ from: 'us', kind: 'mReq', ts: at(2026, 11, 12, 10, 5) });
    l.thread.push({ from: 'sup', kind: 'mNoLot', ts: at(2026, 11, 13, 9, 12) });
    c.audit.push({ ts: at(2026, 11, 12, 10, 5), who: 'Ana Ruiz', k: 'a_send2', o: { product: 'Baby spinach 2.5 lb' } });
    c.audit.push({ ts: at(2026, 11, 13, 9, 12), who: 'Bright Leaf Co.', k: 'a_nolot' });
    c.unread = true; c.lastUpdate = at(2026, 11, 13, 9, 12);
  });
  S.cases[c1.id] = c1; S.cases[c2.id] = c2;
  S.hist = [
    { type: 'recv', lots: 'VF-CU-1101-02, VF-BP-1101-05', id: 'TR-2026-0398', supplier: 'Valle Fresco Farms', products: 'English cucumbers, Red bell peppers', created: at(2026, 11, 2, 8, 14), completed: at(2026, 11, 2, 9, 2), owner: 'Ana Ruiz', signer: 'Maria Lopez' },
    { type: 'recv', lots: 'SR-ROM-1104-A12', id: 'TR-2026-0401', supplier: 'Sunridge Farms', products: 'Romaine hearts 3ct', created: at(2026, 11, 4, 7, 50), completed: at(2026, 11, 5, 10, 31), owner: 'David Kim', signer: 'Maria Lopez' },
    { type: 'recv', lots: 'RC-TOM-1105-02', id: 'TR-2026-0405', supplier: 'Rio Claro Growers', products: 'Roma tomatoes', created: at(2026, 11, 6, 9, 20), completed: at(2026, 11, 9, 15, 44), owner: 'Ana Ruiz', signer: 'Maria Lopez' },
    { type: 'recv', lots: 'CH-BAS-1109-01, CH-CIL-1109-03', id: 'TR-2026-0409', supplier: 'Coastal Herb Co.', products: 'Basil, Cilantro', created: at(2026, 11, 10, 8, 3), completed: at(2026, 11, 10, 8, 41), owner: 'David Kim', signer: 'David Kim' }
  ];
  S.hist.forEach(function (h) { h.csv = toCsv([['Case', 'Supplier', 'Products', 'Owner', 'Created', 'Completed', 'Signed by'], [h.id, h.supplier, h.products, h.owner, stamp(h.created), stamp(h.completed), h.signer]]); });
  var c = newCaseObj(); S.cases[c.id] = c; S.cur = c.id;
})();
function C() { return S.cases[S.cur]; }

// ---------- actions ----------
var ACTS = [], root = document.getElementById('app'), lastKey = '';
function render0() { render(); var key = S.view + '|' + S.cur + '|' + (C() ? C().step : ''); if (key !== lastKey) { window.scrollTo(0, 0); lastKey = key; } }
function set(o) { Object.assign(S, o); render0(); }
function upd(fn) { fn(C()); render0(); }
function A(fn) { ACTS.push(fn); return 'data-a="' + (ACTS.length - 1) + '"'; }
function q(tip, cls) { return '<span class="qw ' + (cls || '') + '"><button type="button" class="q" aria-label="?">?</button><span class="tip" role="tooltip">' + esc(tip) + '</span></span>'; }
function log(c, who, k, o) { c.audit.push({ ts: nowG(), who: who, k: k, o: o || null }); }
function upload(k, ids) {
  var c = C(); if (c.scen && c.scen !== k) return;
  var n = 0; ids.forEach(function (id) { if (c.up[id] === undefined) { c.up[id] = 0 - n * 35; n++; } });
  c.scen = k; c.open = k; if (!c.tStart) c.tStart = nowG(); render0();
}
function copyCsv(text, key) {
  var done = function (ok) { set({ copied: ok ? key : 'fail:' + key }); };
  try { navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
}
function supplierReply(c, pid, withLot) {
  var l = lotOf(c, pid), ln = SC[c.scen].lines[+pid.slice(1)], now = nowG();
  l.replies++; l.thread.push({ from: 'sup', kind: withLot ? 'mLot' : 'mNoLot', ts: now });
  l.stage = withLot ? 'gotlot' : 'update';
  c.audit.push({ ts: now, who: SC[c.scen].supplier, k: withLot ? 'a_gotlot' : 'a_nolot', o: { product: ln.p } });
  c.lastUpdate = now;
}
function openCase(id) { var c = S.cases[id]; c.unread = false; set({ cur: id, view: 'flow' }); }
function startNew() { var c = newCaseObj(); S.cases[c.id] = c; set({ cur: c.id, view: 'flow', copied: '' }); }

setInterval(function () {
  var c = C(), ch = false; if (!c) return;
  for (var k in c.up) { if (c.up[k] < 100) { c.up[k] = Math.min(100, c.up[k] + 10); ch = true; } }
  if (ch) render();
}, 110);
root.addEventListener('click', function (e) {
  var el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  var fn = ACTS[+el.getAttribute('data-a')]; if (fn) fn();
});
root.addEventListener('input', function (e) {
  var el = e.target; if (el.id === 'sigName') { C().sigName = el.value; signReady(); }
});
root.addEventListener('change', function (e) {
  var el = e.target;
  if (el.id === 'sigOk') { C().sigOk = el.checked; signReady(); }
  if (el.id === 'histDate') set({ histDate: el.value, histOpen: null });
  if (el.id === 'histLot') set({ histLot: el.value.trim(), histOpen: null });
  if (el.id === 'ownerSel') { C().owner = el.value; render0(); }
});
// signature pad
var drawing = null;
function padXY(e, cv) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; }
root.addEventListener('pointerdown', function (e) { if (e.target.id !== 'sigpad') return; e.preventDefault(); var cv = e.target; cv.setPointerCapture(e.pointerId); drawing = [padXY(e, cv)]; C().sigPts.push(drawing); drawSig(); });
root.addEventListener('pointermove', function (e) { if (!drawing || e.target.id !== 'sigpad') return; drawing.push(padXY(e, e.target)); drawSig(); });
root.addEventListener('pointerup', function () { if (drawing) { drawing = null; signReady(); } });
function drawSig() {
  var cv = document.getElementById('sigpad'); if (!cv) return; var g = cv.getContext('2d');
  g.clearRect(0, 0, cv.width, cv.height); g.lineWidth = 2.6; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1B2128';
  C().sigPts.forEach(function (s) { g.beginPath(); s.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); if (s.length === 1) g.lineTo(s[0][0] + .5, s[0][1] + .5); g.stroke(); });
}
function signReady() { var b = document.getElementById('signBtn'); var c = C(); if (b) b.disabled = !(c.sigName.trim() && c.sigPts.length && c.sigOk); }

function grid(cols, head, rows, extra) {
  var h = '<div class="drow head" style="grid-template-columns:' + cols + ';' + (extra || '') + '">' + head.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>';
  return h + rows.map(function (r) { return '<div class="drow ' + (r.cls || '') + '" style="grid-template-columns:' + cols + ';' + (extra || '') + '">' + r.c.map(function (x) { return '<span class="' + (x.cls || '') + '">' + (x.html || esc(x.t)) + '</span>'; }).join('') + '</div>'; }).join('');
}
function chipStatus(st, t) { return '<span class="chip ' + (st === 'update' ? 'upd' : (st === 'done' ? 'ok' : 'pend')) + '">' + (st === 'update' ? '<span class="pulse"></span>' : '') + esc(st === 'update' ? t.stUpdate : (st === 'done' ? t.stDone : t.stPending)) + '</span>'; }

// ---------- render ----------
function render() {
  ACTS = [];
  var li = LANGS.indexOf(S.lang), t = {}, tp = {}, k;
  for (k in T) t[k] = T[k][li];
  for (k in TIP) tp[k] = TIP[k][li];
  document.documentElement.lang = S.lang === 'zh' ? 'zh-Hant' : S.lang;
  var c = C(), H = [];
  var nUpd = Object.keys(S.cases).filter(function (id) { return S.cases[id].grouped && statusOf(S.cases[id]) === 'update'; }).length;
  if (S.recall && S.recall.unread && !S.recall.closed) nUpd++;

  H.push('<header style="background:#fff;border-bottom:1px solid #E1E4DF"><div class="wrap" style="padding:12px 24px;display:flex;align-items:center;gap:16px;flex-wrap:wrap">');
  H.push('<div style="display:flex;align-items:center;gap:10px"><svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect x="1" y="1" width="26" height="26" rx="7" fill="#1F6F5C"/><path d="M8 15l4 4 8-9" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span style="font-size:20px;font-weight:700">TraceReady</span></div>');
  H.push('<nav style="display:flex;gap:4px;flex-wrap:wrap" aria-label="main">');
  [['flow', t.navFlow + (c && c.grouped ? ' · ' + c.id : ''), tp.navFlow, 0], ['cases', t.navCases, tp.navCases, nUpd], ['history', t.navHist, tp.navHist, 0], ['trace', t.navTrace, tp.navTrace, 0]].forEach(function (n) {
    H.push('<span style="display:inline-flex;align-items:center"><button type="button" class="nav ' + (S.view === n[0] ? 'on' : '') + '" ' + A(function () { if (n[0] === 'flow' && c) c.unread = false; set({ view: n[0], histOpen: null }); }) + '>' + esc(n[1]) + (n[3] ? '<span class="badge">' + n[3] + '</span>' : '') + '</button>' + q(n[2], 'dn') + '</span>');
  });
  H.push('</nav><div style="flex:1"></div>');
  H.push('<div style="display:flex;align-items:center"><button type="button" class="btn sm" ' + A(startNew) + '>+ ' + esc(t.newCase) + '</button>' + q(tp.newCase, 'dn rt') + '</div>');
  H.push('<div style="display:flex;align-items:center">');
  [['en', 'EN'], ['zh', '中文'], ['es', 'ES']].forEach(function (g) { H.push('<button type="button" class="lg ' + (g[0] === S.lang ? 'on' : '') + '" ' + A(function () { set({ lang: g[0] }); }) + '>' + g[1] + '</button>'); });
  H.push(q(tp.lang, 'dn rt') + '</div></div></header>');

  if (S.view === 'cases') H.push(casesView(t, tp));
  else if (S.view === 'trace') H.push(traceView(t, tp, li));
  else if (S.view === 'history') H.push(histView(t, tp));
  else H.push(flowView(t, tp, li, c));
  root.innerHTML = H.join('');
  drawSig(); signReady();
}

function flowView(t, tp, li, c) {
  var H = [];
  H.push('<div style="background:#fff;border-bottom:1px solid #E1E4DF"><div class="wrap" style="padding:14px 24px;display:flex;align-items:center;gap:28px;flex-wrap:wrap">');
  [1, 2, 3, 4, 5].forEach(function (n) { H.push('<div class="step ' + (n === c.step ? 'cur' : (n < c.step ? 'done' : '')) + '"><span class="n">' + (n < c.step ? '✓' : n) + '</span><span>' + esc(t['st' + n]) + '</span></div>'); });
  H.push(q(tp.steps, 'dn') + '</div></div>');
  H.push('<main class="wrap" style="padding:24px 24px 48px;display:flex;flex-direction:column;gap:20px">');
  H.push('<div style="display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap">');
  if (c.step > 1) H.push('<div style="display:flex;align-items:center;padding-top:4px"><button type="button" class="btn ghost sm" ' + A(function () { upd(function (x) { x.step--; }); }) + '>← ' + esc(t.back) + '</button>' + q(tp.back) + '</div>');
  H.push('<div style="flex:1;min-width:280px"><div class="lbl">' + esc((c.grouped ? c.id + ' · ' : '') + t.stepOf + ' ' + c.step + ' / 5') + '</div><h1 style="margin:6px 0;font-size:32px;line-height:1.2">' + esc(t['h' + c.step]) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t['sub' + c.step]) + '</p></div>');
  if (c.grouped) H.push('<div style="display:flex;align-items:center;gap:8px;padding-top:4px">' + chipStatus(statusOf(c), t) + q(tp.status, 'rt') + '</div>');
  H.push('</div>');
  if (c.step === 1) H.push(step1(t, tp, c));
  if (c.step === 2) H.push(step2(t, tp, c));
  if (c.step === 3) H.push(step3(t, tp, c));
  if (c.step === 4) H.push(step4(t, tp, li, c));
  if (c.step === 5) H.push(step5(t, tp, li, c));
  H.push('</main>');
  return H.join('');
}

function step1(t, tp, c) {
  var sc = c.scen ? SC[c.scen] : null;
  var H = ['<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start">'];
  H.push('<section class="card" style="flex:1 1 520px;display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:20px">' + esc(t.demoFiles) + '</h2>' + q(tp.demoFiles) + '</div>');
  H.push('<div style="display:flex;align-items:center;color:#5B636B;font-size:15px">' + esc(t.pickFolder) + q(tp.scenario) + '</div>');
  ['s2'].forEach(function (key) {
    var d = SC[key], locked = !!c.scen && c.scen !== key, open = c.open === key && !locked;
    H.push('<div style="display:flex;flex-direction:column;gap:4px"><button type="button" class="folder ' + (open ? 'open' : '') + '" ' + (locked ? 'disabled' : '') + ' ' + A(function () { upd(function (x) { x.open = x.open === key ? null : key; }); }) + '>');
    H.push('<span style="display:flex;align-items:center;gap:10px;font-weight:700;font-size:17px"><svg width="22" height="18" viewBox="0 0 22 18" aria-hidden="true"><path d="M1 3a2 2 0 012-2h5l2 2h9a2 2 0 012 2v10a2 2 0 01-2 2H3a2 2 0 01-2-2z" fill="#E9B949" stroke="#B7862A"/></svg>' + esc(t[key + 't']) + '<span style="margin-left:auto;color:#6B737B;font-weight:500;font-size:14px">' + d.files.length + ' ' + (S.lang === 'zh' ? '個文件' : (S.lang === 'es' ? 'archivos' : 'files')) + '</span></span>');
    H.push('<span style="font-size:15px;color:#4A535C">' + esc(t[key + 'd']) + '</span>' + (locked ? '<span style="font-size:13px;color:#6B737B">' + esc(S.lang === 'zh' ? '要換劇本請按「新增案件」' : (S.lang === 'es' ? 'Crea un nuevo caso para cambiar de escenario' : 'Start a new case to switch scenario')) + '</span>' : '') + '</button>');
    if (open) {
      H.push('<div style="padding:4px 8px 8px">');
      d.files.forEach(function (f) {
        var p = c.up[f.id], started = p !== undefined, done = started && p >= 100;
        H.push('<div class="frow"><span class="ficon">' + f.ext + '</span><div style="flex:1;min-width:0"><div style="font-weight:600;font-size:15px;word-break:break-all">' + esc(f.name) + '</div><div style="font-size:14px;color:#5B636B;display:flex;align-items:center">' + esc(t['k_' + f.kind]) + q(tp['k_' + f.kind]) + '</div></div>');
        H.push('<div style="display:flex;align-items:center"><button type="button" class="btn sm ' + (done ? 'ghost' : '') + '" ' + (started ? 'disabled' : '') + ' ' + A(function () { upload(key, [f.id]); }) + '>' + esc(done ? t.uploaded : (started ? t.uploading : t.upload)) + '</button>' + q(tp.upload, 'rt') + '</div></div>');
      });
      var allStarted = d.files.every(function (f) { return c.up[f.id] !== undefined; });
      H.push('<div style="display:flex;align-items:center;justify-content:flex-end;padding-top:10px;border-top:1px solid #EEF0EC"><button type="button" class="btn ghost sm" ' + (allStarted ? 'disabled' : '') + ' ' + A(function () { upload(key, d.files.map(function (f) { return f.id; })); }) + '>' + esc(t.uploadAll) + '</button>' + q(tp.uploadAll, 'rt') + '</div></div>');
    }
    H.push('</div>');
  });
  H.push('</section>');
  H.push('<section class="card" style="flex:1 1 440px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:20px">' + esc(t.caseTitle) + '</h2>' + q(tp.case) + '</div>');
  var files = sc ? sc.files.filter(function (f) { return c.up[f.id] !== undefined; }) : [];
  if (!files.length) H.push('<div style="border:2px dashed #C9CEC9;border-radius:12px;padding:48px 20px;text-align:center;color:#6B737B;font-size:16px"><svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" style="display:block;margin:0 auto 10px"><path d="M20 27V9m0 0l-7 7m7-7l7 7M8 30v3h24v-3" stroke="#8A949E" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' + esc(t.dropEmpty) + '</div>');
  files.forEach(function (f) {
    var p = c.up[f.id], w = Math.max(0, Math.min(100, p));
    H.push('<div style="display:flex;align-items:center;gap:12px"><span class="ficon">' + f.ext + '</span><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between;gap:8px;font-size:15px"><span style="font-weight:600;word-break:break-all">' + esc(f.name) + '</span><span style="color:#5B636B">' + esc(p >= 100 ? t.uploaded : (p <= 0 ? '…' : w + '%')) + '</span></div><div class="bar"><span style="width:' + w + '%"></span></div></div></div>');
  });
  var all = sc && sc.files.every(function (f) { return c.up[f.id] !== undefined && c.up[f.id] >= 100; });
  if (all) {
    H.push('<div style="border:2px solid #1F6F5C;background:#EAF3EF;border-radius:12px;padding:18px;display:flex;flex-direction:column;gap:12px"><div style="font-size:18px;font-weight:700">' + esc(t.groupTitle) + '</div>');
    H.push('<div style="font-size:15px;display:flex;align-items:center">' + esc(t.matchedBy) + ':<strong style="margin-left:6px">' + esc(sc.po + '  ·  ' + sc.bol) + '</strong>' + q(tp.matched) + '</div>');
    if (!c.grouped) H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { upd(function (x) { x.grouped = true; x.created = nowG(); x.lastUpdate = x.created; x.step = 2; log(x, x.owner, 'a_group'); log(x, 'TraceReady', 'a_extract'); }); }) + '>' + esc(t.confirmGroup) + ' →</button>' + q(tp.confirm) + '</div>');
    else H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { upd(function (x) { x.step = 2; }); }) + '>' + esc(t.cont) + ' →</button>' + q(tp.next) + '</div>');
  }
  H.push('</section></div>');
  return H.join('');
}

function step2(t, tp, c) {
  var sc = SC[c.scen], docs = docsFor(sc);
  var pick = function (key, docId, hk) { return A(function () { upd(function (x) { x.sel = key; x.docId = docId; x.hk = hk; }); }); };
  var H = ['<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start">'];
  H.push('<section class="card" style="flex:1 1 500px;display:flex;flex-direction:column;gap:16px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:20px">' + esc(t.record) + '</h2>' + q(tp.record) + '</div>');
  H.push('<div style="display:flex;gap:16px;flex-wrap:wrap;font-size:14px;color:#3B4550">');
  [['#fff', '#C9CEC9', t.legOk, tp.ok], ['#FEF3C7', '#E9B949', t.legCheck, tp.check], ['#FEE4E2', '#F3A29B', t.legNf, tp.nf]].forEach(function (x) { H.push('<span style="display:inline-flex;align-items:center"><span class="dot" style="background:' + x[0] + ';border:1px solid ' + x[1] + '"></span>' + esc(x[2]) + q(x[3]) + '</span>'); });
  H.push('</div><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">');
  [['supplier', t.supplier, tp.supplier, sc.supplier, 'inv', 'supplier'], ['po', t.poL, tp.po, sc.po, 'inv', 'po'], ['ship', t.shipL, tp.ship, sc.ship, 'bol', 'ship'], ['recv', t.recvL, tp.recv, sc.recv, 'bol', 'recv'], ['source', t.sourceL, tp.source, sc.packer, 'lbl', 'source']].forEach(function (h) {
    H.push('<div style="display:flex;flex-direction:column;gap:4px"><div style="font-size:14px;color:#5B636B;display:flex;align-items:center">' + esc(h[1]) + q(h[2]) + '</div><button type="button" class="val ' + (c.sel === h[0] ? 'sel' : '') + '" ' + pick(h[0], h[4], h[5]) + '>' + esc(h[3]) + '</button></div>');
  });
  H.push('</div><div style="font-size:16px;font-weight:700;margin-top:4px">' + esc(t.lines) + '</div>');
  var cols = 'display:grid;grid-template-columns:1.6fr 1.5fr .8fr .6fr;gap:8px';
  H.push('<div style="' + cols + ';font-size:14px;color:#5B636B">' + [[t.productL, tp.product], [t.lotL, tp.lot], [t.qtyL, tp.qty], [t.unitL, tp.unit]].map(function (x) { return '<div style="display:flex;align-items:center">' + esc(x[0]) + q(x[1]) + '</div>'; }).join('') + '</div>');
  sc.lines.forEach(function (ln, i) {
    var cells = [['p' + i, ln.p, '', 'inv', 'line' + i], ['l' + i, ln.missingLot ? t.legNf : ln.lot, ln.missingLot ? 'nf' : '', 'lbl', 'lot' + i], ['q' + i, ln.conflict ? (ln.qi + ' / ' + ln.qp + ' ?') : String(ln.qi), ln.conflict ? 'check' : '', 'pk', 'qty' + i], ['u' + i, ln.unit, '', 'inv', 'line' + i]];
    H.push('<div style="' + cols + '">' + cells.map(function (x) { return '<button type="button" class="val ' + x[2] + (c.sel === x[0] ? ' sel' : '') + '" ' + pick(x[0], x[3], x[4]) + '>' + esc(x[1]) + '</button>'; }).join('') + '</div>');
  });
  H.push('<div style="display:flex;justify-content:flex-end;align-items:center;margin-top:8px"><button type="button" class="btn" ' + A(function () { upd(function (x) { if (!x.flagged) { x.flagged = true; log(x, 'TraceReady', 'a_flag', { n: probsOf(x).length }); } x.step = 3; }); }) + '>' + esc(t.next2) + ' →</button>' + q(tp.next, 'rt') + '</div></section>');
  var d0 = docs[c.docId] || docs.inv;
  H.push('<section class="card" style="flex:1 1 480px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:20px">' + esc(t.evidence) + '</h2>' + q(tp.evidence) + '</div><div style="display:flex;gap:8px;flex-wrap:wrap">');
  sc.files.forEach(function (f) { H.push('<button type="button" class="tab ' + (c.docId === f.kind ? 'on' : '') + '" ' + A(function () { upd(function (x) { x.docId = f.kind; x.hk = ''; }); }) + '>' + esc(t['k_' + f.kind]) + '</button>'); });
  H.push('</div><div style="font-size:14px;color:#5B636B;display:flex;align-items:center;gap:8px"><span class="dot hl" style="margin:0"></span>' + esc(t.highlighted) + '</div>');
  H.push('<div class="doc"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;gap:12px"><span style="font-size:18px;font-weight:700;letter-spacing:.05em">' + esc(d0.title) + '</span><span>' + esc(d0.no) + '</span></div><div style="display:flex;flex-direction:column;gap:2px;margin-bottom:16px">');
  d0.meta.forEach(function (m) { H.push('<div class="mrow ' + (m.hk && m.hk === c.hk ? 'hl' : '') + '"><span class="ml">' + esc(m.l) + '</span><span>' + esc(m.v) + '</span></div>'); });
  H.push('</div>' + grid(d0.cols.replace('grid-template-columns: ', ''), d0.head, d0.rows.map(function (r) { return { cls: r.hk && r.hk === c.hk ? 'hl' : '', c: r.c.map(function (x, j) { return { t: x, cls: r.smudge && j === 2 ? 'smudge' : '' }; }) }; })));
  H.push('<div style="margin-top:14px;color:#6B737B">' + esc(d0.foot) + '</div></div></section></div>');
  return H.join('');
}

function step3(t, tp, c) {
  var ps = probsOf(c), nm = ps.filter(function (p) { return p.kind === 'miss'; }).length, nc = ps.length - nm;
  var H = ['<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px">'];
  [[t.missing, nm, 'miss', tp.missing], [t.conflicting, nc, 'conf', tp.conflicting], [t.unreadable, 0, 'unr', tp.unreadable]].forEach(function (x) {
    H.push('<div class="card" style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;align-items:center"><span class="chip ' + x[2] + '">' + esc(x[0]) + '</span>' + q(x[3]) + '</div><div class="big">' + x[1] + '</div></div>');
  });
  H.push('</div>');
  if (!ps.length) H.push('<div class="card" style="display:flex;align-items:center;gap:18px;border-color:#75C69B;background:#F1FBF5"><svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#1F6F5C"/><path d="M14 25l7 7 13-15" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><div><div style="font-size:22px;font-weight:700">' + esc(t.noProblems) + '</div><div style="font-size:16px;color:#3B4550">' + esc(t.noProbSub) + '</div></div></div>');
  ps.forEach(function (p) {
    var conf = p.kind === 'conf';
    H.push('<div class="card" style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="chip ' + (conf ? 'conf' : 'miss') + '">' + esc(conf ? t.conflicting : t.missing) + '</span><span style="font-size:19px;font-weight:700">' + esc(fmt(conf ? t.pConfT : t.pMissT, { product: p.ln.p })) + '</span></div>');
    H.push('<div style="font-size:17px">' + esc(conf ? (t.k_inv + ': ' + p.ln.qi + ' CS  ·  ' + t.k_pk + ': ' + p.ln.qp + ' CS') : t.legNf) + '</div><div style="font-size:15px;color:#4A535C">' + esc(conf ? t.p1n : t.p2d) + '</div></div>');
  });
  H.push('<div style="display:flex;justify-content:flex-end;align-items:center"><button type="button" class="btn" ' + A(function () { upd(function (x) { x.step = 4; }); }) + '>' + esc(ps.length ? t.next3a : t.next3b) + ' →</button>' + q(tp.next, 'rt') + '</div>');
  return H.join('');
}

function step4(t, tp, li, c) {
  var sc = SC[c.scen], ps = probsOf(c), done = ps.filter(function (p) { return isResolved(c, p); }).length, total = ps.length;
  var H = ['<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start"><div style="flex:999 1 560px;min-width:0;display:flex;flex-direction:column;gap:16px">'];
  if (!total) H.push('<div class="card" style="display:flex;align-items:center;gap:12px"><span class="chip ok">' + esc(t.resolved) + '</span><span style="font-size:18px;font-weight:600">' + esc(t.nothingFix) + '</span></div>');
  ps.forEach(function (p) {
    var ok = isResolved(c, p), vars = { product: p.ln.p, po: sc.po, recv: sc.recv, qty: p.ln.qp, supplier: sc.supplier, lot: p.ln.realLot };
    if (p.kind === 'conf') {
      var r = c.res[p.id] || (c.res[p.id] = { q: 0, r: '', saved: false });
      H.push('<div class="card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="chip conf">' + esc(t.conflicting) + '</span><span style="font-size:19px;font-weight:700">' + esc(fmt(t.pConfT, vars)) + '</span>' + (ok ? '<span class="chip ok">' + esc(t.resolved) + '</span>' : '') + '</div>');
      if (!r.saved) {
        H.push('<div style="font-size:16px;font-weight:600">' + esc(fmt(t.whichQty2, vars)) + '</div><div style="display:flex;gap:12px;flex-wrap:wrap">');
        [[p.ln.qi, t.k_inv], [p.ln.qp, t.k_pk]].forEach(function (o) { H.push('<button type="button" class="opt ' + (r.q === o[0] ? 'on' : '') + '" ' + A(function () { r.q = o[0]; render0(); }) + '><span style="display:block;font-size:20px;font-weight:700">' + o[0] + ' CS</span><span style="font-size:14px;color:#5B636B">' + esc(o[1]) + '</span></button>'); });
        H.push('</div><div style="font-size:16px;font-weight:600;display:flex;align-items:center">' + esc(t.reasonL) + q(tp.reason) + '</div><div style="display:flex;gap:10px;flex-wrap:wrap">');
        ['rDock', 'rSup', 'rOther'].forEach(function (k) { H.push('<button type="button" class="opt ' + (r.r === k ? 'on' : '') + '" ' + A(function () { r.r = k; render0(); }) + '>' + esc(t[k]) + '</button>'); });
        H.push('</div><div style="display:flex;align-items:center"><button type="button" class="btn" ' + (r.q && r.r ? '' : 'disabled') + ' ' + A(function () { r.saved = true; c.lastUpdate = nowG(); log(c, c.owner, 'a_qty2', { product: p.ln.p, q: r.q, r: r.r }); render0(); }) + '>' + esc(t.save) + '</button>' + q(tp.save) + '</div>');
      } else H.push('<div style="font-size:16px">' + esc(fmt(t.qtySaved2, { q: r.q, r: t[r.r] })) + '</div>');
      H.push('</div>');
    } else {
      var l = lotOf(c, p.id);
      H.push('<div class="card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="chip miss">' + esc(t.missing) + '</span><span style="font-size:19px;font-weight:700">' + esc(fmt(t.pMissT, vars)) + '</span>' + (ok ? '<span class="chip ok">' + esc(t.resolved) + '</span>' : '') + '</div>');
      if (l.stage === 'open') H.push('<div style="font-size:16px;color:#3B4550">' + esc(t.p2d) + '</div><div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { l.stage = 'draft'; render0(); }) + '>' + esc(t.draftReq) + '</button>' + q(tp.draft) + '</div>');
      if (l.stage === 'draft') H.push('<div class="mail"><strong>' + esc(t.emailTo) + ':</strong> ' + esc(sc.email) + '\n<strong>' + esc(t.emailSubj) + ':</strong> ' + esc(fmt(t.mSubj, vars)) + '\n\n' + esc(fmt(t.mReq, vars)) + '</div><div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { var now = nowG(); l.stage = 'waiting'; l.thread.push({ from: 'us', kind: 'mReq', ts: now }); c.lastUpdate = now; log(c, c.owner, 'a_send2', { product: p.ln.p }); render0(); }) + '>' + esc(t.sendReq) + '</button>' + q(tp.send) + '</div>');
      if (l.thread.length) {
        H.push('<div style="display:flex;align-items:center;font-size:16px;font-weight:700">' + esc(t.threadL) + q(tp.thread) + '</div><div style="display:flex;flex-direction:column;gap:10px">');
        l.thread.forEach(function (m) {
          var us = m.from === 'us';
          var att = '';
          if (m.kind === 'mLot') {
            var fname = 'Label_' + p.ln.p.split(' ')[0].normalize('NFD').replace(/[^A-Za-z]/g, '') + '_' + p.ln.realLot + '.jpg';
            att = '<div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;white-space:normal"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="display:inline-flex;align-items:center;gap:8px;background:#fff;border:1px solid #C9CEC9;border-radius:8px;padding:6px 10px;font-size:14px"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5l-5 5a1.5 1.5 0 002 2l5.5-5.5a3 3 0 00-4-4L3.5 7.5a4.5 4.5 0 006 6L13 10" fill="none" stroke="#3B4550" stroke-width="1.4" stroke-linecap="round"/></svg>' + esc(t.attachL) + ': <strong>' + esc(fname) + '</strong></span>' + q(tp.attach) +
              '<button type="button" class="btn ghost sm" ' + A(function () { l.preview = !l.preview; render0(); }) + '>' + esc(l.preview ? t.hidePhoto : t.viewPhoto) + '</button></div>' +
              '<button type="button" ' + A(function () { l.preview = !l.preview; render0(); }) + ' style="padding:0;border:1px solid #C9CEC9;border-radius:8px;background:#fff;cursor:zoom-in;width:' + (l.preview ? '420px;max-width:100%' : '140px') + '"><img src="' + labelImg(sc, p.ln) + '" alt="' + esc(fname) + '" style="display:block;width:100%;height:auto;border-radius:8px"></button></div>';
          }
          H.push('<div class="mail" style="' + (us ? '' : 'background:#EAF3EF;border-color:#A9D3C1;') + 'margin-' + (us ? 'left' : 'right') + ':40px"><div style="font-size:13px;color:#5B636B;margin-bottom:4px">' + esc((us ? 'Green Valley Produce → ' + sc.supplier : sc.supplier + ' → Green Valley Produce') + ' · ' + stamp(m.ts)) + '</div>' + esc(fmt(t[m.kind], vars)) + att + '</div>');
        });
        H.push('</div>');
      }
      if (l.stage === 'waiting') {
        H.push('<div style="display:flex;align-items:center;gap:10px;background:#FEF3C7;border-radius:10px;padding:12px 14px;font-size:15px;color:#7A3E06"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" style="flex:none"><circle cx="10" cy="10" r="8" fill="none" stroke="#B45309" stroke-width="2"/><path d="M10 5v5l3 2" stroke="#B45309" stroke-width="2" fill="none" stroke-linecap="round"/></svg>' + esc(t.waiting) + '</div>');
        H.push('<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span style="display:inline-flex;align-items:center"><button type="button" class="btn" ' + A(function () { set({ view: 'cases' }); }) + '>' + esc(t.saveLeave) + '</button>' + q(tp.saveLeave) + '</span></div>');
      }
      if (l.stage === 'update') {
        H.push('<div style="font-size:15px;color:#7A3E06;background:#FEF3C7;border-radius:10px;padding:12px 14px">' + esc(t.stillOpen) + '</div>');
        H.push('<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><span style="display:inline-flex;align-items:center"><button type="button" class="btn" ' + A(function () { var now = nowG(); l.stage = 'waiting'; l.thread.push({ from: 'us', kind: 'mFollow', ts: now }); c.lastUpdate = now; log(c, c.owner, 'a_follow', { product: p.ln.p }); render0(); }) + '>' + esc(t.sendFollow) + '</button>' + q(tp.follow) + '</span><span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost" ' + A(function () { set({ view: 'cases' }); }) + '>' + esc(t.saveLeave) + '</button>' + q(tp.saveLeave) + '</span></div>');
      }
      if (l.stage === 'gotlot') H.push('<div style="font-size:16px;background:#F4F5F2;border-radius:10px;padding:12px 14px">' + esc(t.lotOnPhoto) + ': <strong style="font-family:\'Courier New\',monospace;font-size:18px">' + esc(p.ln.realLot) + '</strong></div>' + (lotProblem(c, p.ln) ? '<div role="alert" style="font-size:15px;color:#912018;background:#FEE4E2;border-radius:10px;padding:12px 14px">⚠ ' + esc(t[lotProblem(c, p.ln)]) + '</div>' : '') + '<div style="display:' + (lotProblem(c, p.ln) ? 'none' : 'flex') + ';align-items:center"><button type="button" class="btn" ' + A(function () { if (lotProblem(c, p.ln)) return; l.stage = 'applied'; c.lastUpdate = nowG(); log(c, c.owner, 'a_lot2', { lot: p.ln.realLot }); render0(); }) + '>' + esc(t.applyLot) + '</button>' + q(tp.apply) + '</div>');
      if (l.stage === 'applied') H.push('<div style="font-size:16px">' + esc(fmt(t.lotApplied, vars)) + '</div>');
      H.push('</div>');
    }
  });
  var rt = li === 1 ? ('已解決 ' + done + ' / ' + total + ' 個問題') : (li === 2 ? (done + ' de ' + total + ' problemas resueltos') : (done + ' of ' + total + ' problems resolved'));
  H.push('<div class="card" style="display:flex;flex-direction:column;gap:12px;border-width:2px;border-color:#1B2128"><h2 style="margin:0;font-size:20px">' + esc(t.readyTitle) + '</h2><div style="font-size:16px;font-weight:600">' + esc(rt) + '</div>');
  if (done < total) H.push('<div style="font-size:15px;color:#6B737B">' + esc(t.notReady) + '</div>');
  H.push('<div style="display:flex;justify-content:flex-end;align-items:center"><button type="button" class="btn" ' + (done < total ? 'disabled' : '') + ' ' + A(function () { upd(function (x) { x.step = 5; }); }) + '>' + esc(t.toSign) + ' →</button>' + q(tp.toSign, 'rt') + '</div></div></div>');
  H.push(timeline(t, tp, c) + '</div>');
  return H.join('');
}
function stageOf(c, t) {
  if (c.signed) return t.stgDone;
  if (c.step < 4) return t['stg' + c.step];
  var ps = probsOf(c), st = ps.filter(function (p) { return p.kind === 'miss'; }).map(function (p) { return lotOf(c, p.id).stage; });
  if (st.indexOf('update') >= 0) return t.stgUpd;
  if (st.indexOf('gotlot') >= 0) return t.stgGot;
  if (st.indexOf('waiting') >= 0) return t.stgWait;
  if (ps.some(function (p) { return !isResolved(c, p); })) return t.stgFix;
  return c.step === 5 ? t.stgSign : t.stgReady;
}
function timeline(t, tp, c) {
  var H = ['<aside class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:18px">' + esc(t.audit) + '</h2>' + q(tp.audit, 'rt') + '</div><ol class="tl">'];
  c.audit.forEach(function (a) { H.push('<li><span class="tl-t">' + esc(stamp(a.ts).slice(5)) + ' · ' + esc(a.who) + '</span>' + esc(auditText(a, t)) + '</li>'); });
  H.push('<li class="now"><span class="tl-t" style="display:inline-flex;align-items:center">' + esc(t.nowL) + q(tp.now, 'rt') + '</span><strong>' + esc(stageOf(c, t)) + '</strong></li></ol></aside>');
  return H.join('');
}

function copyBtn(t, tp, text, key) {
  var msg = S.copied === key ? '<span class="chip ok">' + esc(t.copied) + '</span>' : (S.copied === 'fail:' + key ? '<span class="chip conf">' + esc(t.copyFail) + '</span>' : '');
  return '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { copyCsv(text, key); }) + '>' + esc(t.copy) + '</button>' + q(tp.download) + '</div>' + msg + '</div>';
}
function sigBlock(t, rec) {
  return rec.sig ? '<img src="' + rec.sig + '" alt="' + esc(t.sigOnFile) + '" style="max-width:320px;width:100%;height:auto;border-bottom:1px solid #9AA1A8">' : '<div style="font-family:\'Brush Script MT\',\'Segoe Script\',cursive;font-size:34px;border-bottom:1px solid #9AA1A8;padding:4px 8px;max-width:320px">' + esc(rec.signer) + '</div>';
}

function step5(t, tp, li, c) {
  var sc = SC[c.scen], H = [];
  if (!c.signed) {
    H.push('<section class="card" style="max-width:720px;display:flex;flex-direction:column;gap:16px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:22px">' + esc(t.sigTitle) + '</h2>' + q(tp.sig) + '</div>');
    H.push('<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;font-size:15px;color:#3B4550"><div>' + esc(t.caseL) + ': <strong>' + esc(c.id) + '</strong></div><div>' + esc(t.ownerL) + ': <strong>' + esc(c.owner) + '</strong></div><div>' + esc(t.colCreated) + ': <strong>' + stamp(c.created) + '</strong></div><div>' + esc(t.supplier) + ': <strong>' + esc(sc.supplier) + '</strong></div></div>');
    H.push('<label style="display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600"><span style="display:flex;align-items:center">' + esc(t.sigName) + q(tp.sigName) + '</span><input id="sigName" class="inp" autocomplete="name" value="' + esc(c.sigName) + '"></label>');
    H.push('<div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600"><span style="display:flex;align-items:center">' + esc(t.sigDraw) + q(tp.sigPad) + '</span><span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + A(function () { c.sigPts = []; render0(); }) + '>' + esc(t.sigClear) + '</button>' + q(tp.sigClear, 'rt') + '</span></div>');
    H.push('<canvas id="sigpad" width="1200" height="320" aria-label="' + esc(t.sigDraw) + '" style="width:100%;height:180px;border:2px dashed #9AA1A8;border-radius:12px;background:#FCFCFA;touch-action:none;cursor:crosshair"></canvas></div>');
    H.push('<label style="display:flex;align-items:flex-start;gap:10px;font-size:15px"><input id="sigOk" type="checkbox" style="width:20px;height:20px;margin-top:2px"' + (c.sigOk ? ' checked' : '') + '><span>' + esc(t.sigConfirm) + '</span>' + q(tp.sigConfirm) + '</label>');
    H.push('<div style="display:flex;justify-content:flex-end;align-items:center"><button type="button" id="signBtn" class="btn" disabled ' + A(function () {
      var cv = document.getElementById('sigpad'); if (!(c.sigName.trim() && c.sigPts.length && c.sigOk)) return;
      var now = nowG(); c.signed = { name: c.sigName.trim(), img: cv.toDataURL('image/png'), ts: now }; c.tDone = now; c.lastUpdate = now; c.unread = false;
      log(c, c.signed.name, 'a_sign'); S.hist.unshift(recordFromCase(c)); render0();
    }) + '>' + esc(t.signBtn) + '</button>' + q(tp.signBtn, 'rt') + '</div></section>');
    return H.join('');
  }
  var rec = { sig: c.signed.img, signer: c.signed.name };
  H.push('<section class="card" style="display:flex;gap:24px;flex-wrap:wrap;align-items:center;border-color:#75C69B;background:#F1FBF5"><svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#1F6F5C"/><path d="M14 25l7 7 13-15" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  H.push('<div style="flex:1 1 320px"><div style="font-size:22px;font-weight:700">' + esc(t.doneTitle) + ' · ' + esc(c.id) + '</div><div style="font-size:15px;color:#3B4550;margin-top:4px">' + esc(t.colCreated) + ': ' + stamp(c.created) + ' · ' + esc(t.colCompleted) + ': ' + stamp(c.signed.ts) + ' · ' + esc(t.ownerL) + ': ' + esc(c.owner) + ' · ' + esc(t.colSigner) + ': ' + esc(c.signed.name) + '</div><div style="font-size:15px;color:#1F6F5C;margin-top:4px;font-weight:600">' + esc(t.savedHist) + '</div></div><div>' + sigBlock(t, rec) + '</div></section>');
  if (c.scen === 's3') {
    var s3 = SC.s3;
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:16px;border-width:2px;border-color:#1F6F5C"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:22px">' + esc(t.fdaTitle) + '</h2>' + q(tp.fda) + '</div><div style="font-size:18px;background:#F4F5F2;border-radius:10px;padding:14px 16px">' + esc(t.fdaAsk) + '</div>');
    if (c.fdaStage === 'idle') H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { upd(function (x) { x.fdaStage = 'traced'; x.fdaStart = nowG(); }); }) + '>' + esc(t.findLot) + '</button>' + q(tp.trace) + '</div>');
    if (c.fdaStage !== 'idle') {
      H.push('<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:stretch"><div class="node" style="flex:1 1 200px"><div class="lbl">' + esc(t.cameFrom) + '</div><div style="font-size:17px;font-weight:700;margin-top:6px">Sunridge Farms</div><div style="font-size:14px;color:#4A535C">Salinas, CA · BOL-445019</div><div style="font-size:14px;color:#4A535C">60 CS · 2026-11-04</div></div><div class="arrow" aria-hidden="true">→</div>');
      H.push('<div class="node" style="flex:1 1 200px;border-color:#1F6F5C;background:#EAF3EF"><div class="lbl">' + esc(t.ourWh) + '</div><div style="font-size:17px;font-weight:700;margin-top:6px">Green Valley Produce</div><div style="font-size:14px;color:#4A535C">Oakland, CA</div><div style="font-size:14px;color:#4A535C">SR-ROM-1104-A12 · 2026-11-05</div></div><div class="arrow" aria-hidden="true">→</div><div class="node" style="flex:1.3 1 240px"><div class="lbl">' + esc(t.wentTo) + '</div>');
      s3.out.forEach(function (o) { H.push('<div style="display:flex;justify-content:space-between;gap:10px;font-size:15px;padding:5px 0;border-bottom:1px solid #EEF0EC"><span style="font-weight:600">' + esc(o.c) + '</span><span style="color:#4A535C">' + o.q + ' CS · ' + o.d + '</span></div>'); });
      H.push('</div></div><div><span class="chip ok">' + esc(li === 1 ? '60 箱全部追蹤到：進 60 箱、出 60 箱' : (li === 2 ? '60 de 60 CS localizadas' : '60 of 60 CS accounted for')) + '</span></div>');
    }
    if (c.fdaStage === 'traced') H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { upd(function (x) { x.fdaStage = 'exported'; x.fdaMs = nowG() - x.fdaStart; }); }) + '>' + esc(t.exportFda) + '</button>' + q(tp.exportFda) + '</div>');
    if (c.fdaStage === 'exported') {
      var rr = [recvRow(s3, 'SR-ROM-1104-A12', 'Romaine hearts 3ct', 60, 'CS')], sr = s3.out.map(function (o) { return shipRow(o, s3); });
      var tab = c.fdaTab || 'ship';
      H.push('<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span style="font-size:18px;font-weight:700;display:inline-flex;align-items:center">' + esc(t.fdaFile) + q(tp.sortable) + '</span><span class="chip meas">' + esc(t.preparedIn) + ' ' + dur(c.fdaMs) + '</span></div>');
      H.push('<div style="font-size:15px;color:#4A535C;display:flex;align-items:center">' + esc(t.fdaNote) + q(tp.fdaFmt) + '</div>');
      H.push('<div style="display:flex;gap:8px">' + [['ship', t.tabShip + ' (' + sr.length + ')'], ['recv', t.tabRecv + ' (1)']].map(function (x) { return '<button type="button" class="tab ' + (tab === x[0] ? 'on' : '') + '" ' + A(function () { upd(function (y) { y.fdaTab = x[0]; }); }) + '>' + esc(x[1]) + '</button>'; }).join('') + '</div>');
      var rows = tab === 'ship' ? sr : rr;
      H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:880px">' + grid('1.3fr .5fr .4fr 1.3fr 1.4fr 1fr 1.1fr .9fr .9fr', [t.lotL, t.qtyL, t.unitL, t.productL, tab === 'ship' ? t.colShipTo : t.colFromSrc, t.colPhone, t.colCity, t.colDate, t.colRef], rows.map(function (r) { return { c: [r[0], r[1], r[2], r[3], r[9], r[10], r[12] + ', ' + r[13], r[23], r[33]].map(function (x) { return { t: x }; }) }; }), 'padding:10px 12px;font-size:14px') + '</div></div>');
      H.push('<div style="display:flex;gap:12px;flex-wrap:wrap">' + copyBtn(t, tp, toCsv([SHIP_H].concat(sr)), 'fda-ship').replace(esc(t.copy), esc(t.copyShip)) + copyBtn(t, tp, toCsv([RECV_H].concat(rr)), 'fda-recv').replace(esc(t.copy), esc(t.copyRecv)) + '</div>');
    }
    H.push('</section>');
  }
  var fl = finalLines(c), ps = probsOf(c);
  H.push('<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start"><section class="card" style="flex:999 1 640px;min-width:0;display:flex;flex-direction:column;gap:14px"><div style="display:none;align-items:center"><h2 style="margin:0;font-size:20px">' + esc(t.fileTitle) + '</h2>' + q(tp.file) + '</div>');
  H.push(recSheet(t, tp, S.hist.filter(function (h) { return h.id === c.id; })[0], 'c-' + c.id) + '</section>');
  H.push('<section class="card" style="flex:1 1 400px;display:flex;flex-direction:column;gap:16px"><h2 style="margin:0;font-size:20px">' + esc(t.valueTitle) + '</h2>');
  [[t.vTime, tp.vTime, t.vTimeV, t.vEst, 'assu', tp.vEst, t.vTimeSub], [t.vCaught, tp.vCaught, t.vCaughtV, t.vMeas, 'meas', tp.vMeas, t.vCaughtSub], [t.mBaseT, tp.baseT, t.mBaseTV, t.timedTeam, 'upd', tp.timedTeam, t.mBaseSub]].forEach(function (m) {
    H.push('<div style="display:flex;flex-direction:column;gap:6px;padding-top:12px;border-top:1px solid #EEF0EC"><div style="font-size:15px;color:#3B4550;display:flex;align-items:center">' + esc(m[0]) + q(m[1], 'rt') + '</div><div style="font-size:28px;font-weight:700">' + esc(m[2]) + '</div><div style="display:flex;align-items:center"><span class="chip ' + m[4] + '">' + esc(m[3]) + '</span>' + q(m[5], 'rt') + '</div>' + (m[6] ? '<div style="font-size:14px;color:#4A535C;line-height:1.45">' + esc(m[6]) + '</div>' : '') + '</div>');
  });
  H.push('</section></div>');
  if (false) H.push('<div style="font-size:16px;color:#4A535C">' + esc(S.lang === 'zh' ? '想看 FDA 調閱紀錄？按「新增案件」選 S3。' : (S.lang === 'es' ? '¿Quieres ver una solicitud de la FDA? Crea un nuevo caso y elige S3.' : 'Want to see an FDA request? Start a new case and pick S3.')) + '</div>');
  H.push('<div style="display:flex;justify-content:flex-end;gap:12px;align-items:center;flex-wrap:wrap"><span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost" ' + A(function () { set({ view: 'history', histOpen: c.id, histDate: '' }); }) + '>' + esc(t.navHist) + '</button>' + q(tp.navHist, 'rt') + '</span><span style="display:inline-flex;align-items:center"><button type="button" class="btn" ' + A(startNew) + '>+ ' + esc(t.newCase) + '</button>' + q(tp.newCase, 'rt') + '</span></div>');
  return H.join('');
}

function reasonOf(c, t) {
  var out = [];
  probsOf(c).forEach(function (p) {
    var v = { product: p.ln.p, qi: p.ln.qi, qp: p.ln.qp };
    if (p.kind === 'conf') { if (!isResolved(c, p)) out.push(fmt(t.rConf, v)); return; }
    var l = lotOf(c, p.id), last = l.thread.length ? l.thread[l.thread.length - 1] : null;
    if (l.stage === 'open' || l.stage === 'draft') out.push(fmt(t.rMissOpen, v));
    if (l.stage === 'waiting') { v.date = last ? stamp(last.ts).slice(5) : ''; v.n = l.thread.filter(function (m) { return m.from === 'us'; }).length; out.push(fmt(t.rMissWait, v)); }
    if (l.stage === 'update') out.push(fmt(t.rMissUpd, v));
    if (l.stage === 'gotlot') out.push(fmt(t.rMissGot, v));
  });
  if (!out.length) out.push(c.step < 4 ? fmt(t.rEarly, { n: c.step }) : t.rReady);
  return out;
}
function casesView(t, tp) {
  var rank = { update: 0, pending: 1 };
  var rows = Object.keys(S.cases).map(function (id) { return S.cases[id]; }).filter(function (c) { return c.grouped && !c.signed; }).map(function (c) {
    var sc = SC[c.scen];
    return { id: c.id, created: c.created, owner: c.owner, st: statusOf(c), last: c.lastUpdate || c.created, sum: sc.supplier, why: reasonOf(c, t), open: function () { openCase(c.id); } };
  });
  incRow(rows, t, tp);
  var R = S.recall; if (R && !R.closed) { var rc = recallCounts(R); rows.push({ id: R.id, created: R.started, owner: R.owner, st: R.unread ? 'update' : 'pending', last: R.lastUpdate, sum: t.tyRecall + ' · Sunridge Farms', why: [fmt(t.rRecall, { lot: R.lot, c: rc.c, n: rc.n, h: R.hold ? t.hDone : t.hNot })], open: function () { R.unread = false; set({ view: 'trace', lotQ: R.lot, lotShown: R.lot, mode: 'recall' }); } }); }
  rows.sort(function (a, b) { return rank[a.st] - rank[b.st] || b.last - a.last; });
  var H = ['<main class="wrap" style="padding:28px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div><h1 style="margin:0 0 6px;font-size:32px;display:flex;align-items:center">' + esc(t.navCases) + q(tp.navCases) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.casesSub) + '</p></div>');
  H.push('<section class="card" style="padding:0;overflow-x:auto"><div style="min-width:720px">');
  var cols = 'grid-template-columns:1.2fr .9fr .9fr 1fr 2.4fr .7fr';
  H.push('<div class="crow head" style="' + cols + '">' + [[t.colCase, tp.caseNo], [t.colCreated, tp.created], [t.colOwner, tp.owner], [t.colStatus, tp.status], [t.colWhy, tp.why], ['', '']].map(function (h) { return '<span style="display:flex;align-items:center">' + esc(h[0]) + (h[1] ? q(h[1], 'dn') : '') + '</span>'; }).join('') + '</div>');
  if (!rows.length) H.push('<div style="padding:24px;color:#6B737B">' + esc(t.noOpen) + '</div>');
  rows.forEach(function (r) {
    H.push('<div class="crow ' + (r.st === 'update' ? 'upd' : '') + '" style="' + cols + '"><span><strong style="font-size:16px">' + esc(r.id) + '</strong><br><span style="font-size:13px;color:#5B636B">' + esc(r.sum) + '</span></span><span>' + esc(ymd(r.created)) + '</span><span>' + esc(r.owner) + '</span><span>' + chipStatus(r.st, t) + '</span><span style="font-size:14px;line-height:1.45;display:flex;flex-direction:column;gap:6px">' + r.why.map(function (w) { return '<span style="display:flex;gap:6px"><span aria-hidden="true">•</span><span>' + esc(w) + '</span></span>'; }).join('') + '</span><span style="display:flex;align-items:center"><button type="button" class="btn ghost sm" ' + A(r.open) + '>' + esc(t.openBtn) + '</button>' + q(tp.openCase, 'rt') + '</span></div>');
  });
  H.push('</div></section>');
  H.push('</main>');
  return H.join('');
}

function histView(t, tp) {
  var list = S.hist.filter(function (h) { return !S.histDate || ymd(h.created) === S.histDate || ymd(h.completed) === S.histDate; });
  var H = ['<main class="wrap" style="padding:28px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div><h1 style="margin:0 0 6px;font-size:32px;display:flex;align-items:center">' + esc(t.navHist) + q(tp.navHist) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.histSub) + '</p></div>');
  H.push('<div class="card" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(t.pickDate) + '<input id="histDate" type="date" class="inp" style="width:auto" value="' + esc(S.histDate) + '"></label>' + q(tp.histDate) + '<span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + (S.histDate ? '' : 'disabled') + ' ' + A(function () { set({ histDate: '', histOpen: null }); }) + '>' + esc(t.showAll) + '</button>' + q(tp.showAll) + '</span><span style="color:#5B636B;font-size:15px">' + list.length + ' / ' + S.hist.length + '</span></div>');
  var open = S.hist.filter(function (h) { return h.id === S.histOpen; })[0];
  if (open) {
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px;border-width:2px;border-color:#1F6F5C"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2 style="margin:0;font-size:22px">' + esc(open.id) + '</h2><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: null }); }) + '>' + esc(t.close) + '</button></div>');
    H.push('<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 24px;font-size:16px">' + [[t.colSummary, open.supplier + ' · ' + open.products], [t.colOwner, open.owner], [t.colCreated, stamp(open.created)], [t.colCompleted, stamp(open.completed)], [t.colSigner, open.signer], [t.colStatus, t.stDone]].map(function (x) { return '<div><div style="font-size:13px;color:#5B636B">' + esc(x[0]) + '</div><div style="font-weight:600">' + esc(x[1]) + '</div></div>'; }).join('') + '</div>');
    H.push('<div><div style="font-size:13px;color:#5B636B;margin-bottom:6px">' + esc(t.sigOnFile) + '</div>' + sigBlock(t, open) + '</div>' + copyBtn(t, tp, open.csv, 'h-' + open.id) + '</section>');
  }
  H.push('<section class="card" style="padding:0;overflow-x:auto"><div style="min-width:820px">');
  var cols = 'grid-template-columns:1.1fr 2fr 1.2fr 1.2fr 1fr 1fr .7fr';
  H.push('<div class="crow head" style="' + cols + '">' + [[t.colCase, tp.caseNo], [t.colSummary, ''], [t.colCreated, tp.created], [t.colCompleted, tp.completed], [t.colOwner, tp.owner], [t.colSigner, tp.signer], ['', '']].map(function (h) { return '<span style="display:flex;align-items:center">' + esc(h[0]) + (h[1] ? q(h[1], 'dn') : '') + '</span>'; }).join('') + '</div>');
  if (!list.length) H.push('<div style="padding:24px;color:#6B737B;font-size:16px">' + esc(t.noRecords) + '</div>');
  list.forEach(function (h) {
    H.push('<div class="crow ' + (h.id === S.histOpen ? 'sel' : '') + '" style="' + cols + '"><strong>' + esc(h.id) + '</strong><span style="font-size:14px">' + esc(h.supplier + ' · ' + h.products) + '</span><span>' + stamp(h.created) + '</span><span>' + stamp(h.completed) + '</span><span>' + esc(h.owner) + '</span><span>' + esc(h.signer) + '</span><span style="display:flex;align-items:center"><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: h.id }); }) + '>' + esc(t.viewBtn) + '</button>' + q(tp.view, 'rt') + '</span></div>');
  });
  H.push('</div></section></main>');
  return H.join('');
}

// ================= v5: S2 gets a clean item, S3 from History, S4 recall =================
SC.s2.lines.push({ p: 'English cucumbers', lot: 'RC-CU-1109-03', qi: 40, qp: 40, unit: 'CS', gtin: '10850022300032', pack: '2026-11-09' });
var LOT3 = 'SR-ROM-1104-A12', RECV3 = 60;
S.lotQ = ''; S.lotShown = ''; S.mode = ''; S.recall = null; S.histLot = ''; S.fda = null; S.nRecall = 31; S.nFda = 12;
add({
  s2d: ['Cucumbers, tomatoes and cilantro. The cucumbers are fine, but a lot code is missing and a quantity conflicts.', '小黃瓜、番茄和香菜。小黃瓜沒問題，但缺一個批號，還有一個數量對不上。', 'Pepinos, tomates y cilantro. Los pepinos están bien, pero falta un lote y una cantidad no coincide.'],
  navTrace: ['Trace & recall', '追溯與召回', 'Rastreo y retiro'],
  traceSub: ['Look up any lot: where it came from, where it went, and how much is still in our warehouse.', '查任何一個批號：從哪裡來、送去哪裡、倉庫還剩多少。', 'Busca cualquier lote: de dónde vino, a dónde fue y cuánto queda en el almacén.'],
  lotSearch: ['Lot code (TLC)', '批號（TLC）', 'Código de lote (TLC)'],
  find: ['Find lot', '查詢', 'Buscar lote'],
  demoStart: ['Demo scenarios', '示範劇本', 'Escenarios de demo'],
  s3btn: ['S3 · The FDA asks for the records of a lot', 'S3 · FDA 調閱某一批的紀錄', 'S3 · La FDA pide los registros de un lote'],
  s4btn: ['S4 · A supplier recalls a lot', 'S4 · 供應商召回某一批', 'S4 · Un proveedor retira un lote'],
  notFound: ['No record of this lot code. Check the code and try again.', '查無此批號，請確認後再試一次。', 'No hay registro de este lote. Revisa el código.'],
  noOut: ['No shipping records for this lot in the demo data.', '示範資料中沒有這個批號的出貨紀錄。', 'No hay envíos de este lote en los datos de demo.'],
  whNums: ['Received {r} CS · Shipped {s} CS · On hand {h} CS', '進貨 {r} 箱 · 出貨 {s} 箱 · 庫存 {h} 箱', 'Recibido {r} CS · Enviado {s} CS · En almacén {h} CS'],
  actFda: ['Prepare FDA records', '準備 FDA 調閱資料', 'Preparar registros para la FDA'],
  actRecall: ['Start recall', '啟動召回', 'Iniciar retiro'],
  foundIn: ['Found in record {id}', '來自紀錄 {id}', 'Encontrado en el registro {id}'],
  acc3: ['{a} of {t} CS accounted for: {s} shipped, {h} on hand', '{t} 箱全部有下落：出貨 {s} 箱、庫存 {h} 箱', '{a} de {t} CS localizadas: {s} enviadas, {h} en almacén'],
  recNoticeFrom: ['Recall notice from Sunridge Farms', 'Sunridge Farms 寄來的召回通知', 'Aviso de retiro de Sunridge Farms'],
  recNotice: ['Voluntary recall: Romaine hearts 3ct, lot SR-ROM-1104-A12. Possible contamination was found in routine testing. Stop selling it, remove it from shelves, and notify your customers.', '自主召回：Romaine hearts 3ct，批號 SR-ROM-1104-A12。例行檢測發現可能遭到污染。請立即停止販售、下架，並通知您的客戶。', 'Retiro voluntario: Romaine hearts 3ct, lote SR-ROM-1104-A12. Se detectó posible contaminación en pruebas de rutina. Dejen de venderlo, retírenlo y avisen a sus clientes.'],
  r1: ['1. Hold our own stock', '1. 先封存自家庫存', '1. Retener nuestro inventario'],
  holdBtn: ['Put {h} CS on hold', '封存 {h} 箱', 'Retener {h} CS'],
  held: ['{h} CS on hold in our warehouse', '倉庫中 {h} 箱已封存，不能再出貨', '{h} CS retenidas en el almacén'],
  r2: ['2. Notify every customer who received it', '2. 通知所有收到這批貨的客戶', '2. Avisar a cada cliente que lo recibió'],
  sendAll: ['Send recall notice to all', '寄召回通知給全部客戶', 'Enviar aviso a todos'],
  sendOne: ['Send notice', '寄出通知', 'Enviar aviso'],
  colCust: ['Customer', '客戶', 'Cliente'],
  colRecvQ: ['Received', '收到', 'Recibido'],
  rsNone: ['Not notified', '尚未通知', 'Sin aviso'],
  rsSent: ['Notified, waiting for reply', '已通知，等待回覆', 'Avisado, esperando respuesta'],
  rsDone: ['Confirmed: {q} CS removed', '已確認：下架 {q} 箱', 'Confirmado: {q} CS retiradas'],
  simConf: ['Simulate reply', '模擬客戶回覆', 'Simular respuesta'],
  noticePreview: ['Notice text', '通知內容', 'Texto del aviso'],
  noticeMail: ['URGENT: Product recall. Romaine hearts 3ct, lot SR-ROM-1104-A12, delivered on {d} (invoice {inv}, {q} CS). Stop selling it now, pull it from shelves, and keep it aside for pickup or destroy it. Please reply with how many cases you removed.\nGreen Valley Produce, (510) 555-0142', '緊急：產品召回。Romaine hearts 3ct，批號 SR-ROM-1104-A12，於 {d} 送達（發票 {inv}，{q} 箱）。請立即停售、下架，並留置待回收或銷毀。請回覆您下架了幾箱。\nGreen Valley Produce，(510) 555-0142', 'URGENTE: Retiro de producto. Romaine hearts 3ct, lote SR-ROM-1104-A12, entregado el {d} (factura {inv}, {q} CS). Dejen de venderlo, retírenlo y guárdenlo para recogida o destrúyanlo. Respondan cuántas cajas retiraron.\nGreen Valley Produce, (510) 555-0142'],
  r3: ['3. Check that every case is accounted for', '3. 確認每一箱都有下落', '3. Verificar que cada caja esté localizada'],
  accRecall: ['{a} of {t} CS accounted for · {c} of {n} customers confirmed', '{t} 箱中已確認 {a} 箱 · {n} 家客戶中 {c} 家已回覆', '{a} de {t} CS localizadas · {c} de {n} clientes confirmaron'],
  r4: ['4. Close the recall', '4. 結案', '4. Cerrar el retiro'],
  closeNeed: ['You can close the recall once our stock is on hold and every customer has confirmed.', '自家庫存封存、所有客戶都回覆之後才能結案。', 'Puedes cerrar cuando el inventario esté retenido y todos los clientes confirmen.'],
  closeName: ['Your name', '你的姓名', 'Tu nombre'],
  closeBtn: ['Close recall', '結案', 'Cerrar retiro'],
  closedL: ['Recall closed · saved in History', '召回已結案 · 已存入歷史紀錄', 'Retiro cerrado · guardado en el Historial'],
  copyRecall: ['Copy recall log', '複製召回紀錄', 'Copiar registro de retiro'],
  copyFdaBoth: ['Copy', '複製', 'Copiar'],
  fdaDoneL: ['Records ready · saved in History', '資料已備妥 · 已存入歷史紀錄', 'Registros listos · guardados en el Historial'],
  typeL: ['Type', '類型', 'Tipo'],
  tyRecv: ['Receiving', '收貨', 'Recepción'],
  tyRecall: ['Recall', '召回', 'Retiro'],
  tyFda: ['FDA request', 'FDA 調閱', 'Solicitud FDA'],
  histLot: ['Lot code', '批號', 'Código de lote'],
  traceBtn: ['Trace', '追溯', 'Rastrear'],
  histSub: ['Completed records. Search by date (created or completed that day) or lot code, or filter by supplier, product and type.', '已完成的紀錄。可以用日期（當天建立或完成）或批號搜尋，也能依供應商、產品和類型篩選。', 'Registros completados. Busca por fecha (creados o completados ese día) o código de lote, o filtra por proveedor, producto y tipo.'],
  rRecall: ['Recall of lot {lot}: {c} of {n} customers confirmed; our stock {h}', '批號 {lot} 召回中：{n} 家客戶中 {c} 家已回覆；自家庫存{h}', 'Retiro del lote {lot}: {c} de {n} clientes confirmaron; inventario {h}'],
  hDone: ['on hold', '已封存', 'retenido'],
  hNot: ['not on hold yet', '尚未封存', 'aún sin retener'],
  simCust: ['Customer reply arrives: ', '模擬客戶回覆：', 'Llega respuesta del cliente: '],
  ra_start: ['Recall started from the supplier notice', '依供應商通知啟動召回', 'Retiro iniciado por aviso del proveedor'],
  ra_hold: ['Put {h} CS on hold', '封存 {h} 箱', 'Retuvo {h} CS'],
  ra_send: ['Sent recall notice to {c}', '寄出召回通知給 {c}', 'Envió aviso de retiro a {c}'],
  ra_conf: ['{c} confirmed: {q} CS removed', '{c} 回覆：已下架 {q} 箱', '{c} confirmó: {q} CS retiradas'],
  ra_close: ['Closed the recall', '召回結案', 'Cerró el retiro'],
  stgRecall: ['Recall in progress', '召回進行中', 'Retiro en curso'],
  stgRecallDone: ['Recall closed', '已結案', 'Retiro cerrado']
});
addTip({
  navTrace: ['Look up a lot code to see where it came from and where it went. Use it for FDA requests and recalls.', '輸入批號，看它從哪裡來、送去哪裡。FDA 調閱和召回都從這裡開始。', 'Busca un lote para ver de dónde vino y a dónde fue. Úsalo para solicitudes de la FDA y retiros.'],
  lotSearch: ['The traceability lot code printed on the label and documents.', '印在標籤和單據上的追溯批號。', 'El código de lote impreso en la etiqueta y los documentos.'],
  s3btn: ['Demo: the FDA calls and asks for this lot’s records within 24 hours.', '示範：FDA 來電，要求 24 小時內提供這一批的紀錄。', 'Demo: la FDA llama y pide los registros del lote en 24 horas.'],
  s4btn: ['Demo: the supplier sends a recall notice for this lot. We must get it off shelves fast.', '示範：供應商寄來這一批的召回通知，我們要盡快讓它下架。', 'Demo: el proveedor envía un aviso de retiro. Hay que retirarlo rápido.'],
  actFda: ['Builds the FDA sortable spreadsheet for this lot (shipping and receiving tabs).', '產生這個批號給 FDA 的可排序試算表（出貨與收貨分頁）。', 'Genera la hoja ordenable de la FDA (pestañas de envío y recepción).'],
  actRecall: ['Starts a recall: hold our stock, notify every customer, track their replies.', '啟動召回：封存庫存、通知每位客戶、追蹤回覆。', 'Inicia un retiro: retener inventario, avisar a cada cliente y seguir respuestas.'],
  hold: ['Stops our remaining cases from being shipped while the recall is open.', '讓倉庫裡剩下的貨在召回期間不能再出貨。', 'Evita que se envíen las cajas restantes mientras dure el retiro.'],
  sendAll: ['Sends the recall notice to every customer who received this lot (simulated).', '寄召回通知給所有收到這批貨的客戶（模擬）。', 'Envía el aviso a todos los clientes que recibieron el lote (simulado).'],
  simConf: ['Demo only: pretends the customer replied with how many cases they removed.', '僅供示範：假裝客戶回覆了下架的箱數。', 'Solo demo: simula que el cliente respondió cuántas cajas retiró.'],
  accRecall: ['Every case we received must be either on hold here or confirmed removed by a customer.', '收到的每一箱，都必須是「在我們倉庫封存」或「客戶確認已下架」。', 'Cada caja recibida debe estar retenida aquí o confirmada como retirada por un cliente.'],
  closeBtn: ['Closes the recall and saves the full log to History.', '結案並把完整紀錄存進歷史紀錄。', 'Cierra el retiro y guarda el registro en el Historial.'],
  copyRecall: ['Copies the customer list with notice and reply times, as CSV.', '以 CSV 複製客戶名單，含通知與回覆時間。', 'Copia la lista de clientes con horas de aviso y respuesta, en CSV.'],
  histLot: ['Find records that contain this lot code.', '找出含有這個批號的紀錄。', 'Busca registros con este código de lote.'],
  traceBtn: ['Opens this lot on the Trace & recall page.', '在「追溯與召回」頁打開這個批號。', 'Abre este lote en Rastreo y retiro.'],
  type: ['Receiving: a signed receiving case. FDA request: records sent to the FDA. Recall: a closed recall.', '收貨：已簽名的收貨案件。FDA 調閱：交給 FDA 的資料。召回：已結案的召回。', 'Recepción: caso firmado. Solicitud FDA: registros enviados. Retiro: retiro cerrado.']
});
function recallCounts(R) {
  var c = 0, a = R.hold ? RECV3 - shipped3() : 0;
  SC.s3.out.forEach(function (o) { var r = R.rows[o.c]; if (r.st === 'done') { c++; a += r.q; } });
  return { c: c, n: SC.s3.out.length, a: a };
}
function shipped3() { return SC.s3.out.reduce(function (n, o) { return n + o.q; }, 0); }
function rlog(k, o, who) { var now = nowG(); S.recall.log.push({ ts: now, who: who || S.recall.owner, k: k, o: o || null }); S.recall.lastUpdate = now; }
function confirmCust(o) { var r = S.recall.rows[o.c]; r.st = 'done'; r.q = o.q; r.doneTs = nowG(); rlog('ra_conf', { c: o.c, q: o.q }, o.c); }
function startRecall() {
  if (!S.recall || S.recall.closed) {
    var rows = {}; SC.s3.out.forEach(function (o) { rows[o.c] = { st: 'none', q: 0 }; });
    S.recall = { id: 'RC-2026-00' + S.nRecall++, lot: LOT3, started: nowG(), owner: 'Maria Lopez', hold: false, rows: rows, log: [], closed: 0, closer: '', unread: false, lastUpdate: nowG(), showMail: false };
    rlog('ra_start');
  }
}
function recallCsv(R) {
  var rows = [['Recall', 'Lot', 'Customer', 'Phone', 'Street', 'City', 'State', 'ZIP', 'Delivered', 'Invoice', 'Quantity (CS)', 'Notice sent', 'Customer confirmed', 'Quantity removed (CS)']];
  SC.s3.out.forEach(function (o) { var r = R.rows[o.c]; rows.push([R.id, R.lot, o.c, o.loc.phone, o.loc.street, o.loc.city, o.loc.state, o.loc.zip, o.d, o.inv, o.q, r.sentTs ? stamp(r.sentTs) : '', r.doneTs ? stamp(r.doneTs) : '', r.st === 'done' ? r.q : '']); });
  rows.push([R.id, R.lot, 'Green Valley Produce (own stock on hold)', OURLOC.phone, OURLOC.street, OURLOC.city, OURLOC.state, OURLOC.zip, '', '', RECV3 - shipped3(), '', R.hold ? 'on hold' : '', R.hold ? RECV3 - shipped3() : '']);
  return toCsv(rows);
}
function findLot(q) {
  q = (q || '').trim().toUpperCase(); if (!q) return null;
  return S.hist.filter(function (h) { return (h.lots || '').toUpperCase().split(/,\s*/).indexOf(q) >= 0 && h.type === 'recv'; })[0] || null;
}
function steps(t, items) { // vertical step list for the recall
  return '<ol class="tl" style="margin-top:4px">' + items.map(function (x) { return '<li class="' + (x.done ? 'ok' : '') + '">' + x.html + '</li>'; }).join('') + '</ol>';
}

function traceView(t, tp, li) {
  var H = ['<main class="wrap" style="padding:28px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div><h1 style="margin:0 0 6px;font-size:32px;display:flex;align-items:center">' + esc(t.navTrace) + q(tp.navTrace) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.traceSub) + '</p></div>');
  var doFind = function () { var v = document.getElementById('lotQ').value.trim(); set({ lotQ: v, lotShown: v, mode: '' }); };
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end"><label style="display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600;flex:1 1 320px"><span style="display:flex;align-items:center">' + esc(t.lotSearch) + q(tp.lotSearch) + '</span><input id="lotQ" class="inp" placeholder="SR-ROM-1104-A12" value="' + esc(S.lotQ) + '" style="font-family:\'Courier New\',monospace;font-size:18px"></label><button type="button" class="btn" ' + A(doFind) + '>' + esc(t.find) + '</button></div>');
  H.push('<div class="demo"><span class="lbl">' + esc(t.demoStart) + '</span><span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + A(function () { if (!S.fda || S.fda.done) S.fda = { start: nowG(), done: 0, tab: 'ship' }; set({ lotQ: LOT3, lotShown: LOT3, mode: 'fda' }); }) + '>' + esc(t.s3btn) + '</button>' + q(tp.s3btn) + '</span><span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + A(function () { startRecall(); set({ lotQ: LOT3, lotShown: LOT3, mode: 'recall' }); }) + '>' + esc(t.s4btn) + '</button>' + q(tp.s4btn) + '</span></div></section>');
  if (!S.lotShown) { H.push('</main>'); return H.join(''); }
  var rec = findLot(S.lotShown), full = S.lotShown.toUpperCase() === LOT3;
  if (!rec) { H.push('<div class="card" style="font-size:17px;color:#912018;background:#FEF6F5;border-color:#F3A29B">' + esc(t.notFound) + '</div></main>'); return H.join(''); }

  if (S.mode === 'fda') H.push('<div class="card" style="font-size:18px;border-width:2px;border-color:#175CD3;background:#F0F7FF;display:flex;align-items:center;gap:12px"><span class="chip upd">FDA</span>' + esc(t.fdaAsk) + q(tp.fda) + '</div>');
  if (S.mode === 'recall' && S.recall) H.push('<div class="card" style="border-width:2px;border-color:#D92D20;background:#FEF6F5;display:flex;flex-direction:column;gap:6px"><div style="display:flex;align-items:center;gap:10px"><span class="chip miss">' + esc(t.tyRecall) + ' · ' + esc(S.recall.id) + '</span><strong>' + esc(t.recNoticeFrom) + '</strong><span style="color:#5B636B;font-size:14px">' + stamp(S.recall.started) + '</span></div><div style="font-size:17px">' + esc(t.recNotice) + '</div></div>');

  // trace nodes
  var s3 = SC.s3, sh = full ? shipped3() : 0, oh = full ? RECV3 - sh : 0;
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-family:\'Courier New\',monospace;font-size:20px;font-weight:700">' + esc(S.lotShown.toUpperCase()) + '</span><span style="color:#5B636B;font-size:14px">' + esc(fmt(t.foundIn, { id: rec.id })) + '</span></div>');
  H.push('<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:stretch"><div class="node" style="flex:1 1 200px"><div class="lbl">' + esc(t.cameFrom) + '</div><div style="font-size:17px;font-weight:700;margin-top:6px">' + esc(rec.supplier) + '</div><div style="font-size:14px;color:#4A535C">' + esc(rec.products) + '</div><div style="font-size:14px;color:#4A535C">' + esc(t.colCreated) + ' ' + stamp(rec.created).slice(0, 10) + '</div></div><div class="arrow" aria-hidden="true">→</div>');
  H.push('<div class="node" style="flex:1 1 220px;border-color:#1F6F5C;background:#EAF3EF"><div class="lbl">' + esc(t.ourWh) + '</div><div style="font-size:17px;font-weight:700;margin-top:6px">Green Valley Produce</div><div style="font-size:14px;color:#4A535C">Oakland, CA</div>' + (full ? '<div style="font-size:14px;color:#1B2128;margin-top:4px">' + esc(fmt(t.whNums, { r: RECV3, s: sh, h: oh })) + '</div>' : '') + '</div><div class="arrow" aria-hidden="true">→</div><div class="node" style="flex:1.3 1 260px"><div class="lbl">' + esc(t.wentTo) + '</div>');
  if (full) s3.out.forEach(function (o) { H.push('<div style="display:flex;justify-content:space-between;gap:10px;font-size:15px;padding:5px 0;border-bottom:1px solid #EEF0EC"><span style="font-weight:600">' + esc(o.c) + '</span><span style="color:#4A535C">' + o.q + ' CS · ' + o.d + '</span></div>'); });
  else H.push('<div style="font-size:14px;color:#6B737B;margin-top:6px">' + esc(t.noOut) + '</div>');
  H.push('</div></div>');
  if (full) H.push('<div><span class="chip ok">' + esc(fmt(t.acc3, { a: RECV3, t: RECV3, s: sh, h: oh })) + '</span></div>');
  if (full && !S.mode) H.push('<div style="display:flex;gap:12px;flex-wrap:wrap"><span style="display:inline-flex;align-items:center"><button type="button" class="btn" ' + A(function () { if (!S.fda || S.fda.done) S.fda = { start: nowG(), done: 0, tab: 'ship' }; set({ mode: 'fda' }); }) + '>' + esc(t.actFda) + '</button>' + q(tp.actFda) + '</span><span style="display:inline-flex;align-items:center"><button type="button" class="btn" style="background:#B42318;border-color:#B42318" ' + A(function () { startRecall(); set({ mode: 'recall' }); }) + '>' + esc(t.actRecall) + '</button>' + q(tp.actRecall) + '</span></div>');
  H.push('</section>');

  if (full && S.mode === 'fda') H.push(fdaPanel(t, tp));
  if (full && S.mode === 'recall' && S.recall) H.push(recallPanel(t, tp));
  H.push('</main>');
  return H.join('');
}

function fdaPanel(t, tp) {
  var F = S.fda, s3 = SC.s3, H = ['<section class="card" style="display:flex;flex-direction:column;gap:14px;border-width:2px;border-color:#175CD3">'];
  if (!F.done) {
    H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { F.done = nowG(); S.hist.unshift({ type: 'fda', id: 'FDA-2026-00' + S.nFda++, lots: LOT3, supplier: 'Sunridge Farms', products: 'Romaine hearts 3ct', created: F.start, completed: F.done, owner: 'Maria Lopez', signer: 'Maria Lopez', csv: toCsv([SHIP_H].concat(s3.out.map(function (o) { return shipRow(o, s3); }))) }); render0(); }) + '>' + esc(t.exportFda) + '</button>' + q(tp.exportFda) + '</div></section>');
    return H.join('');
  }
  var rr = [recvRow(s3, LOT3, 'Romaine hearts 3ct', RECV3, 'CS')], sr = s3.out.map(function (o) { return shipRow(o, s3); }), tab = F.tab;
  H.push('<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span style="font-size:20px;font-weight:700;display:inline-flex;align-items:center">' + esc(t.fdaFile) + q(tp.sortable) + '</span><span class="chip meas">' + esc(t.preparedIn) + ' ' + dur(F.done - F.start) + '</span><span class="chip ok">' + esc(t.fdaDoneL) + '</span></div>');
  H.push('<div style="font-size:15px;color:#4A535C;display:flex;align-items:center">' + esc(t.fdaNote) + q(tp.fdaFmt) + '</div>');
  H.push('<div style="display:flex;gap:8px">' + [['ship', t.tabShip + ' (' + sr.length + ')'], ['recv', t.tabRecv + ' (1)']].map(function (x) { return '<button type="button" class="tab ' + (tab === x[0] ? 'on' : '') + '" ' + A(function () { F.tab = x[0]; render0(); }) + '>' + esc(x[1]) + '</button>'; }).join('') + '</div>');
  var rows = tab === 'ship' ? sr : rr;
  H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:880px">' + grid('1.3fr .5fr .4fr 1.3fr 1.4fr 1fr 1.1fr .9fr .9fr', [t.lotL, t.qtyL, t.unitL, t.productL, tab === 'ship' ? t.colShipTo : t.colFromSrc, t.colPhone, t.colCity, t.colDate, t.colRef], rows.map(function (r) { return { c: [r[0], r[1], r[2], r[3], r[9], r[10], r[12] + ', ' + r[13], r[23], r[33]].map(function (x) { return { t: x }; }) }; }), 'padding:10px 12px;font-size:14px') + '</div></div>');
  H.push('<div style="display:flex;gap:12px;flex-wrap:wrap">' + copyBtn(t, tp, toCsv([SHIP_H].concat(sr)), 'fda-ship').replace(esc(t.copy), esc(t.copyShip)) + copyBtn(t, tp, toCsv([RECV_H].concat(rr)), 'fda-recv').replace(esc(t.copy), esc(t.copyRecv)) + '</div></section>');
  return H.join('');
}

function recallPanel(t, tp) {
  var R = S.recall, s3 = SC.s3, oh = RECV3 - shipped3(), rc = recallCounts(R), allDone = rc.c === rc.n && R.hold;
  var H = ['<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start"><div style="flex:999 1 600px;min-width:0;display:flex;flex-direction:column;gap:16px">'];
  // 1 hold
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-size:19px">' + esc(t.r1) + '</h2>');
  if (!R.hold) H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + (R.closed ? 'disabled' : '') + ' ' + A(function () { R.hold = true; rlog('ra_hold', { h: oh }); render0(); }) + '>' + esc(fmt(t.holdBtn, { h: oh })) + '</button>' + q(tp.hold) + '</div>');
  else H.push('<div><span class="chip ok">✓ ' + esc(fmt(t.held, { h: oh })) + '</span></div>');
  H.push('</section>');
  // 2 notify
  var anyNone = s3.out.some(function (o) { return R.rows[o.c].st === 'none'; });
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2 style="margin:0;font-size:19px">' + esc(t.r2) + '</h2><span style="display:inline-flex;align-items:center"><button type="button" class="btn sm" ' + (anyNone && !R.closed ? '' : 'disabled') + ' ' + A(function () { s3.out.forEach(function (o) { var r = R.rows[o.c]; if (r.st === 'none') { r.st = 'sent'; r.sentTs = nowG(); rlog('ra_send', { c: o.c }); } }); render0(); }) + '>' + esc(t.sendAll) + '</button>' + q(tp.sendAll, 'rt') + '</span></div>');
  H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:760px">');
  var cols = 'grid-template-columns:1.4fr 1fr .8fr 1.6fr 1.2fr';
  H.push('<div class="crow head" style="' + cols + '"><span>' + esc(t.colCust) + '</span><span>' + esc(t.colPhone) + '</span><span>' + esc(t.colRecvQ) + '</span><span>' + esc(t.colStatus) + '</span><span></span></div>');
  s3.out.forEach(function (o) {
    var r = R.rows[o.c], chip = r.st === 'done' ? '<span class="chip ok">' + esc(fmt(t.rsDone, { q: r.q })) + '</span>' : (r.st === 'sent' ? '<span class="chip pend">' + esc(t.rsSent) + '</span>' : '<span class="chip miss">' + esc(t.rsNone) + '</span>');
    var act = r.st === 'none' ? '<button type="button" class="btn ghost sm" ' + A(function () { r.st = 'sent'; r.sentTs = nowG(); rlog('ra_send', { c: o.c }); render0(); }) + '>' + esc(t.sendOne) + '</button>' : (r.st === 'sent' ? '<span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + A(function () { confirmCust(o); render0(); }) + '>' + esc(t.simConf) + '</button>' + q(tp.simConf, 'rt') + '</span>' : '');
    H.push('<div class="crow" style="' + cols + '"><span><strong>' + esc(o.c) + '</strong><br><span style="font-size:13px;color:#5B636B">' + esc(o.loc.street + ', ' + o.loc.city) + '</span></span><span>' + esc(o.loc.phone) + '</span><span>' + o.q + ' CS<br><span style="font-size:13px;color:#5B636B">' + o.d + '</span></span><span>' + chip + '</span><span>' + act + '</span></div>');
  });
  H.push('</div></div>');
  var o0 = s3.out[0];
  H.push('<details><summary style="cursor:pointer;font-size:15px;font-weight:600">' + esc(t.noticePreview) + '</summary><div class="mail" style="margin-top:8px">' + esc(fmt(t.noticeMail, { d: o0.d, inv: o0.inv, q: o0.q })) + '</div></details></section>');
  // 3 accounted
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-size:19px;display:flex;align-items:center">' + esc(t.r3) + q(tp.accRecall) + '</h2><div style="font-size:17px;font-weight:600">' + esc(fmt(t.accRecall, { a: rc.a, t: RECV3, c: rc.c, n: rc.n })) + '</div><div class="bar" style="height:12px"><span style="width:' + Math.round(rc.a / RECV3 * 100) + '%"></span></div></section>');
  // 4 close
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px;border-width:2px;border-color:#1B2128"><h2 style="margin:0;font-size:19px">' + esc(t.r4) + '</h2>');
  if (R.closed) H.push('<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span class="chip ok">' + esc(t.closedL) + '</span><span style="color:#5B636B">' + esc(R.closer) + ' · ' + stamp(R.closed) + '</span></div>');
  else {
    if (!allDone) H.push('<div style="font-size:15px;color:#6B737B">' + esc(t.closeNeed) + '</div>');
    H.push('<div style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end"><label style="display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600;flex:1 1 260px">' + esc(t.closeName) + '<input id="closeName" class="inp" value="' + esc(R.closer) + '"></label><span style="display:inline-flex;align-items:center"><button type="button" class="btn" ' + (allDone ? '' : 'disabled') + ' ' + A(function () {
      var nm = (document.getElementById('closeName').value || '').trim() || R.owner; R.closer = nm; R.closed = nowG(); rlog('ra_close', null, nm); R.unread = false;
      S.hist.unshift({ type: 'recall', id: R.id, lots: R.lot, supplier: 'Sunridge Farms', products: 'Romaine hearts 3ct', created: R.started, completed: R.closed, owner: R.owner, signer: nm, csv: recallCsv(R) }); render0();
    }) + '>' + esc(t.closeBtn) + '</button>' + q(tp.closeBtn, 'rt') + '</span></div>');
  }
  H.push(copyBtn(t, tp, recallCsv(R), 'recall').replace(esc(t.copy), esc(t.copyRecall)) + '</section></div>');
  // timeline
  H.push('<aside class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:18px">' + esc(t.audit) + '</h2>' + q(tp.audit, 'rt') + '</div><ol class="tl">');
  R.log.forEach(function (a) { H.push('<li><span class="tl-t">' + esc(stamp(a.ts).slice(5)) + ' · ' + esc(a.who) + '</span>' + esc(fmt(t[a.k], a.o || {})) + '</li>'); });
  H.push('<li class="now"><span class="tl-t">' + esc(t.nowL) + '</span><strong>' + esc(R.closed ? t.stgRecallDone : t.stgRecall + ' · ' + fmt(t.accRecall, { a: rc.a, t: RECV3, c: rc.c, n: rc.n })) + '</strong></li></ol></aside></div>');
  return H.join('');
}

function histView(t, tp) {
  var lotq = (S.histLot || '').toUpperCase();
  var list = S.hist.filter(function (h) { return (!S.histDate || ymd(h.created) === S.histDate || ymd(h.completed) === S.histDate) && (!lotq || (h.lots || '').toUpperCase().indexOf(lotq) >= 0); });
  var tyName = function (h) { return h.type === 'recall' ? t.tyRecall : (h.type === 'fda' ? t.tyFda : t.tyRecv); };
  var tyCls = function (h) { return h.type === 'recall' ? 'miss' : (h.type === 'fda' ? 'upd' : 'ok'); };
  var H = ['<main class="wrap" style="padding:28px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div><h1 style="margin:0 0 6px;font-size:32px;display:flex;align-items:center">' + esc(t.navHist) + q(tp.navHist) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.histSub) + '</p></div>');
  H.push('<div class="card" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(t.pickDate) + '<input id="histDate" type="date" class="inp" style="width:auto" value="' + esc(S.histDate) + '"></label>' + q(tp.histDate) + '<label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(t.histLot) + '<input id="histLot" class="inp" style="width:220px;font-family:\'Courier New\',monospace" placeholder="SR-ROM-1104-A12" value="' + esc(S.histLot) + '"></label>' + q(tp.histLot) + '<span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + (S.histDate || S.histLot ? '' : 'disabled') + ' ' + A(function () { set({ histDate: '', histLot: '', histOpen: null }); }) + '>' + esc(t.showAll) + '</button>' + q(tp.showAll) + '</span><span style="color:#5B636B;font-size:15px">' + list.length + ' / ' + S.hist.length + '</span></div>');
  var open = S.hist.filter(function (h) { return h.id === S.histOpen; })[0];
  if (open) {
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px;border-width:2px;border-color:#1F6F5C"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2 style="margin:0;font-size:22px;display:flex;align-items:center;gap:10px">' + esc(open.id) + '<span class="chip ' + tyCls(open) + '">' + esc(tyName(open)) + '</span></h2><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: null }); }) + '>' + esc(t.close) + '</button></div>');
    H.push('<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 24px;font-size:16px">' + [[t.colSummary, open.supplier + ' · ' + open.products], [t.histLot, open.lots || ''], [t.colCreated, stamp(open.created)], [t.colCompleted, stamp(open.completed)], [t.colOwner, open.owner], [t.colSigner, open.signer]].map(function (x) { return '<div><div style="font-size:13px;color:#5B636B">' + esc(x[0]) + '</div><div style="font-weight:600">' + esc(x[1]) + '</div></div>'; }).join('') + '</div>');
    H.push('<div><div style="font-size:13px;color:#5B636B;margin-bottom:6px">' + esc(t.sigOnFile) + '</div>' + sigBlock(t, open) + '</div>' + copyBtn(t, tp, open.csv, 'h-' + open.id) + '</section>');
  }
  H.push('<section class="card" style="padding:0;overflow-x:auto"><div style="min-width:980px">');
  var cols = 'grid-template-columns:1.1fr .9fr 1.8fr 1.2fr 1.1fr 1.1fr 1fr 1.3fr';
  H.push('<div class="crow head" style="' + cols + '">' + [[t.colCase, tp.caseNo], [t.typeL, tp.type], [t.colSummary, ''], [t.histLot, ''], [t.colCreated, tp.created], [t.colCompleted, tp.completed], [t.colSigner, tp.signer], ['', '']].map(function (h) { return '<span style="display:flex;align-items:center">' + esc(h[0]) + (h[1] ? q(h[1], 'dn') : '') + '</span>'; }).join('') + '</div>');
  if (!list.length) H.push('<div style="padding:24px;color:#6B737B;font-size:16px">' + esc(t.noRecords) + '</div>');
  list.forEach(function (h) {
    var firstLot = (h.lots || '').split(/,\s*/)[0];
    H.push('<div class="crow ' + (h.id === S.histOpen ? 'sel' : '') + '" style="' + cols + '"><strong>' + esc(h.id) + '</strong><span><span class="chip ' + tyCls(h) + '">' + esc(tyName(h)) + '</span></span><span style="font-size:14px">' + esc(h.supplier + ' · ' + h.products) + '</span><span style="font-size:13px;font-family:\'Courier New\',monospace">' + esc(h.lots || '') + '</span><span style="font-size:14px">' + stamp(h.created) + '</span><span style="font-size:14px">' + stamp(h.completed) + '</span><span>' + esc(h.signer) + '</span><span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: h.id }); }) + '>' + esc(t.viewBtn) + '</button>' + (firstLot ? '<button type="button" class="btn ghost sm" ' + A(function () { set({ view: 'trace', lotQ: firstLot, lotShown: firstLot, mode: '' }); }) + '>' + esc(t.traceBtn) + '</button>' : '') + '</span></div>');
  });
  H.push('</div></section></main>');
  return H.join('');
}
root.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target.id === 'lotQ') { var v = e.target.value.trim(); set({ lotQ: v, lotShown: v, mode: '' }); }
});


// ================= v6: one continuous story (cucumbers → FDA request → recall) =================
S.clock = at(2026, 11, 10, 6, 40);
function nowG() { return now(); }
function now() { S.clock += 2 * 60000; return S.clock; }
function dur(ms) {
  var s = Math.max(0, Math.round(ms / 1000));
  if (s < 3600) return Math.floor(s / 60) + ':' + pad(s % 60);
  var h = Math.floor(s / 3600), d = Math.floor(h / 24);
  if (d >= 1) return d + ' d ' + (h % 24) + ' h';
  return h + ' h ' + Math.floor((s % 3600) / 60) + ' min';
}

// ---- the shipment in the story ----
SC.s2 = { supplier: 'Rio Claro Growers', addr: 'Nogales, AZ', po: 'PO-4486', bol: 'BOL-902334', inv: 'RC-55102', ship: '2026-11-09', recv: '2026-11-10', signer: 'J. Ortiz', packer: 'Rio Claro Growers packhouse, Nogales, AZ', email: 'orders@rioclaro-growers.example',
  loc: { name: 'Rio Claro Growers', phone: '(520) 555-0177', street: '88 Calle Mercado', city: 'Nogales', state: 'AZ', zip: '85621', country: 'USA' },
  lines: [
    { p: 'English cucumbers', lot: 'RC-ENG-1109-02', qi: 30, qp: 30, unit: 'CS', gtin: '10850022300032', pack: '2026-11-09' },
    { p: 'Slicer cucumbers', lot: '', realLot: 'RC-SLC-1109-07', qi: 50, qp: 48, unit: 'CS', gtin: '10850022300049', pack: '2026-11-09', conflict: true, missingLot: true }
  ],
  files: [
    { id: 's2a', name: 'Invoice_RC-55102.pdf', kind: 'inv', ext: 'PDF' },
    { id: 's2b', name: 'PackingSlip_PO-4486.pdf', kind: 'pk', ext: 'PDF' },
    { id: 's2c', name: 'BOL_902334.pdf', kind: 'bol', ext: 'PDF' },
    { id: 's2d', name: 'PalletLabels_cucumbers.jpg', kind: 'lbl', ext: 'JPG' }
  ] };
DESC['Slicer cucumbers'] = ['Cucumbers', 'Slicer', '24 ct', 'Carton'];
var LOT = 'RC-SLC-1109-07';
var CUST = [
  { c: 'FreshWay Market #12', q: 20, d: '2026-11-12', inv: 'GVP-30511', contact: 'Jordan Lee', destroyed: 20, sold: 0, rk: 'rpl1', loc: { name: 'FreshWay Market #12', phone: '(510) 555-0188', street: '3300 Broadway', city: 'Oakland', state: 'CA', zip: '94611', country: 'USA' } },
  { c: 'Hillcrest Grocery', q: 16, d: '2026-11-12', inv: 'GVP-30514', contact: 'Priya Shah', destroyed: 13, sold: 3, rk: 'rpl2', loc: { name: 'Hillcrest Grocery', phone: '(415) 555-0136', street: '940 Hillcrest Ave', city: 'San Francisco', state: 'CA', zip: '94112', country: 'USA' } },
  { c: 'Sunset Corner Market', q: 12, d: '2026-11-13', inv: 'GVP-30520', contact: 'Tom Alvarez', destroyed: 12, sold: 0, rk: 'rpl3', loc: { name: 'Sunset Corner Market', phone: '(510) 555-0153', street: '2215 Shattuck Ave', city: 'Berkeley', state: 'CA', zip: '94704', country: 'USA' } }
];
SC.s3.out[2].q = 15;
S.ship = { 'SR-ROM-1104-A12': SC.s3.out };
S.hist.forEach(function (h) {
  var m = { 'TR-2026-0398': { 'VF-CU-1101-02': 40, 'VF-BP-1101-05': 30 }, 'TR-2026-0401': { 'SR-ROM-1104-A12': 60 }, 'TR-2026-0405': { 'RC-TOM-1105-02': 50 }, 'TR-2026-0409': { 'CH-BAS-1109-01': 10, 'CH-CIL-1109-03': 12 } };
  h.lineQty = m[h.id] || {};
});
S.hist.forEach(function (h) { if (h.id === 'TR-2026-0409') { h.created = at(2026, 11, 9, 8, 3); h.completed = at(2026, 11, 9, 8, 41); } });

// re-seed open cases with dates before the story starts
S.cases = {}; S.nextNo = 420;
(function () {
  var c1 = seedCase('TR-2026-0412', 'x1', 'David Kim', at(2026, 11, 6, 8, 40), function (c) {
    var l = lotOf(c, 'm0'); l.stage = 'waiting'; l.thread.push({ from: 'us', kind: 'mReq', ts: at(2026, 11, 6, 9, 5) });
    c.audit.push({ ts: at(2026, 11, 6, 9, 5), who: 'David Kim', k: 'a_send2', o: { product: 'Jalapeño peppers' } }); c.lastUpdate = at(2026, 11, 6, 9, 5);
  });
  var c2 = seedCase('TR-2026-0415', 'x2', 'Ana Ruiz', at(2026, 11, 7, 7, 55), function (c) {
    var l = lotOf(c, 'm0'); l.stage = 'waiting';
    l.thread.push({ from: 'us', kind: 'mReq', ts: at(2026, 11, 7, 10, 5) });
    c.audit.push({ ts: at(2026, 11, 7, 10, 5), who: 'Ana Ruiz', k: 'a_send2', o: { product: 'Baby spinach 2.5 lb' } });
    c.unread = false; c.lastUpdate = at(2026, 11, 7, 10, 5);
  });
  S.cases[c1.id] = c1; S.cases[c2.id] = c2;
  var c = newCaseObj(); S.cases[c.id] = c; S.cur = c.id;
})();
S.inc = null; S.ev = 0; S.lastEv = -1; S.shipped = false;

function mainCase() { for (var k in S.cases) { var c = S.cases[k]; if (c.scen === 's2' && c.grouped) return c; } return null; }
var _rfc = recordFromCase;
recordFromCase = function (c) { var r = _rfc(c); r.lineQty = {}; finalLines(c).forEach(function (f) { if (f.lot) r.lineQty[f.lot] = +f.q; }); return r; };

// ---- strings ----
add({
  s2t: ['S2 · Cucumbers from Rio Claro Growers', 'S2 · Rio Claro Growers 的小黃瓜', 'S2 · Pepinos de Rio Claro Growers'],
  s2d: ['Two lots of cucumbers. One is fine; the other has a missing lot code and a quantity conflict.', '兩批小黃瓜：一批沒問題，另一批缺批號、數量也對不上。', 'Dos lotes de pepinos: uno bien; el otro sin código de lote y con cantidad contradictoria.'],
  clockL: ['Demo clock', '示範時鐘', 'Reloj de demo'],
  nextEv: ['Next', '下一個事件', 'Siguiente'],
  play: ['Play ▶', '播放 ▶', 'Reproducir ▶'],
  goThere: ['Go there →', '前往 →', 'Ir →'],
  justNow: ['Just happened', '剛剛發生', 'Acaba de pasar'],
  storyEnd: ['Last step: sign and close the incident.', '最後一步：簽名結案。', 'Último paso: firma y cierra el incidente.'],
  storyDone: ['Story complete. Search History for lot RC-SLC-1109-07.', '故事完成。到歷史紀錄搜尋 RC-SLC-1109-07。', 'Historia completa. Busca RC-SLC-1109-07 en el Historial.'],
  resetStory: ['Restart story', '重新開始', 'Reiniciar historia'],
  startHint: ['Start: open the S2 folder and upload the files.', '開始：打開 S2 資料夾並上傳文件。', 'Inicio: abre la carpeta S2 y sube los archivos.'],
  ev1: ['11/11 09:20 · Rio Claro replies: still checking', '11/11 09:20 · Rio Claro 回信：還在查', '11/11 09:20 · Rio Claro responde: aún revisando'],
  ev2: ['11/12 09:30 · Rio Claro sends the label photo', '11/12 09:30 · Rio Claro 寄來標籤照片', '11/12 09:30 · Rio Claro envía la foto de la etiqueta'],
  ev3: ['11/12–11/13 · All 48 CS of slicer cucumbers ship to three stores', '11/12–11/13 · 48 箱 Slicer 小黃瓜全部出貨給三家店', '11/12–11/13 · Las 48 CS de pepino slicer se envían a tres tiendas'],
  ev4: ['3 weeks later · 12/01 10:15 · FDA email: records request', '三週後 · 12/01 10:15 · FDA 來信調閱紀錄', '3 semanas después · 12/01 10:15 · Correo de la FDA: registros'],
  ev5: ['12/03 09:00 · Rio Claro recalls lot RC-SLC-1109-07', '12/03 09:00 · Rio Claro 召回批號 RC-SLC-1109-07', '12/03 09:00 · Rio Claro retira el lote RC-SLC-1109-07'],
  ev6: ['12/03 14:10 · FreshWay Market replies with evidence', '12/03 14:10 · FreshWay Market 回覆並附證據', '12/03 14:10 · FreshWay Market responde con evidencia'],
  ev7: ['12/03 16:40 · Hillcrest Grocery replies with evidence', '12/03 16:40 · Hillcrest Grocery 回覆並附證據', '12/03 16:40 · Hillcrest Grocery responde con evidencia'],
  ev8: ['12/04 10:00 · 24 hours: Sunset Corner Market has not replied', '12/04 10:00 · 已過 24 小時：Sunset Corner Market 尚未回覆', '12/04 10:00 · 24 horas: Sunset Corner Market no ha respondido'],
  ev9: ['12/04 15:20 · Sunset Corner Market replies with evidence', '12/04 15:20 · Sunset Corner Market 回覆並附證據', '12/04 15:20 · Sunset Corner Market responde con evidencia'],
  ev10: ['12/05 10:30 · Rio Claro confirms the recall report', '12/05 10:30 · Rio Claro 確認收到召回回報', '12/05 10:30 · Rio Claro confirma el informe'],
  nd1: ['First send the lot code request (step 4).', '請先寄出補件信（第 4 步）。', 'Primero envía la solicitud de lote (paso 4).'],
  nd2: ['First send a follow-up to the supplier.', '請先寄出追蹤信。', 'Primero envía un seguimiento.'],
  nd3: ['First finish and sign the receiving case.', '請先完成並簽名這個收貨案件。', 'Primero termina y firma el caso de recepción.'],
  nd5: ['First send the spreadsheet to the FDA.', '請先把試算表寄給 FDA。', 'Primero envía la hoja a la FDA.'],
  nd6: ['First send the recall notice to all stores.', '請先寄召回通知給所有店家。', 'Primero envía el aviso a todas las tiendas.'],
  nd9: ['First call Sunset Corner Market and log the call.', '請先打電話給 Sunset Corner Market 並記錄通話。', 'Primero llama a Sunset Corner Market y registra la llamada.'],
  nd10: ['First send the recall report to Rio Claro.', '請先把召回回報寄給 Rio Claro。', 'Primero envía el informe a Rio Claro.'],
  incL: ['Incident', '事件', 'Incidente'],
  incSub: ['FDA request and recall for one lot, handled in one place.', '同一個批號的 FDA 調閱與召回，在這裡一起處理。', 'Solicitud de la FDA y retiro de un lote, en un solo lugar.'],
  fdaCard: ['FDA records request', 'FDA 調閱紀錄', 'Solicitud de registros de la FDA'],
  fdaFrom: ['From: FDA traceback team (demo) · to Green Valley Produce', '寄件者：FDA 追溯調查小組（示範）· 收件者：Green Valley Produce', 'De: equipo de rastreo de la FDA (demo) · para Green Valley Produce'],
  fdaMail: ['We are investigating illnesses that may be linked to fresh cucumbers. Please send, within 24 hours, an electronic sortable spreadsheet of your receiving and shipping records for fresh cucumbers received from Rio Claro Growers between 11/01/2026 and 11/15/2026.', '我們正在調查可能與新鮮小黃瓜有關的病例。請在 24 小時內，以電子可排序試算表提供 2026/11/01 至 11/15 期間，向 Rio Claro Growers 購入之新鮮小黃瓜的收貨與出貨紀錄。', 'Investigamos enfermedades que podrían estar vinculadas a pepinos frescos. En 24 horas, envíe una hoja electrónica ordenable con sus registros de recepción y envío de pepinos frescos recibidos de Rio Claro Growers entre el 11/01/2026 y el 11/15/2026.'],
  dueL: ['Due {d} · {h} left', '期限 {d} · 剩 {h}', 'Vence {d} · quedan {h}'],
  matchL: ['Matching lot', '符合的批號', 'Lote que coincide'],
  buildFda: ['Build FDA spreadsheet', '產生 FDA 試算表', 'Generar hoja para la FDA'],
  sendFda: ['Send to FDA', '寄給 FDA', 'Enviar a la FDA'],
  fdaPortal: ['Open FDA Safety Reporting Portal ↗', '開啟 FDA 安全通報入口網站 ↗', 'Abrir el Portal de Reportes de Seguridad de la FDA ↗'],
  fdaSent: ['Sent to FDA {d} · answered in {x}', '{d} 已寄給 FDA · 花了 {x}', 'Enviado a la FDA {d} · respondido en {x}'],
  recallCard: ['Recall', '召回', 'Retiro'],
  recallFrom: ['Recall notice from Rio Claro Growers', 'Rio Claro Growers 召回通知', 'Aviso de retiro de Rio Claro Growers'],
  recallMail: ['Rio Claro Growers is voluntarily recalling Slicer cucumbers, lot RC-SLC-1109-07 (packed 11/09/2026), because they may be contaminated with Salmonella. Notify your customers, stop sale, have the product destroyed, and send us the quantities and evidence by 12/05.', 'Rio Claro Growers 自主召回 Slicer 小黃瓜，批號 RC-SLC-1109-07（11/09 包裝），因可能遭沙門氏菌污染。請通知您的客戶、停止販售並銷毀產品，於 12/05 前回報數量與證據。', 'Rio Claro Growers retira voluntariamente pepino slicer, lote RC-SLC-1109-07 (empacado 11/09/2026), por posible contaminación con Salmonella. Avise a sus clientes, detenga la venta, destruya el producto y envíenos cantidades y evidencia antes del 12/05.'],
  iS1: ['1. Flag the lot', '1. 標記批號', '1. Marcar el lote'],
  flagBtn: ['Mark lot as recalled', '把批號標記為召回', 'Marcar lote como retirado'],
  flagged: ['Lot flagged as recalled: it cannot be received or shipped. On hand: 0 CS (all 48 CS were shipped).', '批號已標記為召回，不能再收貨或出貨。庫存：0 箱（48 箱已全部出貨）。', 'Lote marcado como retirado: no se puede recibir ni enviar. En almacén: 0 CS (se enviaron las 48 CS).'],
  iS2: ['2. Notify every store', '2. 通知每一家店', '2. Avisar a cada tienda'],
  noticeMail2: ['URGENT recall: Slicer cucumbers, lot RC-SLC-1109-07, delivered {d} (invoice {inv}, {q} CS). Stop selling now and destroy the product. Within 24 hours, reply with (1) a photo of the destroyed product and (2) the signed destruction form, showing how many cases were destroyed and how many were already sold.\nGreen Valley Produce, (510) 555-0142', '緊急召回：Slicer 小黃瓜，批號 RC-SLC-1109-07，{d} 送達（發票 {inv}，{q} 箱）。請立即停售並銷毀。請在 24 小時內回覆：(1) 銷毀後的照片、(2) 簽名的銷毀單，註明銷毀幾箱、已售出幾箱。\nGreen Valley Produce，(510) 555-0142', 'Retiro URGENTE: pepino slicer, lote RC-SLC-1109-07, entregado el {d} (factura {inv}, {q} CS). Dejen de venderlo y destrúyanlo. En 24 horas respondan con (1) foto del producto destruido y (2) el formulario de destrucción firmado, indicando cajas destruidas y cajas ya vendidas.\nGreen Valley Produce, (510) 555-0142'],
  logCall: ['Log call', '記錄通話', 'Registrar llamada'],
  spokeWith: ['Spoke with', '通話對象', 'Habló con'],
  outcomeL: ['Outcome', '結果', 'Resultado'],
  oReached: ['Reached, will act today', '已聯絡上，今天處理', 'Contactado, actuará hoy'],
  oVm: ['Left voicemail', '留了語音', 'Dejó mensaje de voz'],
  oNo: ['No answer', '無人接聽', 'Sin respuesta'],
  saveCall: ['Save call', '儲存通話', 'Guardar llamada'],
  rsReplied: ['Replied: check the evidence', '已回覆：請核對證據', 'Respondió: revisa la evidencia'],
  rsConf: ['Confirmed: {x} destroyed, {y} sold', '已確認：銷毀 {x}、已售出 {y}', 'Confirmado: {x} destruidas, {y} vendidas'],
  rsOver: ['No reply after 24 h: call them', '超過 24 小時未回覆：請打電話', 'Sin respuesta en 24 h: llama'],
  iS3: ['3. Check the evidence', '3. 核對證據', '3. Revisar la evidencia'],
  destroyedL: ['Destroyed', '銷毀', 'Destruidas'],
  soldL: ['Already sold to consumers', '已賣給消費者', 'Ya vendidas a consumidores'],
  confirmEv: ['Confirm evidence', '確認證據', 'Confirmar evidencia'],
  waitEv: ['Evidence appears here when stores reply.', '店家回覆後，證據會出現在這裡。', 'La evidencia aparece aquí cuando respondan las tiendas.'],
  photoL: ['Photo', '照片', 'Foto'], formL: ['Destruction form', '銷毀單', 'Formulario de destrucción'],
  iS4: ['4. Account for every case', '4. 每一箱都要有下落', '4. Localizar cada caja'],
  accInc: ['{a} of 48 CS accounted for · destroyed {d} · sold {s}', '48 箱中 {a} 箱有下落 · 銷毀 {d} · 已售出 {s}', '{a} de 48 CS localizadas · destruidas {d} · vendidas {s}'],
  iS5: ['5. Report back to the supplier', '5. 回報上游供應商', '5. Informar al proveedor'],
  buildRep: ['Build recall report', '產生召回回報', 'Generar informe de retiro'],
  sendRep: ['Send to Rio Claro', '寄給 Rio Claro', 'Enviar a Rio Claro'],
  repMail: ['Recall report for lot RC-SLC-1109-07. All 3 customers were notified on {d}. 48 of 48 CS accounted for: 45 destroyed, 3 sold to consumers before the notice. Photos, signed destruction forms and the call log are attached.', '批號 RC-SLC-1109-07 召回回報：{d} 已通知全部 3 家客戶。所有箱數都有下落：銷毀 45 箱、通知前已售出 3 箱。附上照片、簽名銷毀單與通話紀錄。', 'Informe de retiro del lote RC-SLC-1109-07. Se avisó a los 3 clientes el {d}. 48 de 48 CS localizadas: 45 destruidas, 3 vendidas antes del aviso. Se adjuntan fotos, formularios firmados y registro de llamadas.'],
  repSent: ['Report sent {d}. Waiting for Rio Claro to confirm.', '{d} 已寄出回報，等待 Rio Claro 確認。', 'Informe enviado {d}. Esperando confirmación de Rio Claro.'],
  repAck: ['Rio Claro confirmed receipt {d}.', 'Rio Claro 已於 {d} 確認收到。', 'Rio Claro confirmó la recepción {d}.'],
  repNeed: ['Available when every store is confirmed.', '所有店家都確認後才能產生。', 'Disponible cuando todas las tiendas estén confirmadas.'],
  iS6: ['6. Sign and close', '6. 簽名結案', '6. Firmar y cerrar'],
  closeNeed2: ['Available after Rio Claro confirms the report.', 'Rio Claro 確認回報後才能結案。', 'Disponible después de que Rio Claro confirme el informe.'],
  incClosed: ['Incident closed · saved in History', '事件已結案 · 已存入歷史紀錄', 'Incidente cerrado · guardado en el Historial'],
  rFdaDue: ['FDA records request: due {d}', 'FDA 調閱：{d} 前要交', 'Solicitud de la FDA: vence {d}'],
  rFdaSent: ['FDA records sent {d}', 'FDA 資料已於 {d} 寄出', 'Registros enviados a la FDA {d}'],
  rRecFlag: ['Recall: lot not flagged yet', '召回：批號尚未標記', 'Retiro: lote sin marcar'],
  rRecNotify: ['Recall: stores not notified yet', '召回：尚未通知店家', 'Retiro: tiendas sin avisar'],
  rRecProg: ['Recall: {c} of 3 stores confirmed', '召回：3 家店中 {c} 家已確認', 'Retiro: {c} de 3 tiendas confirmadas'],
  rOver: ['{s}: no reply after 24 h', '{s}：超過 24 小時未回覆', '{s}: sin respuesta en 24 h'],
  rNewEv: ['{s}: new evidence to check', '{s}：寄來新證據，待核對', '{s}: nueva evidencia por revisar'],
  rRepWait: ['Report sent; waiting for supplier confirmation', '回報已寄出，等待供應商確認', 'Informe enviado; esperando confirmación'],
  rReadyClose: ['Ready to sign and close', '可以簽名結案', 'Listo para firmar y cerrar'],
  il_fda: ['FDA records request received', '收到 FDA 調閱要求', 'Solicitud de la FDA recibida'],
  il_build: ['Built the FDA spreadsheet', '產生 FDA 試算表', 'Generó la hoja para la FDA'],
  il_sendfda: ['Sent the spreadsheet to the FDA', '把試算表寄給 FDA', 'Envió la hoja a la FDA'],
  il_recall: ['Recall notice received from Rio Claro Growers', '收到 Rio Claro Growers 召回通知', 'Aviso de retiro recibido de Rio Claro Growers'],
  il_flag: ['Flagged the lot as recalled', '把批號標記為召回', 'Marcó el lote como retirado'],
  il_notice: ['Sent recall notice to {c}', '寄召回通知給 {c}', 'Envió aviso de retiro a {c}'],
  il_call: ['Called {c}: {o}', '打電話給 {c}：{o}', 'Llamó a {c}: {o}'],
  il_reply: ['Replied with photo and destruction form', '回覆並附照片與銷毀單', 'Respondió con foto y formulario'],
  il_conf: ['Confirmed evidence from {c}: {x} destroyed, {y} sold', '確認 {c} 的證據：銷毀 {x}、已售出 {y}', 'Confirmó evidencia de {c}: {x} destruidas, {y} vendidas'],
  il_over: ['{c}: no reply after 24 hours', '{c}：超過 24 小時未回覆', '{c}: sin respuesta en 24 horas'],
  il_rep: ['Sent the recall report to Rio Claro Growers', '把召回回報寄給 Rio Claro Growers', 'Envió el informe a Rio Claro Growers'],
  il_ack: ['Confirmed receipt of the recall report', '確認收到召回回報', 'Confirmó la recepción del informe'],
  il_close: ['Signed and closed the incident', '簽名結案', 'Firmó y cerró el incidente'],
  rpl1: ['All 20 cases pulled and destroyed this morning. Photo and signed form attached.', '20 箱今天早上已全部下架銷毀，附上照片與簽名銷毀單。', 'Las 20 cajas se retiraron y destruyeron esta mañana. Adjuntamos foto y formulario firmado.'],
  rpl2: ['We destroyed 13 cases. 3 cases were already sold to customers before your notice. Photo and signed form attached.', '我們銷毀了 13 箱，另外 3 箱在收到通知前已賣給顧客。附上照片與簽名銷毀單。', 'Destruimos 13 cajas. 3 cajas ya se habían vendido antes del aviso. Adjuntamos foto y formulario.'],
  rpl3: ['Sorry for the delay. All 12 cases destroyed. Photo and signed form attached.', '抱歉回覆晚了。12 箱已全部銷毀，附上照片與簽名銷毀單。', 'Perdón por la demora. Las 12 cajas fueron destruidas. Adjuntamos foto y formulario.'],
  onHandL: ['On hand', '庫存', 'En almacén'],
  recalledChip: ['Recalled', '已召回', 'Retirado'],
  openInc: ['Open incident', '打開事件', 'Abrir incidente'],
  tyInc: ['Recall', '召回', 'Retiro'],
  lotInfo: ['Received {r} CS · Shipped {s} CS · On hand {h} CS', '進貨 {r} 箱 · 出貨 {s} 箱 · 庫存 {h} 箱', 'Recibido {r} CS · Enviado {s} CS · En almacén {h} CS']
});
addTip({
  clock: ['The story jumps through 4 weeks. Press Play to make the next real-world event happen (an email, a reply, a recall).', '故事橫跨四週。按「播放」讓下一個真實事件發生（來信、回覆、召回）。', 'La historia abarca 4 semanas. Pulsa Reproducir para que ocurra el siguiente evento.'],
  inc: ['One case that holds the FDA request and the recall for one lot, linked to the original receiving record.', '一個案件同時處理某批號的 FDA 調閱與召回，並連結到原本的收貨紀錄。', 'Un caso con la solicitud de la FDA y el retiro de un lote, vinculado al registro original.'],
  due: ['The FDA expects the records within 24 hours of the request.', 'FDA 要求在提出後 24 小時內收到資料。', 'La FDA espera los registros dentro de 24 horas.'],
  flag: ['Blocks this lot so nobody receives or ships it by mistake.', '鎖住這個批號，避免任何人誤收或誤出。', 'Bloquea el lote para que nadie lo reciba o envíe por error.'],
  call: ['Record every phone call: who you spoke with and what happened.', '記錄每一通電話：跟誰通話、結果如何。', 'Registra cada llamada: con quién hablaste y qué pasó.'],
  evidence: ['Each store sends a photo and a signed destruction form. A person checks them before they count.', '每家店寄回照片和簽名銷毀單，由人核對後才算數。', 'Cada tienda envía foto y formulario firmado. Una persona los revisa antes de contarlos.'],
  sold: ['Cases sold to shoppers before the notice cannot be pulled back, but they still count as accounted for.', '通知前已賣給顧客的箱數無法收回，但仍算是有下落。', 'Las cajas vendidas antes del aviso no se recuperan, pero cuentan como localizadas.'],
  report: ['The supplier started the recall, so it needs our results to report to the FDA.', '召回是供應商發起的，他們需要我們的結果去回報 FDA。', 'El proveedor inició el retiro y necesita nuestros resultados para informar a la FDA.']
});

// ---- evidence images (fictitious) ----
function svgUri(s) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }
function photoImg(cu) {
  var boxes = '';
  for (var i = 0; i < 6; i++) { var x = 40 + (i % 3) * 110, y = 120 + Math.floor(i / 3) * 70; boxes += '<rect x="' + x + '" y="' + y + '" width="100" height="62" fill="#b98d5a" stroke="#6b4a26"/><text x="' + (x + 8) + '" y="' + (y + 24) + '" font-family="Arial" font-size="10" fill="#2b1d0e">SLICER CUCUMBERS</text><text x="' + (x + 8) + '" y="' + (y + 40) + '" font-family="Courier New" font-size="10" fill="#2b1d0e">' + LOT + '</text>'; }
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="300" viewBox="0 0 420 300"><rect width="420" height="300" fill="#5d6b70"/><rect x="20" y="96" width="380" height="170" fill="#3d4549"/>' + boxes + '<g transform="rotate(-12 210 150)"><rect x="90" y="120" width="240" height="56" fill="none" stroke="#e5302a" stroke-width="6"/><text x="210" y="160" text-anchor="middle" font-family="Arial" font-size="34" font-weight="700" fill="#e5302a">DESTROYED</text></g><text x="20" y="40" font-family="Arial" font-size="16" font-weight="700" fill="#fff">' + cu.c + '</text><text x="20" y="62" font-family="Arial" font-size="12" fill="#dfe6e8">Disposal bin · back of store</text><text x="400" y="290" text-anchor="end" font-family="Courier New" font-size="12" fill="#ffd34d">12/0' + (cu.rk === 'rpl3' ? '4' : '3') + '/2026</text></svg>');
}
function formImg(cu) {
  var rows = [['Store', cu.c], ['Product', 'Slicer cucumbers'], ['Lot (TLC)', LOT], ['Cases received', cu.q], ['Cases destroyed', cu.destroyed], ['Sold before notice', cu.sold], ['Method', 'Compactor / landfill'], ['Date', cu.rk === 'rpl3' ? '12/04/2026' : '12/03/2026']], y = 96, t = '';
  var hand = cu.rk === 'rpl3';
  rows.forEach(function (r, i) { t += '<text x="32" y="' + y + '" font-family="Arial" font-size="12" fill="#555">' + r[0] + '</text>' + (hand ? '<text x="172" y="' + (y + 1) + '" transform="rotate(' + (i % 2 ? -1.5 : 1) + ' 172 ' + y + ')" font-family="Segoe Script, Bradley Hand, Brush Script MT, cursive" font-size="' + (i === 7 ? 13 : 15) + '" fill="#1a3a8a">' + r[1] + '</text>' : '<text x="170" y="' + y + '" font-family="Arial" font-size="13" font-weight="700" fill="#111">' + r[1] + '</text>') + '<line x1="168" y1="' + (y + 5) + '" x2="388" y2="' + (y + 5) + '" stroke="#bbb"/>'; y += 26; });
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="340" viewBox="0 0 420 340"><rect width="420" height="340" fill="#e9e6df"/><rect x="14" y="10" width="392" height="320" fill="#fff" stroke="#999"/><text x="32" y="44" font-family="Arial" font-size="17" font-weight="700" fill="#111">PRODUCT DESTRUCTION FORM</text><text x="32" y="64" font-family="Arial" font-size="11" fill="#555">Recall of Green Valley Produce · RC-SLC-1109-07</text>' + t + '<text x="32" y="314" font-family="Arial" font-size="12" fill="#555">Signed</text><text x="170" y="314" font-family="Brush Script MT, Segoe Script, cursive" font-size="24" fill="#1a3a8a">' + cu.contact + '</text></svg>');
}

// ---- incident state ----
function iNow() { return now(); }
function ilog(k, o, who) { var ts = now(); S.inc.log.push({ ts: ts, who: who || S.inc.owner, k: k, o: o || null }); S.inc.lastUpdate = ts; }
function newInc(ts) {
  S.inc = { id: 'INC-2026-0007', lot: LOT, owner: 'Maria Lopez', created: ts, unread: true, lastUpdate: ts, log: [], fda: { reqTs: ts, built: false, tab: 'ship', sentTs: 0 }, recall: null, closed: 0, sigName: '', sigPts: [], sigOk: false, signed: null, callOpen: '' };
  S.inc.log.push({ ts: ts, who: 'FDA', k: 'il_fda' });
}
function custRow(c) { return S.inc.recall.rows[c]; }
function incCounts() { var R = S.inc.recall, d = 0, s = 0, n = 0; CUST.forEach(function (cu) { var r = R.rows[cu.c]; if (r.st === 'confirmed') { d += cu.destroyed; s += cu.sold; n++; } }); return { d: d, s: s, a: d + s, n: n }; }
function reply(cu, ts) { S.clock = Math.max(S.clock, ts); var r = custRow(cu.c); r.st = 'replied'; r.replyTs = ts; r.overdue = false; S.inc.log.push({ ts: ts, who: cu.c, k: 'il_reply' }); S.inc.lastUpdate = ts; S.inc.unread = true; }

// ---- story events ----
var EVENTS = [
  { k: 'ev1', nd: 'nd1', ts: at(2026, 11, 11, 9, 20), ok: function () { var c = mainCase(); return c && lotOf(c, 'm1').stage === 'waiting' && lotOf(c, 'm1').replies === 0; }, run: function (ts) { var c = mainCase(); S.clock = ts; supplierReply(c, 'm1', false); c.unread = true; }, go: function () { set({ view: 'cases' }); } },
  { k: 'ev2', nd: 'nd2', ts: at(2026, 11, 12, 9, 30), ok: function () { var c = mainCase(); return c && lotOf(c, 'm1').stage === 'waiting' && lotOf(c, 'm1').replies >= 1; }, run: function (ts) { var c = mainCase(); S.clock = ts; supplierReply(c, 'm1', true); c.unread = true; }, go: function () { openCase(mainCase().id); } },
  { k: 'ev3', nd: 'nd3', ts: at(2026, 11, 13, 16, 0), ok: function () { var c = mainCase(); return c && c.signed; }, run: function (ts) {
      S.clock = ts; S.shipped = true;
      S.ship[LOT] = CUST; S.ship['RC-ENG-1109-02'] = [{ d: '2026-11-12', c: 'FreshWay Market #12', inv: 'GVP-30511', q: 15, loc: CUST[0].loc }, { d: '2026-11-12', c: 'Hillcrest Grocery', inv: 'GVP-30514', q: 15, loc: CUST[1].loc }];
    }, go: function () { set({ view: 'trace', lotQ: LOT, lotShown: LOT }); } },
  { k: 'ev4', nd: 'nd3', ts: at(2026, 12, 1, 10, 15), ok: function () { return S.shipped; }, run: function (ts) { S.clock = ts; newInc(ts); }, go: function () { S.inc.unread = false; set({ view: 'incident' }); } },
  { k: 'ev5', nd: 'nd5', ts: at(2026, 12, 3, 9, 0), ok: function () { return S.inc && S.inc.fda.sentTs; }, run: function (ts) {
      S.clock = ts; var rows = {}; CUST.forEach(function (cu) { rows[cu.c] = { st: 'none', calls: [], overdue: false }; });
      S.inc.recall = { noticeTs: ts, flagged: false, rows: rows, repDraft: false, repTs: 0, ackTs: 0 }; S.inc.log.push({ ts: ts, who: 'Rio Claro Growers', k: 'il_recall' }); S.inc.unread = true; S.inc.lastUpdate = ts;
    }, go: function () { S.inc.unread = false; set({ view: 'incident' }); } },
  { k: 'ev6', nd: 'nd6', ts: at(2026, 12, 3, 14, 10), ok: function () { return S.inc && S.inc.recall && CUST.every(function (cu) { return custRow(cu.c).st !== 'none'; }); }, run: function (ts) { reply(CUST[0], ts); }, go: function () { S.inc.unread = false; set({ view: 'incident' }); } },
  { k: 'ev7', nd: 'nd6', ts: at(2026, 12, 3, 16, 40), ok: function () { return true; }, run: function (ts) { reply(CUST[1], ts); }, go: function () { S.inc.unread = false; set({ view: 'incident' }); } },
  { k: 'ev8', nd: 'nd6', ts: at(2026, 12, 4, 10, 0), ok: function () { return true; }, run: function (ts) { S.clock = ts; var r = custRow(CUST[2].c); r.overdue = true; S.inc.log.push({ ts: ts, who: 'TraceReady', k: 'il_over', o: { c: CUST[2].c } }); S.inc.unread = true; S.inc.lastUpdate = ts; }, go: function () { S.inc.unread = false; set({ view: 'incident' }); } },
  { k: 'ev9', nd: 'nd9', ts: at(2026, 12, 4, 15, 20), ok: function () { return custRow(CUST[2].c).calls.length > 0; }, run: function (ts) { reply(CUST[2], ts); }, go: function () { S.inc.unread = false; set({ view: 'incident' }); } },
  { k: 'ev10', nd: 'nd10', ts: at(2026, 12, 5, 10, 30), ok: function () { return S.inc.recall.repTs > 0; }, run: function (ts) { S.clock = ts; S.inc.recall.ackTs = ts; S.inc.log.push({ ts: ts, who: 'Rio Claro Growers', k: 'il_ack' }); S.inc.unread = true; S.inc.lastUpdate = ts; }, go: function () { S.inc.unread = false; set({ view: 'incident' }); } }
];
function playNext() { var e = EVENTS[S.ev]; if (!e || !e.ok()) return; e.run(Math.max(e.ts, S.clock + 60000)); S.lastEv = S.ev; S.ev++; render0(); }

function storyBar(t, tp) {
  var e = EVENTS[S.ev], H = ['<div style="background:#1B2128;color:#fff"><div class="wrap" style="padding:10px 24px;display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:15px">'];
  H.push('<span style="display:inline-flex;align-items:center;gap:8px"><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" fill="none" stroke="#9FE3C6" stroke-width="2"/><path d="M10 5v5l3 2" stroke="#9FE3C6" stroke-width="2" fill="none" stroke-linecap="round"/></svg><span style="color:#B8C2CC">' + esc(t.clockL) + '</span><strong style="font-variant-numeric:tabular-nums">' + stamp(S.clock) + '</strong>' + q(tp.clock, 'dn') + '</span>');
  if (S.lastEv >= 0) H.push('<span style="display:inline-flex;align-items:center;gap:8px;color:#9FE3C6">' + esc(t.justNow) + ': ' + esc(t[EVENTS[S.lastEv].k]) + '<button type="button" class="btn sm" style="background:#fff;color:#1B2128;border-color:#fff;min-height:32px" ' + A(EVENTS[S.lastEv].go) + '>' + esc(t.goThere) + '</button></span>');
  H.push('<span style="flex:1"></span>');
  var mc = mainCase();
  if (!mc) H.push('<span style="color:#FFD58A">' + esc(t.startHint) + '</span>');
  else if (e) {
    var ok = e.ok();
    H.push('<span style="display:inline-flex;align-items:center;gap:10px"><span style="color:#B8C2CC">' + esc(t.nextEv) + ':</span><span>' + esc(t[e.k]) + '</span><button type="button" class="btn sm" style="min-height:34px;background:#3CCB8F;border-color:#3CCB8F;color:#0E2A1F" ' + (ok ? '' : 'disabled') + ' ' + A(playNext) + '>' + esc(S.auto ? t.playNow : t.play) + '</button>' + (S.auto && ok ? '<span id="autoCd" style="color:#9FE3C6;font-size:14px;font-variant-numeric:tabular-nums"></span>' : '') + '</span>');
    if (!ok) H.push('<span style="color:#FFD58A;font-size:14px">' + esc(t[e.nd]) + '</span>');
  } else H.push('<span style="color:#9FE3C6">' + esc(S.inc && S.inc.closed ? t.storyDone : t.storyEnd) + '</span>');
  H.push('<span style="display:inline-flex;align-items:center"><button type="button" class="btn sm" style="min-height:34px;background:transparent;color:#fff;border-color:#5B636B" ' + A(function () { S.auto = !S.auto; S.autoAt = 0; render0(); }) + '>' + esc(S.auto ? t.autoOn : t.autoOff) + '</button>' + q(tp.auto, 'dn rt') + '</span>');
  H.push('</div></div>');
  return H.join('');
}

// ---- cases list: add the incident row ----
function incRow(rows, t, tp) {
  var I = S.inc; if (!I || I.closed) return;
  var why = [];
  if (!I.fda.sentTs) why.push(fmt(t.rFdaDue, { d: stamp(I.fda.reqTs + 864e5) })); else why.push(fmt(t.rFdaSent, { d: stamp(I.fda.sentTs) }));
  var R = I.recall;
  if (R) {
    if (!R.flagged) why.push(t.rRecFlag);
    if (CUST.some(function (cu) { return R.rows[cu.c].st === 'none'; })) why.push(t.rRecNotify);
    else why.push(fmt(t.rRecProg, { c: incCounts().n }));
    CUST.forEach(function (cu) { var r = R.rows[cu.c]; if (r.st === 'replied') why.push(fmt(t.rNewEv, { s: cu.c })); if (r.overdue && r.st === 'sent') why.push(fmt(t.rOver, { s: cu.c })); });
    if (R.repTs && !R.ackTs) why.push(t.rRepWait);
    if (R.ackTs) why.push(t.rReadyClose);
  }
  rows.push({ id: I.id, created: I.created, owner: I.owner, st: I.unread ? 'update' : 'pending', last: I.lastUpdate, sum: t.incL + ' · ' + I.lot, why: why, open: function () { I.unread = false; set({ view: 'incident' }); } });
}

// ---- trace (lookup only) ----
function lotRecord(lot) { lot = (lot || '').toUpperCase(); return S.hist.filter(function (h) { return h.type === 'recv' && h.lineQty && h.lineQty[lot] != null; })[0] || null; }
function traceBlock(t, lot) {
  var rec = lotRecord(lot); if (!rec) return '<div class="card" style="font-size:17px;color:#912018;background:#FEF6F5;border-color:#F3A29B">' + esc(t.notFound) + '</div>';
  var out = S.ship[lot] || [], r = rec.lineQty[lot], s = out.reduce(function (n, o) { return n + o.q; }, 0), recalled = lotStatus(lot) === 'recalled';
  var H = ['<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-family:\'Courier New\',monospace;font-size:20px;font-weight:700">' + esc(lot) + '</span><span style="color:#5B636B;font-size:14px">' + esc(fmt(t.foundIn, { id: rec.id })) + '</span>' + (recalled ? '<span class="chip miss">' + esc(t.recalledChip) + '</span>' : '') + '</div>'];
  H.push('<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:stretch"><div class="node" style="flex:1 1 200px"><div class="lbl">' + esc(t.cameFrom) + '</div><div style="font-size:17px;font-weight:700;margin-top:6px">' + esc(rec.supplier) + '</div><div style="font-size:14px;color:#4A535C">' + esc(rec.products) + '</div><div style="font-size:14px;color:#4A535C">' + esc(t.colCreated) + ' ' + stamp(rec.created).slice(0, 10) + '</div></div><div class="arrow" aria-hidden="true">→</div>');
  H.push('<div class="node" style="flex:1 1 220px;border-color:#1F6F5C;background:#EAF3EF"><div class="lbl">' + esc(t.ourWh) + '</div><div style="font-size:17px;font-weight:700;margin-top:6px">Green Valley Produce</div><div style="font-size:14px;color:#4A535C">Oakland, CA</div><div style="font-size:14px;margin-top:4px">' + esc(fmt(t.lotInfo, { r: r, s: s, h: r - s })) + '</div></div><div class="arrow" aria-hidden="true">→</div><div class="node" style="flex:1.3 1 260px"><div class="lbl">' + esc(t.wentTo) + '</div>');
  if (out.length) out.forEach(function (o) { H.push('<div style="display:flex;justify-content:space-between;gap:10px;font-size:15px;padding:5px 0;border-bottom:1px solid #EEF0EC"><span style="font-weight:600">' + esc(o.c) + '</span><span style="color:#4A535C">' + o.q + ' CS · ' + o.d + '</span></div>'); });
  else H.push('<div style="font-size:14px;color:#6B737B;margin-top:6px">' + esc(t.noOut) + '</div>');
  H.push('</div></div>');
  return H.join('');
}
add({
  ltTitle: ['All lots in our warehouse records', '倉庫紀錄中的所有批號', 'Todos los lotes en nuestros registros'],
  ltSub: ['Click a lot to see where it came from and where it went.', '點一個批號，看它從哪裡來、送去哪裡。', 'Haz clic en un lote para ver de dónde vino y a dónde fue.'],
  ltAll: ['All', '全部', 'Todos'], ltActive: ['Active', '正常', 'Activos'], ltRecalled: ['Recalled', '已召回', 'Retirados'], ltOnHand: ['Stock on hand', '仍有庫存', 'Con existencias'],
  ltLot: ['Lot code', '批號', 'Lote'], ltProd: ['Product', '產品', 'Producto'], ltSup: ['Supplier', '供應商', 'Proveedor'], ltRecv: ['Received', '收貨', 'Recibido'],
  ltShip: ['Shipped', '已出貨', 'Enviado'], ltHand: ['On hand', '庫存', 'En almacén'], ltStatus: ['Status', '狀態', 'Estado'],
  ltOpen: ['Recall open', '召回處理中', 'Retiro en curso'], ltFda: ['FDA request', 'FDA 調閱', 'Solicitud FDA'],
  ltTrace: ['Trace', '追溯', 'Rastrear'], ltNone: ['No lots match this filter.', '沒有符合的批號。', 'Ningún lote coincide.'],
  ltSum: ['{n} lots · {r} recalled · {h} CS on hand', '{n} 個批號 · {r} 個已召回 · 庫存 {h} 箱', '{n} lotes · {r} retirados · {h} CS en almacén']
});
// recalled: a finished recall in history, or the story's recall once the lot is blocked; open: the story's recall before that
function lotStatus(lot) {
  lot = (lot || '').toUpperCase();
  var inHist = S.hist.some(function (h) { return h.type === 'recall' && (h.lots || '').toUpperCase().split(/,\s*/).indexOf(lot) >= 0; });
  if (inHist || (S.inc && S.inc.lot === lot && S.inc.recall && S.inc.recall.flagged)) return 'recalled';
  if (S.inc && S.inc.lot === lot && S.inc.recall) return 'open';
  if (S.recall && S.recall.lot === lot && !S.recall.closed) return 'open';
  return 'active';
}
function allLots() {
  var seen = {}, out = [];
  S.hist.forEach(function (h) {
    if (h.type !== 'recv' || !h.lineQty) return;
    Object.keys(h.lineQty).forEach(function (lot) {
      if (seen[lot]) return; seen[lot] = 1;
      var r = +h.lineQty[lot] || 0, sh = (S.ship[lot] || []).reduce(function (n, o) { return n + (+o.q || 0); }, 0);
      out.push({ lot: lot, product: canonProd((h.lotProd || {})[lot] || h.products), supplier: histSupOf(h), date: h.created, rec: h.id, r: r, s: sh, h: Math.max(0, r - sh), st: lotStatus(lot),
        fda: S.hist.some(function (x) { return x.type === 'fda' && (x.lots || '').indexOf(lot) >= 0; }) });
    });
  });
  var rank = { recalled: 0, open: 1, active: 2 };
  return out.sort(function (a, b) { return rank[a.st] - rank[b.st] || b.date - a.date; });
}
function lotTable(t) {
  var lots = allLots(), f = S.lotF || 'all';
  var shown = lots.filter(function (l) { return f === 'all' || (f === 'recalled' ? l.st !== 'active' : f === 'active' ? l.st === 'active' : l.h > 0); });
  var nR = lots.filter(function (l) { return l.st === 'recalled'; }).length, nH = lots.reduce(function (n, l) { return n + l.h; }, 0);
  var H = ['<section class="card" style="padding:0;overflow:hidden"><div style="padding:18px 20px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-bottom:1px solid #EEF0EC"><div style="flex:1 1 300px"><div style="font-size:20px;font-weight:700">' + esc(t.ltTitle) + '</div><div style="font-size:14px;color:#5B636B;margin-top:2px">' + esc(t.ltSub) + ' ' + esc(fmt(t.ltSum, { n: lots.length, r: nR, h: nH })) + '</div></div>'];
  H.push('<div style="display:flex;gap:6px;flex-wrap:wrap">' + [['all', t.ltAll, lots.length], ['active', t.ltActive, lots.filter(function (l) { return l.st === 'active'; }).length], ['recalled', t.ltRecalled, lots.filter(function (l) { return l.st !== 'active'; }).length], ['hand', t.ltOnHand, lots.filter(function (l) { return l.h > 0; }).length]].map(function (x) {
    return '<button type="button" class="tab ' + (f === x[0] ? 'on' : '') + '" ' + A(function () { set({ lotF: x[0] }); }) + '>' + esc(x[1]) + ' (' + x[2] + ')</button>'; }).join('') + '</div></div>');
  var cols = 'grid-template-columns:1.3fr 1.3fr 1.2fr 1fr .7fr .7fr 1.2fr .6fr';
  H.push('<div style="overflow-x:auto"><div style="min-width:900px"><div class="crow head" style="' + cols + '">' + [t.ltLot, t.ltProd, t.ltSup, t.ltRecv, t.ltShip, t.ltHand, t.ltStatus, ''].map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>');
  if (!shown.length) H.push('<div style="padding:20px;color:#6B737B">' + esc(t.ltNone) + '</div>');
  shown.forEach(function (l) {
    var go = A(function () { set({ lotQ: l.lot, lotShown: l.lot }); window.scrollTo(0, 0); });
    var chip = l.st === 'recalled' ? '<span class="chip miss">' + esc(t.ltRecalled) + '</span>' : l.st === 'open' ? '<span class="chip pend">' + esc(t.ltOpen) + '</span>' : '<span class="chip ok">' + esc(t.ltActive) + '</span>';
    if (l.fda) chip += '<span class="chip upd">' + esc(t.ltFda) + '</span>';
    H.push('<div class="crow ' + (S.lotShown && S.lotShown.toUpperCase() === l.lot ? 'sel' : '') + '" style="' + cols + (l.st === 'recalled' ? ';background:#FFF8F7' : '') + '"><strong style="font-family:\'Courier New\',monospace;font-size:14px">' + esc(l.lot) + '</strong><span style="font-size:14px">' + esc(l.product) + '</span><span style="font-size:14px">' + esc(l.supplier) + '</span><span style="font-size:14px">' + l.r + ' CS<div style="font-size:12px;color:#6B737B">' + stamp(l.date).slice(0, 10) + '</div></span><span style="font-size:14px">' + l.s + ' CS</span><span style="font-size:14px;font-weight:' + (l.h ? 700 : 400) + (l.h && l.st !== 'active' ? ';color:#912018' : '') + '">' + l.h + ' CS</span><span style="display:flex;gap:4px;flex-wrap:wrap">' + chip + '</span><span><button type="button" class="btn ghost sm" ' + go + '>' + esc(t.ltTrace) + '</button></span></div>');
  });
  H.push('</div></div></section>');
  return H.join('');
}
function traceView(t, tp, li) {
  var H = ['<main class="wrap" style="padding:28px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div><h1 style="margin:0 0 6px;font-size:32px;display:flex;align-items:center">' + esc(t.navTrace) + q(tp.navTrace) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.traceSub) + '</p></div>');
  var doFind = function () { var v = document.getElementById('lotQ').value.trim().toUpperCase(); set({ lotQ: v, lotShown: v }); };
  H.push('<section class="card" style="display:flex;gap:12px;flex-wrap:wrap;align-items:flex-end"><label style="display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600;flex:1 1 320px"><span style="display:flex;align-items:center">' + esc(t.lotSearch) + q(tp.lotSearch) + '</span><input id="lotQ" class="inp" placeholder="' + LOT + '" value="' + esc(S.lotQ) + '" style="font-family:\'Courier New\',monospace;font-size:18px"></label><button type="button" class="btn" ' + A(doFind) + '>' + esc(t.find) + '</button></section>');
  if (S.lotShown) {
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px">' + traceBlock(t, S.lotShown));
    if (S.inc && S.inc.lot === S.lotShown.toUpperCase()) H.push('<div><button type="button" class="btn" ' + A(function () { S.inc.unread = false; set({ view: 'incident' }); }) + '>' + esc(t.openInc) + ' · ' + esc(S.inc.id) + '</button></div>');
    H.push('</section>');
  }
  H.push(lotTable(t));
  H.push('</main>');
  return H.join('');
}

// ---- incident page ----
function mailBox(from, ts, body, extra, tint) { return '<div class="mail" style="' + (tint || '') + '"><div style="font-size:13px;color:#5B636B;margin-bottom:6px">' + esc(from) + (ts ? ' · ' + stamp(ts) : '') + '</div>' + esc(body) + (extra || '') + '</div>'; }
function attachChip(name) { return '<span style="display:inline-flex;align-items:center;gap:6px;background:#fff;border:1px solid #C9CEC9;border-radius:8px;padding:5px 10px;font-size:13px;white-space:nowrap"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M10.5 4.5l-5 5a1.5 1.5 0 002 2l5.5-5.5a3 3 0 00-4-4L3.5 7.5a4.5 4.5 0 006 6L13 10" fill="none" stroke="#3B4550" stroke-width="1.4" stroke-linecap="round"/></svg>' + esc(name) + '</span>'; }
function incView(t, tp, li) {
  var I = S.inc;
  if (!I) return '<main class="wrap" style="padding:28px 24px"><div class="card">' + esc(t.noOpen) + '</div></main>';
  var H = ['<main class="wrap" style="padding:24px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div style="display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap"><div style="display:flex;align-items:center;padding-top:4px"><button type="button" class="btn ghost sm" ' + A(function () { set({ view: 'cases' }); }) + '>← ' + esc(t.navCases) + '</button></div><div style="flex:1;min-width:280px"><div class="lbl">' + esc(I.id + ' · ' + t.ownerL + ': ' + I.owner) + '</div><h1 style="margin:6px 0;font-size:32px;line-height:1.2;display:flex;align-items:center">' + esc(t.incL + ' · ' + I.lot) + q(tp.inc) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.incSub) + '</p></div><div style="padding-top:4px">' + chipStatus(I.closed ? 'done' : (I.unread ? 'update' : 'pending'), t) + '</div></div>');
  H.push('<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start"><div style="flex:999 1 620px;min-width:0;display:flex;flex-direction:column;gap:16px">');

  // FDA card
  var F = I.fda, due = F.reqTs + 864e5, left = due - S.clock;
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px;border-width:2px;border-color:#175CD3"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="chip upd">FDA</span><h2 style="margin:0;font-size:20px">' + esc(t.fdaCard) + '</h2>' + q(tp.fda) + '<span style="flex:1"></span>' + (F.sentTs ? '<span class="chip ok">' + esc(fmt(t.fdaSent, { d: stamp(F.sentTs), x: dur(F.sentTs - F.reqTs) })) + '</span>' : '<span class="chip ' + (left < 6 * 36e5 ? 'miss' : 'pend') + '" style="display:inline-flex;align-items:center">' + esc(fmt(t.dueL, { d: stamp(due), h: dur(Math.max(0, left)) })) + '</span>' + q(tp.due, 'rt')) + '</div>');
  H.push(inMail(t.fdaFrom, F.reqTs, t.fdaMail, '', 'background:#F0F7FF;border-color:#B2CCFF'));
  H.push('<div style="font-size:15px;font-weight:600">' + esc(t.matchLots) + '</div>' + fdaLots().map(function (lot) { return '<div style="display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid #E1E4DF;border-radius:10px">' + traceBlock(t, lot) + '</div>'; }).join(''));
  if (!F.built) H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { F.built = true; ilog('il_build'); render0(); }) + '>' + esc(t.buildFda) + '</button>' + q(tp.actFda) + '</div>');
  else {
    var sc = SC.s2, fr = fdaRows(), rr = fr.rr, sr = fr.sr, tab = F.tab;
    H.push('<div style="font-size:15px;color:#4A535C;display:flex;align-items:center">' + esc(t.fdaNote) + q(tp.fdaFmt) + '</div><div style="display:flex;gap:8px">' + [['ship', t.tabShip + ' (' + sr.length + ')'], ['recv', t.tabRecv + ' (' + rr.length + ')']].map(function (x) { return '<button type="button" class="tab ' + (tab === x[0] ? 'on' : '') + '" ' + A(function () { F.tab = x[0]; render0(); }) + '>' + esc(x[1]) + '</button>'; }).join('') + '</div>');
    var rows = tab === 'ship' ? sr : rr;
    H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:880px">' + grid('1.3fr .5fr .4fr 1.3fr 1.4fr 1fr 1.1fr .9fr .9fr', [t.lotL, t.qtyL, t.unitL, t.productL, tab === 'ship' ? t.colShipTo : t.colFromSrc, t.colPhone, t.colCity, t.colDate, t.colRef], rows.map(function (r) { return { c: [r[0], r[1], r[2], r[3], r[9], r[10], r[12] + ', ' + r[13], r[23], r[33]].map(function (x) { return { t: x }; }) }; }), 'padding:10px 12px;font-size:14px') + '</div></div>');
    if (!F.sentTs) {
      H.push(mailBox('Green Valley Produce → FDA traceback team (demo)', 0, 'Re: records request, fresh cucumbers from Rio Claro Growers (11/01–11/15/2026). Attached: receiving and shipping records for lots ' + fdaLots().join(' and ') + ' in FDA template format. Key: CS = case (carton). Contact: Maria Lopez, (510) 555-0142.', '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;white-space:normal">' + attachChip('FDA_records_RioClaro_cucumbers_GreenValley.xlsx') + '</div>'));
      H.push('<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () {
        F.sentTs = now(); ilog('il_sendfda');
        S.hist.unshift({ type: 'fda', id: 'FDA-2026-0012', lots: fdaLots().join(', '), supplier: 'Rio Claro Growers', products: 'English cucumbers, Slicer cucumbers', created: F.reqTs, completed: F.sentTs, owner: I.owner, signer: I.owner, csv: toCsv([SHIP_H].concat(sr)) + '\n\n' + toCsv([RECV_H].concat(rr)), lineQty: {}, tabs: [{ n: 'tabShip', head: SHIP_H, rows: sr }, { n: 'tabRecv', head: RECV_H, rows: rr }] });
        render0();
      }) + '>' + esc(t.sendFda) + '</button><a class="btn ghost" href="https://www.safetyreporting.fda.gov" target="_blank" rel="noopener noreferrer" style="margin-left:12px;text-decoration:none">' + esc(t.fdaPortal) + '</a></div>');
    } else H.push('<div style="display:flex;gap:12px;flex-wrap:wrap">' + copyBtn(t, tp, toCsv([SHIP_H].concat(sr)), 'i-ship').replace(esc(t.copy), esc(t.copyShip)) + copyBtn(t, tp, toCsv([RECV_H].concat(rr)), 'i-recv').replace(esc(t.copy), esc(t.copyRecv)) + '</div>');
  }
  H.push('</section>');

  // Recall
  var R = I.recall;
  if (R) {
    var cnt = incCounts(), allConf = cnt.n === CUST.length;
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px;border-width:2px;border-color:#D92D20"><div style="display:flex;align-items:center;gap:10px"><span class="chip miss">' + esc(t.recallCard) + '</span><h2 style="margin:0;font-size:20px">' + esc(t.recallFrom) + '</h2></div>' + inMail('Rio Claro Growers → Green Valley Produce', R.noticeTs, t.recallMail, '', 'background:#FEF6F5;border-color:#F3A29B') + '</section>');
    // 1 flag
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-size:19px">' + esc(t.iS1) + '</h2>');
    H.push(R.flagged ? '<div><span class="chip ok" style="white-space:normal">✓ ' + esc(fmt(t.flagged, { h: onHandSlc() })) + '</span></div>' : '<div style="display:flex;align-items:center"><button type="button" class="btn" ' + A(function () { R.flagged = true; ilog('il_flag'); render0(); }) + '>' + esc(t.flagBtn) + '</button>' + q(tp.flag) + '</div>');
    H.push('</section>');
    // 2 notify
    var anyNone = CUST.some(function (cu) { return R.rows[cu.c].st === 'none'; });
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2 style="margin:0;font-size:19px">' + esc(t.iS2) + '</h2><span style="display:inline-flex;align-items:center"><button type="button" class="btn sm" ' + (anyNone ? '' : 'disabled') + ' ' + A(function () { CUST.forEach(function (cu) { var r = R.rows[cu.c]; if (r.st === 'none') { r.st = 'sent'; r.sentTs = now(); ilog('il_notice', { c: cu.c }); } }); render0(); }) + '>' + esc(t.sendAll) + '</button>' + q(tp.sendAll, 'rt') + '</span></div>');
    H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:780px">');
    var cols = 'grid-template-columns:1.5fr 1.1fr .7fr 1.6fr 1.1fr';
    H.push('<div class="crow head" style="' + cols + '"><span>' + esc(t.colCust) + '</span><span>' + esc(t.colPhone) + '</span><span>' + esc(t.colRecvQ) + '</span><span>' + esc(t.colStatus) + '</span><span></span></div>');
    CUST.forEach(function (cu) {
      var r = R.rows[cu.c], chip;
      if (r.st === 'confirmed') chip = '<span class="chip ok">' + esc(fmt(t.rsConf, { x: cu.destroyed, y: cu.sold })) + '</span>';
      else if (r.st === 'replied') chip = '<span class="chip upd">' + esc(t.rsReplied) + '</span>';
      else if (r.st === 'sent' && r.overdue) chip = '<span class="chip miss">' + esc(t.rsOver) + '</span>';
      else if (r.st === 'sent') chip = '<span class="chip pend">' + esc(t.rsSent) + '</span>';
      else chip = '<span class="chip miss">' + esc(t.rsNone) + '</span>';
      var act = r.st === 'none' ? '<button type="button" class="btn ghost sm" ' + A(function () { r.st = 'sent'; r.sentTs = now(); ilog('il_notice', { c: cu.c }); render0(); }) + '>' + esc(t.sendOne) + '</button>' : '<span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + A(function () { I.callOpen = I.callOpen === cu.c ? '' : cu.c; I.callOut = ''; render0(); }) + '>' + esc(t.logCall) + '</button>' + q(tp.call, 'rt') + '</span>';
      H.push('<div class="crow ' + (r.overdue && r.st === 'sent' ? 'upd' : '') + '" style="' + cols + '"><span><strong>' + esc(cu.c) + '</strong><br><span style="font-size:13px;color:#5B636B">' + esc(cu.contact + ' · ' + cu.loc.city) + '</span>' + (r.calls.length ? '<br><span style="font-size:13px;color:#1F6F5C">☎ ' + r.calls.map(function (k) { return stamp(k.ts).slice(5) + ' ' + t[k.o]; }).join(' · ') + '</span>' : '') + '</span><span>' + esc(cu.loc.phone) + '</span><span>' + cu.q + ' CS<br><span style="font-size:13px;color:#5B636B">' + cu.d + '</span></span><span>' + chip + '</span><span>' + act + '</span></div>');
      if (I.callOpen === cu.c) {
        H.push('<div style="padding:14px 20px;background:#FAFAF8;border-top:1px solid #EEF0EC;display:flex;gap:14px;flex-wrap:wrap;align-items:flex-end"><div style="font-size:15px"><div style="font-size:13px;color:#5B636B">' + esc(t.spokeWith) + '</div><strong>' + esc(cu.contact) + '</strong> · ' + esc(cu.loc.phone) + '</div><div><div style="font-size:13px;color:#5B636B;margin-bottom:4px">' + esc(t.outcomeL) + '</div><div style="display:flex;gap:8px;flex-wrap:wrap">' + ['oReached', 'oVm', 'oNo'].map(function (o) { return '<button type="button" class="opt ' + (I.callOut === o ? 'on' : '') + '" style="min-height:40px;font-size:14px" ' + A(function () { I.callOut = o; render0(); }) + '>' + esc(t[o]) + '</button>'; }).join('') + '</div></div><button type="button" class="btn sm" ' + (I.callOut ? '' : 'disabled') + ' ' + A(function () { var ts = now(); r.calls.push({ ts: ts, o: I.callOut }); I.log.push({ ts: ts, who: I.owner, k: 'il_call', o: { c: cu.c, o: I.callOut } }); I.lastUpdate = ts; I.callOpen = ''; render0(); }) + '>' + esc(t.saveCall) + '</button></div>');
      }
    });
    H.push('</div></div><details><summary style="cursor:pointer;font-size:15px;font-weight:600">' + esc(t.noticePreview) + '</summary><div class="mail" style="margin-top:8px">' + esc(fmt(t.noticeMail2, { d: CUST[0].d, inv: CUST[0].inv, q: CUST[0].q })) + '</div></details></section>');
    // 3 evidence
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="margin:0;font-size:19px;display:flex;align-items:center">' + esc(t.iS3) + q(tp.evidence) + '</h2>');
    var anyEv = false;
    CUST.forEach(function (cu) {
      var r = R.rows[cu.c]; if (r.st !== 'replied' && r.st !== 'confirmed') return; anyEv = true;
      H.push('<div style="border:1px solid ' + (r.st === 'replied' ? '#84ADFF' : '#E1E4DF') + ';border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:10px;background:' + (r.st === 'replied' ? '#F7FAFF' : '#fff') + '">');
      H.push(inMail(cu.c + ' → Green Valley Produce', r.replyTs, t[cu.rk], '', 'background:transparent;border:0;padding:0'));
      H.push('<div style="display:flex;gap:12px;flex-wrap:wrap">' + [[t.photoL, photoImg(cu), 'photo'], [t.formL, formImg(cu), 'form']].map(function (x) { var big = r.zoom === x[2]; return '<button type="button" ' + A(function () { r.zoom = r.zoom === x[2] ? '' : x[2]; render0(); }) + ' style="padding:0;border:1px solid #C9CEC9;border-radius:8px;background:#fff;cursor:zoom-in;width:' + (big ? '420px;max-width:100%' : '150px') + ';text-align:left"><img src="' + x[1] + '" alt="' + esc(x[0] + ' · ' + cu.c) + '" style="display:block;width:100%;height:auto;border-radius:8px 8px 0 0"><span style="display:block;font-size:12px;padding:4px 8px;color:#3B4550">' + esc(x[0]) + '</span></button>'; }).join('') + '</div>');
      H.push(aiGrid(t, tp, cu));
      H.push(r.st === 'replied' && cu.destroyed + cu.sold !== cu.q ? '<div><span class="chip bad" style="white-space:normal">⚠ ' + esc(fmt(t.evNoAdd, { x: cu.destroyed, y: cu.sold, q: cu.q })) + '</span></div>' : r.st === 'replied' ? '<div><button type="button" class="btn sm" ' + A(function () { r.st = 'confirmed'; ilog('il_conf', { c: cu.c, x: cu.destroyed, y: cu.sold }); render0(); }) + '>' + esc(t.confirmEv) + '</button></div>' : '<div><span class="chip ok">✓ ' + esc(fmt(t.rsConf, { x: cu.destroyed, y: cu.sold })) + '</span></div>');
      H.push('</div>');
    });
    if (!anyEv) H.push('<div style="color:#6B737B;font-size:15px">' + esc(t.waitEv) + '</div>');
    H.push('</section>');
    H.push(respSheet(t, tp));
    // 4 progress
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-size:19px">' + esc(t.iS4) + '</h2><div style="font-size:17px;font-weight:600">' + esc(fmt(t.accInc, { a: cnt.a, t: cnt.t, d: cnt.d, s: cnt.s, h: cnt.h })) + '</div><div class="bar" style="height:12px"><span style="width:' + Math.round(cnt.a / cnt.t * 100) + '%"></span></div></section>');
    // 5 report
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="margin:0;font-size:19px;display:flex;align-items:center">' + esc(t.iS5) + q(tp.report) + '</h2>');
    if (!allConf || !R.flagged) H.push('<div style="color:#6B737B;font-size:15px">' + esc(t.repNeed) + '</div>');
    else if (!R.repDraft) H.push('<div><button type="button" class="btn" ' + A(function () { R.repDraft = true; render0(); }) + '>' + esc(t.buildRep) + '</button></div>');
    else {
      var atts = '<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;white-space:normal">' + attachChip('Recall_response_sheet_' + LOT + '.csv') + attachChip('recall_log_' + LOT + '.csv') + CUST.map(function (cu) { var s = cu.c.split(' ')[0]; return attachChip(s + '_photo.jpg') + attachChip(s + '_destruction_form.pdf'); }).join('') + '</div>';
      H.push(mailBox('Green Valley Produce → Rio Claro Growers', R.repTs || 0, fmt(t.repMail, { d: stamp(R.rows[CUST[0].c].sentTs).slice(0, 10), a: incCounts().a, t: incCounts().t, x: incCounts().d, s: incCounts().s, h: incCounts().h }), atts));
      if (!R.repTs) H.push('<div><button type="button" class="btn" ' + A(function () { R.repTs = now(); ilog('il_rep'); render0(); }) + '>' + esc(t.sendRep) + '</button></div>');
      else { H.push('<div><span class="chip ' + (R.ackTs ? 'ok' : 'pend') + '">' + esc(R.ackTs ? fmt(t.repAck, { d: stamp(R.ackTs) }) : fmt(t.repSent, { d: stamp(R.repTs) })) + '</span></div>'); if (R.ackTs) H.push(inMail('L. Moreno, Rio Claro Growers → Green Valley Produce', R.ackTs, t.ackMail, '', 'background:#EAF3EF;border-color:#A9D3C1')); }
      if (R.repTs) H.push(copyBtn(t, tp, respCsv() + '\n\n' + incCsv(), 'i-rep').replace(esc(t.copy), esc(t.copyRep)));
    }
    H.push('</section>');
    // 6 sign
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px;border-width:2px;border-color:#1B2128"><h2 style="margin:0;font-size:19px">' + esc(t.iS6) + '</h2>');
    if (I.closed) H.push('<div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><span class="chip ok">' + esc(t.incClosed) + '</span><span style="color:#5B636B">' + esc(I.signed.name) + ' · ' + stamp(I.closed) + '</span>' + sigBlock(t, { sig: I.signed.img, signer: I.signed.name }) + '</div>');
    else if (!R.ackTs) H.push('<div style="color:#6B737B;font-size:15px">' + esc(t.closeNeed2) + '</div>');
    else {
      H.push('<label style="display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600"><span style="display:flex;align-items:center">' + esc(t.sigName) + q(tp.sigName) + '</span><input id="sigName" class="inp" value="' + esc(I.sigName) + '"></label>');
      H.push('<div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600"><span style="display:flex;align-items:center">' + esc(t.sigDraw) + q(tp.sigPad) + '</span><button type="button" class="btn ghost sm" ' + A(function () { I.sigPts = []; render0(); }) + '>' + esc(t.sigClear) + '</button></div><canvas id="sigpad" width="1200" height="320" aria-label="' + esc(t.sigDraw) + '" style="width:100%;height:160px;border:2px dashed #9AA1A8;border-radius:12px;background:#FCFCFA;touch-action:none;cursor:crosshair"></canvas></div>');
      H.push('<label style="display:flex;align-items:flex-start;gap:10px;font-size:15px"><input id="sigOk" type="checkbox" style="width:20px;height:20px;margin-top:2px"' + (I.sigOk ? ' checked' : '') + '><span>' + esc(t.sigConfirm) + '</span></label>');
      H.push('<div style="display:flex;justify-content:flex-end;align-items:center"><button type="button" id="signBtn" class="btn" disabled ' + A(function () {
        var cv = document.getElementById('sigpad'); if (!(I.sigName.trim() && I.sigPts.length && I.sigOk)) return;
        var ts = now(); I.signed = { name: I.sigName.trim(), img: cv.toDataURL('image/png'), ts: ts }; I.closed = ts; I.unread = false;
        I.log.push({ ts: ts, who: I.signed.name, k: 'il_close' });
        S.hist.unshift({ type: 'recall', id: I.id, lots: LOT, supplier: 'Rio Claro Growers', products: 'Slicer cucumbers', created: I.created, completed: ts, owner: I.owner, signer: I.signed.name, sig: I.signed.img, csv: respCsv() + '\n\n' + incCsv(), lineQty: {}, tabs: [{ n: 'sheetTab', head: RESP_H, rows: respRows() }, { n: 'logTab', head: INC_H, rows: incRows() }] });
        render0();
      }) + '>' + esc(t.signBtn) + '</button>' + q(tp.signBtn, 'rt') + '</div>');
    }
    H.push('</section>');
  }
  H.push('</div>');
  // timeline
  H.push('<aside class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:18px">' + esc(t.audit) + '</h2>' + q(tp.audit, 'rt') + '</div><ol class="tl">');
  I.log.forEach(function (a) { var o = Object.assign({}, a.o || {}); if (o.o) o.o = t[o.o]; H.push('<li><span class="tl-t">' + esc(stamp(a.ts).slice(5)) + ' · ' + esc(a.who) + '</span>' + esc(fmt(t[a.k], o)) + '</li>'); });
  H.push('<li class="now"><span class="tl-t">' + esc(t.nowL) + '</span><strong>' + esc(incStage(t)) + '</strong></li></ol></aside></div></main>');
  return H.join('');
}
function incStage(t) {
  var I = S.inc, R = I.recall;
  if (I.closed) return t.stgDone;
  if (!I.fda.sentTs) return fmt(t.rFdaDue, { d: stamp(I.fda.reqTs + 864e5) });
  if (!R) return fmt(t.rFdaSent, { d: stamp(I.fda.sentTs) });
  if (R.ackTs) return t.rReadyClose;
  if (R.repTs) return t.rRepWait;
  return fmt(t.accInc, (function () { var c = incCounts(); return { a: c.a, t: c.t, d: c.d, s: c.s, h: c.h }; })());
}
function incCsv() {
  var I = S.inc, R = I.recall, rows = [['Incident', 'Lot', 'Customer', 'Contact', 'Phone', 'Street', 'City', 'State', 'ZIP', 'Delivered', 'Invoice', 'Received (CS)', 'Notice sent', 'Calls', 'Reply received', 'Destroyed (CS)', 'Sold before notice (CS)', 'Evidence']];
  CUST.forEach(function (cu) { var r = R.rows[cu.c]; rows.push([I.id, LOT, cu.c, cu.contact, cu.loc.phone, cu.loc.street, cu.loc.city, cu.loc.state, cu.loc.zip, cu.d, cu.inv, cu.q, r.sentTs ? stamp(r.sentTs) : '', r.calls.map(function (k) { return stamp(k.ts) + ' ' + T[k.o][0]; }).join('; '), r.replyTs ? stamp(r.replyTs) : '', r.st === 'confirmed' ? cu.destroyed : '', r.st === 'confirmed' ? cu.sold : '', r.st === 'confirmed' ? 'photo + signed destruction form' : '']); });
  return toCsv(rows);
}

// ---- wire into render: story bar + incident view; signature target ----
var _render = render;
render = function () {
  _render();
  var li = LANGS.indexOf(S.lang), t = {}, tp = {}, k;
  for (k in T) t[k] = T[k][li];
  for (k in TIP) tp[k] = TIP[k][li];
  var hdr = root.querySelector('header');
  var bar = document.createElement('div'); bar.innerHTML = storyBar(t, tp);
  var vfn = S.view === 'incident' ? incView : (S.view === 'ship' ? shipView : null);
  if (vfn) { var m = root.querySelector('main'); if (m) m.outerHTML = vfn(t, tp, li); else root.insertAdjacentHTML('beforeend', vfn(t, tp, li)); var st = root.querySelector('header + div'); if (st && st.querySelector('.step')) st.remove(); }
  hdr.insertAdjacentElement('afterend', bar.firstElementChild);
  drawSig(); signReady();
};
function sigObj() { return S.view === 'incident' && S.inc ? S.inc : C(); }
function drawSig() {
  var cv = document.getElementById('sigpad'); if (!cv) return; var g = cv.getContext('2d');
  g.clearRect(0, 0, cv.width, cv.height); g.lineWidth = 2.6; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = '#1B2128';
  sigObj().sigPts.forEach(function (s) { g.beginPath(); s.forEach(function (p, i) { if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }); if (s.length === 1) g.lineTo(s[0][0] + .5, s[0][1] + .5); g.stroke(); });
}
function signReady() { var b = document.getElementById('signBtn'); var c = sigObj(); if (b) b.disabled = !(c.sigName.trim() && c.sigPts.length && c.sigOk); }
root.addEventListener('pointerdown', function (e) { if (e.target.id !== 'sigpad' || S.view !== 'incident') return; e.stopImmediatePropagation(); e.preventDefault(); var cv = e.target; cv.setPointerCapture(e.pointerId); drawing = [padXY(e, cv)]; S.inc.sigPts.push(drawing); drawSig(); }, true);
root.addEventListener('input', function (e) { if (e.target.id === 'sigName' && S.view === 'incident') { e.stopImmediatePropagation(); S.inc.sigName = e.target.value; signReady(); } }, true);
root.addEventListener('change', function (e) { if (e.target.id === 'sigOk' && S.view === 'incident') { e.stopImmediatePropagation(); S.inc.sigOk = e.target.checked; signReady(); } }, true);

// ---- v7: AI reads replies → response sheet; auto-play ----
add({
  autoOn: ['Auto: on (3–5 s)', '自動播放：開（3–5 秒）', 'Auto: activado (3–5 s)'],
  autoOff: ['Auto: off', '自動播放：關', 'Auto: desactivado'],
  playNow: ['Play now ▶', '立即播放 ▶', 'Reproducir ya ▶'],
  cdL: ['next in {s} s', '{s} 秒後自動播放', 'en {s} s'],
  aiL: ['AI read this reply', 'AI 讀取了這封回覆', 'La IA leyó esta respuesta'],
  fieldL: ['Field', '欄位', 'Campo'], valL: ['Value', '數值', 'Valor'], srcL: ['Read from', '讀取來源', 'Leído de'], chkL: ['Check', '檢查', 'Control'],
  f_lot: ['Lot on form', '銷毀單上的批號', 'Lote en el formulario'],
  f_recv: ['Cases received', '收到箱數', 'Cajas recibidas'],
  f_dest: ['Destroyed', '銷毀', 'Destruidas'],
  f_sold: ['Sold before notice', '通知前已售出', 'Vendidas antes del aviso'],
  f_method: ['Method', '處理方式', 'Método'],
  f_date: ['Date', '日期', 'Fecha'],
  f_signer: ['Signed by', '簽名人', 'Firmado por'],
  s_email: ['email', '信件', 'correo'], s_form: ['form', '銷毀單', 'formulario'], s_photo: ['photo', '照片', 'foto'], s_ours: ['our records', '我們的紀錄', 'nuestros registros'],
  agree: ['Email and form agree', '信件與銷毀單一致', 'Correo y formulario coinciden'],
  matchOurs: ['Matches our shipping record', '與我們的出貨紀錄一致', 'Coincide con nuestro envío'],
  matchLot: ['Matches the recalled lot', '與召回批號一致', 'Coincide con el lote retirado'],
  lowConf: ['Handwritten, low confidence: look at the form', '手寫字，信心較低：請看銷毀單', 'Manuscrito, baja confianza: mira el formulario'],
  sumCheck: ['{d} destroyed + {s} sold = {q} CS received ✓', '銷毀 {d} + 已售出 {s} = 收到 {q} 箱 ✓', '{d} destruidas + {s} vendidas = {q} CS recibidas ✓'],
  sheetTitle: ['Recall response sheet (built by AI from the replies)', '召回回覆總表（AI 從回信自動整理）', 'Hoja de respuestas del retiro (generada por IA)'],
  sheetSub: ['Each reply fills one row automatically. A row counts only after a person confirms it.', '每封回覆會自動填成一列，由人確認後才算數。', 'Cada respuesta llena una fila. Solo cuenta tras la confirmación de una persona.'],
  stAi: ['AI drafted: confirm', 'AI 草稿：待確認', 'Borrador IA: confirmar'], stOk: ['Confirmed', '已確認', 'Confirmado'], stWait: ['Waiting for reply', '等待回覆', 'Esperando respuesta'],
  colFiles: ['Files', '檔案', 'Archivos'], copySheet: ['Copy sheet (CSV)', '複製總表（CSV）', 'Copiar hoja (CSV)']
});
addTip({
  ai: ['AI pulls the numbers from the email and the attached form, checks them against each other and against our shipping record, and flags anything unsure. A person confirms before anything counts.', 'AI 從信件內文和附件銷毀單抽出數字，互相比對、也跟我們的出貨紀錄比對，不確定的地方會標出來。由人確認後才算數。', 'La IA toma los números del correo y del formulario, los compara entre sí y con nuestro registro, y marca lo dudoso. Una persona confirma antes de contar.'],
  sheet: ['One row per store, filled automatically from each reply. Use it for the report to the supplier.', '每家店一列，從回信自動填入，可直接用於回報供應商。', 'Una fila por tienda, llenada desde cada respuesta. Sirve para el informe al proveedor.'],
  auto: ['On: when nothing is waiting for you, the next event happens by itself after 3–5 seconds. Off: press Play each time.', '開啟：不需要你操作時，下一個事件會在 3–5 秒後自動發生。關閉：每次按「播放」。', 'Activado: si nada te espera, el siguiente evento ocurre solo en 3–5 s. Desactivado: pulsa Reproducir.']
});
function aiDate(cu) { return cu.rk === 'rpl3' ? '12/04/2026' : '12/03/2026'; }
function aiRows(cu) {
  return [
    ['f_lot', LOT, ['s_form', 's_photo'], 'ok', 'matchLot'],
    ['f_recv', cu.q + ' CS', ['s_form', 's_ours'], 'ok', 'matchOurs'],
    ['f_dest', cu.destroyed + ' CS', ['s_email', 's_form'], 'ok', 'agree'],
    ['f_sold', cu.sold + ' CS', ['s_email', 's_form'], 'ok', 'agree'],
    ['f_method', 'Compactor / landfill', ['s_form'], 'ok', ''],
    ['f_date', aiDate(cu), ['s_form', 's_photo'], cu.rk === 'rpl3' ? 'chk' : 'ok', cu.rk === 'rpl3' ? 'lowConf' : ''],
    ['f_signer', cu.contact, ['s_form'], 'ok', '']
  ];
}
function aiGrid(t, tp, cu) {
  var cols = 'grid-template-columns:1.1fr 1.2fr 1fr 1.6fr';
  var H = ['<div style="border:1px solid #D1E0FF;border-radius:10px;background:#fff;overflow-x:auto"><div style="min-width:560px"><div style="display:flex;align-items:center;gap:8px;padding:10px 12px;font-weight:600;font-size:14px;color:#175CD3;border-bottom:1px solid #E1E4DF"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6z" fill="#175CD3"/></svg>' + esc(t.aiL) + q(tp.ai) + '</div>'];
  H.push('<div class="drow head" style="' + cols + ';padding:8px 12px;font-size:13px"><span>' + esc(t.fieldL) + '</span><span>' + esc(t.valL) + '</span><span>' + esc(t.srcL) + '</span><span>' + esc(t.chkL) + '</span></div>');
  aiRows(cu).forEach(function (r) {
    var chk = r[3] === 'ok' ? '<span style="color:#05603A">✓ ' + esc(r[4] ? t[r[4]] : '') + '</span>' : '<span class="chip conf">' + esc(t[r[4]]) + '</span>';
    H.push('<div class="drow" style="' + cols + ';padding:8px 12px;font-size:14px;align-items:center' + (r[3] === 'chk' ? ';background:#FFFBEB' : '') + '"><span style="color:#4A535C">' + esc(t[r[0]]) + '</span><strong>' + esc(r[1]) + '</strong><span style="display:flex;gap:4px;flex-wrap:wrap">' + r[2].map(function (k) { return '<span style="font-size:12px;background:#F2F4F7;border-radius:6px;padding:2px 6px">' + esc(t[k]) + '</span>'; }).join('') + '</span>' + chk + '</div>');
  });
  H.push('<div style="padding:10px 12px;font-size:14px;font-weight:600;color:#05603A;display:flex;align-items:center">' + esc(fmt(t.sumCheck, { d: cu.destroyed, s: cu.sold, q: cu.q })) + q(tp.sold) + '</div></div></div>');
  return H.join('');
}
function respSheet(t, tp) {
  var R = S.inc.recall, cols = '1.4fr 1.2fr .6fr .6fr .6fr 1.1fr .8fr 1fr 1.1fr';
  var rows = CUST.map(function (cu) {
    var r = R.rows[cu.c], has = r.st === 'replied' || r.st === 'confirmed';
    var st = r.st === 'confirmed' ? '<span class="chip ok">' + esc(t.stOk) + '</span>' : (r.st === 'replied' ? '<span class="chip upd">' + esc(t.stAi) + '</span>' : '<span class="chip pend">' + esc(t.stWait) + '</span>');
    var c = has ? [cu.c, LOT, cu.q, cu.destroyed, cu.sold, 'Compactor / landfill', aiDate(cu), cu.contact] : [cu.c, '—', cu.q, '—', '—', '—', '—', '—'];
    return { cls: r.st === 'replied' ? 'hl' : '', c: c.map(function (x) { return { t: x }; }).concat([{ html: st }]) };
  });
  var csv = toCsv([['Store', 'Lot on form', 'Cases received', 'Destroyed', 'Sold before notice', 'Method', 'Date', 'Signed by', 'Files', 'Status']].concat(CUST.map(function (cu) { var r = R.rows[cu.c], has = r.st === 'replied' || r.st === 'confirmed'; var s = cu.c.split(' ')[0]; return has ? [cu.c, LOT, cu.q, cu.destroyed, cu.sold, 'Compactor / landfill', aiDate(cu), cu.contact, s + '_reply.eml; ' + s + '_photo.jpg; ' + s + '_destruction_form.pdf', r.st === 'confirmed' ? 'Confirmed' : 'AI drafted'] : [cu.c, '', cu.q, '', '', '', '', '', '', 'Waiting']; })));
  var H = ['<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="margin:0;font-size:19px;display:flex;align-items:center">' + esc(t.sheetTitle) + q(tp.sheet) + '</h2><div style="font-size:15px;color:#4A535C">' + esc(t.sheetSub) + '</div>'];
  H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:900px">' + grid(cols, [t.colCust, t.lotL, t.colRecvQ, t.f_dest, t.f_sold, t.f_method, t.f_date, t.f_signer, t.colStatus], rows, 'padding:10px 12px;font-size:14px;align-items:center') + '</div></div>');
  H.push(copyBtn(t, tp, csv, 'sheet').replace(esc(t.copy), esc(t.copySheet)) + '</section>');
  return H.join('');
}
S.auto = true; S.autoAt = 0;
setInterval(function () {
  var e = EVENTS[S.ev], cd = document.getElementById('autoCd');
  if (!S.auto || !e || !mainCase() || !e.ok()) { S.autoAt = 0; if (cd) cd.textContent = ''; return; }
  if (!S.autoAt) S.autoAt = Date.now() + 3000 + Math.random() * 2000;
  var left = S.autoAt - Date.now();
  if (left <= 0) { S.autoAt = 0; playNext(); return; }
  if (cd) cd.textContent = fmt(T.cdL[LANGS.indexOf(S.lang)], { s: Math.ceil(left / 1000) });
}, 250);

// ---- v8: clearer names, call rules, spreadsheets on every record, no story bar ----
add({
  s2t: ['Cucumbers from Rio Claro Growers', 'Rio Claro Growers 的小黃瓜', 'Pepinos de Rio Claro Growers'],
  startHint: ['Start: open the Rio Claro Growers folder and upload the files.', '開始：打開 Rio Claro Growers 資料夾並上傳文件。', 'Inicio: abre la carpeta de Rio Claro Growers y sube los archivos.'],
  iS1: ['1. Block the lot', '1. 鎖定批號', '1. Bloquear el lote'],
  flagBtn: ['Block this lot (no receiving or shipping)', '鎖定批號（禁止收貨與出貨）', 'Bloquear este lote (sin recibir ni enviar)'],
  flagged: ['Lot blocked: nobody can receive, pick or ship it. On hand: 0 CS (all 48 CS were already shipped).', '批號已鎖定：任何人都不能再收貨、撿貨或出貨。庫存：0 箱（48 箱已全部出貨）。', 'Lote bloqueado: nadie puede recibirlo, prepararlo ni enviarlo. En almacén: 0 CS (ya se enviaron las 48).'],
  il_flag: ['Blocked the lot', '鎖定批號', 'Bloqueó el lote'],
  rRecFlag: ['Recall: lot not blocked yet', '召回：批號尚未鎖定', 'Retiro: lote sin bloquear'],
  nd9: ['First reach Sunset Corner Market by phone (log a call marked "Reached").', '請先打電話聯絡上 Sunset Corner Market（記錄一通「已聯絡上」的通話）。', 'Primero contacta a Sunset Corner Market por teléfono (registra una llamada "Contactado").'],
  copyRep: ['Copy report attachments (CSV)', '複製回報附件（CSV）', 'Copiar adjuntos del informe (CSV)'],
  sheetTab: ['Response sheet', '回覆總表', 'Hoja de respuestas'],
  logTab: ['Recall log', '召回紀錄', 'Registro del retiro'],
  recSheetT: ['Traceability record spreadsheet', '追溯紀錄試算表', 'Hoja de registro de trazabilidad'],
  recSheetSub: ['Everything confirmed in this case, in FDA template columns. Pick a tab, copy it, and paste it into Excel.', '這個案件所有確認過的資料，依 FDA 範本欄位排列。選一個分頁複製，就能貼進 Excel。', 'Todo lo confirmado en este caso, con las columnas de la FDA. Elige una pestaña, cópiala y pégala en Excel.'],
  copyTab: ['Copy this tab (CSV)', '複製這個分頁（CSV）', 'Copiar esta pestaña (CSV)'],
  copyAllTabs: ['Copy all tabs', '複製全部分頁', 'Copiar todas las pestañas'],
  rowsN: ['{n} rows · {c} columns', '{n} 列 · {c} 欄', '{n} filas · {c} columnas'],
  exportAll: ['Export all receiving records (CSV)', '匯出全部收貨紀錄（CSV）', 'Exportar todos los registros de recepción (CSV)'],
  noShipYet: ['No shipments recorded for these lots yet.', '這些批號目前還沒有出貨紀錄。', 'Aún no hay envíos de estos lotes.'],
  newL: ['New', '新進度', 'Nuevo']
});
addTip({
  flag: ['Marks the lot as recalled in our system, so nobody can receive, pick or ship it by mistake. Here all 48 cases were already shipped, so it is a safety lock in case any come back.', '在系統中把這個批號標為召回，任何人都不能誤收、誤撿或誤出。這次 48 箱都已出貨，所以這是一道保險，以防有貨被退回來。', 'Marca el lote como retirado para que nadie lo reciba, prepare o envíe por error. Aquí ya se enviaron las 48 cajas: es un seguro por si alguna vuelve.'],
  call: ['Reached, will act today: you spoke with someone who will remove the product. Left voicemail: you left a message but nobody confirmed yet. No answer: nobody picked up. Only "Reached" counts as contacted; otherwise call again.', '已聯絡上，今天處理：有跟對方說到話，對方會去下架。留了語音：留了訊息，但還沒有人確認。無人接聽：沒有人接。只有「已聯絡上」才算聯絡成功，其他情況要再打一次。', 'Contactado: hablaste con alguien que retirará el producto. Mensaje de voz: dejaste un mensaje pero nadie confirmó. Sin respuesta: nadie contestó. Solo "Contactado" cuenta; si no, vuelve a llamar.'],
  recSheet: ['Every case keeps its data as a spreadsheet. Open it any time from History, for example when the FDA asks.', '每個案件都會把資料存成試算表。之後隨時能從歷史紀錄打開，例如 FDA 來要資料時。', 'Cada caso guarda sus datos como hoja de cálculo. Ábrela desde el Historial cuando la FDA la pida.'],
  exportAll: ['One CSV with the receiving rows of every completed receiving case.', '把所有已完成收貨案件的收貨資料合成一個 CSV。', 'Un CSV con las filas de recepción de todos los casos completados.']
});
EVENTS[8].ok = function () { return custRow(CUST[2].c).calls.some(function (k) { return k.o === 'oReached'; }); };

// spreadsheet data
var RESP_H = ['Store', 'Lot on form', 'Cases received', 'Destroyed', 'Sold before notice', 'Method', 'Date', 'Signed by', 'Files', 'Status'];
var INC_H = ['Incident', 'Lot', 'Customer', 'Contact', 'Phone', 'Street', 'City', 'State', 'ZIP', 'Delivered', 'Invoice', 'Received (CS)', 'Notice sent', 'Calls', 'Reply received', 'Destroyed (CS)', 'Sold before notice (CS)', 'Evidence'];
function respRows() { var R = S.inc.recall; return CUST.map(function (cu) { var r = R.rows[cu.c], has = r.st === 'replied' || r.st === 'confirmed', s = cu.c.split(' ')[0]; return has ? [cu.c, LOT, cu.q, cu.destroyed, cu.sold, 'Compactor / landfill', aiDate(cu), cu.contact, s + '_reply.eml; ' + s + '_photo.jpg; ' + s + '_destruction_form.pdf', r.st === 'confirmed' ? 'Confirmed' : 'AI drafted'] : [cu.c, '', cu.q, '', '', '', '', '', '', 'Waiting']; }); }
function respCsv() { return toCsv([RESP_H].concat(respRows())); }
function incRows() { var csv = incCsv().split('\n'); return csv.slice(1).map(function (l) { return l.match(/("([^"]|"")*"|[^,]*)(,|$)/g).slice(0, INC_H.length).map(function (x) { x = x.replace(/,$/, ''); return x.charAt(0) === '"' ? x.slice(1, -1).replace(/""/g, '"') : x; }); }); }
var EXTRA_H = ['Case', 'Review status', 'Owner', 'Created', 'Completed', 'Signed by'];
function recvRowsFor(c) { var sc = SC[c.scen]; return finalLines(c).map(function (f) { return recvRow(sc, f.lot, f.p, f.q, f.unit).concat([c.id, c.signed ? 'Reviewed and signed' : 'Open', c.owner, stamp(c.created), c.signed ? stamp(c.signed.ts) : '', c.signed ? c.signed.name : '']); }); }
var _rfc2 = recordFromCase;
recordFromCase = function (c) {
  var r = _rfc2(c), sc = SC[c.scen];
  r.lotProd = {}; r.src = sc.loc; finalLines(c).forEach(function (f) { if (f.lot) r.lotProd[f.lot] = f.p; });
  r.tabs = [{ n: 'tabRecv', head: RECV_H.concat(EXTRA_H), rows: recvRowsFor(c) }];
  return r;
};
S.hist.forEach(function (h) {
  if (h.tabs) return;
  var prods = h.products.split(/,\s*/), lots = Object.keys(h.lineQty || {}), src = h.id === 'TR-2026-0401' ? SC.s3.loc : { name: h.supplier, phone: '', street: '', city: '', state: '', zip: '', country: 'USA' };
  h.src = src; h.lotProd = {};
  var rows = lots.map(function (lot, i) { var p = prods[i] || prods[0]; h.lotProd[lot] = p; return [lot, h.lineQty[lot], 'CS'].concat(prodCols(p), locCols(src), locCols(OURLOC), [mdy(ymd(h.created))], locCols(src), ['', '', '', '', '']).concat([h.id, 'Reviewed and signed', h.owner, stamp(h.created), stamp(h.completed), h.signer]); });
  h.tabs = [{ n: 'tabRecv', head: RECV_H.concat(EXTRA_H), rows: rows }];
});
function tabsOf(rec) {
  var tabs = (rec.tabs || []).slice();
  if (rec.type === 'recv') {
    var rows = [];
    Object.keys(rec.lotProd || {}).forEach(function (lot) { (S.ship[lot] || []).forEach(function (o) { rows.push([lot, o.q, 'CS'].concat(prodCols(rec.lotProd[lot]), locCols(o.loc), locCols(OURLOC), [mdy(o.d)], locCols(rec.src), ['', 'Invoice', o.inv, '', ''])); }); });
    tabs.push({ n: 'tabShip', head: SHIP_H, rows: rows, empty: 'noShipYet' });
  }
  return tabs;
}
S.recTab = {};
function recSheet(t, tp, rec, key) {
  if (!rec) return '';
  var tabs = tabsOf(rec), i = Math.min(S.recTab[key] || 0, tabs.length - 1), tb = tabs[i];
  var H = ['<div style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;align-items:center;font-size:18px;font-weight:700">' + esc(t.recSheetT) + q(tp.recSheet) + '</div><div style="font-size:14px;color:#4A535C">' + esc(t.recSheetSub) + '</div>'];
  H.push('<div style="display:flex;gap:8px;flex-wrap:wrap">' + tabs.map(function (x, j) { return '<button type="button" class="tab ' + (j === i ? 'on' : '') + '" ' + A(function () { S.recTab[key] = j; render0(); }) + '>' + esc(t[x.n] + ' (' + x.rows.length + ')') + '</button>'; }).join('') + '</div>');
  if (!tb.rows.length) H.push('<div style="color:#6B737B;font-size:15px;padding:8px 0">' + esc(t[tb.empty] || t.noRecords) + '</div>');
  else {
    var cols = 'repeat(' + tb.head.length + ', minmax(130px, 1fr))';
    H.push('<div class="xsheet" style="overflow:auto;max-height:340px;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:' + (tb.head.length * 140) + 'px">' + grid(cols, tb.head, tb.rows.map(function (r) { return { c: r.map(function (x) { return { t: x }; }) }; }), 'padding:8px 10px;font-size:12.5px') + '</div></div>');
  }
  H.push('<div style="font-size:13px;color:#5B636B">' + esc(fmt(t.rowsN, { n: tb.rows.length, c: tb.head.length })) + '</div>');
  H.push('<div style="display:flex;gap:12px;flex-wrap:wrap">' + copyBtn(t, tp, toCsv([tb.head].concat(tb.rows)), key + '-t' + i).replace(esc(t.copy), esc(t.copyTab)) + copyBtn(t, tp, tabs.map(function (x) { return '# ' + T[x.n][0] + '\n' + toCsv([x.head].concat(x.rows)); }).join('\n\n'), key + '-all').replace(esc(t.copy), esc(t.copyAllTabs)) + '</div></div>');
  return H.join('');
}
function histView(t, tp) {
  var lotq = (S.histLot || '').toUpperCase();
  var list = S.hist.filter(function (h) { return (!S.histDate || ymd(h.created) === S.histDate || ymd(h.completed) === S.histDate) && (!lotq || (h.lots || '').toUpperCase().indexOf(lotq) >= 0); });
  var tyName = function (h) { return h.type === 'recall' ? t.tyRecall : (h.type === 'fda' ? t.tyFda : (h.type === 'ship' ? t.tyShip : t.tyRecv)); };
  var tyCls = function (h) { return h.type === 'recall' ? 'miss' : (h.type === 'fda' ? 'upd' : (h.type === 'ship' ? 'pend' : 'ok')); };
  var allRecv = []; S.hist.forEach(function (h) { if (h.type === 'recv') (h.tabs[0].rows || []).forEach(function (r) { allRecv.push(r); }); });
  var H = ['<main class="wrap" style="padding:28px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div><h1 style="margin:0 0 6px;font-size:32px;display:flex;align-items:center">' + esc(t.navHist) + q(tp.navHist) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.histSub) + '</p></div>');
  H.push('<div class="card" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(t.pickDate) + '<input id="histDate" type="date" class="inp" style="width:auto" value="' + esc(S.histDate) + '"></label>' + q(tp.histDate) + '<label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(t.histLot) + '<input id="histLot" class="inp" style="width:220px;font-family:\'Courier New\',monospace" placeholder="' + LOT + '" value="' + esc(S.histLot) + '"></label>' + q(tp.histLot) + '<span style="display:inline-flex;align-items:center"><button type="button" class="btn ghost sm" ' + (S.histDate || S.histLot ? '' : 'disabled') + ' ' + A(function () { set({ histDate: '', histLot: '', histOpen: null }); }) + '>' + esc(t.showAll) + '</button>' + q(tp.showAll) + '</span><span style="color:#5B636B;font-size:15px">' + list.length + ' / ' + S.hist.length + '</span><span style="flex:1"></span><span style="display:inline-flex;align-items:center">' + copyBtn(t, tp, toCsv([RECV_H.concat(EXTRA_H)].concat(allRecv)), 'all-recv').replace(esc(t.copy), esc(t.exportAll)).replace(esc(tp.download), esc(tp.exportAll)) + '</span></div>');
  var open = S.hist.filter(function (h) { return h.id === S.histOpen; })[0];
  if (open) {
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:16px;border-width:2px;border-color:#1F6F5C"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2 style="margin:0;font-size:22px;display:flex;align-items:center;gap:10px">' + esc(open.id) + '<span class="chip ' + tyCls(open) + '">' + esc(tyName(open)) + '</span></h2><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: null }); }) + '>' + esc(t.close) + '</button></div>');
    H.push('<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 24px;font-size:15px">' + [[t.colSummary, open.supplier + ' · ' + open.products], [t.histLot, open.lots || ''], [t.colOwner, open.owner], [t.colCreated, stamp(open.created)], [t.colCompleted, stamp(open.completed)], [t.colSigner, open.signer]].map(function (x) { return '<div><div style="font-size:13px;color:#5B636B">' + esc(x[0]) + '</div><div style="font-weight:600">' + esc(x[1]) + '</div></div>'; }).join('') + '</div>');
    H.push(recSheet(t, tp, open, 'h-' + open.id));
    H.push('<div><div style="font-size:13px;color:#5B636B;margin-bottom:6px">' + esc(t.sigOnFile) + '</div>' + sigBlock(t, open) + '</div></section>');
  }
  H.push('<section class="card" style="padding:0;overflow-x:auto"><div style="min-width:980px">');
  var cols = 'grid-template-columns:1.1fr .9fr 1.8fr 1.2fr 1.1fr 1.1fr 1fr 1.3fr';
  H.push('<div class="crow head" style="' + cols + '">' + [[t.colCase, tp.caseNo], [t.typeL, tp.type], [t.colSummary, ''], [t.histLot, ''], [t.colCreated, tp.created], [t.colCompleted, tp.completed], [t.colSigner, tp.signer], ['', '']].map(function (h) { return '<span style="display:flex;align-items:center">' + esc(h[0]) + (h[1] ? q(h[1], 'dn') : '') + '</span>'; }).join('') + '</div>');
  if (!list.length) H.push('<div style="padding:24px;color:#6B737B;font-size:16px">' + esc(t.noRecords) + '</div>');
  list.forEach(function (h) {
    var firstLot = (h.lots || '').split(/,\s*/)[0];
    H.push('<div class="crow ' + (h.id === S.histOpen ? 'sel' : '') + '" style="' + cols + '"><strong>' + esc(h.id) + '</strong><span><span class="chip ' + tyCls(h) + '">' + esc(tyName(h)) + '</span></span><span style="font-size:14px">' + esc(h.supplier + ' · ' + h.products) + '</span><span style="font-size:13px;font-family:\'Courier New\',monospace">' + esc(h.lots || '') + '</span><span style="font-size:14px">' + stamp(h.created) + '</span><span style="font-size:14px">' + stamp(h.completed) + '</span><span>' + esc(h.signer) + '</span><span style="display:flex;align-items:center;gap:6px;flex-wrap:wrap"><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: h.id }); }) + '>' + esc(t.viewBtn) + '</button>' + (firstLot ? '<button type="button" class="btn ghost sm" ' + A(function () { set({ view: 'trace', lotQ: firstLot, lotShown: firstLot }); }) + '>' + esc(t.traceBtn) + '</button>' : '') + '</span></div>');
  });
  H.push('</div></section></main>');
  return H.join('');
}
// no story bar: events advance in the background; a small notice appears for a few seconds
S.auto = true; S.toast = null;
function playNext() {
  var e = EVENTS[S.ev]; if (!e || !e.ok()) return;
  e.run(Math.max(e.ts, S.clock + 60000)); S.lastEv = S.ev; S.ev++;
  var id = Date.now(); S.toast = { i: S.lastEv, id: id };
  render0();
  setTimeout(function () { if (S.toast && S.toast.id === id) { S.toast = null; var el = document.getElementById('toast'); if (el) el.remove(); } }, 6500);
}
function storyBar(t, tp) {
  if (!S.toast) return '<div></div>';
  var e = EVENTS[S.toast.i];
  return '<div><div id="toast" role="status" style="position:fixed;right:20px;bottom:20px;z-index:80;max-width:380px;background:#1B2128;color:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:10px"><div style="font-size:12px;color:#9FE3C6;font-weight:700;text-transform:uppercase;letter-spacing:.05em">' + esc(t.newL) + '</div><div style="font-size:15px">' + esc(t[e.k]) + '</div><div><button type="button" class="btn sm" style="background:#fff;color:#1B2128;border-color:#fff;min-height:34px" ' + A(function () { S.toast = null; e.go(); }) + '>' + esc(t.goThere) + '</button></div></div></div>';
}


// ---- v9: keep "?" only for document names and technical terms ----
var TIP_KEEP = ['k_inv', 'k_pk', 'k_bol', 'k_lbl', 'k_csv', 'lot', 'source', 'po', 'unit', 'sortable', 'fdaFmt', 'fda', 'audit', 'inc'];
var TIP_OK = {}; TIP_KEEP.forEach(function (k) { (TIP[k] || []).forEach(function (s) { TIP_OK[s] = 1; }); });
function q(tip, cls) { if (!TIP_OK[tip]) return ''; return '<span class="qw ' + (cls || '') + '"><button type="button" class="q" aria-label="?">?</button><span class="tip" role="tooltip">' + esc(tip) + '</span></span>'; }

// ---- v10: shipments come from uploaded outbound documents, then link to the receiving record ----
add({
  ev3: ['11/12–11/13 · Orders delivered: 3 delivery invoices to record', '11/12–11/13 · 訂單已出貨：有 3 張出貨發票要登錄', '11/12–11/13 · Pedidos entregados: 3 facturas de entrega por registrar'],
  nd4: ['First record the shipments and link them to the receiving record.', '請先登錄出貨並連結到收貨紀錄。', 'Primero registra los envíos y vincúlalos al registro de recepción.'],
  tyShip: ['Shipping', '出貨', 'Envío'],
  shipL: ['Record shipments', '登錄出貨', 'Registrar envíos'],
  shipSub: ['Upload the delivery invoices. TraceReady reads customer, date, product, lot and quantity, matches each lot to its receiving record, and a person confirms before anything is linked.', '上傳出貨發票。TraceReady 讀取客戶、日期、品項、批號與數量，把每個批號對到它的收貨紀錄，由人確認後才連結。', 'Sube las facturas de entrega. TraceReady lee cliente, fecha, producto, lote y cantidad, vincula cada lote con su recepción y una persona confirma.'],
  outDocs: ['Delivery invoices (11/12–11/13)', '出貨發票（11/12–11/13）', 'Facturas de entrega (11/12–11/13)'],
  k_dinv: ['Delivery invoice', '出貨發票', 'Factura de entrega'],
  aiShip: ['AI read the delivery invoices', 'AI 讀取了出貨發票', 'La IA leyó las facturas de entrega'],
  matchRec: ['Matched to', '對應收貨紀錄', 'Vinculado a'],
  balL: ['Lot balance', '批號對帳', 'Balance por lote'],
  balRow: ['Received {r} · Shipped {s} · On hand {h}', '進貨 {r} · 出貨 {s} · 庫存 {h}', 'Recibido {r} · Enviado {s} · En almacén {h}'],
  balOk: ['Balances', '數量對得上', 'Cuadra'],
  linkBtn: ['Confirm and link to TR-2026-0420', '確認並連結到 TR-2026-0420', 'Confirmar y vincular a TR-2026-0420'],
  linked: ['Shipments confirmed and linked to TR-2026-0420. They now appear in its Shipping tab.', '出貨已確認並連結到 TR-2026-0420，已出現在它的出貨分頁。', 'Envíos confirmados y vinculados a TR-2026-0420. Ya aparecen en su pestaña de envíos.'],
  rShipUp: ['{n} delivery invoices to upload and link', '{n} 張出貨發票待上傳與連結', '{n} facturas de entrega por subir y vincular'],
  rShipRev: ['Shipments read by AI: confirm and link', 'AI 已讀取出貨：待確認與連結', 'Envíos leídos por la IA: confirmar y vincular'],
  sl_up: ['Uploaded {n} delivery invoices', '上傳 {n} 張出貨發票', 'Subió {n} facturas'],
  sl_link: ['Confirmed {n} shipment lines and linked them to TR-2026-0420', '確認 {n} 筆出貨並連結到 TR-2026-0420', 'Confirmó {n} líneas y las vinculó a TR-2026-0420'],
  sl_new: ['Delivery invoices ready to record', '出貨發票待登錄', 'Facturas listas para registrar']
});
addTip({ k_dinv: ['Our invoice to the customer for a delivery. It lists what we shipped, how many, and the lot code.', '我們開給客戶的出貨發票，列出送了什麼、幾箱，以及批號。', 'Nuestra factura al cliente por una entrega: qué se envió, cuántas cajas y el lote.'] });
TIP_KEEP.push('k_dinv'); (TIP.k_dinv).forEach(function (s) { TIP_OK[s] = 1; });
var OUT = [
  { id: 'o1', inv: 'GVP-30511', c: CUST[0], d: '2026-11-12', lines: [['English cucumbers', 'RC-ENG-1109-02', 15], ['Slicer cucumbers', LOT, 20]] },
  { id: 'o2', inv: 'GVP-30514', c: CUST[1], d: '2026-11-12', lines: [['English cucumbers', 'RC-ENG-1109-02', 15], ['Slicer cucumbers', LOT, 16]] },
  { id: 'o3', inv: 'GVP-30520', c: CUST[2], d: '2026-11-13', lines: [['Slicer cucumbers', LOT, 12]] }
];
OUT.forEach(function (o) { o.name = 'DeliveryInvoice_' + o.inv + '_' + o.c.c.split(' ')[0] + '.pdf'; });
S.shipCase = null;
EVENTS[2].run = function (ts) { S.clock = ts; S.shipCase = { id: 'SH-2026-0131', created: ts, up: {}, stage: 'upload', unread: true, lastUpdate: ts, log: [{ ts: ts, who: 'TraceReady', k: 'sl_new' }] }; };
EVENTS[2].go = function () { S.shipCase.unread = false; set({ view: 'ship' }); };
EVENTS[3].ok = function () { return S.shipped; };
EVENTS[3].nd = 'nd4';
setInterval(function () {
  var sc = S.shipCase, ch = false; if (!sc) return;
  for (var k in sc.up) { if (sc.up[k] < 100) { sc.up[k] = Math.min(100, sc.up[k] + 10); ch = true; } }
  if (ch && S.view === 'ship') render();
}, 110);
var _incRow = incRow;
incRow = function (rows, t, tp) {
  var sc = S.shipCase;
  if (sc && sc.stage !== 'done') {
    var all = OUT.every(function (o) { return sc.up[o.id] >= 100; });
    rows.push({ id: sc.id, created: sc.created, owner: 'Ana Ruiz', st: sc.unread ? 'update' : 'pending', last: sc.lastUpdate, sum: t.tyShip + ' · Rio Claro cucumbers', why: [all ? t.rShipRev : fmt(t.rShipUp, { n: OUT.length })], open: function () { sc.unread = false; set({ view: 'ship' }); } });
  }
  _incRow(rows, t, tp);
};
function shipView(t, tp) {
  var sc = S.shipCase;
  if (!sc) return '<main class="wrap" style="padding:28px 24px"><div class="card">' + esc(t.noOpen) + '</div></main>';
  var all = OUT.every(function (o) { return sc.up[o.id] >= 100; }), H = ['<main class="wrap" style="padding:24px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div style="display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap"><div style="padding-top:4px"><button type="button" class="btn ghost sm" ' + A(function () { set({ view: 'cases' }); }) + '>← ' + esc(t.navCases) + '</button></div><div style="flex:1;min-width:280px"><div class="lbl">' + esc(sc.id + ' · ' + t.ownerL + ': Ana Ruiz') + '</div><h1 style="margin:6px 0;font-size:32px;line-height:1.2">' + esc(t.shipL) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.shipSub) + '</p></div><div style="padding-top:4px">' + chipStatus(sc.stage === 'done' ? 'done' : (sc.unread ? 'update' : 'pending'), t) + '</div></div>');
  H.push('<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start"><div style="flex:999 1 620px;min-width:0;display:flex;flex-direction:column;gap:16px">');
  // upload
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2 style="margin:0;font-size:19px">' + esc(t.outDocs) + '</h2><button type="button" class="btn ghost sm" ' + (OUT.every(function (o) { return sc.up[o.id] !== undefined; }) ? 'disabled' : '') + ' ' + A(function () { var n = 0; OUT.forEach(function (o) { if (sc.up[o.id] === undefined) { sc.up[o.id] = 0 - n * 35; n++; } }); render0(); }) + '>' + esc(t.uploadAll) + '</button></div>');
  OUT.forEach(function (o) {
    var p = sc.up[o.id], started = p !== undefined, done = started && p >= 100, w = started ? Math.max(0, Math.min(100, p)) : 0;
    H.push('<div class="frow"><span class="ficon">PDF</span><div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:6px"><div style="font-weight:600;font-size:15px;word-break:break-all">' + esc(o.name) + '</div><div style="font-size:14px;color:#5B636B;display:flex;align-items:center">' + esc(t.k_dinv) + q(tp.k_dinv) + '</div>' + (started ? '<div class="bar"><span style="width:' + w + '%"></span></div>' : '') + '</div><button type="button" class="btn sm ' + (done ? 'ghost' : '') + '" ' + (started ? 'disabled' : '') + ' ' + A(function () { sc.up[o.id] = 0; render0(); }) + '>' + esc(done ? t.uploaded : (started ? t.uploading : t.upload)) + '</button></div>');
  });
  H.push('</section>');
  if (all) {
    if (!sc.logUp) { sc.logUp = true; sc.log.push({ ts: now(), who: 'Ana Ruiz', k: 'sl_up', o: { n: OUT.length } }); }
    var rows = []; OUT.forEach(function (o) { o.lines.forEach(function (l) { rows.push({ c: [o.c.c, o.inv, o.d, l[0], l[1], l[2] + ' CS', '✓ TR-2026-0420'].map(function (x) { return { t: x }; }) }); }); });
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:18px;color:#175CD3"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6z" fill="#175CD3"/></svg>' + esc(t.aiShip) + '</div>');
    H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:820px">' + grid('1.4fr .9fr .9fr 1.3fr 1.3fr .6fr 1.1fr', [t.colCust, t.colRef, t.colDate, t.productL, t.lotL, t.qtyL, t.matchRec], rows, 'padding:10px 12px;font-size:14px') + '</div></div>');
    // balance
    var bal = [['RC-ENG-1109-02', 'English cucumbers', recvOf('RC-ENG-1109-02')], [LOT, 'Slicer cucumbers', recvOf(LOT)]].map(function (b) { var s = 0; OUT.forEach(function (o) { o.lines.forEach(function (l) { if (l[1] === b[0]) s += l[2]; }); }); return { c: [b[0], b[1], fmt(t.balRow, { r: b[2], s: s, h: b[2] - s })].map(function (x) { return { t: x }; }).concat([{ html: '<span class="chip ok">✓ ' + esc(t.balOk) + '</span>' }]) }; });
    H.push('<div style="font-size:16px;font-weight:700;margin-top:4px">' + esc(t.balL) + '</div><div style="border:1px solid #E1E4DF;border-radius:10px;overflow-x:auto"><div style="min-width:640px">' + grid('1.2fr 1.2fr 2fr .8fr', [t.lotL, t.productL, '', ''], bal, 'padding:10px 12px;font-size:14px;align-items:center') + '</div></div>');
    if (sc.stage !== 'done') H.push('<div><button type="button" class="btn" ' + A(function () {
      var ts = now(); sc.stage = 'done'; sc.done = ts; S.shipped = true;
      S.ship[LOT] = OUT.map(function (o) { return { d: o.d, c: o.c.c, inv: o.inv, q: o.lines.filter(function (l) { return l[1] === LOT; })[0][2], loc: o.c.loc }; });
      S.ship['RC-ENG-1109-02'] = OUT.filter(function (o) { return o.lines.some(function (l) { return l[1] === 'RC-ENG-1109-02'; }); }).map(function (o) { return { d: o.d, c: o.c.c, inv: o.inv, q: o.lines.filter(function (l) { return l[1] === 'RC-ENG-1109-02'; })[0][2], loc: o.c.loc }; });
      var n = rows.length; sc.log.push({ ts: ts, who: 'Ana Ruiz', k: 'sl_link', o: { n: n } });
      var shRows = []; OUT.forEach(function (o) { o.lines.forEach(function (l) { shRows.push([l[1], l[2], 'CS'].concat(prodCols(l[0]), locCols(o.c.loc), locCols(OURLOC), [mdy(o.d)], locCols(SC.s2.loc), ['', 'Invoice', o.inv, '', ''])); }); });
      var rec = mainRec(); if (rec) { rec.recvDone = rec.recvDone || rec.completed; rec.ship = { id: sc.id, ts: ts, owner: 'Ana Ruiz', by: 'Ana Ruiz' }; rec.completed = ts; }
      render0();
    }) + '>' + esc(t.linkBtn) + '</button></div>');
    else H.push('<div><span class="chip ok" style="white-space:normal">✓ ' + esc(t.linked) + '</span></div>');
    H.push('</section>');
  }
  H.push('</div><aside class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:18px">' + esc(t.audit) + '</h2>' + q(tp.audit, 'rt') + '</div><ol class="tl">');
  sc.log.forEach(function (a) { H.push('<li><span class="tl-t">' + esc(stamp(a.ts).slice(5)) + ' · ' + esc(a.who) + '</span>' + esc(fmt(t[a.k], a.o || {})) + '</li>'); });
  H.push('</ol></aside></div></main>');
  return H.join('');
}


// ---- v10b: FDA spreadsheet built from the same records as the receiving case (both cucumber lots) ----
add({ matchLots: ['Matching lots: fresh cucumbers from Rio Claro Growers received 11/01–11/15', '符合的批號：11/01–11/15 向 Rio Claro Growers 購入的新鮮小黃瓜', 'Lotes que coinciden: pepinos frescos de Rio Claro Growers recibidos 11/01–11/15'] });
function mainRec() { var c = mainCase(); return c ? S.hist.filter(function (h) { return h.id === c.id && h.type === 'recv'; })[0] : null; }
function fdaLots() { var r = mainRec(); return r ? Object.keys(r.lotProd) : [LOT]; }
function fdaRows() {
  var r = mainRec(); if (!r) return { rr: [], sr: [] };
  var tabs = tabsOf(r);
  return { rr: tabs[0].rows.map(function (x) { return x.slice(0, RECV_H.length); }), sr: tabs[1].rows };
}


// ---- v11: incoming mail is auto-imported from the connected inbox ----
add({
  autoIn: ['Auto-imported from the connected inbox', '已從連結的信箱自動匯入', 'Importado automáticamente del buzón conectado'],
  ackMail: ['Hello Maria,\nWe received your recall report for lot RC-SLC-1109-07, including the response sheet, photos and signed destruction forms. Every case is accounted for. We have added your results to our report to the FDA. Thank you for acting so quickly.\nL. Moreno, Food Safety, Rio Claro Growers', 'Maria 您好：\n已收到批號 RC-SLC-1109-07 的召回回報，包括回覆總表、照片和簽名銷毀單。所有箱數都有下落，我們已把您的結果併入給 FDA 的報告。感謝您迅速處理。\nL. Moreno，食品安全部，Rio Claro Growers', 'Hola Maria:\nRecibimos su informe de retiro del lote RC-SLC-1109-07, con la hoja de respuestas, fotos y formularios firmados. Todas las cajas están localizadas. Incluimos sus resultados en nuestro informe a la FDA. Gracias por actuar tan rápido.\nL. Moreno, Inocuidad, Rio Claro Growers']
});
function inMail(from, ts, body, extra, tint) {
  var li = LANGS.indexOf(S.lang);
  var tag = '<div style="margin-bottom:6px"><span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#175CD3;background:#EFF4FF;border-radius:999px;padding:3px 10px;white-space:nowrap"><svg width="13" height="13" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="3" width="13" height="10" rx="1.5" fill="none" stroke="#175CD3" stroke-width="1.4"/><path d="M2 4l6 5 6-5" fill="none" stroke="#175CD3" stroke-width="1.4"/></svg>' + esc(T.autoIn[li]) + '</span></div>';
  return '<div class="mail" style="' + (tint || '') + '">' + tag + '<div style="font-size:13px;color:#5B636B;margin-bottom:6px">' + esc(from) + (ts ? ' · ' + stamp(ts) : '') + '</div>' + esc(body) + (extra || '') + '</div>';
}


// ---- v12: every count follows the confirmed receiving quantity ----
function recvOf(lot) { var r = mainRec(); return r && r.lineQty[lot] != null ? r.lineQty[lot] : (lot === LOT ? 48 : 30); }
function shippedOf(lot) { return (S.ship[lot] || []).reduce(function (n, o) { return n + o.q; }, 0); }
function onHandSlc() { return Math.max(0, recvOf(LOT) - shippedOf(LOT)); }
function incCounts() {
  var R = S.inc.recall, d = 0, s = 0, n = 0, h = R && R.flagged ? onHandSlc() : 0;
  CUST.forEach(function (cu) { var r = R.rows[cu.c]; if (r.st === 'confirmed') { d += cu.destroyed; s += cu.sold; n++; } });
  return { d: d, s: s, h: h, a: d + s + h, n: n, t: recvOf(LOT) };
}
add({
  accInc: ['{a} of {t} CS accounted for · destroyed {d} · sold {s} · held in our warehouse {h}', '{t} 箱中 {a} 箱有下落 · 銷毀 {d} · 已售出 {s} · 本倉封存 {h}', '{a} de {t} CS localizadas · destruidas {d} · vendidas {s} · retenidas {h}'],
  flagged: ['Lot blocked: nobody can receive, pick or ship it. On hand in our warehouse: {h} CS, now held.', '批號已鎖定：任何人都不能再收貨、撿貨或出貨。本倉庫存 {h} 箱，已一併封存。', 'Lote bloqueado: nadie puede recibirlo, prepararlo ni enviarlo. En almacén: {h} CS, ahora retenidas.'],
  repMail: ['Recall report for lot RC-SLC-1109-07. All 3 customers were notified on {d}. {a} of {t} CS accounted for: {x} destroyed, {s} sold to consumers before the notice, {h} held in our warehouse. Photos, signed destruction forms, the response sheet and the call log are attached.', '批號 RC-SLC-1109-07 召回回報：{d} 已通知全部 3 家客戶。{t} 箱中 {a} 箱有下落：銷毀 {x} 箱、通知前已售出 {s} 箱、本倉封存 {h} 箱。附上照片、簽名銷毀單、回覆總表與通話紀錄。', 'Informe de retiro del lote RC-SLC-1109-07. Se avisó a los 3 clientes el {d}. {a} de {t} CS localizadas: {x} destruidas, {s} vendidas antes del aviso, {h} retenidas en almacén. Se adjuntan fotos, formularios, hoja de respuestas y registro de llamadas.']
});


// ---- v13: shipping merges into the receiving record; History shows flow + per-tab owner/signer ----
add({
  flowL: ['Product flow', '商品流向', 'Flujo del producto'],
  confirmedBy: ['Confirmed by', '確認人', 'Confirmado por'],
  recvDoneL: ['Receiving completed', '收貨完成', 'Recepción completada'],
  shipDoneL: ['Shipments confirmed', '出貨確認', 'Envíos confirmados'],
  shipConfNote: ['Shipments were confirmed in case {id}; no drawn signature is required for this step.', '出貨在案件 {id} 中確認，這一步不需要手寫簽名。', 'Los envíos se confirmaron en el caso {id}; este paso no requiere firma dibujada.']
});
function typeChips(t, h) {
  var a = [[h.type === 'recall' ? t.tyRecall : (h.type === 'fda' ? t.tyFda : t.tyRecv), h.type === 'recall' ? 'miss' : (h.type === 'fda' ? 'upd' : 'ok')]];
  if (h.ship) a.push([t.tyShip, 'pend']);
  return '<span style="display:flex;gap:4px;flex-wrap:wrap">' + a.map(function (x) { return '<span class="chip ' + x[1] + '">' + esc(x[0]) + '</span>'; }).join('') + '</span>';
}
add({
  histSup: ['Supplier', '供應商', 'Proveedor'],
  histProd: ['Product', '產品', 'Producto'],
  histAll: ['All', '全部', 'Todos'],
  noMatch: ['No records match these filters.', '沒有符合這些篩選條件的紀錄。', 'Ningún registro coincide con estos filtros.']
});
// History filters: one clean supplier name, product names matched to the product list, and the record's types
function histSupOf(h) { return (h.supplier || '').replace(/,?\s+(LLC|Inc\.?|Corp\.?)$/i, '').trim(); }
function canonProd(n) {
  var low = (n || '').toLowerCase(), words = function (k) { return k.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2; }); };
  var hit = Object.keys(DESC).filter(function (k) { return words(k).every(function (w) { return low.indexOf(w.replace(/s$/, '')) >= 0; }); })[0];
  return hit || (n || '').trim();
}
function histProdsOf(h) {
  var out = [];
  (h.tabs || []).forEach(function (tb) { if (tb.n === 'tabRecv' || tb.n === 'tabShip') (tb.rows || []).forEach(function (r) { if (r[3]) out.push(canonProd(r[3])); }); });
  if (!out.length) (h.products || '').split(/,\s*/).forEach(function (x) { if (x) out.push(canonProd(x)); });
  return out.filter(function (x, i) { return out.indexOf(x) === i; });
}
function histTypesOf(h) { var a = [h.type]; if (h.ship) a.push('ship'); return a; }
function histSelect(id, label, cur, opts, t) {
  return '<label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(label) + '<select id="' + id + '" class="inp" style="width:auto;max-width:220px">' +
    '<option value="">' + esc(t.histAll) + '</option>' + opts.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (o[0] === cur ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></label>';
}
root.addEventListener('change', function (e) {
  var id = e.target.id, k = { histSupSel: 'histSup', histProdSel: 'histProd', histTypeSel: 'histType' }[id];
  if (k) { var o = { histOpen: null }; o[k] = e.target.value; set(o); }
});
function signerOf(h) { return h.ship && h.ship.by !== h.signer ? h.signer + ' · ' + h.ship.by : h.signer; }
function histView(t, tp) {
  var lotq = (S.histLot || '').toUpperCase();
  var list = S.hist.filter(function (h) { return (!S.histDate || ymd(h.created) === S.histDate || ymd(h.completed) === S.histDate || (h.recvDone && ymd(h.recvDone) === S.histDate)) && (!lotq || (h.lots || '').toUpperCase().indexOf(lotq) >= 0)
    && (!S.histSup || histSupOf(h) === S.histSup) && (!S.histProd || histProdsOf(h).indexOf(S.histProd) >= 0) && (!S.histType || histTypesOf(h).indexOf(S.histType) >= 0); });
  var allRecv = []; S.hist.forEach(function (h) { if (h.type === 'recv') (h.tabs[0].rows || []).forEach(function (r) { allRecv.push(r); }); });
  var uniq = function (f) { var a = []; S.hist.forEach(function (h) { [].concat(f(h)).forEach(function (x) { if (x && a.indexOf(x) < 0) a.push(x); }); }); return a.sort().map(function (x) { return [x, x]; }); };
  var typeOpts = [['recv', t.tyRecv], ['ship', t.tyShip], ['fda', t.tyFda], ['recall', t.tyRecall]];
  var anyF = S.histDate || S.histLot || S.histSup || S.histProd || S.histType;
  var filt = histSelect('histSupSel', t.histSup, S.histSup || '', uniq(histSupOf), t) + histSelect('histProdSel', t.histProd, S.histProd || '', uniq(histProdsOf), t) + histSelect('histTypeSel', t.typeL, S.histType || '', typeOpts, t);
  var H = ['<main class="wrap" style="padding:28px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div><h1 style="margin:0 0 6px;font-size:32px;display:flex;align-items:center">' + esc(t.navHist) + q(tp.navHist) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.histSub) + '</p></div>');
  H.push('<div class="card" style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(t.pickDate) + '<input id="histDate" type="date" class="inp" style="width:auto" value="' + esc(S.histDate) + '"></label><label style="display:flex;align-items:center;gap:10px;font-size:16px;font-weight:600">' + esc(t.histLot) + '<input id="histLot" class="inp" style="width:220px;font-family:\'Courier New\',monospace" placeholder="' + LOT + '" value="' + esc(S.histLot) + '"></label>' + filt + '<button type="button" class="btn ghost sm" ' + (anyF ? '' : 'disabled') + ' ' + A(function () { set({ histDate: '', histLot: '', histSup: '', histProd: '', histType: '', histOpen: null }); }) + '>' + esc(t.showAll) + '</button><span style="color:#5B636B;font-size:15px">' + list.length + ' / ' + S.hist.length + '</span><span style="flex:1"></span>' + copyBtn(t, tp, toCsv([RECV_H.concat(EXTRA_H)].concat(allRecv)), 'all-recv').replace(esc(t.copy), esc(t.exportAll)) + '</div>');
  var open = S.hist.filter(function (h) { return h.id === S.histOpen; })[0];
  if (open) {
    var key = 'h-' + open.id, tabs = tabsOf(open), ti = Math.min(S.recTab[key] || 0, tabs.length - 1), onShip = tabs[ti] && tabs[ti].n === 'tabShip' && open.ship;
    H.push('<section class="card" style="display:flex;flex-direction:column;gap:18px;border-width:2px;border-color:#1F6F5C"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><h2 style="margin:0;font-size:22px;display:flex;align-items:center;gap:10px;flex-wrap:wrap">' + esc(open.id) + typeChips(t, open) + '</h2><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: null }); }) + '>' + esc(t.close) + '</button></div>');
    // product flow for every lot in the record
    var lots = (open.lots || '').split(/,\s*/).filter(Boolean);
    H.push('<div style="display:flex;flex-direction:column;gap:10px"><div style="font-size:18px;font-weight:700">' + esc(t.flowL) + '</div>' + lots.map(function (lot) { return '<div style="display:flex;flex-direction:column;gap:10px;padding:12px;border:1px solid #E1E4DF;border-radius:10px">' + traceBlock(t, lot) + '</div>'; }).join('') + '</div>');
    // per-tab owner / signer
    var meta = onShip
      ? [[t.colSummary, open.supplier + ' · ' + open.products], [t.colOwner, open.ship.owner], [t.confirmedBy, open.ship.by], [t.colCreated, stamp(open.created)], [t.shipDoneL, stamp(open.ship.ts)], [t.colCase, open.ship.id]]
      : [[t.colSummary, open.supplier + ' · ' + open.products], [t.colOwner, open.owner], [t.colSigner, open.signer], [t.colCreated, stamp(open.created)], [open.ship ? t.recvDoneL : t.colCompleted, stamp(open.recvDone || open.completed)], [t.histLot, open.lots || '']];
    H.push(recSheet(t, tp, open, key));
    H.push('<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 24px;font-size:15px;padding:14px;background:#F8F9F6;border-radius:10px">' + meta.map(function (x) { return '<div><div style="font-size:13px;color:#5B636B">' + esc(x[0]) + '</div><div style="font-weight:600">' + esc(x[1]) + '</div></div>'; }).join('') + '</div>');
    H.push(onShip ? '<div><div style="font-size:13px;color:#5B636B;margin-bottom:6px">' + esc(fmt(t.shipConfNote, { id: open.ship.id })) + '</div>' + sigBlock(t, { sig: open.ship.sig, signer: open.ship.by }) + '</div>' : '<div><div style="font-size:13px;color:#5B636B;margin-bottom:6px">' + esc(t.sigOnFile) + '</div>' + sigBlock(t, open) + '</div>');
    H.push('</section>');
  }
  H.push('<section class="card" style="padding:0;overflow-x:auto"><div style="min-width:980px">');
  var cols = 'grid-template-columns:1.1fr 1.2fr 1.8fr 1.3fr 1.1fr 1.1fr 1.2fr .6fr';
  H.push('<div class="crow head" style="' + cols + '">' + [t.colCase, t.typeL, t.colSummary, t.histLot, t.colCreated, t.colCompleted, t.colSigner, ''].map(function (h) { return '<span>' + esc(h) + '</span>'; }).join('') + '</div>');
  if (!list.length) H.push('<div style="padding:24px;color:#6B737B;font-size:16px">' + esc(anyF && !S.histDate ? t.noMatch : t.noRecords) + '</div>');
  list.forEach(function (h) {
    H.push('<div class="crow ' + (h.id === S.histOpen ? 'sel' : '') + '" style="' + cols + '"><strong>' + esc(h.id) + '</strong>' + typeChips(t, h) + '<span style="font-size:14px">' + esc(h.supplier + ' · ' + h.products) + '</span><span style="font-size:13px;font-family:\'Courier New\',monospace">' + esc(h.lots || '') + '</span><span style="font-size:14px">' + stamp(h.created) + '</span><span style="font-size:14px">' + stamp(h.completed) + '</span><span>' + esc(signerOf(h)) + '</span><span><button type="button" class="btn ghost sm" ' + A(function () { set({ histOpen: h.id }); window.scrollTo(0, 0); }) + '>' + esc(t.viewBtn) + '</button></span></div>');
  });
  H.push('</div></section></main>');
  return H.join('');
}

// ---- v14: shipping = signed delivery receipts emailed back by stores; human check + signature ----
add({
  ev3: ['11/12–11/13 · Stores email back 3 signed delivery receipts', '11/12–11/13 · 三家店 email 寄回簽收的送貨單', '11/12–11/13 · Las tiendas devuelven 3 albaranes firmados por correo'],
  shipL: ['Record shipments', '登錄出貨', 'Registrar envíos'],
  shipSub: ['Each store emails back the delivery receipt it signed when the goods arrived. TraceReady imports the emails, reads customer, date, product, lot and quantity, and matches each lot to its receiving record. A person checks and signs before anything is linked.', '每家店收貨時簽收送貨單，再用 email 寄回。TraceReady 自動匯入這些信件，讀取客戶、日期、品項、批號與數量，並把每個批號對到收貨紀錄。由人核對並簽名後才連結。', 'Cada tienda devuelve por correo el albarán que firmó al recibir. TraceReady importa los correos, lee cliente, fecha, producto, lote y cantidad, y vincula cada lote con su recepción. Una persona revisa y firma antes de vincular.'],
  outDocs: ['Signed delivery receipts (from store emails)', '簽收送貨單（來自店家 email）', 'Albaranes firmados (correos de las tiendas)'],
  k_dinv: ['Signed delivery receipt', '簽收送貨單', 'Albarán firmado'],
  podMail: ['Hi, attached is the signed delivery receipt for invoice {inv}. Everything arrived in good condition.\n{who}, {c}', '您好，附上發票 {inv} 的簽收送貨單，貨品都已完好送達。\n{who}，{c}', 'Hola, adjunto el albarán firmado de la factura {inv}. Todo llegó en buen estado.\n{who}, {c}'],
  aiShip: ['AI read the signed delivery receipts', 'AI 讀取了簽收送貨單', 'La IA leyó los albaranes firmados'],
  shipSignT: ['Check and sign', '核對並簽名', 'Revisar y firmar'],
  shipConfirm: ['I checked the delivery receipts against the lots and quantities above.', '我已核對送貨單與上方的批號和數量。', 'Revisé los albaranes con los lotes y cantidades de arriba.'],
  shipSignBtn: ['Sign and link to TR-2026-0420', '簽名並連結到 TR-2026-0420', 'Firmar y vincular a TR-2026-0420'],
  linked: ['Shipments signed and linked to TR-2026-0420. They now appear in its Shipping tab.', '出貨已簽核並連結到 TR-2026-0420，已出現在它的出貨分頁。', 'Envíos firmados y vinculados a TR-2026-0420. Ya aparecen en su pestaña de envíos.'],
  rShipUp: ['{n} signed delivery receipts imported: check and sign', '已匯入 {n} 張簽收送貨單：待核對與簽名', '{n} albaranes firmados importados: revisar y firmar'],
  sl_new: ['Imported {n} signed delivery receipts from store emails', '從店家 email 匯入 {n} 張簽收送貨單', 'Importó {n} albaranes firmados de los correos'],
  sl_link: ['Signed and linked {n} shipment lines to TR-2026-0420', '簽核並把 {n} 筆出貨連結到 TR-2026-0420', 'Firmó y vinculó {n} líneas a TR-2026-0420'],
  shipConfNote: ['Shipments were checked and signed in case {id}.', '出貨已在案件 {id} 中核對並簽名。', 'Los envíos se revisaron y firmaron en el caso {id}.']
});
TIP.k_dinv = ['Our delivery invoice, signed by the store when the goods arrived. It proves who received which lot and how many cases.', '我們的出貨單據，店家收貨時簽收。它證明哪一家收到了哪一批、幾箱。', 'Nuestra factura de entrega, firmada por la tienda al recibir. Prueba quién recibió qué lote y cuántas cajas.'];
TIP.k_dinv.forEach(function (s) { TIP_OK[s] = 1; });
OUT.forEach(function (o) { o.name = 'POD_' + o.inv + '_' + o.c.c.split(' ')[0] + '_signed.pdf'; o.ts = o.d === '2026-11-12' ? at(2026, 11, 12, 15, o.id === 'o1' ? 5 : 40) : at(2026, 11, 13, 11, 20); });
function podImg(o) {
  var y = 150, rows = '';
  o.lines.forEach(function (l) { rows += '<text x="30" y="' + y + '" font-family="Arial" font-size="12" fill="#111">' + l[0] + '</text><text x="190" y="' + y + '" font-family="Courier New" font-size="12" fill="#111">' + l[1] + '</text><text x="350" y="' + y + '" font-family="Arial" font-size="12" fill="#111">' + l[2] + ' CS</text>'; y += 22; });
  return svgUri('<svg xmlns="http://www.w3.org/2000/svg" width="420" height="300" viewBox="0 0 420 300"><rect width="420" height="300" fill="#e9e6df"/><rect x="12" y="10" width="396" height="280" fill="#fff" stroke="#999"/><text x="30" y="42" font-family="Arial" font-size="16" font-weight="700" fill="#111">DELIVERY RECEIPT · ' + o.inv + '</text><text x="30" y="62" font-family="Arial" font-size="11" fill="#555">Green Valley Produce → ' + o.c.c + ' · ' + o.d + '</text><line x1="30" y1="112" x2="390" y2="112" stroke="#999"/><text x="30" y="128" font-family="Arial" font-size="11" font-weight="700" fill="#555">Product</text><text x="190" y="128" font-family="Arial" font-size="11" font-weight="700" fill="#555">Lot (TLC)</text><text x="350" y="128" font-family="Arial" font-size="11" font-weight="700" fill="#555">Qty</text>' + rows + '<text x="30" y="262" font-family="Arial" font-size="11" fill="#555">Received in good condition by</text><text x="210" y="266" font-family="Segoe Script, Bradley Hand, Brush Script MT, cursive" font-size="20" fill="#1a3a8a">' + o.c.contact + '</text><line x1="205" y1="272" x2="390" y2="272" stroke="#999"/></svg>');
}
EVENTS[2].run = function (ts) {
  S.clock = ts;
  S.shipCase = { id: 'SH-2026-0131', created: ts, up: {}, stage: 'review', unread: true, lastUpdate: ts, log: [{ ts: ts, who: 'TraceReady', k: 'sl_new', o: { n: OUT.length } }], sigName: '', sigPts: [], sigOk: false, zoom: '' };
};
var _incRow2 = incRow;
incRow = function (rows, t, tp) {
  var sc = S.shipCase;
  if (sc && sc.stage !== 'done') rows.push({ id: sc.id, created: sc.created, owner: 'Ana Ruiz', st: sc.unread ? 'update' : 'pending', last: sc.lastUpdate, sum: t.tyShip + ' · Rio Claro cucumbers', why: [fmt(t.rShipUp, { n: OUT.length })], open: function () { sc.unread = false; set({ view: 'ship' }); } });
  var sc0 = S.shipCase; S.shipCase = null; _incRow(rows, t, tp); S.shipCase = sc0;
};
function shipView(t, tp) {
  var sc = S.shipCase;
  if (!sc) return '<main class="wrap" style="padding:28px 24px"><div class="card">' + esc(t.noOpen) + '</div></main>';
  var H = ['<main class="wrap" style="padding:24px 24px 48px;display:flex;flex-direction:column;gap:20px">'];
  H.push('<div style="display:flex;align-items:flex-start;gap:16px;flex-wrap:wrap"><div style="padding-top:4px"><button type="button" class="btn ghost sm" ' + A(function () { set({ view: 'cases' }); }) + '>← ' + esc(t.navCases) + '</button></div><div style="flex:1;min-width:280px"><div class="lbl">' + esc(sc.id) + '</div><h1 style="margin:6px 0;font-size:32px;line-height:1.2">' + esc(t.shipL) + '</h1><p style="margin:0;font-size:18px;color:#4A535C">' + esc(t.shipSub) + '</p></div><div style="padding-top:4px">' + chipStatus(sc.stage === 'done' ? 'done' : (sc.unread ? 'update' : 'pending'), t) + '</div></div>');
  H.push('<div style="display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start"><div style="flex:999 1 620px;min-width:0;display:flex;flex-direction:column;gap:16px">');
  // emails
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="margin:0;font-size:19px;display:flex;align-items:center">' + esc(t.outDocs) + q(tp.k_dinv) + '</h2>');
  OUT.forEach(function (o) {
    var big = sc.zoom === o.id;
    var att = '<div style="margin-top:10px;display:flex;flex-direction:column;gap:8px;white-space:normal">' + attachChip(o.name) + '<button type="button" ' + A(function () { sc.zoom = big ? '' : o.id; render0(); }) + ' style="padding:0;border:1px solid #C9CEC9;border-radius:8px;background:#fff;cursor:zoom-in;width:' + (big ? '420px;max-width:100%' : '160px') + '"><img src="' + podImg(o) + '" alt="' + esc(o.name) + '" style="display:block;width:100%;height:auto;border-radius:8px"></button></div>';
    H.push(inMail(o.c.contact + ', ' + o.c.c + ' → Green Valley Produce', o.ts, fmt(t.podMail, { inv: o.inv, who: o.c.contact, c: o.c.c }), att, 'background:#F7FAFF;border-color:#D1E0FF'));
  });
  H.push('</section>');
  // AI table
  var rows = []; OUT.forEach(function (o) { o.lines.forEach(function (l) { rows.push({ c: [o.c.c, o.inv, o.d, l[0], l[1], l[2] + ' CS'].map(function (x) { return { t: x }; }).concat([shipKnown(l[1]) ? { t: '✓ TR-2026-0420' } : { html: '<span class="chip bad" style="white-space:normal">⚠ ' + esc(t.noRecv) + '</span>' }]) }); }); });
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:12px"><div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:18px;color:#175CD3"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1l1.6 4.4L14 7l-4.4 1.6L8 13l-1.6-4.4L2 7l4.4-1.6z" fill="#175CD3"/></svg>' + esc(t.aiShip) + '</div>');
  H.push('<div style="overflow-x:auto;border:1px solid #E1E4DF;border-radius:10px"><div style="min-width:820px">' + grid('1.4fr .9fr .9fr 1.3fr 1.3fr .6fr 1.1fr', [t.colCust, t.colRef, t.colDate, t.productL, t.lotL, t.qtyL, t.matchRec], rows, 'padding:10px 12px;font-size:14px') + '</div></div>');
  var bal = [['RC-ENG-1109-02', 'English cucumbers', recvOf('RC-ENG-1109-02')], [LOT, 'Slicer cucumbers', recvOf(LOT)]].map(function (b) { var s = 0; OUT.forEach(function (o) { o.lines.forEach(function (l) { if (l[1] === b[0]) s += l[2]; }); }); return { c: [b[0], b[1], fmt(t.balRow, { r: b[2], s: s, h: b[2] - s })].map(function (x) { return { t: x }; }).concat([{ html: s > b[2] ? '<span class="chip bad" style="white-space:normal">⚠ ' + esc(fmt(t.overShip, { n: s - b[2] })) + '</span>' : '<span class="chip ok">✓ ' + esc(t.balOk) + '</span>' }]) }; });
  H.push('<div style="font-size:16px;font-weight:700;margin-top:4px">' + esc(t.balL) + '</div><div style="border:1px solid #E1E4DF;border-radius:10px;overflow-x:auto"><div style="min-width:640px">' + grid('1.2fr 1.2fr 2fr .8fr', [t.lotL, t.productL, '', ''], bal, 'padding:10px 12px;font-size:14px;align-items:center') + '</div></div></section>');
  // sign
  H.push('<section class="card" style="display:flex;flex-direction:column;gap:14px;border-width:2px;border-color:#1B2128"><h2 style="margin:0;font-size:19px">' + esc(t.shipSignT) + '</h2>');
  if (sc.stage === 'done') H.push('<div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap"><span class="chip ok" style="white-space:normal">✓ ' + esc(t.linked) + '</span><span style="color:#5B636B">' + esc(sc.signed.name) + ' · ' + stamp(sc.signed.ts) + '</span>' + sigBlock(t, { sig: sc.signed.img, signer: sc.signed.name }) + '</div>');
  else {
    if (shipIssues().length) H.push('<div role="alert" style="font-size:15px;color:#912018;background:#FEE4E2;border-radius:10px;padding:12px 14px">' + esc(t.shipBlocked) + '</div>');
    H.push('<label style="display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600">' + esc(t.sigName) + '<input id="sigName" class="inp" value="' + esc(sc.sigName) + '"></label>');
    H.push('<div style="display:flex;flex-direction:column;gap:6px"><div style="display:flex;align-items:center;justify-content:space-between;font-size:15px;font-weight:600"><span>' + esc(t.sigDraw) + '</span><button type="button" class="btn ghost sm" ' + A(function () { sc.sigPts = []; render0(); }) + '>' + esc(t.sigClear) + '</button></div><canvas id="sigpad" width="1200" height="320" aria-label="' + esc(t.sigDraw) + '" style="width:100%;height:160px;border:2px dashed #9AA1A8;border-radius:12px;background:#FCFCFA;touch-action:none;cursor:crosshair"></canvas></div>');
    H.push('<label style="display:flex;align-items:flex-start;gap:10px;font-size:15px"><input id="sigOk" type="checkbox" style="width:20px;height:20px;margin-top:2px"' + (sc.sigOk ? ' checked' : '') + '><span>' + esc(t.shipConfirm) + '</span></label>');
    H.push('<div style="display:flex;justify-content:flex-end"><button type="button" id="signBtn" class="btn" disabled ' + A(function () {
      var cv = document.getElementById('sigpad'); if (!(sc.sigName.trim() && sc.sigPts.length && sc.sigOk) || shipIssues().length) return;
      var ts = now(); sc.signed = { name: sc.sigName.trim(), img: cv.toDataURL('image/png'), ts: ts }; sc.stage = 'done'; S.shipped = true;
      S.ship[LOT] = OUT.map(function (o) { return { d: o.d, c: o.c.c, inv: o.inv, q: o.lines.filter(function (l) { return l[1] === LOT; })[0][2], loc: o.c.loc }; });
      S.ship['RC-ENG-1109-02'] = OUT.filter(function (o) { return o.lines.some(function (l) { return l[1] === 'RC-ENG-1109-02'; }); }).map(function (o) { return { d: o.d, c: o.c.c, inv: o.inv, q: o.lines.filter(function (l) { return l[1] === 'RC-ENG-1109-02'; })[0][2], loc: o.c.loc }; });
      sc.log.push({ ts: ts, who: sc.signed.name, k: 'sl_link', o: { n: rows.length } });
      var rec = mainRec(); if (rec) { rec.recvDone = rec.recvDone || rec.completed; rec.ship = { id: sc.id, ts: ts, owner: 'Ana Ruiz', by: sc.signed.name, sig: sc.signed.img }; rec.completed = ts; }
      render0();
    }) + '>' + esc(t.shipSignBtn) + '</button></div>');
  }
  H.push('</section></div><aside class="card" style="flex:1 1 300px;display:flex;flex-direction:column;gap:14px"><div style="display:flex;align-items:center"><h2 style="margin:0;font-size:18px">' + esc(t.audit) + '</h2>' + q(tp.audit, 'rt') + '</div><ol class="tl">');
  sc.log.forEach(function (a) { H.push('<li><span class="tl-t">' + esc(stamp(a.ts).slice(5)) + ' · ' + esc(a.who) + '</span>' + esc(fmt(t[a.k], a.o || {})) + '</li>'); });
  H.push('</ol></aside></div></main>');
  return H.join('');
}
// signature pad also works on the shipping page
function sigObj() { return S.view === 'incident' && S.inc ? S.inc : (S.view === 'ship' && S.shipCase ? S.shipCase : C()); }
root.addEventListener('pointerdown', function (e) { if (e.target.id !== 'sigpad' || S.view !== 'ship') return; e.stopImmediatePropagation(); e.preventDefault(); e.target.setPointerCapture(e.pointerId); drawing = [padXY(e, e.target)]; S.shipCase.sigPts.push(drawing); drawSig(); }, true);
root.addEventListener('input', function (e) { if (e.target.id === 'sigName' && S.view === 'ship') { e.stopImmediatePropagation(); S.shipCase.sigName = e.target.value; signReady(); } }, true);
root.addEventListener('change', function (e) { if (e.target.id === 'sigOk' && S.view === 'ship') { e.stopImmediatePropagation(); S.shipCase.sigOk = e.target.checked; signReady(); } }, true);
// History: show the shipping signature on the Shipping tab
var _sigBlock = sigBlock;
// background cases stay pending with no new updates
(function () { var c2 = S.cases['TR-2026-0415']; if (c2) { var l = lotOf(c2, 'm0'); l.stage = 'waiting'; l.replies = 0; l.thread = [l.thread[0]]; c2.audit = c2.audit.filter(function (a) { return a.k !== 'a_nolot'; }); c2.unread = false; c2.lastUpdate = at(2026, 11, 7, 10, 5); } })();

// ---- v15: checks derived from the documents (evaluation revisions) ----
add({
  noRecv: ['No receiving record for this lot', '找不到這個批號的收貨紀錄', 'Sin registro de recepción para este lote'],
  overShip: ['Shipped {n} CS more than received', '出貨比進貨多 {n} 箱', 'Enviado {n} CS más de lo recibido'],
  shipBlocked: ['Some lines do not match a receiving record or ship more than was received. Ask the store to correct the receipt before signing.', '有些出貨找不到對應的收貨紀錄，或出貨量超過進貨量。請先請店家更正簽收單再簽名。', 'Algunas líneas no coinciden con una recepción o envían más de lo recibido. Pida a la tienda que corrija el albarán antes de firmar.'],
  evNoAdd: ['Numbers do not add up: {x} destroyed + {y} sold ≠ {q} received. Ask the store to correct the form.', '數字對不上：銷毀 {x} + 已售出 {y} ≠ 收到 {q}。請店家更正表單。', 'Las cifras no cuadran: {x} destruidas + {y} vendidas ≠ {q} recibidas. Pida a la tienda que corrija el formulario.'],
  lotDup: ['This lot code is already used for another product in this delivery. Ask the supplier to check it.', '這個批號已用在這批貨的另一個品項。請供應商再確認。', 'Este lote ya se usa para otro producto de esta entrega. Pida al proveedor que lo revise.'],
  lotDate: ['The date in this lot code does not match the pack date on the label. Ask the supplier to check it.', '批號裡的日期和標籤上的包裝日期不符。請供應商再確認。', 'La fecha del lote no coincide con la fecha de empaque de la etiqueta. Pida al proveedor que lo revise.']
});
// problems come from the document fields, not from flags in the data
function lotUnreadable(lot) { return !lot || /[?]/.test(lot); }
function deriveChecks() {
  Object.keys(SC).forEach(function (k) {
    (SC[k].lines || []).forEach(function (ln) { ln.missingLot = lotUnreadable(ln.lot); ln.conflict = ln.qi !== ln.qp; });
  });
}
deriveChecks();
// a lot code sent by the supplier must be new in this delivery and carry the pack date (MMDD)
function lotProblem(c, ln) {
  var lot = ln.realLot || '';
  var dup = SC[c.scen].lines.some(function (o) { return o !== ln && (o.lot === lot || o.realLot === lot); });
  if (dup) return 'lotDup';
  var m = /-(\d{4})-\d{2}$/.exec(lot), pk = (ln.pack || '').slice(5).replace('-', '');
  if (m && pk && m[1] !== pk) return 'lotDate';
  return '';
}
// shipping lines must match a received lot and never ship more than was received
function shipKnown(lot) { var r = mainRec(); return !!(r && r.lotProd && r.lotProd[lot]); }
function shipIssues() {
  var out = [], sums = {};
  OUT.forEach(function (o) { o.lines.forEach(function (l) { if (!shipKnown(l[1])) out.push({ k: 'noRecv', lot: l[1], inv: o.inv }); sums[l[1]] = (sums[l[1]] || 0) + l[2]; }); });
  Object.keys(sums).forEach(function (lot) { if (shipKnown(lot) && sums[lot] > recvOf(lot)) out.push({ k: 'overShip', lot: lot, n: sums[lot] - recvOf(lot) }); });
  return out;
}
var _signReady15 = signReady;
signReady = function () { _signReady15(); var b = document.getElementById('signBtn'); if (b && S.view === 'ship' && shipIssues().length) b.disabled = true; };

// manual baseline from the validation report (Evaluation 1: five team members timed the same tasks by hand)
add({
  mBaseT: ['Same receiving work done by hand', '人工完成同樣的收貨工作', 'El mismo trabajo de recepción a mano'],
  mBaseTV: ['28.6 min', '28.6 分鐘', '28,6 min'],
  timedTeam: ['Timed by 5 testers · validation report', '5 位測試者實測 · 驗證報告', 'Medido por 5 evaluadores · informe de validación'],
  mBaseSub: ['Full cycle (receiving + FDA spreadsheet + recall list): 161.8 min by hand.', '完整流程（收貨 + FDA 試算表 + 召回名單）：人工 161.8 分鐘。', 'Ciclo completo (recepción + hoja FDA + lista de retiro): 161,8 min a mano.'],
  vTime: ['Same receiving work with TraceReady', '用 TraceReady 完成同樣的收貨工作', 'El mismo trabajo de recepción con TraceReady'],
  vTimeV: ['4.6 min', '4.6 分鐘', '4,6 min'],
  vEst: ['Estimated review-and-sign time · validation report', '估計的審核與簽名時間 · 驗證報告', 'Tiempo estimado de revisión y firma · informe de validación'],
  vTimeSub: ['Full cycle: 8.44 min vs 161.8 min by hand, 94.8% less (153.4 min saved per delivery).', '完整流程：8.44 分鐘，人工 161.8 分鐘，少了 94.8%（每批貨省下 153.4 分鐘）。', 'Ciclo completo: 8,44 min frente a 161,8 min a mano, 94,8 % menos (153,4 min ahorrados por entrega).'],
  vCaught: ['Planted problems caught (dirty-data test)', '抓到的預埋問題（髒資料測試）', 'Problemas sembrados detectados (prueba con datos sucios)'],
  vCaughtV: ['9 / 10', '9 / 10', '9 / 10'],
  vMeas: ['Measured · 10 test packets', '實測 · 10 份測試資料', 'Medido · 10 paquetes de prueba'],
  vCaughtSub: ['On the same 5 packets: testers by hand caught 3 of 5, TraceReady 4 of 5. Missed: product and lot swapped on a receipt (P10).', '同樣 5 份資料：測試者人工抓到 3 份，TraceReady 抓到 4 份。漏掉的是收據上產品與批號對調（P10）。', 'En los mismos 5 paquetes: a mano 3 de 5, TraceReady 4 de 5. No detectado: producto y lote intercambiados en un recibo (P10).']
});
addTip({
  vTime: ['Average estimated time for the five testers to review what TraceReady read, resolve the flagged problems and sign (task A in the validation report). Not timed.', '五位測試者在 TraceReady 中審核讀取結果、處理標記問題並簽名的平均估計時間（驗證報告任務 A），非實測。', 'Tiempo medio estimado para revisar lo que leyó TraceReady, resolver los problemas y firmar (tarea A del informe). No medido.'],
  vEst: ['Estimated per tester, not timed. TraceReady\'s own processing (building the FDA spreadsheet) was measured at about 1 millisecond.', '每位測試者估計，非實測。TraceReady 本身產生 FDA 試算表的處理時間實測約 1 毫秒。', 'Estimado por evaluador, no medido. El procesamiento propio de TraceReady (hoja FDA) se midió en ~1 ms.'],
  vCaught: ['Ten document packets, each with a planted problem (missing lot, quantity conflict, wrong lot, over-shipping, and more), run through the same rules that block signing.', '十份文件資料，各埋入一個問題（缺批號、數量不符、批號錯誤、超量出貨等），用阻止簽名的同一套規則檢查。', 'Diez paquetes con un problema sembrado cada uno, revisados con las mismas reglas que bloquean la firma.'],
  vMeas: ['Automated and repeatable: evidence/tests/dirty_data/run_dirty_data_test.py.', '自動化、可重複執行：evidence/tests/dirty_data/run_dirty_data_test.py。', 'Automatizado y repetible: evidence/tests/dirty_data/run_dirty_data_test.py.'],
  baseT: ['Average time five team members took to build this receiving record by hand from the paper documents (task A in the validation report; range 23 to 33 min).', '五位組員用紙本文件手動建立這份收貨紀錄的平均時間（驗證報告任務 A；23 到 33 分鐘）。', 'Tiempo medio que cinco miembros tardaron en crear este registro a mano con los documentos en papel (tarea A del informe; 23 a 33 min).'],
  timedTeam: ['Manual times were timed. TraceReady times are estimated review-and-sign times. Testers were first-time users, not distributor staff.', '人工時間為實測；TraceReady 時間為估計的審核與簽名時間。測試者是第一次操作的組員，不是經銷商員工。', 'Los tiempos manuales se midieron; los de TraceReady son estimados. Los evaluadores eran usuarios nuevos, no personal de distribuidores.']
});

['baseT', 'timedTeam', 'vTime', 'vEst', 'vCaught', 'vMeas'].forEach(function (k) { TIP[k].forEach(function (s) { TIP_OK[s] = 1; }); });
