// Memoir: the board's readings, live over USB or replayed from the last record, drawn as squares; the three lights are passed to the model.
// The board prints one line every 0.5 s at 115200: moistA moistB heat_C noise peak | L_moist L_heat L_dust SENS state (tabs between fields).
const FULL = 160;                 // a light at full brightness
const KEEP = 60;                  // readings shown in each strip (30 s)
const FACTORS = ['Moisture', 'Heat', 'Dust'];
const CAL = [
  {say: 'Hands off for 10 seconds', send: 'r', after: 5000, done: m => m.rest >= 2},
  {say: 'Wet a blade', done: m => m.s && m.s.state === 'WET'},
  {say: 'Tap the fragment', done: m => m.s && m.s.L[2] > 0 && m.s.state === '-'},
  {say: 'Warm the probe', done: m => m.s && m.s.L[1] > 0}
];
const mem = {note: '', port: null, writer: null, s: null, at: 0, hist: [], rec: null, saved: null, cal: -1, calAt: 0, rest: 0, thenRecord: false, el: {}};

function buildMemoir(procView) {
  procView.innerHTML = `<div class="readings"><div class="state"></div>` +
    FACTORS.map(f => `<div class="row"><em>${f}</em><div>${'<i></i>'.repeat(KEEP)}</div><span class="now"></span></div>`).join('') +
    `<ol hidden>${CAL.map(c => `<li>${c.say}</li>`).join('')}</ol><div class="btns"><button data-do="record">Start new recording</button><button data-do="calibrate">Calibrate</button><button data-do="save" hidden>Save record file</button></div></div>`;
  const q = s => procView.querySelector(s);
  mem.el = {box: procView.closest('.b'), state: q('.state'), rows: [...procView.querySelectorAll('.row')], ol: q('ol'), btn: {}};
  procView.querySelectorAll('button').forEach(b => { mem.el.btn[b.dataset.do] = b; b.addEventListener('click', e => { e.stopPropagation(); memoirDo(b.dataset.do); }); });
  try { mem.saved = JSON.parse(localStorage.getItem('pfm-memoir-record')) || PFM_RECORD; } catch (e) { mem.saved = PFM_RECORD; }
  connect(false);
  setInterval(drawMemoir, 250);
}

async function connect(ask) {
  if (mem.port) return true;
  if (!('serial' in navigator)) return false;
  try {
    let port = (await navigator.serial.getPorts())[0];
    if (!port && ask) port = await navigator.serial.requestPort();
    if (!port) return false;
    await port.open({baudRate: 115200});
    mem.port = port; mem.writer = port.writable.getWriter();
    readLines(port);
    return true;
  } catch (e) { return false; }
}
async function readLines(port) {
  const reader = port.readable.pipeThrough(new TextDecoderStream()).getReader();
  let buf = '';
  try {
    for (;;) {
      const {value, done} = await reader.read(); if (done) break;
      buf += value; const lines = buf.split(/\r?\n/); buf = lines.pop();
      lines.forEach(onLine);
    }
  } catch (e) {}
  mem.port = null; mem.writer = null;
}
function onLine(line) {
  if (line.startsWith('#')) { if (/resting \d+\s+ok/.test(line)) mem.rest++; return; }
  const f = line.replace('| ', '').split('\t');
  if (f.length !== 10 || isNaN(+f[5])) return;
  const s = {ms: Date.now(), a: f[0], b: f[1], heat: f[2], peak: +f[4], L: [+f[5], +f[6], +f[7]], state: f[9].trim()};
  mem.s = s; mem.at = performance.now(); push(s.L);
  if (mem.rec) mem.rec.lines.push([s.ms - mem.rec.start, ...s.L, s.a, s.b, s.heat, s.peak, s.state]);
}
function push(L) { mem.hist.push(L); if (mem.hist.length > KEEP) mem.hist.shift(); }
const send = c => mem.writer && mem.writer.write(new TextEncoder().encode(c));

async function memoirDo(what) {
  if (what === 'save') return saveRecord();
  if (what === 'record' && mem.rec) return stopRecording();
  if (!await connect(true)) { mem.note = 'serial' in navigator ? 'No device chosen.' : 'Live reading needs Chrome or Edge, over USB.'; return; }
  mem.note = ''; mem.thenRecord = what === 'record'; mem.cal = 0; mem.calAt = performance.now(); mem.rest = 0; mem.sent = false;
  mem.el.ol.hidden = false;
}
function stepCalibration() {
  const c = CAL[mem.cal], now = performance.now();
  if (c.send && !mem.sent && now - mem.calAt > c.after) { send(c.send); mem.sent = true; mem.rest = 0; }
  if ((!c.send || mem.sent) && c.done(mem)) { mem.cal++; mem.calAt = now; mem.sent = false; }
  if (mem.cal >= CAL.length) { mem.cal = -1; setTimeout(() => mem.el.ol.hidden = true, 1500); if (mem.thenRecord) { mem.rec = {start: Date.now(), lines: []}; mem.hist = []; } }
}
function stopRecording() {
  mem.saved = mem.rec; mem.rec = null;
  try { localStorage.setItem('pfm-memoir-record', JSON.stringify(mem.saved)); } catch (e) {}
  mem.el.btn.save.hidden = false;
}
// the record that ships with the page is data/memoir-record.js; this writes that file from the newest recording
function saveRecord() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['const PFM_RECORD = ' + JSON.stringify(mem.saved) + ';\n'], {type: 'text/javascript'}));
  a.download = 'memoir-record.js'; a.click(); URL.revokeObjectURL(a.href);
}

function drawMemoir() {
  const live = mem.s && performance.now() - mem.at < 3000, when = d => new Date(d).toLocaleString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'});
  if (mem.cal >= 0 && live) stepCalibration();
  let L = [0, 0, 0], state;
  if (live) { L = mem.s.L; state = mem.rec ? `Recording since ${when(mem.rec.start)}` : 'Live'; }
  else if (mem.saved && mem.saved.lines.length) {
    const r = mem.saved, dur = r.lines[r.lines.length - 1][0] || 1, at = performance.now() % (dur + 2000);
    let k = r.lines.findIndex(l => l[0] > at); if (k < 0) k = r.lines.length; k = Math.max(0, k - 1);
    if (k !== mem.playK) { if (k < mem.playK) mem.hist = []; mem.playK = k; push(r.lines[k].slice(1, 4)); }
    L = r.lines[k].slice(1, 4); state = `Record of ${when(r.start)}`;
  } else state = 'No record yet';
  mem.el.state.textContent = mem.note || state;
  mem.el.btn.record.textContent = mem.rec ? 'Stop recording' : 'Start new recording';
  mem.el.btn.calibrate.disabled = mem.cal >= 0;
  [...mem.el.ol.children].forEach((li, n) => { li.classList.toggle('done', mem.cal < 0 || n < mem.cal); li.classList.toggle('now', n === mem.cal); });
  mem.el.rows.forEach((row, f) => {
    const cells = row.querySelectorAll('div i'), off = KEEP - mem.hist.length;
    cells.forEach((c, n) => c.style.opacity = n < off ? 0 : mem.hist[n - off][f] / FULL);
    row.querySelector('.now').style.background = L[f] > 0 ? 'var(--green-a)' : '';
  });
}
