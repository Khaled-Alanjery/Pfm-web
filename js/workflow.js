// The workflow. One column of sections, each across the whole page, titled with the narrative and its prosthetic parts; content.js holds what each step says and shows.
const U = 28.35;
const OVERVIEW_SECONDS = 4;
const STEP_SECONDS = 5;
const ROWS = PFM.rows, PARTS = PFM.parts;
const SLOT_ROW = [0, 1, 2, 3, 3], NS = SLOT_ROW.length;      // five bands; Memoir spans the last two
const ROW_T = ROWS.map(r => r.steps.length * STEP_SECONDS), ROW_AT = [];
const WF_TOTAL = ROW_T.reduce((a, d, i) => (ROW_AT[i] = a, a + d), 0);
const wfEl = {rows: [], parts: [], seam: null, brief: null};
let WF_START = 0, wfOpen, wfStep = -1, hoverMode = false, hoverLock = 0, leaveTimer = 0;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const src = p => encodeURI(p);
// the date a photograph of the Diwan carries in its file name (third part of the label), or the year of an aerial
function dateOf(p) {
  const file = decodeURI(p).split('/').pop();
  if (/^media\/aerial\//.test(p)) return /to-confirm/.test(file) ? '' : (file.match(/-((?:19|20)\d\d)-\d\d-\d\d/) || [])[1] || '';
  if (!/^media\/(1-condition|2-impact)\//.test(p)) return '';
  const part = file.split(' - ')[2] || '';
  return /museum years/.test(part) ? '1957 to 1990' : /(?:1[89]|20)\d\d/.test(part) ? part.replace(/^./, c => c.toUpperCase()) : '';
}
const pic = p => {
  const z = PFM.size[p] || [], img = `<img src="${src(p)}" width="${z[0] || ''}" height="${z[1] || ''}" alt="" loading="lazy" decoding="async">`, d = dateOf(p);
  return d ? `<figure><figcaption>${esc(d)}</figcaption>${img}</figure>` : img;
};
const paras = a => a.map(p => `<p>${esc(p)}</p>`).join('');

// a click on an image of the open step turns it over: on its back, its label and what the step records of it
let turned = null;
function backOf(step, img) {
  const file = decodeURI(img.getAttribute('src')).split('/').pop(), named = /^\d+ /.test(file), esri = file.match(/esri-(\d{4}-\d\d-\d\d)/);
  const label = named ? file.replace(/^\d+ /, '').replace(/\.\w+$/, '') : esri ? 'Aerial photograph, Esri, ' + esri[1] + (/to-confirm/.test(file) ? ', date to confirm' : '') : '';
  const b = step.box || {}, own = [b.name, b.story, b.register, b.source];
  // a timeline photograph carries its step's record; the aerial under it only its own label; elsewhere the label, then the step's record
  return (step.k === 'image' ? img.closest('.under') ? [label] : own : [label, ...own]).filter(Boolean);
}
function turnCard(img, lines) {
  const same = turned && turned.img === img; closeCard(); if (same || !lines.length || !img.naturalWidth) return;
  const row = img.closest('.b'), sc = row.getBoundingClientRect().width / row.offsetWidth, a = img.getBoundingClientRect(), b = row.getBoundingClientRect();
  const k = Math.min(a.width / img.naturalWidth, a.height / img.naturalHeight) / sc, w = img.naturalWidth * k, h = img.naturalHeight * k;      // the picture itself, not the room it sits in
  const d = document.createElement('div'); d.className = 'back'; d.innerHTML = lines.map(x => `<span>${esc(x)}</span>`).join('');
  Object.assign(d.style, {left: (a.left - b.left) / sc + 'px', top: (a.top - b.top) / sc + 'px', width: w + 'px', height: h + 'px'});
  d.addEventListener('click', e => { e.stopPropagation(); closeCard(); });
  row.appendChild(d); img.style.transformOrigin = `${w / 2}px ${h / 2}px`; img.classList.add('turned');
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on')));
  turned = {img, d};
}
function closeCard() { if (!turned) return; turned.img.classList.remove('turned'); turned.d.remove(); turned = null; }

// lay a set of images out in rows: all one height, as large as the room allows, none cut and none out of proportion.
// A full row is spread to both margins when the spare room is small; a short last row is centred with the same spacing.
function justify(el) {
  const imgs = [...el.querySelectorAll('img')], W = el.clientWidth - 3, H = el.clientHeight, G = 14.18; if (!imgs.length || W < 20 || H < 20) return;
  const ar = imgs.map(im => im.naturalWidth ? im.naturalWidth / im.naturalHeight : (+im.getAttribute('width') || 4) / (+im.getAttribute('height') || 3));
  const CAP = el.querySelector('figcaption') ? 20 : 0, sum = a => a.reduce((x, y) => x + y, 0);
  let best = {h: 0};
  for (let per = 1; per <= imgs.length; per++) {
    const rows = Math.ceil(imgs.length / per); let h = (H + G) / rows - G - CAP;
    for (let i = 0; i < imgs.length; i += per) { const row = ar.slice(i, i + per); h = Math.min(h, (W - (row.length - 1) * G) / sum(row)); }
    if (h > best.h) best = {h, per};
  }
  const {h, per} = best, first = ar.slice(0, per), spare = (W - sum(first) * h) / Math.max(1, first.length - 1);
  const gap = first.length > 1 && spare <= h * first[0] / 3 ? spare : G;
  el.querySelectorAll('i').forEach(x => x.remove());
  imgs.forEach((im, i) => {
    const item = im.closest('figure') || im, at = i % per, row = ar.slice(i - at, i - at + per);
    im.style.height = h + 'px';
    item.style.marginLeft = (at ? gap : row.length < per && gap > G ? (W - sum(row) * h - (row.length - 1) * gap) / 2 : 0) + 'px';
    if (i && !at) item.before(document.createElement('i'));
  });
}

function stepHTML(s) {
  const head = s.title ? `<b>${esc(s.title)}</b>` : '';
  // the storyboard: one or two rows of frames, each whole
  if (s.k === 'board') return `<div class="board gal">${s.imgs.map(pic).join('')}</div>`;
  if (s.k === 'image') return `<div class="pics"><div class="main">${pic(s.img)}</div>` + (s.aerial.length ? `<div class="under">${s.aerial.map(pic).join('')}</div>` : '') + `</div>`;
  if (s.k === 'impact') return `<div class="txt">${head}${paras(s.paras)}</div><div class="grid gal">${s.imgs.map(pic).join('')}</div>`;
  if (s.k === 'sensor') {
    const col = (name, a) => a.length ? `<div><small>${name}</small><div class="col gal">${a.map(pic).join('')}</div></div>` : '';
    return `<div class="txt">${head}${paras(s.paras)}</div><div class="pair">${col('Warfare', s.warfare)}${col('Conservation', s.conservation)}</div>`;
  }
  return `<div class="txt${!s.imgs && s.paras.join('').length > 700 ? ' wide' : ''}">${head}${paras(s.paras)}</div>` + (s.imgs ? `<div class="grid gal">${s.imgs.map(pic).join('')}</div>` : '');
}

function buildWorkflow() {
  const mk = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html || ''; wf.appendChild(d); return d; };
  wfEl.brief = mk('brief', `<h3>Brief</h3><div>${paras(PFM.brief)}</div>`);
  ROWS.forEach((r, i) => {
    const d = mk('b row', `<h3>${esc(r.title + ' + ' + r.parts.map(j => PARTS[j].title).join(' and '))}</h3>` +
      (r.slider ? `<label class="slider" data-v="0"><span>${esc(r.slider.name.split(' / ')[0])}</span><input type="range" min="0" max="1" step="1" value="0"><span>${esc(r.slider.name.split(' / ')[1])}</span></label>` : '') +
      `<div class="body"><div class="flow">${r.steps.map(s => `<div class="step${s.k === 'impact' || s.k === 'sensor' || s.imgs ? ' fill' : ''}${s.k === 'impact' ? ' stack' : ''}">${stepHTML(s)}</div>`).join('')}</div></div><div class="rail">${r.steps.map(() => '<i></i>').join('')}</div>`);
    d.querySelectorAll('.step').forEach((el, k) => el.addEventListener('click', e => { if (wfOpen !== i) return; if (k !== wfStep) return jumpToStep(i, k); const img = e.target.closest('img'); if (img) turnCard(img, backOf(r.steps[k], img)); }));
    d.querySelectorAll('.rail i').forEach((el, k) => el.addEventListener('click', e => { e.stopPropagation(); jumpToStep(i, k); }));
    if (r.slider) {
      const sl = d.querySelector('.slider'), inp = sl.querySelector('input');
      const set = v => { inp.value = v; sl.dataset.v = v; r.side = v ? 'wound' : 'weather'; wfStep = -1; };
      inp.addEventListener('input', () => set(+inp.value));
      sl.querySelectorAll('span').forEach((sp, v) => sp.addEventListener('click', e => { e.preventDefault(); set(v); }));
      sl.addEventListener('click', e => e.stopPropagation());
      r.side = 'weather';
    }
    d.addEventListener('click', () => { if (wfOpen !== i) jumpToStep(i, 0); });
    d.addEventListener('pointerenter', () => { if (performance.now() > hoverLock && wfOpen !== i && wf.classList.contains('on')) { jumpToStep(i, 0); hoverMode = true; } });
    wfEl.rows.push(d);
  });
  PARTS.forEach((p, j) => {
    const d = mk('b part', `<h3>${esc(p.title)}</h3><div class="body"><div class="view"></div></div>`);
    const first = SLOT_ROW[p.slots[0]];
    d.addEventListener('click', () => { if (!d.classList.contains('open')) jumpToStep(first, 0); });
    d.addEventListener('pointerenter', () => { if (performance.now() > hoverLock && !d.classList.contains('open') && wf.classList.contains('on')) { jumpToStep(first, 0); hoverMode = true; } });
    wfEl.parts.push(d);
  });
  const watch = new ResizeObserver(list => list.forEach(e => justify(e.target)));
  wf.querySelectorAll('.gal').forEach(el => { watch.observe(el); el.querySelectorAll('img').forEach(im => im.addEventListener('load', () => justify(el))); });
  wfEl.seam = mk('seam', PFM.squares.map(q => `<div class="sq" data-id="${q.id}">${esc(q.label)}</div>`).join(''));
  buildMemoir(wfEl.parts[3].querySelector('.view'));
  wf.querySelectorAll('.b').forEach(el => {
    el.addEventListener('pointerenter', () => clearTimeout(leaveTimer));
    el.addEventListener('pointerleave', () => { clearTimeout(leaveTimer); leaveTimer = setTimeout(() => { if (hoverMode && wfOpen !== null) { t = WF_START + 0.01; hoverMode = false; } }, 300); });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && wfOpen !== null) { t = WF_START + 0.01; scrolled = true; } });
  addEventListener('wheel', () => { hoverLock = performance.now() + 500; hoverMode = false; }, {passive: true});
}

