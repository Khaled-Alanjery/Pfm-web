const COLS = [54.6, 358, 658, 960, 1262, 1565, 1865], BANDS = {A: [356, 579], B: [579, 801], C: [801, 1022]}, X0 = 25, Y0 = 189;
const STORY = [
  {col: 0, row: 'B', view: 'built', tell: 0}, {col: 0, row: 'C', view: 'builtAbove'},
  {col: 1, row: 'B', view: 'ruin', tell: 1}, {col: 1, row: 'C', view: 'ruinAbove'},
  {col: 2, row: 'B', view: 'wall', tell: 2}, {col: 2, row: 'A', view: 'below'}, {col: 2, row: 'C', view: 'above'},
  {col: 3, row: 'B', view: 'touch', tell: 3},
  {col: 4, row: 'B', view: 'inside', tell: 4}, {col: 4, row: 'C', view: 'under'},
  {col: 5, row: 'B', view: 'behind', tell: 5}];

const TELLS = [
  {t: 'Diwan Khazaal is built', x: 62, w: 290, bottom: 545}, {t: 'Shelled and Damaged in\nthe 1990 - 1991 Gulf War.', x: 378, w: 260, bottom: 545, mid: true},
  {t: 'Then the\nProsthetic Enters', x: 679, w: 260, bottom: 328, mid: true}, {t: 'Fitted to sense\nenvironmental and\nstructural registers through\nthe earthen material', x: 971, w: 280, top: 832, mid: true},
  {t: 'Processing, illuminating,\nand archiving.', x: 1288, w: 270, bottom: 545}, {t: 'Autographic Visualization', x: 1584, w: 290, top: 832}];
const UP = [358, 658, 960, 1262, 1565];
const HOLD = 4600;
const told = {n: 0, live: -1, timer: 0, wheel: 0, last: 0, on: false, pan: 0, big: 1.35, small: 1};

function boardHTML() {
  const px = (l, t, w, h) => `left:${l - X0}px;top:${t - Y0}px;width:${w}px;${h === undefined ? '' : `height:${h}px`}`;
  return `<h3>Storyboard</h3><div class="board rest"><div class="ln v" data-l="0" style="transform:translateX(${36 - X0}px);top:${579 - Y0}px"><i class="mk b"></i></div>` +
    [579, 801].map((y, i) => `<div class="ln h" data-l="h${i}" style="left:${36 - X0}px;top:${y - Y0}px"><i class="mk"></i>${i ? '<i class="mk z"></i>' : ''}</div>`).join('') +
    UP.map((x, i) => `<div class="ln v" data-l="u${i}" style="transform:translateX(${x - X0}px);top:${690 - Y0}px"><i class="mk a"></i><i class="mk b"></i></div>`).join('') +
    STORY.map((f, i) => `<div class="cell" data-i="${i}" style="${px(COLS[f.col], BANDS[f.row][0], COLS[f.col + 1] - COLS[f.col], BANDS[f.row][1] - BANDS[f.row][0])}"><canvas class="kept"></canvas><div class="view3d"></div></div>`).join('') +
    TELLS.map(w => `<div class="tell${w.mid ? ' mid' : ''}" style="left:${w.x - X0}px;width:${w.w}px;${w.top ? `top:${w.top - Y0}px` : `bottom:${863 - (w.bottom - Y0)}px`}"><span data-t="${w.t}">${w.t}</span></div>`).join('') +
    '</div>' + markHTML('storyboard') + '<div class="slider"><b></b><i></i></div>';
}
const board = () => wf.querySelector('.board');
function placeBoard(TOP, BOT) {
  told.high = BOT - TOP; told.small = Math.min(1, (BOT - TOP - 110) / 863); told.big = Math.max(1, Math.min((BOT - TOP) / 765, 1870 / 1248));
  board().parentNode.querySelector('.slider').style.transform = `translateY(${-11 * told.big}px)`; moveBoard();
}

const reach = () => (UP[1] - 36) * told.big, panFor = c => c < 4 ? 0 : reach();

