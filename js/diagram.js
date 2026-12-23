const COL_X = [334.7, 429.8, 525, 620.2, 715.3, 810.4], W6 = 87;
const six = (keys, y, h, list) => list.map(([label, sub], i) => ({k: keys + i, x: COL_X[i], y, w: W6, h, t: label, s: sub}));
const across = (key, y, h, list) => list.map(([label, x, x2], i) => ({k: key + i, x, y, w: x2 - x, h, t: label}));

const NODES = [
  {k: 'fragment', x: 73.7, y: 256.2, w: 217.6, h: 296.7, band: 1, t: 'Fragment', ty: 274},
  {k: 'documents', x: 82, y: 340.6, w: 201, h: 62.5, t: 'Historic documents, data,\n& photographs'},
  {k: 'depth', x: 82, y: 411.4, w: 201, h: 27.3, t: 'Depth estimated from photographs', tool: 1},
  {k: 'photogrammetry', x: 82, y: 446.5, w: 201, h: 27.3, t: 'Photogrammetry', tool: 1},
  {k: 'rhino', x: 82, y: 482.1, w: 201, h: 26.8, t: 'Rhino / Grasshopper model', tool: 1},
  {k: 'drawings', x: 82, y: 517.2, w: 201, h: 27.3, t: 'Measured Drawings', tool: 1},
  {k: 'region', x: 326.4, y: 281.2, w: 380.6, h: 27.3, band: 1, t: 'Region: Kuwait, West Asia', ty: 299},
  {k: 'site', x: 715.3, y: 281.2, w: 285.3, h: 27.3, band: 1, t: 'Site: Diwan Khazaal', ty: 299},
  {k: 'histories', x: 326.4, y: 362.6, w: 674.2, h: 54.1, band: 1},
  ...six('history', 371, 38, [
    ['1954', 'Rain'], ['1957', 'Museum opens'], ['1976', 'Museum evacuated'],
    ['1990 to 91', 'Shelled'], ['1991 to 2015', 'Left exposed'],
    ['2018', 'A tower falls']]),
  {k: 'register', x: 326.4, y: 470.8, w: 674.2, h: 82.1, band: 1},
  ...six('register', 506.5, 38.1, [
    ['Rain', '1954, 1991 to 2015, 2018'], ['Humid air', 'No recorded event'],
    ['Heat', 'No recorded event'], ['Dust', 'No recorded event'],
    ['War', '1990 to 91'], ['State', '1957 to 2018']]),
  {k: 'cultural', x: 918.6, y: 479.2, w: 73.7, h: 65.4, hollow: 1, t: 'Cultural\nRegisters', ty: 508, plain: 1},
  {k: 'structure', x: 73.7, y: 606.9, w: 217.6, h: 81.4, band: 1, t: 'Structure', ty: 625},
  ...across('part', 634.2, 46.4, [['Mast', 82, 128.4], ['Legs', 133.8, 180.1], ['Arms', 185.5, 231.9], ['Parasol', 236.6, 283]]),
  {k: 'impact', x: 326.4, y: 606.9, w: 579.1, h: 81.4, band: 1},
  ...six('impact', 641.9, 38.7, [
    ['Erosion', 'From rain'], ['Swelling', 'From humid air'],
    ['Thermal', 'From heat'], ['Abrasion', 'From dust'],
    ['Cracking', 'From war and negligence'], ['Tilt', 'From war']]),
  {k: 'contact', x: 73.7, y: 743, w: 217.6, h: 81.4, band: 1, t: 'Contact Modules', ty: 760},
  ...across('module', 769.7, 46.3, [['Module A', 82, 147.4], ['Module B', 149.8, 215.2], ['Module C', 218.2, 283]]),
  {k: 'sensors', x: 326.4, y: 743, w: 579.1, h: 81.4, band: 1},
  ...six('sensor', 778, 38, [
    ['Moisture', 'Covered face'], ['Moisture', 'Open face'],
    ['Heat probe', 'Surface heat'], ['Piezo disc', 'Grains striking'],
    ['Hall sensor', 'Crack width'], ['Accelerometer', 'Lean']]).map(n => ({...n, tool: 1})),
  {k: 'processing', x: 73.7, y: 878.5, w: 217.6, h: 46.4, band: 1, t: 'Processing\nModule', tx: 82, ty: 899},
  {k: 'arduino', x: 182.5, y: 883.9, w: 100.5, h: 16.4, t: 'Arduino UNO R4', tool: 1},
  {k: 'python', x: 182.5, y: 903.1, w: 100.5, h: 16.4, t: 'Python', tool: 1},
  {k: 'projection', x: 73.7, y: 941, w: 217.6, h: 45.7, band: 1, t: 'Projection\nModule', tx: 82, ty: 961},
  {k: 'led', x: 182.5, y: 949, w: 100.5, h: 29.7, t: 'LED Lights', tool: 1},
  {k: 'memoir', x: 326.4, y: 878.5, w: 674.2, h: 108.2, band: 1},
  {k: 'report1', x: 402.5, y: 886.9, w: 250.4, h: 92.1, t: 'Audience I:', s: 'Remote Audience (Researchers, Conservators, Preservationists)', small: 1},
  {k: 'report2', x: 742.6, y: 886.9, w: 249.7, h: 92.1, t: 'Audience II:', s: 'Site Audience (Residents, visitors, passersby)', small: 1}];
