document.addEventListener('DOMContentLoaded', () => {
  const P = window.PIVOT_PORTFOLIO;
  const config = P.config;
  const configVersionKey = 'pivotPortfolioConfigVersion';
  const configVersion = Number(config.configVersion || 1);
  try { if (Number(localStorage.getItem(configVersionKey) || 0) < configVersion) localStorage.setItem(configVersionKey, String(configVersion)); } catch {}
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const modal = $('#modal');
  const teamKey = 'pivotEquipoV2';
  const evidenceKey = 'pivotEvidenceV2';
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
    modal.classList.remove('figma-modal'); modal.replaceChildren(); const form = document.createElement('form'); form.method = 'dialog'; form.className = 'modal-form';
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

  const modeKey = 'pivotViewMode';
  let viewMode = localStorage.getItem(modeKey) || 'editor';
  document.body.classList.toggle('read-only', viewMode === 'evaluator');
  $('#viewMode').value = viewMode;
  $('#viewMode').onchange = event => { viewMode = event.target.value; localStorage.setItem(modeKey, viewMode); document.body.classList.toggle('read-only', viewMode === 'evaluator'); $$('[data-edit-key]').forEach(el => el.contentEditable = viewMode === 'editor'); };
  const portfolioKey = 'pivotPortfolioContent';
  let portfolio = {}; try { portfolio = JSON.parse(localStorage.getItem(portfolioKey) || '{}'); } catch {}
  const savePortfolio = () => localStorage.setItem(portfolioKey, JSON.stringify(portfolio));
  const cardColorsKey = 'pivotCardColors';
  let cardColors = {}; try { cardColors = JSON.parse(localStorage.getItem(cardColorsKey) || '{}'); } catch {}
  const saveCardColors = () => localStorage.setItem(cardColorsKey, JSON.stringify(cardColors));
  function addCardColor(card, key, initial = '#9d8df1', onChange) {
    if (!card) return;
    card.classList.add('glow-card');
    const color = cardColors[key] || initial || '#9d8df1';
    card.style.setProperty('--accent', color);
    let control = card.querySelector(`[data-card-color="${key}"]`);
    if (control) { control.value = color; return; }
    const controls = card.querySelector('.editor-controls') || (() => { const node = document.createElement('div'); node.className = 'editor-controls'; card.append(node); return node; })();
    const label = document.createElement('label'); label.className = 'card-color-control'; label.textContent = 'Color del marco ';
    control = document.createElement('input'); control.type = 'color'; control.value = color; control.dataset.cardColor = key; control.setAttribute('aria-label', 'Color del marco'); label.append(control); controls.append(label);
    control.oninput = () => { cardColors[key] = control.value; saveCardColors(); card.style.setProperty('--accent', control.value); onChange?.(control.value); };
  }
  function bindEditableText() {
    $$('h1,h2,h3,p,.eyebrow').filter(el => !el.closest('.brand,.footer,.member,.card.relation,.triggers,.temporary-record')).forEach((el, i) => {
      const key = `text_${i}`; if (portfolio[key] != null) el.textContent = portfolio[key];
      el.contentEditable = viewMode === 'editor'; el.dataset.editKey = key;
      el.onblur = () => { if (viewMode === 'editor') { portfolio[key] = el.textContent; savePortfolio(); } };
    });
  }
  bindEditableText();
  const identityKey = 'pivotIdentity';
  let identity = {}; try { identity = JSON.parse(localStorage.getItem(identityKey) || '{}'); } catch {}
  const imageFrameKey = 'pivotImageFrames';
  let imageFrames = {}; try { imageFrames = JSON.parse(localStorage.getItem(imageFrameKey) || '{}'); } catch {}
  function renderIdentity() {
    const cards = $$('.logo-card');
    cards.forEach((card, i) => {
      const data = identity[i] || {};
      const frame = card.querySelector('.identity-logo-frame');
      let img = frame.querySelector('img');
      const titleText = card.querySelector('h3');
      const descriptionText = card.querySelector('p');
      const key = `identity_${i}`;
      const position = imageFrames[key] || imageFrames[`logo_${i}`] || { x: 50, y: 50, zoom: 100 };
      if (data.title) titleText.textContent = data.title;
      if (data.description) descriptionText.textContent = data.description;
      if (data.image) {
        if (!img) { img = document.createElement('img'); img.alt = 'Logotipo de la empresa desarrolladora'; frame.replaceChildren(img); }
        img.src = data.image;
      }
      titleText.contentEditable = false; descriptionText.contentEditable = false;
      titleText.removeAttribute('data-edit-key'); descriptionText.removeAttribute('data-edit-key');
      const applyFrame = () => {
        const image = frame.querySelector('img');
        if (image) image.style.transform = `translate(${position.x - 50}%, ${position.y - 50}%) scale(${position.zoom / 100})`;
      };
      if (img) applyFrame();
      const controls = document.createElement('div'); controls.className = 'editor-controls identity-editor';
      controls.innerHTML = '<input type="text" data-identity-url placeholder="URL del logotipo"><button class="btn small" type="button" data-identity-apply>Aplicar URL</button><label class="btn small">Cargar imagen<input type="file" data-identity-file accept="image/*" hidden></label><label>Título <input type="text" data-identity-title></label><label>Descripción <input type="text" data-identity-description></label><label>X <input type="range" data-identity-x min="0" max="100"></label><label>Y <input type="range" data-identity-y min="0" max="100"></label><label>Zoom <input type="range" data-identity-zoom min="50" max="200"></label>';
      card.querySelector('.identity-editor')?.remove(); card.append(controls);
      const url = controls.querySelector('[data-identity-url]');
      const file = controls.querySelector('[data-identity-file]');
      const title = controls.querySelector('[data-identity-title]');
      const description = controls.querySelector('[data-identity-description]');
      const x = controls.querySelector('[data-identity-x]');
      const y = controls.querySelector('[data-identity-y]');
      const zoom = controls.querySelector('[data-identity-zoom]');
      title.value = titleText.textContent; description.value = descriptionText.textContent;
      x.value = position.x; y.value = position.y; zoom.value = position.zoom;
      const saveText = () => {
        titleText.textContent = title.value; descriptionText.textContent = description.value;
        identity[i] = { ...(identity[i] || {}), title: title.value, description: description.value, image: frame.querySelector('img')?.src || '' };
        localStorage.setItem(identityKey, JSON.stringify(identity));
      };
      const setImage = src => {
        let image = frame.querySelector('img');
        if (!image) { image = document.createElement('img'); image.alt = 'Logotipo de la empresa desarrolladora'; frame.replaceChildren(image); }
        image.src = src; image.style.transform = `translate(${position.x - 50}%, ${position.y - 50}%) scale(${position.zoom / 100})`;
        saveText();
      };
      controls.querySelector('[data-identity-apply]').onclick = () => { if (url.value.trim()) setImage(url.value.trim()); };
      file.onchange = async () => { if (file.files[0]) setImage(await readFile(file.files[0])); };
      title.oninput = description.oninput = saveText;
      const savePosition = () => {
        position.x = Number(x.value); position.y = Number(y.value); position.zoom = Number(zoom.value);
        imageFrames[key] = { ...position }; localStorage.setItem(imageFrameKey, JSON.stringify(imageFrames)); applyFrame();
      };
      x.oninput = y.oninput = zoom.oninput = savePosition;
      addCardColor(card, `identity_${i}`, data.color || '#9d8df1');
    });
  }
  renderIdentity();
  const paletteDefaults={title:'Paleta de colores',description:'Colores que dan forma a la experiencia PIVOT.',image:''};
  let palette={...paletteDefaults,...(portfolio.palette||{})};
  function renderPalette(){ $('#paletteTitle').textContent=palette.title;$('#paletteDescription').textContent=palette.description;$('#paletteImage').src=palette.image||'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="240"><rect width="200" height="240" fill="#111015"/><rect x="200" width="200" height="240" fill="#9d8df1"/><rect x="400" width="200" height="240" fill="#5b8def"/><rect x="600" width="200" height="240" fill="#34d399"/></svg>');const c=$('#paletteControls');c.innerHTML='<input type="text" placeholder="URL de imagen"><button class="btn small">Aplicar URL</button><label class="btn small">Cargar imagen<input type="file" accept="image/*" hidden></label><label>Título <input type="text"></label><label>Descripción <input type="text"></label>';const [url,apply,file,title,desc]=c.querySelectorAll('input,button');title.value=palette.title;desc.value=palette.description;const save=()=>{palette.title=title.value;palette.description=desc.value;palette.image=$('#paletteImage').src;portfolio.palette=palette;savePortfolio();$('#paletteTitle').textContent=palette.title;$('#paletteDescription').textContent=palette.description};apply.onclick=()=>{if(url.value){$('#paletteImage').src=url.value;save()}};file.onchange=async()=>{if(file.files[0]){$('#paletteImage').src=await readFile(file.files[0]);save()}};title.onchange=desc.onchange=save; addCardColor($('.palette-card'), 'palette', '#9d8df1'); }
  renderPalette();
  function addImageFrameControls() {
    $$('#paletteImage, .avatar img, img.avatar, .evidence img').forEach((img, index) => {
      const key = img.closest('.member') ? `team_${img.closest('.member').querySelector('.number').textContent}` : img.closest('.evidence') ? `slide_${img.closest('.evidence').querySelector('img').dataset.lightbox || index}` : img.id || `logo_${index}`;
      const saved = imageFrames[key] || { x: 50, y: 50, zoom: 100 }; img.style.objectPosition = `${saved.x}% ${saved.y}%`; img.style.transform = `scale(${saved.zoom / 100})`;
      let controls = img.parentElement.querySelector(`.frame-controls[data-frame="${key}"]`); if (controls) return;
      controls = document.createElement('div'); controls.className = 'editor-controls frame-controls'; controls.dataset.frame = key;
      controls.innerHTML = '<label>X <input type="range" min="0" max="100" value="'+saved.x+'"></label><label>Y <input type="range" min="0" max="100" value="'+saved.y+'"></label><label>Zoom <input type="range" min="70" max="180" value="'+saved.zoom+'"></label>';
      img.insertAdjacentElement('afterend', controls); const ranges = controls.querySelectorAll('input');
      const update = () => { imageFrames[key] = { x: +ranges[0].value, y: +ranges[1].value, zoom: +ranges[2].value }; localStorage.setItem(imageFrameKey, JSON.stringify(imageFrames)); img.style.objectPosition = `${ranges[0].value}% ${ranges[1].value}%`; img.style.transform = `scale(${ranges[2].value / 100})`; };
      ranges.forEach(range => range.oninput = update);
    });
  }
  // Navegación adaptable del portafolio.
  $('.menu')?.addEventListener('click', () => $('nav').classList.toggle('open'));
  $$('nav a').forEach(link => link.addEventListener('click', () => $('nav').classList.remove('open')));

  // Siete espacios de equipo, editables y persistentes en este navegador.
  const emptyTeam = Array.from({ length: 7 }, (_, index) => ({ slot: index + 1, name: '', role: '', photo: '', color: '#9d8df1' }));
  let team; try { team = JSON.parse(localStorage.getItem(teamKey) || 'null') || []; } catch { team = []; }
  team = emptyTeam.map((empty, index) => ({ ...empty, ...(team[index] || {}), ...(config.team[index] || {}), photo: config.team[index]?.photo || team[index]?.photo || '', color: team[index]?.color || config.team[index]?.color || empty.color, slot: index + 1 }));
  const saveTeam = () => localStorage.setItem(teamKey, JSON.stringify(team));
  function renderTeam() {
    $('#teamGrid').innerHTML = team.map((member, index) => `<article class="card member" style="--accent:${member.color || '#9d8df1'}"><span class="number">#${index + 1}</span>${member.photo ? `<img class="avatar" src="${member.photo}" alt="${member.name}" loading="lazy" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'avatar',textContent:'${(member.name || '').split(/\s+/).map(part => part[0] || '').join('').slice(0, 2)}'}))">` : `<div class="avatar">${(member.name || '').split(/\s+/).map(part => part[0] || '').join('').slice(0, 2)}</div>`}<h3>${member.name}</h3><p>${member.role}</p><div class="member-actions"><button data-member-edit="${index}">Editar</button><button data-member-clear="${index}">Limpiar</button><input type="color" data-member-color="${index}" value="${member.color || '#9d8df1'}" aria-label="Color de acento"></div></article>`).join('');
    addImageFrameControls();
    $$('[data-member-edit]').forEach(button => button.onclick = () => { const index = Number(button.dataset.memberEdit); openForm(`Integrante #${index + 1}`, [{ name: 'name', label: 'Nombre completo' }, { name: 'role', label: 'Rol asignado' }, { name: 'url', label: 'URL de foto' }, { name: 'upload', label: 'Foto desde el equipo', type: 'file', accept: 'image/*' }], { name: team[index].name, role: team[index].role, url: team[index].photo?.startsWith('data:') ? '' : team[index].photo }, values => { team[index] = { slot: index + 1, name: values.name.trim(), role: values.role.trim(), photo: values.upload || values.url.trim() }; saveTeam(); renderTeam(); }); });
    $$('[data-member-color]').forEach(input => input.oninput = () => { const index = Number(input.dataset.memberColor); team[index].color = input.value; saveTeam(); input.closest('.member').style.setProperty('--accent', input.value); });
    $$('[data-member-clear]').forEach(button => button.onclick = () => { const index = Number(button.dataset.memberClear); team[index] = { ...emptyTeam[index], ...(config.team[index] || {}) }; saveTeam(); renderTeam(); });
  }
  renderTeam();
  addImageFrameControls();
  $('#resetTeam').onclick = () => { team = emptyTeam.map((member, index) => ({ ...member, ...(config.team[index] || {}) })); saveTeam(); renderTeam(); };
  const teamJSON = () => JSON.stringify(team.filter(member => member.name || member.role || member.photo), null, 2);
  $('#exportTeam').onclick = () => download('equipo-pivot.json', teamJSON());
  $('#copyTeam').onclick = async () => { await copyText(teamJSON()); alert('JSON del equipo copiado.'); };

  // Proceso de diseño, miniaturas SVG siempre disponibles y cambios temporales.
  const defaultEvidence = { Sketch: [], Wireframes: [], Mockups: [] };
  let evidence; try { evidence = JSON.parse(localStorage.getItem(evidenceKey) || 'null') || {}; } catch { evidence = {}; }
  for (const stage of Object.keys(defaultEvidence)) {
    const stored = Array.isArray(evidence[stage]) ? evidence[stage] : [];
    const permanent = config.evidence?.[stage] || [];
    const ids = new Set(permanent.map(item => item.id).filter(Boolean));
    const hasFigma = permanent.some(item => item.tipo === 'figma' || item.figmaUrl);
    const cleanStored = hasFigma ? stored.filter(item => stage === 'Wireframes' ? (item.titulo || item.title) !== 'Wireframes' : !/^mockup-\d+$/.test(item.id || '')) : stored;
    evidence[stage] = [...permanent, ...cleanStored.filter(item => !item.id || !ids.has(item.id))];
  }
  let activeStage = 'Sketch';
  const saveEvidence = () => localStorage.setItem(evidenceKey, JSON.stringify(evidence));
  function stageImage(label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360"><rect width="600" height="360" fill="#17151e"/><rect x="40" y="38" width="520" height="284" rx="22" fill="#211e2a" stroke="#6d5bd0"/><path d="M100 245 205 125l68 72 53-53 177 101" fill="none" stroke="#9d8df1" stroke-width="12"/><text x="300" y="290" text-anchor="middle" fill="#d9d2ff" font-family="sans-serif" font-size="24">${label}</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  function renderEvidence() {
    const slides = evidence[activeStage] || [];
    const cards = slides.length ? slides.map((slide, index) => {
      const title = slide.titulo || slide.title || '';
      const description = slide.descripcion || slide.description || '';
      if ((slide.tipo === 'figma' || slide.figmaUrl) && /^https:\/\/www\.figma\.com\//.test(slide.figmaUrl || '')) return `<article class="card evidence figma-evidence" data-evidence-card="${index}"><header class="figma-evidence-head"><div><strong>${title}</strong><p>${description}</p></div><div class="figma-evidence-actions"><a class="btn small" href="${slide.figmaUrl}" target="_blank" rel="noopener noreferrer">Abrir en Figma</a><button class="btn small" type="button" data-figma-fullscreen="${index}">Pantalla completa</button></div></header><div class="figma-viewer" data-figma-viewer="${index}"><iframe src="https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(slide.figmaUrl)}" title="${title}" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="figma-editor-actions"><button class="text-btn" data-evidence-edit="${index}">Editar</button><button class="text-btn" data-evidence-delete="${index}">Eliminar</button></div></article>`;
      return `<article class="card evidence" data-evidence-card="${index}"><img data-lightbox="${index}" src="${slide.imagen || slide.image || stageImage(activeStage)}" alt="${title}" referrerpolicy="no-referrer"><div><strong>${title}</strong><p>${description}</p><button class="text-btn" data-evidence-edit="${index}">Editar</button><button class="text-btn" data-evidence-delete="${index}">Eliminar</button></div></article>`;
    }).join('') : `<article class="card evidence placeholder-evidence"><img src="${stageImage(activeStage)}" alt="Miniatura de ${activeStage}"><div><strong>${activeStage}: etapa por documentar</strong><p>Agrega aqu? las l?minas definitivas del proyecto.</p></div></article>`;
    $('#evidenceGrid').innerHTML = cards;
    $('#evidenceGrid').classList.toggle('has-figma', slides.some(slide => slide.tipo === 'figma' || slide.figmaUrl));
    $$('#designTabs [data-kind]').forEach(tab => { tab.textContent = `${tab.dataset.kind} (${evidence[tab.dataset.kind]?.length || 0})`; });
    $$('[data-figma-fullscreen]').forEach(button => button.onclick = async () => {
      const viewer = $(`[data-figma-viewer="${button.dataset.figmaFullscreen}"]`);
      if (viewer?.requestFullscreen) { try { await viewer.requestFullscreen(); return; } catch {} }
      const slide = slides[Number(button.dataset.figmaFullscreen)];
      const frame = document.createElement('iframe'); frame.src = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(slide.figmaUrl)}`; frame.title = slide.titulo || slide.title; frame.setAttribute('allowfullscreen', ''); frame.loading = 'lazy'; frame.referrerPolicy = 'strict-origin-when-cross-origin'; frame.className = 'figma-modal-frame';
      const close = document.createElement('button'); close.className = 'btn'; close.textContent = 'Cerrar'; close.onclick = () => modal.close(); modal.replaceChildren(frame, close); modal.className = 'figma-modal'; modal.showModal();
    });
    slides.forEach((slide, index) => addCardColor($(`[data-evidence-card="${index}"]`), `design_${activeStage}_${index}`, slide.color || '#9d8df1', color => { slide.color = color; saveEvidence(); }));
    if (!slides.length) addCardColor($('.placeholder-evidence'), `design_${activeStage}_placeholder`);
    addImageFrameControls();
    $$('[data-lightbox]').forEach(image => image.onclick = () => { modal.replaceChildren(); const enlarged = document.createElement('img'); enlarged.src = image.src; enlarged.alt = image.alt; enlarged.className = 'lightbox-image'; const close = document.createElement('button'); close.className = 'btn'; close.textContent = 'Cerrar'; close.onclick = () => modal.close(); modal.append(enlarged, close); modal.showModal(); });
    $$('[data-evidence-edit]').forEach(button => button.onclick = () => editEvidence(Number(button.dataset.evidenceEdit)));
    $$('[data-evidence-delete]').forEach(button => button.onclick = () => { evidence[activeStage].splice(Number(button.dataset.evidenceDelete), 1); saveEvidence(); renderEvidence(); });
  }
  function editEvidence(index = -1) {
    const previous = evidence[activeStage][index] || {};
    openForm(index < 0 ? 'Agregar l\u00e1mina' : 'Editar l\u00e1mina', [{ name: 'title', label: 'T\u00edtulo', required: true }, { name: 'description', label: 'Descripci\u00f3n', type: 'textarea' }, { name: 'url', label: 'URL de imagen' }, { name: 'figmaUrl', label: 'Enlace de Figma' }, { name: 'upload', label: 'Imagen desde el equipo', type: 'file', accept: 'image/*' }, { name: 'color', label: 'Color del marco', type: 'color' }], { title: previous.titulo || previous.title, description: previous.descripcion || previous.description, url: previous.imagen || previous.image, figmaUrl: previous.figmaUrl, color: previous.color || '#9d8df1' }, values => { const figmaUrl = values.figmaUrl.trim(); if (figmaUrl && !/^https:\/\/www\.figma\.com\//.test(figmaUrl)) { alert('Escribe un enlace v\u00e1lido de Figma.'); return false; } const item = { id: previous.id || `evidencia-${Date.now()}`, tipo: figmaUrl ? 'figma' : 'imagen', title: values.title.trim(), description: values.description.trim(), image: values.upload || values.url.trim() || previous.image || '', figmaUrl, color: values.color || '#9d8df1' }; if (index < 0) evidence[activeStage].push(item); else evidence[activeStage][index] = item; cardColors[`design_${activeStage}_${index < 0 ? evidence[activeStage].length - 1 : index}`] = item.color; saveCardColors(); saveEvidence(); renderEvidence(); });
  }
  renderEvidence();
  addImageFrameControls();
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
    visible.forEach(table => addCardColor($$('.table-block').find(block => block.querySelector('h3')?.textContent === table.name), `data_${table.name}`));
    const select = $('#tableSelect'); const old = selectedTable; select.innerHTML = '<option value="">Todas las tablas</option>' + schema.map(table => `<option value="${table.name}">${table.name}</option>`).join(''); select.value = old;
  }
  function renderRecords() {
    let records = []; try { records = JSON.parse(sessionStorage.getItem(dbKey) || '[]'); } catch { records = []; }
    let holder = $('#temporaryRecords'); if (!holder) { holder = document.createElement('div'); holder.id = 'temporaryRecords'; $('#dictionary').after(holder); }
    holder.innerHTML = records.map((entry, index) => `<article class="card temporary-record"><b>${entry.table}</b><pre></pre><button class="btn" data-record-delete="${index}">Eliminar registro de prueba</button></article>`).join('');
    $$('#temporaryRecords .temporary-record').forEach((card, index) => addCardColor(card, `record_${index}`));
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
  $$('#resources .card').forEach((card, index) => addCardColor(card, `resource_${index}`));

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
