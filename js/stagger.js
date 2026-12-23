const LAID = {on: false, busy: 0, step: 0.12, out: 0.04, made: false, top: 259};
const LAID_WAY = [0.083, 0.137];
const lay = s => wf.querySelector('.page[data-v="narrative"] ' + s);
function openingHTML() { return '<h3>Narrative</h3><div class="laid"></div><button class="lay"><i></i><span>Visualize</span></button>'; }
const bounce = (p, range) => { const m = ((p % (2 * range)) + 2 * range) % (2 * range); return m <= range ? m : 2 * range - m; };
function makePhotos() {
  if (LAID.made) return; LAID.made = true;
  const all = [...new Set(ROWS.flatMap(r => r.steps.filter(f => !standOf(f)).map(f => f.pic)))];
  lay('.laid').innerHTML = all.map(p => { const [w, h] = PFM.size[p], k = Math.sqrt(118000 / (w * h)); return `<div class="shot" style="width:${Math.round(w * k)}px;height:${Math.round(h * k)}px"><img src="${src(p)}" alt="" draggable="false"></div>`; }).join('');

  const shots = [...lay('.laid').children]; let i = 0;
  (function next() { const s = shots[i++]; if (!s) return; const im = s.firstChild, go = () => { if (view === 'narrative') dither(im, true); setTimeout(next, 30); }; if (im.complete && im.naturalWidth) go(); else im.onload = im.onerror = go; })();
}
function placePhotos() {
  const page = lay('.laid').parentNode, box = {x: 325, y: HEAD, w: 1870 - 325, h: page.clientHeight - HEAD};
  [...lay('.laid').children].forEach((s, i) => {
    const X = box.w - s.offsetWidth, Y = box.h - s.offsetHeight, y0 = Math.min(Y, LAID.top - M - HEAD);
    Object.assign(s.style, {left: Math.round(box.x + bounce(1920 * LAID_WAY[0] * i, X)) + 'px', top: Math.round(box.y + bounce(y0 + 1080 * LAID_WAY[1] * i, Y)) + 'px', zIndex: i + 1});
    dither(s.firstChild, true);
  });
}
function jumpMark() {
  const b = lay('.lay'), H = b.parentNode.clientHeight, jumps = 6; clearInterval(LAID.jump); let n = 0;
  const go = () => { n++; if (n >= jumps) { clearInterval(LAID.jump); b.style.left = b.style.top = ''; return; } b.style.left = 24 + Math.random() * (1870 - 70) + 'px'; b.style.top = HEAD + Math.random() * (H - HEAD - 24) + 'px'; };
  go(); LAID.jump = setInterval(go, 1000 / jumps);
}
function layPhotos() {
  if (LAID.on || LAID.busy) return; LAID.on = true; makePhotos(); lay('.lay').classList.add('up'); jumpMark(); setTimeout(() => { if (LAID.on) lay('.lay span').textContent = 'Clear'; }, 350);
  LAID.busy = setTimeout(() => { LAID.busy = 0; if (!LAID.on) return; placePhotos(); [...lay('.laid').children].forEach((s, i) => s.style.transitionDelay = i * LAID.step + 's'); lay('.laid').classList.add('on'); }, 1000);
}

function clearPhotos(then) {
  if (!LAID.on) return then && then(); LAID.on = false; clearTimeout(LAID.busy); LAID.busy = 0; clearInterval(LAID.jump); const b = lay('.lay'); b.style.left = b.style.top = ''; b.lastChild.textContent = 'Visualize'; b.classList.remove('up');
  const shots = [...lay('.laid').children], up = lay('.laid').classList.contains('on'); shots.forEach((s, i) => s.style.transitionDelay = (shots.length - 1 - i) * LAID.out + 's'); lay('.laid').classList.remove('on');
  if (then) setTimeout(then, up ? shots.length * LAID.out * 1000 : 0);
}
function handleOpening() {
  lay('.lay').addEventListener('click', () => LAID.on ? clearPhotos() : layPhotos());

  let held = null;
  lay('.laid').addEventListener('pointerdown', e => { const s = e.target.closest('.shot'); if (!s) return; e.preventDefault(); s.setPointerCapture(e.pointerId); s.style.zIndex = LAID.front = (LAID.front || 100) + 1; held = {s, x: e.clientX, y: e.clientY, l: parseFloat(s.style.left), t: parseFloat(s.style.top), k: wf.getBoundingClientRect().width / 1920}; });
  lay('.laid').addEventListener('pointermove', e => { if (held) { held.s.style.left = Math.round(held.l + (e.clientX - held.x) / held.k) + 'px'; held.s.style.top = Math.round(held.t + (e.clientY - held.y) / held.k) + 'px'; } });
  ['pointerup', 'pointercancel'].forEach(k => lay('.laid').addEventListener(k, () => { held = null; }));
}
