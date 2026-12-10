// The board: the prosthetic by itself, knolled or assembled. Picking a group shows it in the assembled prosthetic with what data/parts.json says about it.
const BOARD_SECONDS = 8, BOARD_FADE = 1;
// which parts of the model are the sensors of each type, by the names the parts carry
const SENSOR = {moisture: /^V3 Moisture [AB]|Pad moisture/, heat: /^V3 Heat:|heat probe|Insert L \(heat\)/, dust: /^V3 Grains|Pad piezo/, hall: /^V3 Crack: .*Hall/, accelerometer: /^V3 Tilt:/, light: /^LM Light \w+: LED Housing/};
const boardEl = document.getElementById('board');
let boardOn = false, boardMode = 'assembled', boardPick = null, boardType = null, BOARD_DATA;
fetch('data/parts.json').then(r => r.json()).then(j => BOARD_DATA = j, () => BOARD_DATA = null);

function buildBoard() {
  const label = n => n.replace(/^\S+\s+/, '').replace(/^Contact module, /, '').replace(/^./, c => c.toUpperCase());
  const names = [...Model.groups.keys()].sort((a, b) => a.localeCompare(b, 'en', {numeric: true}));
  const heads = BOARD_DATA ? BOARD_DATA.modules.map(m => ({...m, own: m.groups.filter(n => Model.groups.has(n))})) : [['Contact module', /^1/], ['Processing module', /^2/], ['Projection module', /^3/], ['Structure', /^4/]].map(([name, re]) => ({name, own: names.filter(n => re.test(n))}));
  boardEl.innerHTML = `<div class="side"><p class="modes"><a data-mode="knolled">Knolled</a><a data-mode="assembled">Assembled</a></p>
    <div class="list">${heads.map(h => (h.own.length === 1 ? `<a class="head" data-group="${h.own[0]}">${h.name}</a>` : `<span class="head">${h.name}</span>`) + (h.line ? `<span class="line">${h.line}</span>` : '') + (h.own.length === 1 ? '' : h.own.map(n => `<a data-group="${n}">${label(n)}</a>`).join(''))).join('')}</div>
    <div class="rig">${Model.rig.map(c => `<p>${c.name}${c.states.map(s => `<a data-rig="${c.name}" data-state="${s}">${s}</a>`).join('')}</p>`).join('')}</div>
    <p class="note">Stand-in layout</p></div><div class="info"></div><div class="view"></div>`;
  const view = boardEl.querySelector('.view');
  boardEl.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.dataset.mode) setMode(a.dataset.mode);
    else if (a.dataset.group) choose(a.dataset.group === boardPick ? null : a.dataset.group);
    else if (a.dataset.rig) { Model.turn(a.dataset.rig, a.dataset.state); showBoard(); }
    else if (a.dataset.type) { boardType = boardType === a.dataset.type ? null : a.dataset.type; if (boardType) Model.light(SENSOR[boardType]); else Model.pick(boardPick); showBoard(); }
  });
  boardEl.querySelector('.info').addEventListener('wheel', e => { const el = e.currentTarget; if (el.scrollHeight > el.clientHeight) e.stopPropagation(); }, {passive: true});
  let down = null;
  view.addEventListener('pointerdown', e => { down = {x: e.clientX, y: e.clientY, far: 0}; view.setPointerCapture(e.pointerId); });
  view.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; down.far += Math.abs(dx) + Math.abs(dy); down.x = e.clientX; down.y = e.clientY; Model.orbit(dx, dy); });
  view.addEventListener('pointerup', e => { if (down && down.far < 5) choose(Model.under(e.clientX, e.clientY)); down = null; });
  view.addEventListener('wheel', e => { Model.orbit(0, 0, Math.exp(e.deltaY * 0.0015)); e.preventDefault(); e.stopPropagation(); }, {passive: false});
}
function setMode(m) { boardMode = m; boardType = null; if (m === 'knolled') boardPick = null; Model.apart(m === 'knolled'); if (m === 'assembled') Model.pick(boardPick); showBoard(); }
function choose(name) { boardPick = name; boardType = null; if (name) boardMode = 'assembled'; Model.pick(name); showBoard(); }
function showBoard() {
  boardEl.querySelectorAll('.side a').forEach(a => a.classList.toggle('on', a.dataset.mode ? a.dataset.mode === boardMode : a.dataset.group ? a.dataset.group === boardPick : (Model.rig.find(c => c.name === a.dataset.rig) || {}).current === a.dataset.state));
  boardEl.classList.toggle('knolled', boardMode === 'knolled');
  const info = boardEl.querySelector('.info');
  if (!boardPick) { info.innerHTML = ''; return; }
  const s = Model.size(boardPick), cm = s.cm.map(x => Math.round(x)).sort((a, b) => b - a), g = BOARD_DATA && BOARD_DATA.groups[boardPick];
  const row = (k, v) => `<p><span>${k}</span>${[].concat(v).join('<br>')}</p>`;
  info.innerHTML = (g ? `<p class="what">${g.what}</p><p class="does">${g.does}</p>` + (g.kind === 'electronic'
      ? g.data.map(d => `<div class="sensor">${d.sensor_type && SENSOR[d.sensor_type] ? `<a data-type="${d.sensor_type}" class="${d.sensor_type === boardType ? 'on' : ''}">${d.sensor}</a>` : `<b>${d.sensor}</b>`}${row('Reads', d.reads)}${row('Signal', d.signal)}${row('Goes to', d.goes_to)}${row('Becomes', d.becomes)}</div>`).join('')
        + `<div class="path">${BOARD_DATA.data_path.flat().map(x => `<p class="${boardPick.includes(x.split(':')[0]) ? 'on' : ''}">${x}</p>`).join('')}</div>`
      : `<ol>${g.assembly.map(x => `<li>${x}</li>`).join('')}</ol>`) : '')
    + `<p class="count">${s.parts} ${s.parts === 1 ? 'part' : 'parts'}, ${cm.join(' × ')} cm</p>`;
}
function drawBoard(t) {
  const a = Math.max(0, Math.min(1, (t - (WF_START + OVERVIEW_SECONDS + WF_TOTAL)) / BOARD_FADE));
  boardEl.style.opacity = a; boardEl.style.pointerEvents = a > 0.5 ? 'auto' : 'none'; boardEl.style.visibility = a ? 'visible' : 'hidden';
  boardEl.style.fontSize = innerWidth / 1920 + 'px';
  if (a && !boardOn && Model.ready && BOARD_DATA !== undefined) {
    if (!boardEl.firstChild) buildBoard();
    boardOn = Model.board(boardEl.querySelector('.view')); boardMode = 'assembled'; boardPick = boardType = null; showBoard();
  } else if (!a && boardOn) { boardOn = false; Model.leave(); wfStep = -1; }
}