const lastCol = n => n ? Math.max(...STORY.slice(0, n).map(f => f.col)) : 0;
const endAt = n => ((n === STORY.length ? 1884 : n ? COLS[lastCol(n) + 1] : 36) - X0) * told.big - (n ? panFor(lastCol(n)) : 0);
function moveBoard(how) {
  const b = board(), s = told.on ? told.big : told.small, max = reach(); told.pan = Math.max(0, Math.min(max, told.pan));
  b.style.transition = how === 'hand' ? 'none' : ''; b.style.transform = `translateX(${told.on ? -told.pan : 1870 * (1 - s)}px) scale(${s})`;
  placeMark();

  const bar = b.parentNode.querySelector('.slider'), k = bar.lastChild, own = panFor(lastCol(told.n)), edge = 11 * told.big, end = endAt(told.n);
  k.style.transition = how === 'hand' ? 'none' : ''; bar.style.setProperty('--edge', edge + 'px'); bar.style.setProperty('--thin', 0.5 * told.big);
  k.style.transform = `translate(${(own ? edge + (end - edge) * Math.min(1, told.pan / own) : end) - 24}px, -24px) scale(${told.big / 2})`;
  Model.fix(wf.getBoundingClientRect().width / 1920 * told.big);
}

const START = 45, HEADY = 295, RESTY = 234, TALL = UP.slice(1, 3), away = () => told.on && told.pan >= START;
const topOf = x => x === UP[1] && away() ? HEADY : TALL.includes(x) ? 338 : 559;

const firstTop = () => told.on ? HEADY : told.small > 0.995 ? Y0 + 863 - (told.high - RESTY) : 559;

function placeMark() {
  const g = markOf('storyboard'), e = board().querySelector('[data-l="u1"]'), l = board().querySelector('[data-l="0"]');
  const k = told.on ? told.big : 1, y = told.on ? told.high - (Y0 + 863 - HEADY) * k : RESTY;
  g.style.transform = `translate(${(36 - X0) * k - 10.75}px, ${y - 10.75}px) scale(${k})`; g.classList.toggle('bare', away()); e.classList.toggle('under', away());
  if (e.classList.contains('on')) { e.style.top = topOf(UP[1]) - Y0 + 'px'; e.style.height = 1041 - topOf(UP[1]) + 'px'; }
  l.style.top = firstTop() - Y0 + 'px'; l.style.height = told.n ? 579 - firstTop() + 'px' : 0;
}

const FADE = 450, MOVE = 1600;
function telling(on) {
  if (told.busy || on === told.on) return; clearTimeout(told.timer); const b = board(), full = on && told.n, wait = full ? 1300 : FADE;
  told.busy = true; wf.classList.toggle('telling', on); wf.classList.toggle('settling', !on); wf.classList.toggle('growing', on); turnMark('storyboard', on, wait, wait + MOVE);
  if (full) { b.classList.add('clearing'); showFrame(0); }
  told.phase = setTimeout(() => {
    b.classList.remove('clearing'); told.on = on; if (!on) told.pan = 0; moveBoard();
    told.phase = setTimeout(() => { told.busy = false; wf.classList.remove('settling', 'growing'); if (on) { showFrame(1); play(); } else showFrame(STORY.length); }, MOVE);
  }, wait);
}

function dropStory() { clearTimeout(told.timer); clearTimeout(told.phase); told.busy = told.on = false; told.pan = 0; wf.classList.remove('telling', 'settling', 'growing'); board().classList.remove('clearing'); dropMark('storyboard'); moveBoard('hand'); }

function slideOn(way) {
  clearTimeout(told.rest); told.rest = setTimeout(() => {
    const own = panFor(lastCol(told.n)); if (!told.on || told.busy || told.pan === 0 || told.pan === own) return;
    const mid = way > 0 ? 60 : way < 0 ? own - 60 : own / 2; told.pan = told.pan > mid ? own : 0; told.easing = performance.now() + MOVE; moveBoard();
  }, 220);
}

function hold() { if (performance.now() < (told.easing || 0)) { told.pan = -new DOMMatrix(getComputedStyle(board()).transform).e; told.easing = 0; } }

function slideTo(x) {
  let n = told.n; for (let i = n + 1; i <= STORY.length; i++) if (endAt(i) <= x + 12) n = i; if (n > told.n) return showFrame(n);
  const own = panFor(lastCol(told.n)), edge = 11 * told.big, end = endAt(told.n); if (own) { told.easing = 0; told.pan = own * Math.max(0, Math.min(1, (x - edge) / (end - edge))); moveBoard('hand'); slideOn(); }
}