const HEADS = [['Histories', 349.6], ['Register', 459], ['Impact', 593], ['Sensors', 729.3], ['Memoir', 864.9]];
const NOTES = [['The body that feels.', 73.7, 242], ['A house of coral stone and mud brick on an arid, saline coast.', 326.4, 242], ['What happened to the Diwan, from the 1954 rain to the fallen tower.', 1000, 347.8, 1],
  ['What acts on the wall: the climate, people and the state.', 1000, 453.6, 1], ['Stands beside the wall and fixes nothing into it.', 73.7, 592], ['The damage each register leaves in the material.', 905, 592, 1], ['Press the sensors onto the fragment\u2019s face.', 73.7, 728],
  ['What feels each damage, through the fragment itself.', 905, 728, 1], ['Turn every reading into light and into record.', 73.7, 863.7], ['The fragment writes what it lives through, in data and in light.', 1000, 863.7, 1]];
const WIRES = [
  ['fragment region', 'M291.3 294.3H326.4'], ['fragment histories', 'M291.3 389.4H326.4'], ['fragment register', 'M291.3 506.5H326.4'], ['structure impact', 'M291.3 663.9H326.4'], ['contact sensors', 'M291.3 788.8H326.4'],
  ['processing report1', 'M291.3 900.5H313.3V968.3H402.5'], ['projection led report2', 'M291.3 965.3H305V995.7H869.8V979'],
  ['history0 register0', 'M378.1 409V425H307.4V542.2H334.7'], ['history4 register0', 'M758.7 409V427.4H310.3V539.2H334.7'], ['history5 register0', 'M850.8 409V433.4H312.7V536.2H334.7'],
  ['history4 register5', 'M772.3 409V435.8H734.3V468.5H853.8V506.5'], ['history5 register5', 'M853.8 409V438.7H739.6V463.1H861.5V506.5'], ['history4 register4', 'M731.3 409V506.5'],
  ['register0 impact0', 'M375.7 544.6V568.2H402.5V641.9'], ['register1 impact1', 'M473.2 544.6V641.9'], ['register2 impact2', 'M568.4 544.6V641.9'], ['register3 impact3', 'M647.5 544.6V641.9'],
  ['register4 impact4', 'M758.7 544.6V563.6H926.9V702H755.7V680.6'], ['register5 impact5', 'M853.8 544.6V558.2H935.2V696.6H869.8V680.6'], ['cultural report2', 'M955.4 544.6V829.8H1025V941H992.3'],
  ['impact0 sensor0', 'M402.5 680.6V778'], ['impact1 sensor1', 'M474.8 680.6V778'], ['impact2 sensor2', 'M571.4 680.6V778'], ['impact3 sensor3', 'M647.5 680.6V778'],
  ['impact4 sensor4', 'M753.3 680.6V715.6H935.2V829.8H758.7V816'], ['impact5 sensor5', 'M864.5 680.6V710.3H926.9V805.4H897.2']];
const STAR = 'M10.74,21.13c-.97,0-1.77-.8-1.77-1.78,0-3.76-3.06-6.82-6.82-6.82-.98,0-1.78-.8-1.78-1.78s.8-1.78,1.78-1.78c3.76,0,6.82-3.06,6.82-6.82,0-.98.8-1.77,1.77-1.77s1.78.79,1.78,1.77c0,3.76,3.06,6.82,6.82,6.82.98,0,1.79.8,1.79,1.78s-.81,1.78-1.79,1.78c-3.76,0-6.82,3.06-6.82,6.82C12.52,20.33,11.72,21.13,10.74,21.13Z';

