const VIEWS = [['brief', 'Brief'], ['narrative', 'Narrative'], ['workflow', 'Workflow'], ['model', 'Model'], ['storyboard', 'Storyboard'], ['report', 'Reporting Platform'], ['proof', 'Proof of Concept'], ['framing', 'More']];
let view = 'brief';

const MARKS = {workflow: ['Explore Workflow', 'Exit Workflow'], model: ['Launch Model', 'Close Model'], storyboard: ['Narrate', 'Exit Story'], report: ['Launch Platform', 'Close Platform']};
const markHTML = v => `<button class="lay launch"><i></i><span>${MARKS[v][0]}</span></button>`, markOf = v => wf.querySelector(`.page[data-v="${v}"] .lay`);

function turnMark(v, on, move, done) {
  const b = markOf(v); b.turns = [setTimeout(() => b.classList.toggle('up', on), move), setTimeout(() => { b.lastChild.textContent = MARKS[v][+on]; b.classList.remove('mute'); }, done)]; b.classList.add('mute'); b.blur();
}
function dropMark(v) { const b = markOf(v); (b.turns || []).forEach(clearTimeout); b.classList.remove('up', 'mute'); b.lastChild.textContent = MARKS[v][0]; }

function buildPages() {
  const menu = document.createElement('div'); menu.className = 'menu';
  menu.innerHTML = '<i class="home" title="Start"></i>' + VIEWS.map(([k, name]) => `<span data-v="${k}">${name}</span>`).join('');
  menu.addEventListener('click', e => { if (e.target.dataset.v) setView(e.target.dataset.v); else if (e.target.classList.contains('home')) home(); });
  wf.appendChild(menu);
  const page = (k, html, cls) => { const d = document.createElement('div'); d.className = 'page' + (cls ? ' ' + cls : ''); d.dataset.v = k; d.innerHTML = html; wf.appendChild(d); };
  page('brief', `<h3>Brief</h3><div class="text">${PFM.briefBoard.map(p => `<p>${p.split(/(\[\[.+?\]\])/).filter(Boolean).map(s => { const c = /^\[\[(.+?)\|(.+?)\]\]$/.exec(s), w = esc(c ? c[1] : s); return `<span${c ? ` class="cue" data-go="${c[2]}"` : ''} data-t="${w.replace(/"/g, '&quot;')}">${w}</span>`; }).join('')}</p>`).join('')}</div><div class="view3d"></div><div class="hint">Click on dark text for visual context</div><div class="rim"><i></i><i></i><i></i><i></i></div>`);
  wf.querySelector('.page[data-v="brief"] .text').addEventListener('click', e => {
    if (e.currentTarget.querySelector('s')) return stopTyping(); const c = e.target.closest('.cue'); if (!c) return; const was = c.classList.contains('on');
    wf.querySelectorAll('.cue.on').forEach(x => x.classList.remove('on'));
    const back = was && strayed; strayed = false; c.classList.toggle('on', !was || back);
    Model.go(was && !back ? 'landing' : c.dataset.go);
  });
  page('narrative', openingHTML());
  page('workflow', diagramHTML());
  page('model', '<h3>Model</h3><div class="view3d"></div><div class="picked"></div>' + markHTML('model') + `<button class="lay site"><svg viewBox="0 0 21.5 21.5"><path d="${STAR}"/></svg><span>Site Off</span></button>`);
  const stand = document.createElement('div'); stand.className = 'stand'; stand.innerHTML = '<div class="view3d"></div><div class="rim"><i></i><i></i><i></i><i></i></div>'; wf.appendChild(stand);
  page('storyboard', boardHTML());
  page('report', '<h3>Reporting Platform</h3><div class="home-plat"></div>' + markHTML('report'));
  page('proof', '<h3>Proof of Concept</h3>');
  page('framing', '<h3>More</h3>');
  wf.querySelectorAll('.rim i').forEach(i => { i.innerHTML = `<svg viewBox="0 0 21.5 21.5"><path d="${STAR}"/></svg>`; });
  handleModel(); handleBoard(); handleDiagram(); handleOpening(); handleSite(); ['model', 'report'].forEach(v => markOf(v).addEventListener('click', () => launch(!wf.classList.contains('launched')))); addEventListener('keydown', e => { if (e.key === 'Escape') { launch(false); if (view === 'framing') goMore(null); } });

  const held = () => view !== 'narrative' && t >= STRIP_END;
  addEventListener('wheel', e => {
    if (!held()) return;
    e.stopImmediatePropagation(); if (view === 'framing') return wheelMore(e); if (view === 'workflow') flowWheel(e.deltaY); if (view === 'storyboard') boardWheel(Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY);
    if ((view === 'model' || view === 'brief') && e.target.closest('.view3d')) { Model.orbit(0, 0, Math.exp(e.deltaY * 0.0012)); strayed = true; }
  }, {capture: true, passive: true});
  addEventListener('keydown', e => { if (held() && (e.code === 'Space' || e.key.startsWith('Arrow'))) { e.stopImmediatePropagation(); if (view === 'storyboard') boardKey(e); if (view === 'workflow') { e.preventDefault(); flowStep(/Up|Left/.test(e.key) ? -1 : 1); } if (view === 'framing') { e.preventDefault(); stepMore(/Up|Left/.test(e.key) ? -1 : 1); } } }, true);
  setView('brief', true);
  let last = performance.now();
  (function hold() {
    requestAnimationFrame(hold); const now = performance.now(), dt = (now - last) / 1000; last = now;
    if (back) {
      const k = Math.min(1, (now - back.t0) / back.ms), e = k * k * (3 - 2 * k); t = back.from * (1 - e); scrolled = true;
      if (k === 1) { back = null; arrived = false; t = 0; scrolled = false; playing = true; openBrief.seen = false; wf.querySelectorAll('.cue.on').forEach(x => x.classList.remove('on')); setView('brief', true); }
    } else if (view !== 'narrative' && t >= STRIP_END && t < WF_START + 0.5) t = Math.min(WF_START + 0.5, t + dt);
    else if (view !== 'narrative' && t > WF_START + 0.5) t = WF_START + 0.5;
  })();
}