function pullLines(n) {
  const b = board(), l = k => b.querySelector(`[data-l="${k}"]`), last = STORY[n - 1], cols = n ? Math.max(...STORY.slice(0, n).map(f => f.col)) : -1, whole = n === STORY.length;
  l(0).style.top = firstTop() - Y0 + 'px'; l(0).style.height = n ? 579 - firstTop() + 'px' : 0; l(0).classList.toggle('on', n > 0);
  ['h0', 'h1'].forEach((k, i) => { const on = n > (i ? 1 : 0), to = whole ? 1884 : COLS[cols + 1]; l(k).style.width = on ? to - 36 + 'px' : 0; l(k).classList.toggle('on', on); });
  UP.forEach((x, i) => { const on = cols > i || (cols === i + 1), e = l('u' + i), top = topOf(x); e.style.top = (on ? top : 690) - Y0 + 'px'; e.style.height = on ? 1041 - top + 'px' : 0; e.classList.toggle('on', on); });
}
function showFrame(n) {
  const b = board(), was = told.n, cells = b.querySelectorAll('.cell'), tells = b.querySelectorAll('.tell'); n = Math.max(0, Math.min(STORY.length, n));
  b.classList.toggle('rest', !n); told.n = n; pullLines(n);
  if (n < was) stopTyping();
  tells.forEach((el, i) => { const on = STORY.slice(0, n).some(f => f.tell === i), fresh = on && !el.classList.contains('on'); el.classList.toggle('on', on); if (fresh) { stopTyping(); type([el.firstChild], 1650); } });
  if (n) { if (told.on) { told.pan = panFor(lastCol(n)); moveBoard(); } goLive(n - 1); } else boardRest();
  cells.forEach((el, i) => el.classList.toggle('on', i < n));
}
const keep = c => { c.kept = true; return c.querySelector('.kept'); };

function goLive(i, jump) {
  const cells = board().querySelectorAll('.cell'), el = cells[i].querySelector('.view3d'); if (told.live === i) return;
  if (!Model.ready) { Model.start().then(ok => { if (ok && view === 'storyboard' && told.n) goLive(Math.min(i, told.n - 1)); }); return; }
  if (told.live >= 0) Model.still(keep(cells[told.live]));
  for (let k = 0; k < i && k < told.n; k++) if (!cells[k].kept) { Model.at(cells[k].querySelector('.view3d'), STORY[k].view, true); Model.still(keep(cells[k])); }
  told.live = i; Model.at(el, STORY[i].view, jump);
}
function boardRest() { clearTimeout(told.timer); if (told.live >= 0) { Model.still(keep(board().querySelectorAll('.cell')[told.live])); told.live = -1; } }
function openBoard() { if (!Model.ready) Model.start(); if (told.n) showFrame(STORY.length); }
function play() { clearTimeout(told.timer); told.timer = setTimeout(() => { if (view !== 'storyboard' || told.n >= STORY.length) return; showFrame(told.n + 1); play(); }, HOLD); }
function boardStep(by) { clearTimeout(told.timer); showFrame(told.n + by); }

function boardWheel(d) {
  if (!told.on || told.busy) return; clearTimeout(told.timer); const now = performance.now(), last = lastCol(told.n);
  if (now - told.last > 250) told.wheel = 0; told.last = now; hold();
  if (d < 0 || told.pan < panFor(last)) { if (now > (told.free || 0) || d < 0) { told.pan = Math.min(panFor(last), told.pan + d / (wf.getBoundingClientRect().width / 1920)); moveBoard('hand'); slideOn(d); } return; }
  if (now < (told.free || 0) || told.n >= STORY.length) return; told.wheel += d; if (told.wheel > 40) { boardStep(1); told.wheel = 0; told.free = now + 900; }
}
function boardKey(e) { if (!told.on || told.busy) return; if (e.code === 'Space') { e.preventDefault(); if (told.n < STORY.length) { showFrame(told.n + 1); play(); } } else boardStep(/Down|Right/.test(e.key) ? 1 : -1); }
function handleBoard() {
  const b = board();
  markOf('storyboard').addEventListener('click', () => telling(!told.on));
  addEventListener('keydown', e => { if (e.key === 'Escape' && told.on) telling(false); });
  const bar = b.parentNode.querySelector('.slider'), drag = e => { const q = bar.getBoundingClientRect(); clearTimeout(told.timer); slideTo((e.clientX - q.left) / q.width * 1870); };
  bar.addEventListener('pointerdown', e => { bar.setPointerCapture(e.pointerId); drag(e); }); bar.addEventListener('pointermove', e => { if (bar.hasPointerCapture(e.pointerId)) drag(e); });
  b.querySelectorAll('.cell').forEach((el, i) => { el.addEventListener('click', () => { clearTimeout(told.timer); goLive(i, true); }); el.addEventListener('dblclick', () => Model.go(STORY[i].view)); });
}
