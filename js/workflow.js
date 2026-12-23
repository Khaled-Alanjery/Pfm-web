const M = 25;
const ZONE_X = 610;
const HEAD = 95;
const COL = ZONE_X - 95;
const OVERVIEW_SECONDS = 4;
const STEP_SECONDS = 5;
const ROWS = PFM.rows;

const sentences = p => (p.match(/[^.!?]+[.!?]+(?:\s+|$)/g) || [p]).reduce((a, x) => { if (a.length && /\bal\.\s*$/.test(a[a.length - 1])) a[a.length - 1] += x; else a.push(x); return a; }, []).map(x => x.trim());
ROWS.forEach(r => {
  const board = (r.steps.find(s => s.k === 'board') || {imgs: []}).imgs, bare = r.steps.filter(s => s.k === 'text' && !s.head && !s.on && !(s.imgs && s.imgs.length));
  const frames = []; let used = 0;
  r.steps.forEach(s => {
    if (s.k === 'board' || s.head || s.out) return;
    let pics, cls = '', says;
    if (s.k === 'image') { pics = [s.img, ...s.aerial.filter(p => !frames.some(f => f.pic === p))]; says = [].concat(s.says || []).map(t => ({t, np: !!s.np, at: 0})); }
    else {
      if (s.on) pics = [s.on];
      else if (s.imgs && s.imgs.length) pics = s.imgs;
      else { const j = bare.indexOf(s), from = Math.floor(j * board.length / bare.length); used = Math.floor((j + 1) * board.length / bare.length); pics = board.slice(from, used); cls = 'frame'; }
      if (!pics.length) { const f = frames[frames.length - 1]; pics = [f ? f.pic : board[0]]; cls = f ? f.cls : 'frame'; }
      says = s.paras.flatMap(p => sentences(p).map((t, n) => ({t, np: !n})));
      if (s.share) says = s.share.map(x => ({...x})); else says.forEach((w, n) => w.at = says.length >= pics.length ? Math.floor(n * pics.length / says.length) : n);
    }

    const before = frames[frames.length - 1];
    if (before && pics.length === 1 && before.pic === pics[0]) { before.says.push(...says); return; }
    pics.forEach((pic, n) => frames.push({step: s, pic, cls: s.k === 'image' ? (n ? 'aerial' : '') : cls,
      sub: n ? '' : s.k === 'image' ? s.sub || '' : s.quiet ? '' : s.title || '', says: says.filter(w => w.at === n)}));
  });
  if (!r.steps.some(s => s.apart)) board.slice(used).forEach(pic => frames.push({step: {}, pic, cls: 'frame', sub: '', says: []}));
  r.board = board; r.steps = frames;
});
const ROW_T = ROWS.map(r => r.steps.length * STEP_SECONDS), ROW_AT = [];
const WF_TOTAL = ROW_T.reduce((a, d, i) => (ROW_AT[i] = a, a + d), 0);

const STANDS = {'11.20.42': 'wall', '11.22.05': 'along', '11.23.17': 'touch', '11.25.22': 'below', '11.23.37': 'plates', '11.25.43': 'inside', '11.26.17': 'under', '11.59.04': 'lights', '11.59.28': 'readings'};
const standOf = f => { if (f.pic === 'verse') return 'casing'; const g = /Projection graphic - (moisture|heat|dust)/.exec(f.pic); return g ? g[1] + 'Light' : STANDS[(/^media\/storyboard\/.* at ([\d.]+) PM/.exec(f.pic) || [])[1]] || null; };
const wfEl = {rows: [], mods: [], brief: null};
let WF_START = 0, wfOpen, wfStep = -1, titleSize = 72, titleLead = 72, titleRise = 0;

const modTop = (i, open, count) => open === i ? -EXTRA + M + HEAD : 1080 + EXTRA - M - 35 - (open === null ? 0 : BAR + 25) - (count - 1 - i - (open !== null && i < open ? 1 : 0)) * 60;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const src = p => encodeURI(p);