let back = null;
function home() { if (!back) back = {from: t, t0: performance.now(), ms: Math.min(8000, Math.max(2500, t * 40))}; }

function launch(on) {
  if (launch.busy || on === wf.classList.contains('launched') || !/model|report/.test(view)) return; const v = view; launch.busy = true;

  wf.classList.add('clear'); wf.classList.remove('launched'); turnMark(v, on, 450, 1600);
  launch.phase = [setTimeout(() => { if (on && v === 'report') Platform.into(wf.querySelector('.home-plat')); if (on && v === 'model') openModel(); }, 450),
    setTimeout(() => { wf.classList.toggle('launched', on); wf.classList.toggle('clear', on); launch.busy = false; }, 1600)];
}
function dropLaunch() { (launch.phase || []).forEach(clearTimeout); launch.busy = false; wf.classList.remove('launched', 'clear'); dropMark('model'); dropMark('report'); }

function setView(k, quiet) {
  if (k !== view) { if (view === 'storyboard') { dropStory(); boardRest(); } if (view === 'workflow') dropFlow(); dropLaunch(); }
  if (k === 'brief' && (quiet || k !== view)) typeBrief();
  const held = !quiet && k !== view && /brief|model|narrative/.test(view), then = f => held ? setTimeout(() => { if (view === k) f(); }, 320) : f();
  view = k; wf.dataset.view = k; if (k !== 'narrative') standAt(null);
  if (k === 'narrative') { scrolled = true; makePhotos(); } else clearPhotos();
  if (k === 'brief') then(openBrief);
  if (k === 'storyboard') openBoard();
  if (k === 'workflow') openDiagram();
  if (more.open !== null) goMore(null);
  if (!quiet && k !== 'narrative') { t = WF_START + 0.5; scrolled = true; }
  wf.querySelectorAll('.menu span').forEach(s => s.classList.toggle('on', s.dataset.v === k));
  placePages();
}