function jumpToStep(i, k) { t = WF_START + OVERVIEW_SECONDS + ROW_AT[i] + k * STEP_SECONDS + 0.001; scrolled = true; hoverLock = performance.now() + 700; }

// open: null = the whole workflow under the brief; 0..3 = that narrative box opened with its prosthetic boxes
function layoutWorkflow(open) {
  const gap = open === null ? U / 2 : 6, SLIVER = 34, SQ = 14.18;
  const LX = U, R = 1920 - U, FULL = R - LX;
  const TOPM = -EXTRA + U, BOTM = 1080 + EXTRA - U;
  const y1 = BOTM, y0 = open === null ? BOTM - 9 * U : TOPM + SQ + U, room = y1 - y0 - (ROWS.length - 1) * gap;
  const place = (el, top, h, isOpen, x, w) => {
    el.style.top = top + 'px'; el.style.height = h + 'px'; el.style.left = x + 'px'; el.style.width = w + 'px';
    el.classList.toggle('open', isOpen); el.classList.toggle('sliver', !isOpen && open !== null);
    el.querySelector('h3').style.top = isOpen ? '' : Math.max(0, (Math.min(h, open === null ? room / ROWS.length : SLIVER) - (open !== null ? 22 : 28)) / 2) + 'px';
  };
  // one column: each section is one box across the page, the narrative with its prosthetic parts
  const n = ROWS.length, big = y1 - y0 - (n - 1) * (gap + SLIVER), each = open === null ? room / n : 0;
  let y = y0;
  ROWS.forEach((r, i) => {
    const h = open === null ? each : i === open ? big : SLIVER;
    place(wfEl.rows[i], y, h, i === open, LX, FULL);
    y += h + gap;
  });
  // nothing of the prosthetic side is drawn
  PARTS.forEach((p, j) => wfEl.parts[j].style.display = 'none');
  // the squares run across, above the boxes
  const top = open === null ? y0 - SQ - U : TOPM, s = wfEl.seam.style; s.left = LX + 'px'; s.width = (R - LX) + 'px'; s.top = top + 'px';
  const b = wfEl.brief.style; b.top = TOPM + 'px'; b.height = (top - TOPM - U) + 'px';
  wf.style.setProperty('--view', (FULL - U) + 'px');
  wf.classList.toggle('is-open', open !== null);
}