function dateOf(p) {
  const file = decodeURI(p).split('/').pop();
  if (/^media\/aerial\//.test(p)) return /2015-12-10/.test(file) ? '' : (file.match(/-((?:19|20)\d\d)-\d\d-\d\d/) || [])[1] || '';
  if (!/^media\/(1-condition|2-impact)\//.test(p)) return '';
  const part = file.split(' - ')[2] || '';
  return /museum years/.test(part) ? '1957 to 1990' : /(?:1[89]|20)\d\d/.test(part) ? part.replace(/^./, c => c.toUpperCase()) : '';
}
const pic = (p, cls) => {
  const z = PFM.size[p] || [], img = `<img ${/museum plan/.test(p) ? `data-scan="${esc(p)}"` : `src="${src(p)}"`} width="${z[0] || ''}" height="${z[1] || ''}" alt="" loading="lazy" decoding="async"${cls ? ` class="${cls}"` : ''}>`, d = dateOf(p);
  return d ? `<figure><figcaption>${esc(d)}</figcaption>${img}</figure>` : img;
};
const paras = a => a.map(p => `<p>${esc(p)}</p>`).join('');

let turned = null;
function backOf(step, img) {
  const file = decodeURI(img.getAttribute('src')).split('/').pop(), named = /^\d+ /.test(file), esri = file.match(/esri-(\d{4}-\d\d-\d\d)/);
  const label = named ? file.replace(/^\d+ /, '').replace(/\.\w+$/, '') : esri ? 'Aerial photograph, Esri' + (/2015/.test(esri[1]) ? '' : ', ' + esri[1]) : '';
  const b = step.box || {}, own = [b.name, b.story, b.register, b.source];
  return (step.k === 'image' ? img.classList.contains('aerial') ? [label] : own : [label, ...own]).filter(Boolean);
}
function turnCard(img, lines) {
  const same = turned && turned.img === img; closeCard(); if (same || !lines.length || !img.naturalWidth) return;
  const box = img.closest('.set'), sc = box.getBoundingClientRect().width / box.offsetWidth, a = img.getBoundingClientRect(), b = box.getBoundingClientRect();
  const d = document.createElement('div'); d.className = 'back'; d.innerHTML = lines.map(x => `<span>${esc(x)}</span>`).join('');
  Object.assign(d.style, {left: (a.left - b.left) / sc + 'px', top: (a.top - b.top) / sc + 'px', width: a.width / sc + 'px', height: a.height / sc + 'px'});
  d.addEventListener('click', e => { e.stopPropagation(); closeCard(); });
  box.appendChild(d); img.classList.add('turned');
  requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('on')));
  turned = {img, d};
}
function closeCard() { if (!turned) return; turned.img.classList.remove('turned'); turned.d.remove(); turned = null; }

function pack(el, W, H) {
  const imgs = [...el.querySelectorAll('img')]; if (!imgs.length) return;
  const ar = imgs.map(im => im.naturalWidth ? im.naturalWidth / im.naturalHeight : (+im.getAttribute('width') || 4) / (+im.getAttribute('height') || 3));
  const CAP = el.querySelector('figcaption') ? 20 : 0, sum = a => a.reduce((x, y) => x + y, 0);
  let best = {h: 0};
  for (let per = 1; per <= imgs.length; per++) {
    const rows = Math.ceil(imgs.length / per); let h = (H + M) / rows - M - CAP;
    for (let i = 0; i < imgs.length; i += per) { const row = ar.slice(i, i + per); h = Math.min(h, (W - (row.length - 1) * M) / sum(row)); }
    if (h > best.h) best = {h, per};
  }
  const {h, per} = best, rows = Math.ceil(imgs.length / per);
  imgs.forEach((im, i) => {
    const item = im.closest('figure') || im, at = i % per, r = (i - at) / per, row = ar.slice(i - at, i - at + per);
    const x = W - sum(row.slice(at)) * h - (row.length - 1 - at) * M, y = H - (rows - r) * (h + CAP) - (rows - 1 - r) * M;
    im.style.height = h + 'px'; im.style.width = ar[i] * h + 'px';
    item.style.left = x + 'px'; item.style.top = y + (item === im ? CAP : 0) + 'px';
  });
}