function placePages() {
  const TOP = -EXTRA + M, BOT = 1080 + EXTRA - M;
  wf.querySelector('.menu').style.top = TOP + 'px';
  wf.style.setProperty('--fine', Math.max(0.5, 960 / wf.getBoundingClientRect().width)); wf.style.setProperty('--hair', Math.max(0.667, 1.5 * 1920 / wf.getBoundingClientRect().width / (devicePixelRatio || 1)) + 'px');
  wf.querySelectorAll('.page, .stand').forEach(d => { d.style.top = TOP + 'px'; d.style.height = (BOT - TOP) + 'px'; });

  const h = wf.querySelector('.page[data-v="brief"] h3'), c = document.createElement('canvas').getContext('2d'); c.font = getComputedStyle(h).font;
  const m = c.measureText('B'); if (m.fontBoundingBoxAscent) wf.querySelectorAll('.page').forEach(d => d.querySelector('h3').style.marginTop = -((80 - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent - m.actualBoundingBoxAscent) + 'px');
  placeBoard(TOP, BOT); placeFlow(); placeMore();

  const level = (el, high) => { c.font = getComputedStyle(el).font; const q = c.measureText('B'), a = q.fontBoundingBoxAscent; return a ? (high - a - q.fontBoundingBoxDescent) / 2 + a - q.actualBoundingBoxAscent / 2 : high / 2; };
  wf.querySelectorAll('.lay span').forEach(s => { s.style.top = 10.75 - level(s, 21.5) + 'px'; });
  const nav = wf.querySelector('.menu'), star = nav.querySelector('.home'); star.style.position = 'relative'; star.style.top = level(nav, 35) - 17.5 + 'px';

  const menu = wf.querySelector('.menu'); c.font = getComputedStyle(menu).font; const n = c.measureText('B'); if (n.fontBoundingBoxAscent) menu.style.marginTop = -((35 - n.fontBoundingBoxAscent - n.fontBoundingBoxDescent) / 2 + n.fontBoundingBoxAscent - n.actualBoundingBoxAscent) + 'px';
}

function typeBrief() {
  const all = [...wf.querySelectorAll('.page[data-v="brief"] [data-t]')]; stopTyping(); write(all, 0); clearInterval(typeBrief.wait);
  const go = () => { if (view !== 'brief') { clearInterval(typeBrief.wait); return write(all, Infinity); } if (back || !wf.classList.contains('on')) return; clearInterval(typeBrief.wait); type(all, 800, 6); };
  typeBrief.wait = setInterval(go, 60);
}
function showBrief() { clearInterval(typeBrief.wait); stopTyping(); write([...wf.querySelectorAll('.page[data-v="brief"] [data-t]')], Infinity); }
function openBrief() {
  const page = wf.querySelector('.page[data-v="brief"]'), el = page.querySelector('.view3d'), hint = page.querySelector('.hint'), on = wf.querySelector('.cue.on');
  const show = () => { Model.guide(el); if (on) Model.go(on.dataset.go, true); };
  if (openBrief.seen) { if (Model.ready) show(); return; }

  openBrief.seen = true; el.style.opacity = 0;
  const wait = new Promise(ok => { const go = () => wf.classList.contains('on') ? (hint.classList.add('on'), setTimeout(ok, 4000)) : setTimeout(go, 100); go(); });
  Promise.all([Model.ready ? true : Model.start(), wait]).then(([ok]) => {
    hint.style.opacity = getComputedStyle(hint).opacity; hint.classList.remove('on'); hint.style.transition = 'opacity .6s'; requestAnimationFrame(() => requestAnimationFrame(() => { hint.style.opacity = 0; }));
    if (!ok) { el.dataset.state = 'The model could not be read'; el.style.opacity = 1; return; }
    setTimeout(() => { if (view === 'brief') { show(); Model.build(); } el.style.opacity = 1; }, 700);
  });
}

let standing = null;
function standAt(name) {
  const box = wf.querySelector('.stand'), el = box && box.querySelector('.view3d'), was = standing; standing = name; if (!box) return;
  if (Verse.on) {
    if (!name) { box.classList.remove('on'); return Verse.drop(); }
    return Verse.play(name === 'casing', () => { if (standing && standing !== 'casing') Model.go(standing); });
  }
  if (!name) { box.classList.remove('on'); return; }
  if (name === 'casing') Verse.wait(el); else Verse.ready(el);
  if (Model.ready && was && box.classList.contains('on')) return Model.go(name);
  const show = () => { Model.guide(el, name); box.classList.add('on'); };
  if (Model.ready) return show();
  box.classList.add('on'); el.style.opacity = 0;
  Model.start().then(ok => { if (standing) { if (ok) { Model.guide(el, standing); if (standing !== 'casing') Model.build(); } else el.dataset.state = 'The model could not be read'; } el.style.opacity = 1; });
}
function openModel() {
  const el = wf.querySelector('.page[data-v="model"] .view3d');
  if (Model.ready) return Model.free(el);
  el.dataset.state = 'Loading';
  Model.start().then(ok => { el.dataset.state = ok ? '' : 'The model could not be read'; if (ok && view === 'model') Model.free(el); });
}

function handleSite() {
  const b = wf.querySelector('.site'), word = on => { b.lastChild.textContent = on ? 'Site Off' : 'Site On'; }; let on = true;
  b.addEventListener('click', () => { if (!Model.ready || b.classList.contains('mute')) return; on = !on; Model.site(on); b.classList.add('mute'); setTimeout(() => { word(on); b.classList.remove('mute'); }, 1400); b.blur(); });
  markOf('model').addEventListener('click', () => { on = true; word(on); });
}
let strayed = false;
function handleModel() {
  const name = wf.querySelector('.picked');
  wf.querySelectorAll('.page[data-v="model"] .view3d, .page[data-v="brief"] .view3d, .stand .view3d, .board .view3d').forEach(el => {
    const picks = !!el.closest('[data-v="model"]'); let down = null, far = 0;
    el.addEventListener('pointerdown', e => { down = {x: e.clientX, y: e.clientY, slide: e.shiftKey || e.button === 2}; far = 0; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => {
      if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; down.x = e.clientX; down.y = e.clientY; far += Math.abs(dx) + Math.abs(dy);
      if (down.slide) Model.pan(dx, dy); else Model.orbit(dx, dy); strayed = true;
    });
    el.addEventListener('pointerup', e => {
      if (down && far < 4 && picks) { const g = Model.under(e.clientX, e.clientY); Model.only(g); name.textContent = g || ''; }
      down = null;
    });
    el.addEventListener('contextmenu', e => e.preventDefault());
    if (el.closest('.stand')) { el.addEventListener('dblclick', () => { if (standing) Model.go(standing); }); el.addEventListener('touchmove', e => e.stopPropagation(), {passive: true}); }
  });
}