const TOLD = {
  fragment: {name: 'Fragment', say: 'The body that feels: a damaged earthen fragment, beginning with Diwan Khazaal in Kuwait.', to: 'fragment'},
  structure: {name: 'Structure', say: 'Stands on the ground beside the wall, holds the contact module in place and fixes nothing into the fabric.', to: [1, 0]},
  contact: {name: 'Contact Modules', say: 'Press the sensors onto the fragment’s face.', to: 'contact', list: [['Module A', 'Moisture, heat and dust'], ['Module B', 'Tilt'], ['Module C', 'Cracking']]},
  processing: {name: 'Processing Module', say: 'Turns every reading into light and into record.', to: 'processing'},
  projection: {name: 'Projection Module', say: 'Casts each graphic onto the fragment as light: one for heat, one for moisture, one for dust.', to: [3, 3]},
  region: {name: 'Region', say: 'Kuwait, West Asia: an arid, saline coast.', to: [0, 0]},
  site: {name: 'Site', say: 'Diwan Khazaal, a house of coral stone and mud brick.', to: [0, 1]},
  histories: {name: 'Histories', say: 'What happened to the Diwan, from the 1954 rain to the fallen tower.', to: [0, 2], kids: 'history'},
  register: {name: 'Register', say: 'What acts on the wall: the climate, people and the state.', to: [0, 13], kids: 'register'},
  impact: {name: 'Impact', say: 'The damage each register leaves in the material.', to: [1, 1], kids: 'impact'},
  sensors: {name: 'Sensors', say: 'What feels each damage, through the fragment itself.', to: [2, 0], kids: 'sensor', list: [
    ['Moisture, covered face', 'Capacitive soil moisture sensor v1.2'], ['Moisture, open face', 'Capacitive soil moisture sensor v1.2'], ['Heat', 'DS18B20 waterproof temperature probe'],
    ['Dust', 'Piezo disc, brass, 27 mm'], ['Crack width', 'SS49E Hall sensor with a magnet'], ['Lean', 'GY-9250 board (MPU-9250), its accelerometer']]},
  memoir: {name: 'Memoir', say: 'The fragment writes what it lives through, in data and in light.', to: [3, 0], kids: 'report'}};
const dia = {on: null, turn: 0, tools: false};