function wordsHTML(steps) {
  const q = x => esc(x).replace(/"/g, '&quot;');
  let words = '', n = 0, inP = false, inSay = false;
  steps.forEach(f => {
    f.from = n;
    if (f.sub || (f.says.length && !inSay)) { words += (inP ? '</p>' : '') + (inSay ? '</div>' : '') + '<div class="say">' + (f.sub ? `<b data-t="${q(f.sub)}"></b>` : ''); inP = false; inSay = true; if (f.sub) n++; }
    f.says.forEach(w => {
      if (w.np || !inP) { words += (inP ? '</p>' : '') + '<p>'; inP = true; words += `<span data-t="${q(w.t)}"></span>`; }
      else words += `<span data-t="${q(' ' + w.t)}"></span>`;
      n++;
    });
    f.upto = n;
  });
  return words + (inP ? '</p>' : '') + (inSay ? '</div>' : '');
}
function handleWords(d) {
  const col = d.querySelector('.words'), rail = d.querySelector('.rail');
  col.addEventListener('wheel', e => { if (col.classList.contains('long')) e.stopPropagation(); }, {passive: true});
  const drag = e => { const q = rail.getBoundingClientRect(); col.scrollTop = Math.max(0, Math.min(1, (e.clientY - q.top) / q.height)) * (col.scrollHeight - col.clientHeight); };
  col.addEventListener('scroll', () => slide(d));
  rail.addEventListener('pointerdown', e => { rail.setPointerCapture(e.pointerId); drag(e); });
  rail.addEventListener('pointermove', e => { if (rail.hasPointerCapture(e.pointerId)) drag(e); });
}

function buildWorkflow() {
  const mk = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html || ''; wf.appendChild(d); return d; };
  wfEl.brief = mk('brief', `<h3>Brief</h3><div>${paras(PFM.brief)}</div>`);
  ROWS.forEach((r, i) => {
    const words = wordsHTML(r.steps);
    const d = mk('sec', `<div class="words"><div class="in">${words}</div></div><div class="rail"><b></b><i></i></div>` +
      `<div class="zone">${r.steps.map(f => `<div class="set">${standOf(f) ? '' : pic(f.pic, f.cls)}</div>`).join('')}</div><div class="bar"><i></i></div>`);
    d.querySelectorAll('.set').forEach((el, k) => {
      el.addEventListener('click', e => { const img = e.target.closest('img'); if (img && wfOpen === i && wfStep === k) turnCard(img, backOf(r.steps[k].step, img)); });
      el.querySelectorAll('img').forEach(im => im.addEventListener('load', () => { if (wfOpen === i) placeSection(i); }));
    });
    d.querySelectorAll('img[data-scan]').forEach(plan);
    handleWords(d);
    const bar = d.querySelector('.bar');
    bar.addEventListener('click', e => { const q = bar.getBoundingClientRect(); jumpToStep(i, stepAt(q, e.clientX, r.steps.length)); });
    wfEl.rows.push(d);
    const m = mk('mod', `<i></i><span>${r.lines.map(esc).join('<br>')}</span>`);
    m.addEventListener('click', () => { if (wfOpen !== i) clearPhotos(() => jumpToStep(i, 0)); });
    wfEl.mods.push(m);
  });
  const hidden = mk('b', '<div></div>'); hidden.hidden = true; buildMemoir(hidden.firstChild);
  buildMore(); buildPages();
  addEventListener('keydown', e => { if (e.key === 'Escape' && wfOpen !== null) { t = WF_START + 0.01; scrolled = true; } });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { sizeTitles(); layoutWorkflow(wfOpen === undefined ? null : wfOpen); });
}

