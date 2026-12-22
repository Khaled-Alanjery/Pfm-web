const Verse = (() => {
  const AXIS = [29.875, 2.3725, -11.92], R = 0.0601, TILT = 13.5 * Math.PI / 180, TURN = Math.PI * 2;
  const COMES = 1.6, OUT = 7.1, END = 10.4;
  const TEXTS = [['“And the torrents laid bare the ruins, as though they were writings whose texts their pens renew.”', 'Labid ibn Rabi’a al-Amiri, Mu’allaqa, verse 8. Sixth to seventh century'],
    ['Autographic visualization: “revealing material phenomena as visible traces and guiding their interpretation.”', 'Dietmar Offenhuber, Data by Proxy: Material Traces as Autographic Visualizations. 2019']];
  const lines = []; let host, canvas, renderer, scene, says, size = '', p = 0, way = 0, words = 1, last = 0, raf = 0, soon = 0, shut = 0, then = null, gone = 0, fresh = true, drawn = false;
  const ramp = (a, b) => { const k = Math.max(0, Math.min(1, (p - a) / (b - a))); return k * k * (3 - 2 * k); };
  function start(el) {
    host = el; canvas = document.createElement('canvas'); canvas.className = 'verse'; el.appendChild(canvas);
    says = TEXTS.map(([a, b]) => { const d = document.createElement('div'); d.className = 'under'; d.textContent = a; const s = document.createElement('small'); s.textContent = b; d.appendChild(s); el.appendChild(d); return d; });
    renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true}); scene = new THREE.Scene();
    VERSE.forEach(l => {
      const g = new THREE.BufferGeometry(), n = l.v.length / 2, v = new Float32Array(n * 3), mid = l.w / 2000;
      for (let i = 0; i < n; i++) { v[3 * i] = l.v[2 * i] / 5e4 - mid; v[3 * i + 1] = l.v[2 * i + 1] / 5e4; }
      g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setIndex(l.i);
      const th = (mid * Math.cos(TILT) - l.x / 1000) / R;
      const m = new THREE.ShaderMaterial({transparent: true, side: THREE.DoubleSide, depthTest: false,
        uniforms: {th: {value: th}, near: {value: Math.round(th / TURN) * TURN - th}, y: {value: l.y / 1000 - mid * Math.sin(TILT)}, k: {value: 0}, ink: {value: 0}, back: {value: 0}, to: {value: new THREE.Vector3()}, size: {value: 1}},
        vertexShader: `uniform float th, near, y, k, size; uniform vec3 to; varying float face;
          void main() {
            float e = k * k * (3.0 - 2.0 * k), tilt = ${TILT.toFixed(6)} * (1.0 - e), c = cos(tilt), s = sin(tilt), S = mix(1.0, size, e);
            float bend = pow(1.0 - e, 1.6) / ${R}, run = (position.x * c + position.y * s) * S, up = (position.y * c - position.x * s) * S, a = run * bend, turn = th + near * e;
            float x = bend > 0.02 ? sin(a) / bend : run, z = bend > 0.02 ? (cos(a) - 1.0) / bend : 0.0;
            vec3 o = vec3(cos(turn), 0.0, sin(turn)), t = vec3(-sin(turn), 0.0, cos(turn));
            face = cos(a + turn);
            gl_Position = projectionMatrix * viewMatrix * vec4(mix(vec3(${AXIS[0]}, ${AXIS[1]} + y, ${AXIS[2]}), to, e) + o * (${R} * (1.0 - e) + z) + t * x + vec3(0.0, up, 0.0), 1.0);
          }`,
        fragmentShader: `uniform float ink, back; varying float face;
          void main() { gl_FragColor = vec4(vec3(45.0 / 255.0), ink * mix(back * 0.24, 1.0, smoothstep(-0.06, 0.10, face))); }`});
      const o = new THREE.Mesh(g, m); o.frustumCulled = false; scene.add(o); lines.push(m.uniforms);
    });
  }
  function draw() {
    const cam = Model.camera, w = host.clientWidth, h = host.clientHeight; if (!cam || !w || !h) return;
    const close = ramp(0, 1); if (close !== shut) Model.shut(shut = close);
    gone = ramp(2.2, 3.4); host.style.setProperty('--case', 1 - gone);
    const r = Math.min(3, host.getBoundingClientRect().width / w * (devicePixelRatio || 1) * 1.5), now = [w, h, r].join(); if (now !== size) { size = now; renderer.setPixelRatio(r); renderer.setSize(w, h, false); }
    const H = 2 * (cam.position.x - AXIS[0]) * Math.tan(cam.fov * Math.PI / 360), S = 0.86 * H * w / h / 0.5175, lead = 0.0455 * S, out = Math.max(0, Math.min(1, (p - 3.5) / 3.6)) * 1.45;
    const ink = ramp(1.1, 2.1), seen = ink > 0 || fresh; fresh = false;
    lines.forEach((u, i) => { u.k.value = Math.max(0, Math.min(1, out - i * 0.15)); u.ink.value = ink; u.back.value = gone; u.size.value = S; u.to.value.set(AXIS[0], cam.position.y + H * 0.27 - i * lead, cam.position.z); });
    if (seen || drawn) renderer.render(scene, cam); drawn = ink > 0;
    const top = h * 0.23 + 3 * lead * h / H + 67; says.forEach((d, i) => { d.style.top = top + i * 208 + 'px'; d.style.opacity = (i ? ramp(9.4, 10.4) : ramp(7.2, 8.2)) * words; });
  }
  function tick(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; raf = 0;
    if (way > 0) { words = Math.min(1, words + dt / 0.6); p = Math.min(END, p + dt); }
    else if (p > OUT && words > 0) words = Math.max(0, words - dt / 0.6);
    else p = Math.min(p, OUT) - dt * 1.9;
    if (way < 0 && p <= 0) return finish();
    if (p > 0) draw(); if (way < 0 || p < END || words < 1) raf = requestAnimationFrame(tick);
  }
  const run = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  function clear() { cancelAnimationFrame(raf); raf = 0; way = 0; if (shut) Model.shut(shut = 0); api.on = false; host.classList.remove('held'); }
  function finish() { p = 0; words = 1; draw(); clear(); const f = then; then = null; if (f) f(); }
  const api = {
    on: false,
    ready(el) { if (host) return; clearTimeout(soon); soon = setTimeout(() => { if (!host && !api.on && Model.ready && Model.camera && el.clientWidth) { start(el); draw(); } }, 2500); },
    wait(el) {
      if (!host) start(el); p = -COMES; words = 1; way = 1; api.on = true; host.classList.add('held'); host.style.setProperty('--case', 1);
      (function ready() { if (!api.on) return; if (Model.ready && Model.camera) run(); else setTimeout(ready, 200); })();
    },
    play(on, done) { way = on ? 1 : -1; then = on ? null : done; run(); },
    drop() { clear(); then = null; setTimeout(() => { if (api.on) return; p = 0; words = 1; draw(); }, 450); },
    left(own) { return own ? 2600 : api.on ? (p > OUT ? 600 : 0) + Math.max(0, Math.min(p, OUT)) / 1.9 * 1000 + 700 : 0; },
    get busy() { return api.on && way > 0 && p < END + 0.001 && (p < END || performance.now() - last < 5000); }
  };
  addEventListener('resize', () => { if (api.on) requestAnimationFrame(draw); });
  return api;
})();