function diagramHTML() {
  const star = (x, y, size, cls) => `<path class="${cls || ''}" transform="translate(${x} ${y}) scale(${size / 21.5}) translate(-10.75 -10.75)" d="${STAR}"/>`;
  const lines = (n, x, y, lead) => n.t.split('\n').map((l, i) => `<tspan x="${x}" y="${y + i * lead}">${/^(Region|Site):/.test(l) ? l.replace(/^(\w+:)/, '<tspan class="b">$1</tspan>') : esc(l)}</tspan>`).join('');
  const box = n => {
    const mid = n.x + n.w / 2, two = n.t && n.t.includes('\n'), y = n.ty || n.y + n.h / 2 + (n.s ? (n.small ? -2 : 1.5) : two ? -3 : 4), x = n.tx || mid;
    return `<g class="nd${n.band ? ' band' : ''}${n.hollow ? ' hollow' : ''}${n.tool ? ' tool' : ''}" data-k="${n.k}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}"/>` +
      (n.t ? `<text class="${n.band && !n.plain && !/^(Region|Site)/.test(n.t) || n.small ? 'b' : ''}${n.small ? ' s' : ''}" ${n.tx ? '' : 'text-anchor="middle"'}>${lines(n, x, y, n.band ? 11.5 : 14.5)}</text>` : '') + (n.s ? `<text class="s" text-anchor="middle" x="${mid}" y="${y + 9.5}">${n.s}</text>` : '') + '</g>';
  };
  const fork = (x1, x2, y, y2, c) => `<path class="fork" d="M${x1} ${y2}V${y}H${x2}V${y2}"/>` + star(x1, y2, 7, 'pale') + star(x2, y2, 7, 'pale');
  const pair = (y, y2) => fork(334.7, 707, y, y2) + fork(715.3, 897.2, y, y2), c = NODES.find(n => n.k === 'cultural');
  return `<h3>Systems Diagram</h3><svg class="dia" viewBox="25 230 1019.5 820.8" preserveAspectRatio="xMinYMax"><g>${NODES.filter(n => n.band).map(box).join('')}</g>
    <g class="still">${pair(479.2, 498.2)}${pair(615.2, 634.2)}${pair(750.7, 769.7)}<rect class="fork" x="${c.x}" y="${c.y}" width="${c.w}" height="${c.h}"/>${[[c.x, c.y + c.h / 2], [c.x + c.w, c.y + c.h / 2], [c.x + c.w / 2, c.y], [c.x + c.w / 2, c.y + c.h]].map(p => star(...p, 7, 'pale')).join('')}
      <text class="w" text-anchor="middle" x="520.8" y="494.6">Environmental Registers</text><text class="w" text-anchor="middle" x="806.2" y="494.6">Political Registers</text>
      <text class="w b" x="334.7" y="894.5">Report I:</text><text class="w" x="334.7"><tspan x="334.7" y="917">Web</tspan><tspan x="334.7" y="928.5">Interface</tspan></text><text class="w b" x="674.9" y="894.5">Report II:</text><text class="w"><tspan x="674.9" y="917">Autographic</tspan><tspan x="674.9" y="928.5">Visualization</tspan></text>
      ${HEADS.map(([t, y]) => `<text class="h" x="326.4" y="${y}">${t}</text>`).join('')}${NOTES.map(([t, x, y, end]) => `<text x="${x}" y="${y}"${end ? ' text-anchor="end"' : ''}${/^What acts/.test(t) ? ' textLength="252"' : ''}>${t}</text>`).join('')}
      <path class="arm" d="M60 256.2H46.4V564M46.4 677.6V986.7H60M330 256.2H1025V340.6M1025 462.5V552.9"/>${star(60, 256.2, 7, 'leaf') + star(60, 986.7, 7, 'leaf') + star(330, 256.2, 7, 'leaf') + star(1025, 552.9, 7, 'leaf')}
      <text class="h" text-anchor="middle" transform="translate(53 621.5) rotate(-90)">Prosthetic</text><text class="h" text-anchor="middle" transform="translate(1018 401.5) rotate(90)">Condition</text></g>
    <g>${WIRES.map(([ends, d]) => `<path class="wire" data-ends="${ends}" d="${d}"/>`).join('')}</g><g>${NODES.filter(n => !n.band).map(box).join('')}</g>
    <g class="swap"><path class="rule" d="M115 1038H926.6"/><g data-swap="0"><rect x="25" y="1024" width="102" height="28"/><text x="99" y="1042" text-anchor="end">Full Diagram</text>${star(115, 1038, 21.5, 'end')}</g><g data-swap="1"><rect x="914" y="1024" width="90" height="28"/><text x="1000" y="1042" text-anchor="end">Tech Stack</text>${star(926.6, 1038, 21.5, 'end')}</g><g class="pass">${star(115, 1038, 21.5, 'end')}</g></g></svg><div class="told"></div>` + markHTML('workflow');
}
const dq = s => wf.querySelector('.page[data-v="workflow"] ' + s);
function handleDiagram() {
  dq('.dia').addEventListener('click', e => {
    const s = e.target.closest('[data-swap]'); if (s) { dia.tools = s.dataset.swap === '1'; return swapDiagram(); }
    const g = e.target.closest('.nd.band'); if (g) { clearTimeout(flow.timer); choose(g.dataset.k); }
  });
  dq('.told').addEventListener('click', e => { if (e.target.closest('.further')) explore(TOLD[dia.on].to); });
  swapDiagram(); shareOut(); showFlow(0);
  markOf('workflow').addEventListener('click', () => flowing(!flow.on)); addEventListener('keydown', e => { if (e.key === 'Escape' && flow.on) flowing(false); });
}
function swapDiagram() { dq('.dia').classList.toggle('tools', dia.tools); wf.querySelectorAll('[data-swap]').forEach(g => g.classList.toggle('on', (g.dataset.swap === '1') === dia.tools)); }
function choose(k) {
  if (dia.on === k) return; const page = dq('.dia').parentNode, box = dq('.told'), n = TOLD[k], first = !dia.on; dia.on = k; clearTimeout(dia.turn);
  page.querySelectorAll('.nd').forEach(g => g.classList.toggle('on', g.dataset.k === k));
  page.querySelectorAll('.wire').forEach(w => w.classList.toggle('on', w.dataset.ends.split(' ').some(x => x === k || n.kids && x.replace(/\d$/, '') === n.kids)));
  box.classList.add('away');
  dia.turn = setTimeout(() => {
    box.innerHTML = `<b>${n.name}</b><p>${esc(n.say)}</p>${n.list ? `<dl>${n.list.map(([what, part]) => `<dt>${what}</dt><dd>${part}</dd>`).join('')}</dl>` : ''}<span class="further">Explore this section further</span>`;
    box.classList.remove('away');
  }, first ? 0 : 500);
}