function sizeTitles() {
  const probe = document.createElement('span'); probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:400 100px/1 var(--font);letter-spacing:-0.05em';
  wf.appendChild(probe);
  let widest = 1; ROWS.forEach(r => r.lines.forEach(l => { probe.textContent = l; widest = Math.max(widest, probe.offsetWidth); }));
  probe.remove(); titleSize = Math.min(72, Math.floor(COL / widest * 100));

  const c = document.createElement('canvas').getContext('2d'); c.font = `400 ${titleSize}px ${getComputedStyle(wf).getPropertyValue('--font')}`;
  const m = c.measureText('H'), cap = m.actualBoundingBoxAscent;
  titleLead = Math.round(cap) + 21;

  titleRise = (titleLead - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent - cap;

  [['--up', '400 21px', 22], ['--up-b', '700 28px', 28]].forEach(([v, f, lead]) => { c.font = `${f} ${getComputedStyle(wf).getPropertyValue('--font')}`; const n = c.measureText('Th'); wf.style.setProperty(v, -((lead - n.fontBoundingBoxAscent - n.fontBoundingBoxDescent) / 2 + n.fontBoundingBoxAscent - n.actualBoundingBoxAscent) + 'px'); });
  wf.style.setProperty('--title', titleSize + 'px'); wf.style.setProperty('--lead', titleLead + 'px');
}

function dates(x) {
  const t = x.dataset.t.replace(/\([^)]*\)/g, m => ' '.repeat(m.length)), all = [...t.matchAll(/\b(?:19|20)\d\d\b/g)].map(m => ({y: m[0], at: m.index}));
  return all.length > 1 ? [{from: all[0], to: all[all.length - 1]}] : all.map(a => ({from: a}));
}
function markDates(d) {
  const box = d.querySelector('.in'), k = box.getBoundingClientRect().width / box.offsetWidth || 1, top = box.getBoundingClientRect().top;
  const rowOf = (x, at) => {
    const w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); let n, left = at;
    while (n = w.nextNode()) { if (left < n.data.length) { const r = document.createRange(); r.setStart(n, left); r.setEnd(n, left + 1); const q = r.getBoundingClientRect(); return (q.top + q.height / 2 - top) / k; } left -= n.data.length; }
    return 0;
  };
  let last = '';
  d.querySelectorAll('[data-t]').forEach(x => {
    if (!x.marks) x.marks = dates(x).map(m => { const el = document.createElement('i'); el.className = 'date' + (m.to ? ' span' : ''); el.innerHTML = `<em>${m.from.y}</em>` + (m.to ? `<em>${m.to.y}</em>` : ''); box.appendChild(el); return {...m, el}; });
    x.marks.forEach(m => {
      const off = x.classList.contains('off'), twice = !m.to && m.from.y === last; m.el.hidden = off || twice; if (off) return; last = (m.to || m.from).y;
      const a = rowOf(x, m.from.at); m.el.style.top = a + 'px'; m.el.style.height = m.to ? rowOf(x, m.to.at) - a + 'px' : 0;
    });
  });
}
const stepAt = (q, x, n) => Math.round(Math.max(0, Math.min(1, ((x - q.left) / q.width * 275 - 11) / 253)) * (n - 1));
let typing = null;
function write(els, upto) {
  let left = upto;
  els.forEach(x => {
    const full = x.dataset.t, n = Math.max(0, Math.min(full.length, left)); left -= full.length;
    (x.marks || []).forEach(m => m.el.classList.toggle('on', n > m.from.at));
    x.innerHTML = esc(full.slice(0, n)) + (n < full.length ? `<s>${esc(full.slice(n))}</s>` : '');
  });
}
function stopTyping() { if (!typing) return; cancelAnimationFrame(typing.raf); write(typing.els, Infinity); typing = null; }
function type(els, wait, over = 4) {
  stopTyping();
  const total = els.reduce((a, x) => a + x.dataset.t.length, 0), rate = Math.max(70, total / over), from = performance.now() + wait;
  write(els, 0);
  const tick = now => {
    const n = Math.floor(Math.max(0, now - from) / 1000 * rate);
    write(els, n);
    if (n >= total) typing = null; else typing.raf = requestAnimationFrame(tick);
  };
  typing = {els, raf: requestAnimationFrame(tick)};
}