function drawWorkflow(t) {
  const a = Math.max(0, Math.min(1, (t - STRIP_END) / END_FADE));
  wf.style.opacity = a; wf.classList.toggle('on', a > 0.5);
  const u = t - WF_START - OVERVIEW_SECONDS;
  let open = null; if (u >= 0) { open = ROWS.length - 1; for (let i = 0; i < ROWS.length; i++) if (u < ROW_AT[i] + ROW_T[i]) { open = i; break; } }
  if (open !== wfOpen) { closeCard(); wfOpen = open; wfStep = -1; layoutWorkflow(open); hoverLock = performance.now() + 700; }
  if (open === null) { if (wfStep !== -2) { wfStep = -2; lightSquares([]); } return; }
  const r = ROWS[open], k = Math.max(0, Math.min(r.steps.length - 1, Math.floor((u - ROW_AT[open]) / STEP_SECONDS)));
  const row = wfEl.rows[open], flow = row.querySelector('.flow'), steps = [...flow.children];
  const over = Math.max(0, flow.scrollWidth - row.querySelector('.body').clientWidth), x = `translateX(${-Math.min(over, steps[k].offsetLeft)}px)`;
  if (flow.style.transform !== x) flow.style.transform = x;
  if (k === wfStep) return;
  wfStep = k; closeCard();
  steps.forEach((el, n) => { el.classList.toggle('on', n === k); el.classList.toggle('off', !!r.side && !!r.steps[n].side && r.steps[n].side !== r.side && !r.steps[n].through); });
  row.querySelectorAll('.rail i').forEach((el, n) => el.classList.toggle('on', n === k));
  lightSquares(r.steps[k].lit || []);
}
function lightSquares(ids) { wfEl.seam.querySelectorAll('.sq').forEach(q => q.classList.toggle('lit', ids.includes(q.dataset.id))); }