function explore(to) {
  if (typeof to !== 'string') { setView('narrative'); return jumpToStep(...to); }
  wf.querySelectorAll('.cue').forEach(c => c.classList.toggle('on', c.dataset.go === to)); strayed = false; setView('brief'); showBrief(); if (Model.ready) Model.go(to);
}
function openDiagram() { showFlow(0); }

const WALK = ['fragment', 'region', 'site', 'histories', 'register', 'structure', 'impact', 'contact', 'sensors', 'processing', 'projection', 'memoir'];
const flow = {on: false, n: 0, busy: false, timer: 0, phase: 0, wheel: 0, last: 0, free: 0};

function shareOut() {
  const at = el => {
    if (el.matches('.swap, .arm, [transform*="rotate"], .leaf')) return WALK.length;
    const own = el.dataset.k && NODES.find(n => n.k === el.dataset.k), q = own ? {x: own.x, y: own.y, width: own.w, height: own.h} : el.getBBox(), x = q.x + q.width / 2, m = /translate\(([\d.]+) ([\d.]+)\)/.exec(el.getAttribute('transform') || ''), X = m ? +m[1] : x, Y = m ? +m[2] : q.y + q.height / 2;
    const left = [[570, 'fragment'], [705, 'structure'], [840, 'contact'], [932, 'processing'], [1010, 'projection']], right = [[325, X > 711 && Y > 260 ? 'site' : 'region'], [430, 'histories'], [570, 'register'], [705, 'impact'], [840, 'sensors'], [1010, 'memoir']];
    return WALK.indexOf(((X < 310 ? left : right).find(([y]) => Y < y) || ['', 'memoir'])[1]) + 1;
  };
  dq('.dia').querySelectorAll('.nd, .still > *, .swap').forEach(el => { el.dataset.at = at(el); });
  dq('.dia').querySelectorAll('.wire').forEach(el => { el.setAttribute('pathLength', 1); el.dataset.at = Math.max(...el.dataset.ends.split(' ').map(k => +(dq(`.nd[data-k="${k}"]`) || {dataset: {at: 1}}).dataset.at)); });
}
function showFlow(n) {
  flow.n = n = Math.max(0, Math.min(WALK.length, n)); dq('.dia').querySelectorAll('[data-at]').forEach(el => el.classList.toggle('off', +el.dataset.at > n));
  dq('.told').classList.toggle('none', !n); if (n) choose(flow.on || !dia.on ? WALK[n - 1] : dia.on);
}
function placeFlow() {
  const page = dq('.dia').parentNode, H = page.clientHeight, small = Math.min(1134.2 / 1019.5, Math.min(913.1, H - 95) / 820.8), big = Math.min((H - 46.5) / 820.8, 1380 / 1019.5), told = dq('.told').style;
  dq('.dia').style.transform = flow.on ? `scale(${big / small})` : ''; const x = 1019.5 * big + 45;
  told.left = flow.on ? x + 'px' : ''; told.width = flow.on ? 1870 - x + 'px' : ''; told.top = flow.on ? H - 820.8 * big + 'px' : '';
}
function flowing(on) {
  if (flow.busy || on === flow.on) return; clearTimeout(flow.timer); const wait = flow.n ? 900 : FADE; flow.busy = true; wf.classList.add('clear');
  showFlow(0); turnMark('workflow', on, wait, wait + MOVE);
  flow.phase = setTimeout(() => {
    flow.on = on; dia.tools = false; swapDiagram(); placeFlow();
    flow.phase = setTimeout(() => { flow.busy = false; wf.classList.toggle('clear', on); if (on) { showFlow(1); playFlow(); } }, MOVE);
  }, wait);
}
function playFlow() { clearTimeout(flow.timer); flow.timer = setTimeout(() => { if (view !== 'workflow' || !flow.on || flow.n >= WALK.length) return; showFlow(flow.n + 1); playFlow(); }, HOLD); }
function flowStep(by) { if (!flow.on || flow.busy) return; clearTimeout(flow.timer); showFlow(Math.max(1, flow.n + by)); }
function flowWheel(d) {
  if (!flow.on || flow.busy) return; const now = performance.now(); if (now - flow.last > 250) flow.wheel = 0; flow.last = now; if (now < flow.free) return;
  flow.wheel += d; if (Math.abs(flow.wheel) > 40) { flowStep(Math.sign(flow.wheel)); flow.wheel = 0; flow.free = now + 900; }
}
function dropFlow() { clearTimeout(flow.timer); clearTimeout(flow.phase); flow.on = flow.busy = dia.tools = false; swapDiagram(); showFlow(0); wf.classList.remove('clear'); dropMark('workflow'); placeFlow(); }