function showWords(d, f, wait) {
  const all = [...d.querySelectorAll('[data-t]')], was = d.querySelector('.words').scrollTop, had = +d.dataset.said, fresh = f.upto > had && f.upto > f.from;
  stopTyping();
  all.forEach((el, n) => { el.classList.toggle('off', n >= f.upto); if (n < (fresh ? f.from : f.upto)) write([el], Infinity); });
  d.querySelectorAll('.say, .say p').forEach(el => { el.style.display = el.querySelector('[data-t]:not(.off)') ? '' : 'none'; });
  const last = all[f.upto - 1], now = last && last.closest('.say');
  d.querySelectorAll('.say').forEach(el => el.classList.toggle('now', el === now));
  if (fresh) type(all.slice(f.from, f.upto), wait);
  if (d.fit) d.fit(); else fitWords(wfEl.rows.indexOf(d));
  d.dataset.said = f.upto;

  const box = d.querySelector('.words'), line = last && (last.closest('p') || last);

  const moved = had ? was - box.scrollTop : 0; if (Math.abs(moved) > 1) d.querySelector('.in').animate([{top: -moved + 'px'}, {top: 0}], {duration: 900, easing: 'cubic-bezier(.45,0,.2,1)'});
  box.scrollTo({top: line ? Math.max(0, line.offsetTop + line.offsetHeight + TAIL - box.clientHeight) : 0, behavior: 'smooth'});
}

function jumpToStep(i, k) { t = WF_START + OVERVIEW_SECONDS + ROW_AT[i] + k * STEP_SECONDS + 0.001; scrolled = true; }

const UNDER = 50, BAR = 25;
const TAIL = 7;
function fitWords(i) { fitColumn(wfEl.rows[i], ROWS[i].lines.length); }
function fitColumn(d, count) {
  const TOP = -EXTRA + M, BOT = 1080 + EXTRA - M, words = d.querySelector('.words'), rail = d.querySelector('.rail'), top = TOP + HEAD - titleRise + count * titleLead + M;
  const low = BOT - BAR;
  markDates(d); d.querySelectorAll('[data-t]:not(.off)').forEach(x => { if (!typing || !typing.els.includes(x)) x.marks.forEach(m => m.el.classList.add('on')); });
  const room = low - UNDER - top, end = [...d.querySelectorAll('[data-t]:not(.off)')].pop(), foot = end && (end.closest('p') || end), need = foot ? foot.offsetTop + foot.offsetHeight : 0, tall = Math.min(need, room);
  words.style.top = rail.style.top = top + 'px'; d.querySelector('.in').style.height = need + TAIL + 'px'; words.style.height = tall + TAIL + 'px'; rail.style.height = tall + 'px';
  d.querySelector('.bar').style.top = low + 'px';
  words.classList.toggle('long', need > room); rail.classList.toggle('on', need > room); slide(d);
}

function slide(d) { const w = d.querySelector('.words'), max = w.scrollHeight - w.clientHeight; d.querySelector('.rail i').style.top = (max > 0 ? w.scrollTop / max : 0) * 100 + '%'; }

