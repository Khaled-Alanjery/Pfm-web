const Platform = (() => {
  const FULL_LIGHT = 160, METRICS = [
    {name: 'Moisture', unit: 'counts, lower is wetter', of: d => [d.a, d.b], pad: 8, digits: 0},
    {name: 'Heat', unit: '\u00b0C', of: d => [d.heat], pad: 0.5, digits: 1},
    {name: 'Dust', unit: 'counts', of: d => [d.peak], pad: 4, digits: 0}];
  let data = [], events = [], span = 10, port = null, reader = null, reading = false, risen = false, root = null;
  const $ = s => root.querySelector(s), clock = d => new Date(d).toLocaleTimeString('en-GB'), num = s => { const v = parseFloat(s); return isFinite(v) ? v : null; };

  function build() {
    root = document.createElement('div'); root.className = 'plat';
    root.innerHTML = `<div class="top"><b>Witness Record</b><button data-do="connect">Connect</button><span class="spans">${[2, 10, 30].map(m => `<button data-min="${m}">${m} min</button>`).join('')}</span><button data-do="csv">Export CSV</button><span class="state"><i></i><em>Not connected</em></span></div>
      <div class="body"><div class="left">${METRICS.map(m => `<div class="chart"><div class="lab">${m.name}<b></b></div><svg></svg></div>`).join('')}<div class="field"><div class="lab">Felt over time</div><canvas></canvas></div></div>
      <div class="right"><div class="score"><div class="lab">At rest</div><div class="big"></div><div class="meter"><i></i></div></div><div class="read"><div class="lab">Readings<span></span></div><div class="rows"></div></div><div class="log"><div class="lab">Log</div><div class="rows"></div></div></div></div>`;
    root.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.min) { span = +b.dataset.min; draw(); } else if (b.dataset.do === 'csv') save(); else port ? close() : open();
    });
    new ResizeObserver(draw).observe(root); setInterval(() => { if (root.isConnected && root.offsetWidth) draw(); }, 1000);
  }
  function into(el) { if (!root) build(); if (root.parentNode !== el) el.appendChild(root); draw(); }

  function state(text, live) { $('.state em').textContent = text; root.classList.toggle('live', !!live); $('[data-do="connect"]').textContent = port ? 'Disconnect' : 'Connect'; }
  function note(text, rise) { events.unshift({time: Date.now(), text, rise}); events.length = Math.min(events.length, 200); draw(); }
  async function open() {
    if (!('serial' in navigator)) return note('Live reading needs Chrome or Edge, over USB');
    try { port = await navigator.serial.requestPort(); await port.open({baudRate: 115200}); } catch (e) { if (e.name !== 'NotFoundError') note('Port busy'); port = null; return; }
    state('Connected', true); note('Connected'); reading = true; read();
  }
  async function read() {
    const dec = new TextDecoderStream(), end = port.readable.pipeTo(dec.writable).catch(() => {}); reader = dec.readable.getReader(); let buf = '';
    try {
      while (reading) { const {value, done} = await reader.read(); if (done) break; buf += value; const l = buf.split(/\r?\n/); buf = l.pop(); l.forEach(take); }
    } catch (e) { note('Connection lost'); }
    try { reader.releaseLock(); } catch (e) {} await end; try { await port.close(); } catch (e) {} port = null; state('Not connected');
  }
  async function close() { reading = false; try { await reader.cancel(); } catch (e) {} note('Disconnected'); }
  function take(line) {
    if (line.startsWith('#')) return; const f = line.replace('| ', '').split('\t'); if (f.length !== 10 || isNaN(+f[5])) return;
    const L = [+f[5], +f[6], +f[7]], d = {time: Date.now(), a: num(f[0]), b: num(f[1]), heat: num(f[2]), peak: num(f[4]), L, state: f[9].trim(), rest: Math.round(100 - 100 * Math.min(1, Math.max(...L) / FULL_LIGHT))};
    data.push(d); while (data[0].time < d.time - 36e5) data.shift();
    if (!risen && d.rest < 75) { risen = true; note(METRICS[L.indexOf(Math.max(...L))].name + ' felt', true); } else if (risen && d.rest >= 95) { risen = false; note('At rest'); }
    draw();
  }
  function save() {
    if (!data.length) return note('Nothing recorded yet');
    const a = document.createElement('a'), t = new Date().toISOString().slice(0, 16).replace(/[-:]/g, '').replace('T', '-');
    a.href = URL.createObjectURL(new Blob(['time,moisture_a,moisture_b,heat_c,dust_peak,light_moisture,light_heat,light_dust,state\n' + data.map(d => [new Date(d.time).toISOString(), d.a ?? '', d.b ?? '', d.heat ?? '', d.peak ?? '', ...d.L, d.state].join()).join('\n')], {type: 'text/csv'}));
    a.download = 'PFM-witness-record-' + t + '.csv'; a.click(); URL.revokeObjectURL(a.href);
  }

  function draw() {
    if (!root || !root.offsetWidth) return; const now = Date.now(), from = now - span * 6e4, win = data.filter(d => d.time >= from), last = data[data.length - 1];
    root.querySelectorAll('[data-min]').forEach(b => b.classList.toggle('on', +b.dataset.min === span));
    root.querySelectorAll('.chart').forEach((el, i) => chart(el, METRICS[i], win, from, now));
    field(win, from, now);
    $('.big').textContent = last ? last.rest + '%' : ''; $('.meter i').style.width = (last ? last.rest : 0) + '%';
    $('.read .lab span').textContent = last ? clock(last.time) : ''; const row = (k, v, u) => `<div><span>${k}</span><span>${last && v != null ? v + u : ''}</span></div>`, l = last || {};
    $('.read .rows').innerHTML = row('Moisture, covered face', l.a, '') + row('Moisture, open face', l.b, '') + row('Heat', l.heat, ' \u00b0C') + row('Dust', l.peak, '');
    $('.log .rows').innerHTML = events.map(e => `<div class="${e.rise ? 'rise' : ''}"><span>${clock(e.time)}</span><span>${e.text}</span></div>`).join('');
  }
  function chart(el, m, win, from, now) {
    const svg = el.querySelector('svg'), W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return; const l = 46, r = W - 2, t = 42, b = H - 20;
    const vals = win.flatMap(d => m.of(d)).filter(v => v != null), lo = (vals.length ? Math.min(...vals) : 0) - (vals.length ? m.pad : 0), hi = (vals.length ? Math.max(...vals) + m.pad : 1);
    const x = v => l + (v - from) / (now - from) * (r - l), y = v => b - (v - lo) / (hi - lo) * (b - t), cur = win.length ? m.of(win[win.length - 1]).filter(v => v != null) : [];
    el.querySelector('b').textContent = cur.length ? cur.map(v => v.toFixed(m.digits)).join(' / ') + ' ' + m.unit : '';
    const n = Math.max(2, Math.floor(W / 170)), ticks = Array.from({length: n + 1}, (_, i) => from + (now - from) * i / n);
    const line = k => { let on = false; return win.map(d => { const v = m.of(d)[k]; if (v == null) { on = false; return ''; } const s = (on ? 'L' : 'M') + x(d.time).toFixed(1) + ' ' + y(v).toFixed(1); on = true; return s; }).join(''); };
    svg.innerHTML = `<path class="ax" d="M${l} ${t}V${b}H${r}"/>` + (vals.length ? [lo, (lo + hi) / 2, hi].map(v => `<text x="${l - 6}" y="${y(v) + 4}" text-anchor="end">${v.toFixed(m.digits)}</text>`).join('') : '') +
      ticks.map((v, i) => `<text x="${x(v)}" y="${H - 4}" text-anchor="${i === 0 ? 'start' : i === n ? 'end' : 'middle'}">${new Date(v).toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit', ...(span <= 2 ? {second: '2-digit'} : {})})}</text>`).join('') +
      m.of({}).map((_, k) => `<path class="ln${k ? ' two' : ''}" d="${line(k)}"/>`).join('') + (cur.length ? `<circle cx="${x(win[win.length - 1].time)}" cy="${y(cur[0])}" r="2.5"/>` : '');
  }

  const star = new Path2D(STAR);
  function field(win, from, now) {
    const cv = $('canvas'), W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return; const k = (devicePixelRatio || 1) * cv.getBoundingClientRect().width / W; if (cv.width !== Math.round(W * k)) cv.width = Math.round(W * k); if (cv.height !== Math.round(H * k)) cv.height = Math.round(H * k);
    const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H);

    const x0 = 6, wide = W - 14, cols = Math.round(wide / 9) + 1, step = wide / (cols - 1), half = Math.floor((H - 8) / step / 2), yc = H / 2, worst = Array(cols).fill(null);
    win.forEach(d => { const i = Math.min(cols - 1, Math.floor((d.time - from) / (now - from) * cols)), p = 1 - d.rest / 100; if (worst[i] == null || p > worst[i]) worst[i] = p; });
    for (let i = 0; i < cols; i++) {
      let p = worst[i] == null ? -1 : 0; if (p === 0) for (let j = -8; j <= 8; j++) { const q = worst[i + j]; if (q != null) p = Math.max(p, q * Math.exp(-j * j / 12)); }
      const rows = p < 0 ? -1 : Math.min(half, Math.round(half * 0.95 * p));
      for (let r = -half; r <= half; r++) {
        const a = Math.abs(r), on = a <= rows, f = rows ? a / rows : 0, s = (on ? 5 + 3 * p * (1 - f * f) : 4) / 21.5;
        g.save(); g.translate(x0 + i * step, yc + r * step); g.scale(s, s); g.translate(-10.75, -10.75); g.fillStyle = on ? (p > 0.05 ? '#009900' : '#2D2D2D') : 'rgba(45,45,45,.28)'; g.fill(star); g.restore();
      }
    }
  }
  return {into, take, get data() { return data; }};
})();
