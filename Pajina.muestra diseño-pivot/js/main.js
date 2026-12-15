document.addEventListener('DOMContentLoaded', () => {
  const P = window.PIVOT_PORTFOLIO;
  const config = P.config;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const modal = $('#modal');
  const teamKey = 'pivotEquipo';
  const evidenceKey = 'pivotEvidence';
  const dbKey = 'pivotDbRecords';

  async function copyText(text) {
    if (navigator.clipboard && location.protocol !== 'file:') return navigator.clipboard.writeText(text);
    const input = document.createElement('textarea'); input.value = text; document.body.append(input); input.select();
    document.execCommand('copy'); input.remove();
  }
  function download(name, text, type = 'application/json') {
    const url = URL.createObjectURL(new Blob([text], { type })); const link = document.createElement('a');
    link.href = url; link.download = name; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function readFile(file) {
    return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result)); reader.onerror = reject; reader.readAsDataURL(file); });
  }
  function openForm(title, fields, initial, save) {
    modal.replaceChildren(); const form = document.createElement('form'); form.method = 'dialog'; form.className = 'modal-form';
    const heading = document.createElement('h3'); heading.textContent = title; form.append(heading);
    fields.forEach(field => {
      const label = document.createElement('label'); label.textContent = field.label;
      let input;
      if (field.type === 'textarea') { input = document.createElement('textarea'); input.value = initial?.[field.name] ?? ''; }
      else if (field.type === 'select') { input = document.createElement('select'); field.options.forEach(option => { const node = document.createElement('option'); node.value = option.value; node.textContent = option.label; input.append(node); }); input.value = initial?.[field.name] ?? ''; }
      else { input = document.createElement('input'); input.type = field.type || 'text'; input.value = field.type === 'file' ? '' : (initial?.[field.name] ?? ''); if (field.accept) input.accept = field.accept; }
      input.name = field.name; if (field.required) input.required = true; label.append(input); form.append(label);
    });
    const actions = document.createElement('div'); actions.className = 'modal-actions';
    const cancel = document.createElement('button'); cancel.className = 'btn'; cancel.value = 'cancel'; cancel.textContent = 'Cancelar';
    const submit = document.createElement('button'); submit.className = 'btn primary'; submit.value = 'save'; submit.textContent = 'Guardar';
    actions.append(cancel, submit); form.append(actions); modal.append(form); modal.showModal();
    form.addEventListener('submit', async event => {
      if (event.submitter?.value !== 'save') return;
      event.preventDefault(); const values = Object.fromEntries(new FormData(form));
      for (const fileField of fields.filter(item => item.type === 'file')) { const file = form.elements[fileField.name].files?.[0]; if (file) values[fileField.name] = await readFile(file); }
      const accepted = await save(values); if (accepted !== false) modal.close();
    });
  }

  // Navegación adaptable del portafolio.
  $('.menu')?.addEventListener('click', () => $('nav').classList.toggle('open'));
  $$('nav a').forEach(link => link.addEventListener('click', () => $('nav').classList.remove('open')));

  // Vista previa del logotipo de Piblestech.
  $('#companyFile').onchange = async event => { const file = event.target.files?.[0]; if (file) $('#companyPreview').innerHTML = `<img alt="Vista previa del logotipo de Piblestech" src="${await readFile(file)}">`; };
  $('#companyUrlBtn').onclick = () => { const url = $('#companyUrl').value.trim(); if (url) $('#companyPreview').innerHTML = `<img alt="Vista previa del logotipo de Piblestech" src="${url}">`; };

  // Siete espacios de equipo, editables y persistentes en este navegador.
  const emptyTeam = Array.from({ length: 7 }, (_, index) => ({ slot: index + 1, name: '', role: '', photo: '' }));
  let team; try { team = JSON.parse(localStorage.getItem(teamKey) || 'null') || []; } catch { team = []; }
  team = emptyTeam.map((empty, index) => ({ ...empty, ...(config.team[index] || {}), ...(team[index] || {}), slot: index + 1 }));
  const saveTeam = () => localStorage.setItem(teamKey, JSON.stringify(team));
  function renderTeam() {
    $('#teamGrid').innerHTML = team.map((member, index) => `<article class="card member"><span class="number">#${index + 1}</span>${member.photo ? `<img class="avatar" src="${member.photo}" alt="Foto de ${member.name || `integrante ${index + 1}`}" referrerpolicy="no-referrer">` : `<div class="avatar">${index + 1}</div>`}<h3>${member.name || `Espacio disponible (Integrante #${index + 1})`}</h3><p>${member.role || 'Rol por definir'}</p><div class="member-actions"><button data-member-edit="${index}">Editar</button><button data-member-clear="${index}">Limpiar</button></div></article>`).join('');
    $$('[data-member-edit]').forEach(button => button.onclick = () => { const index = Number(button.dataset.memberEdit); openForm(`Integrante #${index + 1}`, [{ name: 'name', label: 'Nombre completo' }, { name: 'role', label: 'Rol asignado' }, { name: 'url', label: 'URL de foto' }, { name: 'upload', label: 'Foto desde el equipo', type: 'file', accept: 'image/*' }], { name: team[index].name, role: team[index].role, url: team[index].photo?.startsWith('data:') ? '' : team[index].photo }, values => { team[index] = { slot: index + 1, name: values.name.trim(), role: values.role.trim(), photo: values.upload || values.url.trim() }; saveTeam(); renderTeam(); }); });
    $$('[data-member-clear]').forEach(button => button.onclick = () => { const index = Number(button.dataset.memberClear); team[index] = { ...emptyTeam[index] }; saveTeam(); renderTeam(); });
  }
  renderTeam();
  $('#resetTeam').onclick = () => { team = emptyTeam.map(member => ({ ...member })); saveTeam(); renderTeam(); };
  const teamJSON = () => JSON.stringify(team.filter(member => member.name || member.role || member.photo), null, 2);
  $('#exportTeam').onclick = () => download('equipo-pivot.json', teamJSON());
  $('#copyTeam').onclick = async () => { await copyText(teamJSON()); alert('JSON del equipo copiado.'); };

  // Proceso de diseño, miniaturas SVG siempre disponibles y cambios temporales.
  const defaultEvidence = { Sketch: [], Wireframes: [], Mockups: [] };
  let evidence; try { evidence = JSON.parse(sessionStorage.getItem(evidenceKey) || 'null') || {}; } catch { evidence = {}; }
  for (const stage of Object.keys(defaultEvidence)) evidence[stage] ||= config.evidence?.[stage] || [];
  let activeStage = 'Sketch';
  const saveEvidence = () => sessionStorage.setItem(evidenceKey, JSON.stringify(evidence));
  function stageImage(label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="#17151e"/><rect x="40" y="38" width="520" height="284" rx="22" fill="#211e2a" stroke="#6d5bd0"/><path d="M100 245 205 125l68 72 53-53 177 101" fill="none" stroke="#9d8df1" stroke-width="12"/><text x="300" y="290" text-anchor="middle" fill="#d9d2ff" font-family="sans-serif" font-size="24">${label}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  function renderEvidence() {
    const slides = evidence[activeStage] || [];
    const cards = slides.length ? slides.map((slide, index) => `<article class="card evidence"><img data-lightbox="${index}" src="${slide.image || stageImage(activeStage)}" alt="${slide.title}" referrerpolicy="no-referrer"><div><strong>${slide.title}</strong><p>${slide.description || ''}</p><button class="text-btn" data-evidence-edit="${index}">Editar</button><button class="text-btn" data-evidence-delete="${index}">Eliminar</button></div></article>`).join('') : `<article class="card evidence placeholder-evidence"><img src="${stageImage(activeStage)}" alt="Miniatura de ${activeStage}"><div><strong>${activeStage}: etapa por documentar</strong><p>Agrega aquí las láminas definitivas del proyecto.</p></div></article>`;
    $('#evidenceGrid').innerHTML = cards;
    $$('[data-lightbox]').forEach(image => image.onclick = () => { modal.replaceChildren(); const enlarged = document.createElement('img'); enlarged.src = image.src; enlarged.alt = image.alt; enlarged.className = 'lightbox-image'; const close = document.createElement('button'); close.className = 'btn'; close.textContent = 'Cerrar'; close.onclick = () => modal.close(); modal.append(enlarged, close); modal.showModal(); });
    $$('[data-evidence-edit]').forEach(button => button.onclick = () => editEvidence(Number(button.dataset.evidenceEdit)));
    $$('[data-evidence-delete]').forEach(button => button.onclick = () => { evidence[activeStage].splice(Number(button.dataset.evidenceDelete), 1); saveEvidence(); renderEvidence(); });
  }
  function editEvidence(index = -1) {
    const previous = evidence[activeStage][index] || {};
    openForm(index < 0 ? 'Agregar lámina' : 'Editar lámina', [{ name: 'title', label: 'Título', required: true }, { name: 'description', label: 'Descripción', type: 'textarea' }, { name: 'url', label: 'URL de imagen' }, { name: 'upload', label: 'Imagen desde el equipo', type: 'file', accept: 'image/*' }], { title: previous.title, description: previous.description, url: previous.image?.startsWith('data:') ? '' : previous.image }, values => { const item = { title: values.title.trim(), description: values.description.trim(), image: values.upload || values.url.trim() || previous.image || stageImage(activeStage) }; if (index < 0) evidence[activeStage].push(item); else evidence[activeStage][index] = item; saveEvidence(); renderEvidence(); });
  }
  renderEvidence();
  $('#designTabs').onclick = event => { const button = event.target.closest('[data-kind]'); if (!button) return; activeStage = button.dataset.kind; $$('#designTabs button').forEach(tab => tab.classList.toggle('selected', tab === button)); renderEvidence(); };
  $('#addEvidence').onclick = () => editEvidence();
  $('#figmaToggle').onclick = () => { const frame = $('#figmaFrame'); frame.classList.toggle('hidden'); $('#figmaToggle').textContent = frame.classList.contains('hidden') ? 'Mostrar visor de Figma' : 'Ocultar visor de Figma'; };

  // Diccionario SQL, filtrado por campo/tabla y registros solo de demostración.
  let schema; try { schema = JSON.parse(sessionStorage.getItem('pivotSchema') || 'null') || P.schema; } catch { schema = P.schema; }
  let selectedTable = '';
  function renderDictionary() {
    const filter = $('#tableFilter').value.trim().toLocaleLowerCase('es');
    const visible = schema.filter(table => (!selectedTable || table.name === selectedTable) && `${table.name} ${table.columns.map(column => column.name).join(' ')}`.toLocaleLowerCase('es').includes(filter));
    $('#dictionary').innerHTML = visible.map(table => `<div class="table-block"><h3>${table.name}</h3><table><thead><tr><th>Campo</th><th>Tipo de dato</th><th>Llave / restricción</th><th>Descripción</th></tr></thead><tbody>${table.columns.map(column => `<tr><td>${column.name}</td><td>${column.type}</td><td>${column.constraint}</td><td>${column.description || 'Campo definido en el esquema oficial.'}</td></tr>`).join('')}</tbody></table></div>`).join('') || '<p>No se encontraron tablas.</p>';
    const select = $('#tableSelect'); const old = selectedTable; select.innerHTML = '<option value="">Todas las tablas</option>' + schema.map(table => `<option value="${table.name}">${table.name}</option>`).join(''); select.value = old;
  }
  function renderRecords() {
    let records = []; try { records = JSON.parse(sessionStorage.getItem(dbKey) || '[]'); } catch { records = []; }
    let holder = $('#temporaryRecords'); if (!holder) { holder = document.createElement('div'); holder.id = 'temporaryRecords'; $('#dictionary').after(holder); }
    holder.innerHTML = records.map((entry, index) => `<article class="card temporary-record"><b>${entry.table}</b><pre></pre><button class="btn" data-record-delete="${index}">Eliminar registro de prueba</button></article>`).join('');
    $$('#temporaryRecords pre').forEach((pre, index) => { pre.textContent = JSON.stringify(records[index].record, null, 2); });
    $$('[data-record-delete]').forEach(button => button.onclick = () => { records.splice(Number(button.dataset.recordDelete), 1); sessionStorage.setItem(dbKey, JSON.stringify(records)); renderRecords(); });
  }
  renderDictionary(); renderRecords();
  $('#tableFilter').oninput = renderDictionary;
  $('#tableSelect').onchange = event => { selectedTable = event.target.value; renderDictionary(); };
  $('#editSchema').onclick = () => openForm('Editar diccionario temporal', [{ name: 'schema', label: 'JSON de tablas y campos', type: 'textarea', required: true }], { schema: JSON.stringify(schema, null, 2) }, values => { try { const next = JSON.parse(values.schema); if (!Array.isArray(next)) throw new Error(); schema = next; sessionStorage.setItem('pivotSchema', JSON.stringify(schema)); selectedTable = ''; renderDictionary(); } catch { alert('El JSON debe ser una lista válida de tablas.'); return false; } });
  $('#addRecord').onclick = () => openForm('Agregar registro temporal', [{ name: 'table', label: 'Tabla', type: 'select', options: schema.map(table => ({ value: table.name, label: table.name })) }, { name: 'record', label: 'Registro en formato JSON', type: 'textarea', required: true }], {}, values => { try { const record = JSON.parse(values.record); const records = JSON.parse(sessionStorage.getItem(dbKey) || '[]'); records.push({ table: values.table, record }); sessionStorage.setItem(dbKey, JSON.stringify(records)); renderRecords(); } catch { alert('Escribe un registro con formato JSON válido.'); return false; } });
  $('#sqlToggle').onclick = () => {
    modal.replaceChildren(); const title = document.createElement('h3'); title.textContent = 'Script SQL de estructura'; const pre = document.createElement('pre'); pre.className = 'sql-view'; pre.textContent = P.sql;
    const actions = document.createElement('div'); actions.className = 'modal-actions';
    const copy = document.createElement('button'); copy.className = 'btn'; copy.textContent = 'Copiar'; copy.onclick = async () => { await copyText(P.sql); alert('Estructura SQL copiada.'); };
    const save = document.createElement('button'); save.className = 'btn'; save.textContent = 'Descargar'; save.onclick = () => download('pivot-esquema.sql', P.sql, 'text/sql');
    const close = document.createElement('button'); close.className = 'btn primary'; close.textContent = 'Cerrar'; close.onclick = () => modal.close(); actions.append(copy, save, close); modal.append(title, pre, actions); modal.showModal();
  };
  $('#sqlCopy').onclick = async () => { await copyText(P.sql); alert('Estructura SQL copiada.'); };

  // Recursos técnicos configurados desde js/config.js.
  $('#resources').innerHTML = config.resources.filter(resource => resource.visible).map(resource => `<article class="card"><span class="eyebrow">RECURSO TÉCNICO</span><h3>${resource.title}</h3><p>${resource.description}</p>${resource.url ? `<a class="btn" href="${resource.url}" target="_blank" rel="noreferrer">Abrir recurso ↗</a>` : '<span class="eyebrow">PENDIENTE DE ENLACE</span>'}</article>`).join('');

  // Iframe de la aplicación real, con vista de escritorio, celular y prototipo Figma.
  const demoFrame = $('#pivot-demo-frame'); const stage = $('#pivot-demo-stage'); let mode = 'desktop';
  function resizeDemo() {
    if (mode === 'figma') return;
    const width = mode === 'mobile' ? 390 : 1280; const height = mode === 'mobile' ? 844 : 820;
    const available = stage.parentElement.clientWidth; const scale = Math.min(1, available / width);
    stage.style.width = `${Math.min(width * scale, available)}px`; stage.style.height = `${height * scale}px`;
    demoFrame.style.width = `${width}px`; demoFrame.style.height = `${height}px`; demoFrame.style.transform = `scale(${scale})`;
    demoFrame.style.transformOrigin = 'top left'; demoFrame.style.marginLeft = '0';
  }
  $$('.modebar [data-mode]').forEach(button => button.onclick = () => {
    mode = button.dataset.mode; $$('.modebar [data-mode]').forEach(tab => tab.classList.toggle('selected', tab === button));
    const isFigma = mode === 'figma'; $('#pivot-demo-stage-wrap').classList.toggle('hidden', isFigma); $('#figmaProto').classList.toggle('hidden', !isFigma);
    if (!isFigma) { demoFrame.classList.toggle('mobile', mode === 'mobile'); resizeDemo(); }
  });
  $('#openDemoFull').onclick = () => window.open('./demo-app/index.html', '_blank', 'noopener');
  $('#resetDemo').onclick = () => { try { demoFrame.contentWindow.postMessage({ type: 'PIVOT_DEMO_RESET' }, '*'); } catch { /* respaldo por recarga */ } setTimeout(() => { try { demoFrame.contentWindow.location.reload(); } catch { demoFrame.src = './demo-app/index.html'; } }, 250); };
  window.addEventListener('resize', resizeDemo); resizeDemo();
});