const LEVEL = [0.3504995, -0.01741251, 40.88748, 0.01365403, 0.3309573, 16.03556, 1.241679e-05, -3.877388e-05, 1.0];
function plan(im) {
  const scan = new Image();
  scan.onload = () => {
    const w = scan.naturalWidth, h = scan.naturalHeight, W = 1200, H = 2012, c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(scan, 0, 0); const p = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h);
    for (let i = 0; i < g.length; i++) g[i] = 0.299 * p[4 * i] + 0.587 * p[4 * i + 1] + 0.114 * p[4 * i + 2];
    const most = (a, w, h, r) => { const line = (n, m, at) => { for (let j = 0; j < m; j++) { const v = new Float32Array(n); for (let i = 0; i < n; i++) { let t = -1; for (let k = Math.max(0, i - r); k <= Math.min(n - 1, i + r); k++) t = Math.max(t, a[at(k, j)]); v[i] = t; } for (let i = 0; i < n; i++) a[at(i, j)] = v[i]; } }; line(w, h, (i, j) => j * w + i); line(h, w, (i, j) => i * w + j); return a; };
    const soft = (a, w, h, r, times) => { const line = (n, m, at) => { const v = new Float32Array(n); for (let j = 0; j < m; j++) { let t = 0; const e = i => a[at(Math.max(0, Math.min(n - 1, i)), j)]; for (let k = -r; k <= r; k++) t += e(k); for (let i = 0; i < n; i++) { v[i] = t / (2 * r + 1); t += e(i + r + 1) - e(i - r); } for (let i = 0; i < n; i++) a[at(i, j)] = v[i]; } }; while (times--) { line(w, h, (i, j) => j * w + i); line(h, w, (i, j) => i * w + j); } return a; };
    const paper = soft(most(g.slice(), w, h, 4), w, h, 14, 2), ink = g.map((v, i) => 1 - Math.min(1.05, v / paper[i]));
    const cubic = t => [((-0.75 * t + 1.5) * t - 0.75) * t, (1.25 * t - 2.25) * t * t + 1, ((-1.25 * t + 1.5) * t + 0.75) * t, (0.75 * t - 0.75) * t * t];
    let d = new Float32Array(W * H); const m = LEVEL;
    for (let v = 0, i = 0; v < H; v++) for (let u = 0; u < W; u++, i++) {
      const q = m[6] * u + m[7] * v + m[8], a = (m[0] * u + m[1] * v + m[2]) / q, b = (m[3] * u + m[4] * v + m[5]) / q; if (a < 8 || b < 6 || a > w - 9 || b > h - 7) continue;
      const a0 = Math.floor(a), b0 = Math.floor(b), A = cubic(a - a0), B = cubic(b - b0); let s = 0;
      for (let k = 0; k < 4; k++) for (let l = 0; l < 4; l++) s += ink[(b0 + k - 1) * w + a0 + l - 1] * B[k] * A[l];
      d[i] = Math.max(0, Math.min(1, s));
    }
    d = soft(d, W, H, 1, 1); const near = soft(most(d.slice(), W, H, 5), W, H, 2, 2), step = (v, l, t) => { v = Math.max(0, Math.min(1, (v - l) / (t - l))); return v * v * (3 - 2 * v); };
    const o = d.map((v, i) => { const wall = step(near[i], 0.34, 0.5); return wall * step(v / Math.max(near[i], 0.2), 0.46, 0.66) * step(v, 0.12, 0.2) + (1 - wall) * step(v, 0.1, 0.3); });
    const seen = new Uint8Array(W * H), stack = [];
    for (let s = 0; s < o.length; s++) { if (seen[s] || o[s] < 0.2) continue; const own = [s]; seen[s] = 1; stack.push(s); while (stack.length) { const i = stack.pop(), u = i % W; for (const j of [i - W, i + W, u ? i - 1 : -1, u < W - 1 ? i + 1 : -1]) if (j >= 0 && j < o.length && !seen[j] && o[j] >= 0.2) { seen[j] = 1; own.push(j); stack.push(j); } } if (own.length < 14) own.forEach(i => o[i] = 0); }
    c.width = W; c.height = H; const r = x.createImageData(W, H); for (let i = 0; i < o.length; i++) { r.data[4 * i] = r.data[4 * i + 1] = r.data[4 * i + 2] = 0x2D; r.data[4 * i + 3] = o[i] * 255; }
    x.putImageData(r, 0, 0); c.toBlob(b => { im.src = URL.createObjectURL(b); });
  };
  scan.src = src(im.dataset.scan);
}
let GRAIN = 0.7;

const HOUSE = [[0.4409, 0.4088], [0.4612, 0.3986], [0.5731, 0.3581], [0.5832, 0.3176], [0.6239, 0.3176], [0.6315, 0.3581], [0.6569, 0.4493], [0.6696, 0.5034], [0.6645, 0.5338], [0.6391, 0.5405], [0.6188, 0.5169], [0.5146, 0.5574], [0.507, 0.5912], [0.4752, 0.5912], [0.4701, 0.5541], [0.474, 0.5034], [0.4612, 0.4595], [0.4422, 0.4493]], HOUSE_2013 = [[0.4155, 0.3615], [0.5502, 0.3007], [0.6188, 0.3378], [0.6569, 0.3784], [0.6569, 0.4291], [0.6696, 0.5], [0.6671, 0.5304], [0.6341, 0.5372], [0.6137, 0.5169], [0.5222, 0.5574], [0.507, 0.5878], [0.4714, 0.5878], [0.4638, 0.5507], [0.4384, 0.527], [0.4307, 0.4932], [0.4435, 0.4662]], REST = 0.7;
function house(im, w, h) {
  const f = im.getAttribute('src'); if (!/-aligned/.test(f)) return null;
  const c = document.createElement('canvas'); c.width = 260; c.height = Math.round(260 * h / w); const x = c.getContext('2d');
  x.beginPath(); (/2013/.test(f) ? HOUSE_2013 : HOUSE).forEach(([a, b]) => x.lineTo(a * c.width, b * c.height)); x.fill();
  const g = document.createElement('canvas'); g.width = w; g.height = h; const y = g.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, 0, 0, w, h);
  return y.getImageData(0, 0, w, h).data;
}
function dither(im, any) {
  if (!im || !im.naturalWidth || !/^media\/(1-condition|2-impact|aerial)\/.*\.(jpg|png)$/.test(im.getAttribute('src')) && !any) return;
  const dpr = devicePixelRatio || 1, q = im.getBoundingClientRect(), k = im.offsetWidth ? q.width / im.offsetWidth : 0; if (!k || im.classList.contains('turned')) return;
  const c = Math.max(1, Math.round(GRAIN * k * dpr)), w = Math.round(q.width * dpr / c), h = Math.round(q.height * dpr / c), key = [w, h, c].join();
  let cv = im.nextElementSibling; if (!cv || cv.tagName !== 'CANVAS') { cv = document.createElement('canvas'); im.after(cv); }

  const X = Math.round(q.left * dpr), Y = Math.round(q.top * dpr);
  Object.assign(cv.style, {left: im.offsetLeft + (X / dpr - q.left) / k + 'px', top: im.offsetTop + (Y / dpr - q.top) / k + 'px', width: w * c / dpr / k + 'px', height: h * c / dpr / k + 'px'});
  if (im.dithered === key) return;
  const g = document.createElement('canvas'); g.width = w; g.height = h; const x = g.getContext('2d', {willReadFrequently: true});
  x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, w, h);
  let d; try { d = x.getImageData(0, 0, w, h); } catch (e) { cv.remove(); return; }
  const p = d.data, n = w * h, v = new Float32Array(n), hist = new Uint32Array(256);
  for (let i = 0; i < n; i++) { v[i] = 0.299 * p[4 * i] + 0.587 * p[4 * i + 1] + 0.114 * p[4 * i + 2]; hist[v[i] | 0]++; }
  let lo = 0, hi = 255; for (let a = 0; (a += hist[lo]) < n * 0.01;) lo++; for (let a = 0; (a += hist[hi]) < n * 0.01;) hi--;
  const own = house(im, w, h), span = Math.max(1, hi - lo); for (let i = 0; i < n; i++) v[i] = (v[i] - lo) / span;
  for (let r = 0, i = 0; r < h; r++) for (let u = 0; u < w; u++, i++) {
    const on = v[i] > 0.5, e = (v[i] - (on ? 1 : 0)) / 8, a = u < w - 1, b = r < h - 1;
    if (a) v[i + 1] += e; if (u < w - 2) v[i + 2] += e;
    if (b) { if (u) v[i + w - 1] += e; v[i + w] += e; if (a) v[i + w + 1] += e; if (r < h - 2) v[i + 2 * w] += e; }
    p[4 * i] = on ? 0xCE : 0x2D; p[4 * i + 1] = on ? 0xCE : 0x2D; p[4 * i + 2] = on ? 0xC8 : 0x2D; p[4 * i + 3] = 255;
    if (own && !on) { const a = 1 - REST - (1 - REST) * own[4 * i + 3] / 255; p[4 * i] += (0xCE - 0x2D) * a; p[4 * i + 1] += (0xCE - 0x2D) * a; p[4 * i + 2] += (0xC8 - 0x2D) * a; }
  }
  x.putImageData(d, 0, 0);
  cv.width = w * c; cv.height = h * c; const o = cv.getContext('2d'); o.imageSmoothingEnabled = false; o.drawImage(g, 0, 0, w * c, h * c);
  im.dithered = key; im.classList.add('drawn');
}

function placeSection(i) {
  const TOP = -EXTRA + M, BOT = 1080 + EXTRA - M, d = wfEl.rows[i], W = 1920 - M - ZONE_X, H = BOT - TOP - HEAD;
  const zone = d.querySelector('.zone'); Object.assign(zone.style, {left: ZONE_X + 'px', top: TOP + HEAD + 'px', width: W + 'px', height: H + 'px'});
  zone.querySelectorAll('.set').forEach((el, n) => { pack(el, W, H); if (n === wfStep) dither(el.querySelector('img')); });
  fitWords(i);
}

function layoutWorkflow(open) {
  const TOP = -EXTRA + M, BOT = 1080 + EXTRA - M;
  wfEl.mods.forEach((m, i) => {
    m.style.top = modTop(i, open, ROWS.length) + 'px';
    m.classList.toggle('open', i === open); m.classList.toggle('past', open !== null && i < open);
    m.querySelector('span').style.top = (i === open ? -titleRise : 0) + 'px';
  });
  wfEl.rows.forEach((d, i) => { if (i !== open || !d.classList.contains('open')) d.querySelector('.rail').style.height = 0; d.classList.toggle('open', i === open); d.dataset.said = 0; if (i === open) placeSection(i); });
  const b = wfEl.brief.style; b.top = TOP + 'px'; b.height = (BOT - ROWS.length * 60 - M - TOP) + 'px';
  wf.classList.toggle('is-open', open !== null);
  placePages();
}

function drawWorkflow(t) {
  const a = Math.max(0, Math.min(1, (t - STRIP_END) / END_FADE));
  wf.style.opacity = a; wf.classList.toggle('on', a > 0.5);
  const u = t - WF_START - OVERVIEW_SECONDS;
  let open = null; if (u >= 0) { open = ROWS.length - 1; for (let i = 0; i < ROWS.length; i++) if (u < ROW_AT[i] + ROW_T[i]) { open = i; break; } }
  const fresh = open !== wfOpen;
  if (fresh) { closeCard(); stopTyping(); wfOpen = open; wfStep = -1; layoutWorkflow(open); }
  if (open === null) { if (fresh) standAt(null); return; }
  if (fresh) clearPhotos();
  const r = ROWS[open], k = Math.max(0, Math.min(r.steps.length - 1, Math.floor((u - ROW_AT[open]) / STEP_SECONDS)));
  if (k === wfStep) return;
  wfStep = k; closeCard();
  const d = wfEl.rows[open];
  showWords(d, r.steps[k], (fresh ? 900 : 150) + Verse.left(r.steps[k].pic === 'verse'));
  const sets = [...d.querySelectorAll('.set')]; standAt(standOf(r.steps[k]));
  dither(sets[k].querySelector('img')); setTimeout(() => { if (wfOpen === open && sets[k + 1]) dither(sets[k + 1].querySelector('img')); }, 700);
  const from = sets.findIndex(el => el.classList.contains('on')), above = n => /^media\/aerial\//.test((r.steps[n] || {}).pic || '');
  d.querySelector('.zone').classList.toggle('melt', above(from) && above(k));
  sets.forEach((el, n) => el.classList.toggle('on', n === k));
  d.querySelector('.bar').style.setProperty('--p', k / Math.max(1, r.steps.length - 1));
}
