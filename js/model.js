// The model on the page: one GLB, drawn here. Flat cream ground behind it, cream where the sun reaches, one green where it does not, thin dark edges.
// Units follow the GLB (Rhino centimetres, turned Y up by the export).
const LOOK = {
  sky: 0xDFE0DE, shade: 0x489A51, ground: 0x92C184, edge: 0x2D2D2D,
  lit: 0xFFFFE9, litProsthetic: 0xE5FEE9,
  sun: [0.0592, 0.7793, -0.6238],        // direction to the sun: azimuth 5.42, altitude 51.2, north at 90
  steps: [0.02, 0.3],                    // facing the sun less than the first: shade; between: half lit; above the second: lit
  half: 0.55,                            // how far the half-lit step sits from shade to lit
  edgePx: 1.3,
  penumbra: 0.045,                       // shadow edge: blur grows by this much of the distance from the caster
  wire: true                             // edges only: every surface takes the sky colour, no tones, no shadows
};

const Model = (() => {
  let renderer, scene, camera, sun, target, post, postScene, postCam, normalMat, canvas, host, ready = false, dirty = true;
  const parts = new Map(), markers = new Map();

  const VERT = `
    #include <common>
    #include <shadowmap_pars_vertex>
    varying vec3 vN;
    void main() {
      #include <beginnormal_vertex>
      #include <defaultnormal_vertex>
      #include <begin_vertex>
      #include <project_vertex>
      #include <worldpos_vertex>
      #include <shadowmap_vertex>
      vN = normalize(transformedNormal);
    }`;
  // shadow: look for what stands between this point and the sun, then blur by how far away it is
  const FRAG = `
    uniform vec3 uLit, uShade; uniform vec2 uSteps; uniform float uHalf, uPenumbra, uGlow;
    varying vec3 vN;
    #include <common>
    #include <packing>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    float depthAt(vec2 uv) { return unpackRGBAToDepth(texture2D(directionalShadowMap[0], uv)); }
    float sunlight() {
      vec4 c = vDirectionalShadowCoord[0]; c.xyz /= c.w; c.z += directionalLightShadows[0].shadowBias;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
      float a = 0.7, found = 0.0, sum = 0.0;
      for (int i = 0; i < 12; i++) {
        float r = sqrt((float(i) + 0.5) / 12.0), t = a + float(i) * 2.4;
        float d = depthAt(c.xy + vec2(cos(t), sin(t)) * r * 0.012);
        if (d < c.z) { found += 1.0; sum += d; }
      }
      if (found < 0.5) return 1.0;
      float spread = max(0.0006, (c.z - sum / found) * uPenumbra), light = 0.0;
      for (int i = 0; i < 16; i++) {
        float r = sqrt((float(i) + 0.5) / 16.0), t = a + float(i) * 2.4;
        light += step(c.z, depthAt(c.xy + vec2(cos(t), sin(t)) * r * spread));
      }
      return light / 16.0;
    }
    void main() {
      vec3 n = normalize(gl_FrontFacing ? vN : -vN);
      float f = dot(n, directionalLights[0].direction);
      float tone = f > uSteps.y ? 1.0 : f > uSteps.x ? uHalf : 0.0;
      tone *= smoothstep(0.35, 0.65, sunlight());
      gl_FragColor = vec4(mix(mix(uShade, uLit, tone), vec3(1.0), uGlow), 1.0);
    }`;
  const material = lit => {
    const m = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.lights, {
        uLit: {value: new THREE.Color(LOOK.wire ? LOOK.sky : lit)}, uShade: {value: new THREE.Color(LOOK.wire ? LOOK.sky : LOOK.shade)},
        uSteps: {value: new THREE.Vector2(...LOOK.steps)}, uHalf: {value: LOOK.half}, uPenumbra: {value: LOOK.penumbra}, uGlow: {value: 0}}]),
      vertexShader: VERT, fragmentShader: FRAG, lights: true, side: THREE.DoubleSide});
    return m;
  };

  // edges: wherever the surface direction or the depth jumps between neighbouring pixels
  const EDGE = `
    uniform sampler2D tColor, tNormal, tDepth; uniform vec2 uPx; uniform vec3 uEdge; uniform float uNear, uFar;
    varying vec2 vUv;
    #include <packing>
    float z(vec2 uv) { return perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
    void main() {
      vec2 a = vUv + uPx * vec2(-0.5, -0.5), b = vUv + uPx * vec2(0.5, 0.5), c = vUv + uPx * vec2(-0.5, 0.5), d = vUv + uPx * vec2(0.5, -0.5);
      float dn = length(texture2D(tNormal, a).xyz - texture2D(tNormal, b).xyz) + length(texture2D(tNormal, c).xyz - texture2D(tNormal, d).xyz);
      // a face seen almost edge-on changes depth quickly without being an edge, so the depth test is weighed by how squarely the face is seen
      float facing = abs(texture2D(tNormal, vUv).z * 2.0 - 1.0);
      float z0 = z(vUv), dz = (abs(z(a) - z(b)) + abs(z(c) - z(d))) / abs(z0) * facing;
      float e = max(smoothstep(0.25, 0.6, dn), smoothstep(0.02, 0.05, dz));
      gl_FragColor = vec4(mix(texture2D(tColor, vUv).rgb, uEdge, e), 1.0);
    }`;

  function init() {
    if (renderer || !window.THREE) return;
    canvas = document.createElement('canvas');
    renderer = new THREE.WebGLRenderer({canvas, antialias: true});
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    scene = new THREE.Scene(); scene.background = new THREE.Color(LOOK.sky);
    camera = new THREE.PerspectiveCamera(30, 1.6, 0.1, 5000);
    sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0006;
    scene.add(sun, sun.target);
    normalMat = new THREE.MeshNormalMaterial({side: THREE.DoubleSide});
    target = {color: null, normal: null};
    post = new THREE.ShaderMaterial({
      uniforms: {tColor: {value: null}, tNormal: {value: null}, tDepth: {value: null}, uPx: {value: new THREE.Vector2()}, uEdge: {value: new THREE.Color(LOOK.edge)}, uNear: {value: 1}, uFar: {value: 1}},
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: EDGE, depthTest: false});
    postScene = new THREE.Scene(); postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post)); postCam = new THREE.Camera();
    // redraw when something changed, and while the box the canvas sits in is changing size
    let was = '';
    (function loop() { requestAnimationFrame(loop); if (!host || !ready) return; const now = host.clientWidth + 'x' + host.clientHeight; if (now !== was) { was = now; dirty = true; } if (dirty) draw(); })();
  }

  // every node of every file is kept under the name it has in the GLB; nodes without geometry under "Markers" are places, not parts
  const FILES = ['models/context/site-and-city.glb', 'models/context/building-03-ruin.glb', 'models/context/building-02-museum.glb', 'models/context/building-01-as-built.glb', 'models/prosthetic/prosthetic.glb'];
  const GROUND = /Terrain|Ground|Street surfaces|Sea \(|Contours|Traced from the satellite|0[123] [^/]*\/Site\//, HIDE = /Satellite reference/;
  const world = new THREE.Group(), M = {}, overlays = [], tween = {};
  let building = '03', prosthetic = true, focus = null, later = 0;
  let alone = false, knoll = 0, knollTo = 0, rig = [];        // the board: the prosthetic by itself, its groups apart or together
  const groups = new Map(), forced = new Map();

  function adopt(gltf) {
    const names = gltf.parser ? gltf.parser.json.nodes : null, at = gltf.parser ? gltf.parser.associations : null;
    gltf.scene.traverse(o => {
      const n = at && at.get(o); if (n && n.nodes !== undefined) o.userData.name = names[n.nodes].name; else o.userData.name = o.name;
    });
    gltf.scene.traverse(o => {
      const name = o.userData.name, p = path(o); o.userData.path = p;
      if (o.isMesh) {
        o.userData.kind = GROUND.test(p) ? 'ground' : /04 Prosthetic/.test(p) ? 'pro' : 'lit';
        o.material = M[o.userData.kind]; o.castShadow = o.userData.kind !== 'ground'; o.receiveShadow = true;
        (parts.get(name) || parts.set(name, []).get(name)).push(o);
      } else if (/\/Markers\//.test(p) && name !== 'Markers') markers.set(name, o);
    });
    world.add(gltf.scene);
  }
  const path = o => { let s = ''; for (let n = o; n && n !== world; n = n.parent) s = (n.userData.name || n.name) + '/' + s; return s; };
  // a layer switched off in the source file stays off, except the three states of the building, which the page switches itself
  const off = o => { if (/0[12] [^/]*\//.test(o.userData.path)) return false; for (let n = o; n && n !== world; n = n.parent) { const d = n.userData; if (d.layer_visible === false && !/^03 /.test(d.name || '')) return true; } return false; };

  function start() {
    if (!window.THREE || !/^http/.test(location.protocol)) return Promise.resolve(false);     // the files can only be read when the page is served, not opened from the folder
    init();
    Object.assign(M, {lit: material(LOOK.lit), pro: material(LOOK.litProsthetic), ground: material(LOOK.ground), faded: material(LOOK.lit), picked: material(LOOK.litProsthetic)});
    if (LOOK.wire) M.picked.uniforms.uLit.value.set(LOOK.lit), M.picked.uniforms.uShade.value.set(LOOK.lit);      // with edges only, a picked part is filled cream
    if (!LOOK.wire) M.faded.uniforms.uShade.value.lerp(new THREE.Color(LOOK.lit), 0.72);
    scene.add(world);
    const loader = new THREE.GLTFLoader();
    const json = f => fetch(f).then(r => r.ok ? r.json() : null).catch(() => null);
    return Promise.all([json('models/glb-parts.json'), json('models/rig.json'), ...FILES.map(f => new Promise(ok => loader.load(f, g => { adopt(g); ok(); }, undefined, () => ok())))]).then(([list, controls]) => {
      if (!parts.size) return false;
      world.updateMatrixWorld(true);
      group(list, controls);
      // the sun's shadow covers the building and the prosthetic; the city beyond is lit without shadows
      const box = new THREE.Box3(); world.traverse(o => { if (o.isMesh && /0[34] /.test(o.userData.path) && !off(o) && o.userData.kind !== 'ground') box.expandByObject(o); });
      const ball = box.getBoundingSphere(new THREE.Sphere()), d = new THREE.Vector3(...LOOK.sun).normalize(), c = sun.shadow.camera, r = ball.radius * 1.05;
      sun.position.copy(ball.center).addScaledVector(d, r * 2); sun.target.position.copy(ball.center);
      c.left = c.bottom = -r; c.right = c.top = r; c.near = r * 0.5; c.far = r * 3.5; c.updateProjectionMatrix();
      cast();
      ready = true; visible(); dirty = true;
      return true;
    });
  }

  function visible() {
    world.traverse(o => { if (!o.isMesh) return; const p = o.userData.path;
      const state = (p.match(/(0[123]) [^/]*\//) || [])[1];
      o.visible = !HIDE.test(p) && (forced.has(o.userData.part) ? forced.get(o.userData.part) : !off(o)) && (!state || state === building) && (prosthetic || !/04 Prosthetic/.test(p)) && (!alone || o.userData.kind === 'pro');
      if (o.userData.kind === 'pro') o.material = focus && !(focus.test ? focus.test(o.userData.name) : focus(o)) ? M.faded : focus ? M.picked : M.pro;
      else if (o.userData.kind === 'lit') o.material = focus ? M.faded : M.lit;
    });
    dirty = true;
  }

  // a state: {cam: marker name, building: '01' | '02' | '03', prosthetic: true | false, focus: which part names stay in full colour, then: {after: seconds, ...state}}
  function apply(s, jump) {
    clearTimeout(later);
    if (s.building) building = s.building; if (s.prosthetic !== undefined) prosthetic = s.prosthetic; focus = s.focus || null;
    visible();
    const a = markers.get(`camera | ${s.cam} | location`), b = markers.get(`camera | ${s.cam} | target`);
    if (a && b) {
      const to = {from: a.getWorldPosition(new THREE.Vector3()), at: b.getWorldPosition(new THREE.Vector3()), lens: a.userData.lens_mm || 35};
      if (jump || !tween.now) Object.assign(tween, {a: to, b: to, now: to, t0: 0});
      else Object.assign(tween, {a: tween.now, b: to, t0: performance.now()});
    }
    if (s.then) later = setTimeout(() => apply(s.then), s.then.after * 1000);
    dirty = true;
  }
  function move() {
    if (!tween.b) return;
    let k = tween.t0 ? Math.min(1, (performance.now() - tween.t0) / 1400) : 1; const e = k * k * (3 - 2 * k), A = tween.a, B = tween.b;
    tween.now = {from: A.from.clone().lerp(B.from, e), at: A.at.clone().lerp(B.at, e), lens: A.lens + (B.lens - A.lens) * e};
    camera.position.copy(tween.now.from); camera.lookAt(tween.now.at);
    // the lens fixes how wide the view is; a tall box sees more above and below
    const half = Math.atan(18 / tween.now.lens); camera.fov = 2 * Math.atan(Math.tan(half) / camera.aspect) * 180 / Math.PI;
    const far = tween.now.from.distanceTo(tween.now.at); camera.near = Math.max(0.02, far / 300); camera.far = Math.max(3000, far * 40); camera.updateProjectionMatrix();
    if (k < 1) dirty = true; else tween.t0 = 0;
  }

  // Memoir: the three graphics where they land on the fragment, a point at each light, and the processing light. Each follows its reading.
  const GRAPHICS = ['Moisture', 'Heat', 'Dust'], FILE = {Moisture: '02 Memoir - Projection graphic - moisture.png', Heat: '03 Memoir - Projection graphic - heat.png', Dust: '04 Memoir - Projection graphic - dust.png'};
  function cast() {
    const tex = new THREE.TextureLoader();
    GRAPHICS.forEach(name => {
      const spot = markers.get('graphic lands | ' + name), lamp = markers.get('light source | ' + name); if (!spot) return;
      const size = (spot.userData.size_cm || [60, 60]).map(x => x / 100);
      const g = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), new THREE.ShaderMaterial({transparent: true, depthWrite: false,
        uniforms: {map: {value: tex.load(encodeURI('media/4-memoir/' + FILE[name]), () => dirty = true)}, level: {value: 0}},
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: 'uniform sampler2D map; uniform float level; varying vec2 vUv; void main() { vec3 c = texture2D(map, vUv).rgb; gl_FragColor = vec4(1.0, 1.0, 1.0, (1.0 - min(c.g, c.b)) * level); }'}));
      g.position.copy(spot.getWorldPosition(new THREE.Vector3())); g.position.x += 0.004; g.rotation.y = Math.PI / 2;      // the wall face looks along +x
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.02, 16, 8), new THREE.MeshBasicMaterial({color: 0xffffff}));
      if (lamp) dot.position.copy(lamp.getWorldPosition(new THREE.Vector3()));
      g.visible = dot.visible = false; scene.add(g, dot); overlays.push({g, dot});
    });
    const tube = markers.get('light source | processing light tube');
    if (tube) { const dot = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 8), new THREE.MeshBasicMaterial({color: 0xffffff})); dot.position.copy(tube.getWorldPosition(new THREE.Vector3())); dot.visible = false; scene.add(dot); overlays.tube = dot; }
  }
  function lights(levels) {
    if (!ready) return;
    overlays.forEach((o, i) => { const on = prosthetic && !alone && levels[i] > 0.01; if (o.g.visible !== on || o.g.material.uniforms.level.value !== levels[i]) dirty = true; o.g.visible = o.dot.visible = on; o.g.material.uniforms.level.value = levels[i]; });
    if (overlays.tube) overlays.tube.visible = prosthetic && !alone && Math.max(...levels) > 0.01;
  }


  // the board. Every part belongs to a group named in the part list; a group can be picked, shown by itself, and set apart from the rest.
  function group(list, controls) {
    const of = new Map(); ((list && list.files['prosthetic.glb']) || []).forEach(p => of.set(p.node, p));
    world.traverse(o => {
      if (!o.isMesh || o.userData.kind !== 'pro') return;
      let n = o; while (n && n !== world && !of.has(n.userData.name)) n = n.parent;
      const p = n && of.get(n.userData.name); if (!p || !p.module) return;
      o.userData.part = p.node; o.userData.group = p.module; o.userData.home = o.position.clone();
      const g = groups.get(p.module) || groups.set(p.module, {name: p.module, meshes: [], nodes: new Set(), box: new THREE.Box3(), cm: new THREE.Box3()}).get(p.module);
      g.meshes.push(o); g.nodes.add(p.node); g.box.expandByObject(o);
      const b = p.bbox_cm; g.cm.expandByPoint(new THREE.Vector3(b[0], b[1], b[2])).expandByPoint(new THREE.Vector3(b[3], b[4], b[5]));
    });
    rig = ((controls && controls.controls) || []).filter(c => c.kind === 'swap');
    rig.forEach(c => turn(c.name, c.current, true));
    // set apart: rows on one floor, the structure at the back and the contact modules in front, the groups of a row side by side
    const rows = [/^4\.[1-4]/, /^4\.5/, /^3/, /^2/, /^1/].map(r => [...groups.values()].filter(g => r.test(g.name)).sort((a, b) => a.name.localeCompare(b.name, 'en', {numeric: true})));
    let z = 0;
    rows.forEach(row => {
      const wide = row.reduce((a, g) => a + g.box.max.x - g.box.min.x + 0.25, -0.25), deep = Math.max(0, ...row.map(g => g.box.max.z - g.box.min.z));
      let x = -wide / 2;
      row.forEach(g => {
        const d = new THREE.Vector3(x - g.box.min.x, -g.box.min.y, z - g.box.min.z); x += g.box.max.x - g.box.min.x + 0.25;
        g.meshes.forEach(o => o.userData.shift = d.clone().applyMatrix3(new THREE.Matrix3().setFromMatrix4(new THREE.Matrix4().copy(o.parent.matrixWorld).invert())));
      });
      z += deep + 0.8;
    });
  }
  function settle() {
    const now = performance.now(), dt = Math.min(0.1, (now - (settle.last || now)) / 1000); settle.last = now;
    if (knoll === knollTo) { settle.last = 0; return; }
    knoll += Math.sign(knollTo - knoll) * Math.min(Math.abs(knollTo - knoll), Math.max(dt, 0.016) / 0.9); const e = knoll * knoll * (3 - 2 * knoll);
    groups.forEach(g => g.meshes.forEach(o => o.position.copy(o.userData.home).addScaledVector(o.userData.shift, e)));
    dirty = true;
  }
  function turn(name, state, quiet) {
    const c = rig.find(c => c.name === name); if (!c) return;
    c.current = state; c.states.forEach(s => (c['nodes_' + s] || []).forEach(n => forced.set(n, s === state)));
    if (!quiet) visible();
  }
  // frame what is shown (or one group) from a direction, keeping the lens
  function look(dir, name, jump) {
    world.updateMatrixWorld(true);
    const box = new THREE.Box3(); groups.forEach(g => { if (!name || g.name === name) g.meshes.forEach(o => { if (o.visible) box.expandByObject(o); }); });
    if (box.isEmpty()) return;
    const ball = box.getBoundingSphere(new THREE.Sphere()), half = Math.atan(18 / 35), tall = Math.atan(Math.tan(half) / camera.aspect);
    const to = {at: ball.center, from: ball.center.clone().addScaledVector(new THREE.Vector3(...dir).normalize(), (name ? Math.max(ball.radius * 1.15, 0.5) : ball.radius * (knollTo ? 0.72 : 1.02)) / Math.sin(Math.min(half, tall))), lens: 35};
    if (jump || !tween.now) Object.assign(tween, {a: to, b: to, now: to, t0: 0}); else Object.assign(tween, {a: tween.now, b: to, t0: performance.now()});
    dirty = true;
  }
  const VIEW = {apart: [0, 0.75, 0.66], together: [0.72, 0.38, 0.58]};
  function board(el) {
    if (!ready) return false;
    clearTimeout(later);
    if (host !== el) { host = el; el.appendChild(canvas); if (target.color) { target.color.dispose(); target.color = null; } camera.aspect = el.clientWidth / Math.max(1, el.clientHeight); }
    alone = true; prosthetic = true; focus = null; visible();
    look(knollTo ? VIEW.apart : VIEW.together, null, true);
    return true;
  }
  function leave() { alone = false; focus = null; knoll = knollTo = 0; groups.forEach(g => g.meshes.forEach(o => o.position.copy(o.userData.home))); visible(); }
  function apart(on) {
    knollTo = on ? 1 : 0; if (on) { focus = null; visible(); }
    // aim at where the groups will be, not where they are now
    const keep = knoll, e = knollTo; groups.forEach(g => g.meshes.forEach(o => o.position.copy(o.userData.home).addScaledVector(o.userData.shift, e)));
    look(on ? VIEW.apart : VIEW.together);
    const k = keep * keep * (3 - 2 * keep); groups.forEach(g => g.meshes.forEach(o => o.position.copy(o.userData.home).addScaledVector(o.userData.shift, k)));
  }
  function pick(name) {
    focus = name ? o => o.userData.group === name : null; visible();
    if (name && knollTo) return apart(false);
    if (!knollTo) look(VIEW.together, name);
  }
  // fill the parts whose names match, wherever they are
  function light(re) { focus = o => re.test(o.userData.part || ''); visible(); }
  const ray = new THREE.Raycaster();
  function under(x, y) {
    const r = canvas.getBoundingClientRect(); ray.setFromCamera({x: (x - r.left) / r.width * 2 - 1, y: -((y - r.top) / r.height) * 2 + 1}, camera);
    const list = []; groups.forEach(g => g.meshes.forEach(o => { if (o.visible) list.push(o); }));
    const hit = ray.intersectObjects(list, false)[0]; return hit ? hit.object.userData.group : null;
  }
  // drag turns the view about what it looks at; the wheel moves nearer and further
  function orbit(dx, dy, zoom) {
    if (!tween.now) return; const n = tween.now, v = n.from.clone().sub(n.at), s = new THREE.Spherical().setFromVector3(v);
    s.theta -= dx * 0.006; s.phi = Math.max(0.05, Math.min(Math.PI / 2 - 0.02, s.phi - dy * 0.006)); s.radius *= zoom || 1;
    const to = {at: n.at, from: n.at.clone().add(new THREE.Vector3().setFromSpherical(s)), lens: n.lens};
    Object.assign(tween, {a: to, b: to, now: to, t0: 0}); dirty = true;
  }
  const size = name => { const g = groups.get(name), v = g.cm.getSize(new THREE.Vector3()); return {parts: g.nodes.size, cm: [v.x, v.y, v.z]}; };

  function draw() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    const dpr = renderer.getPixelRatio(), W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (!target.color || target.color.width !== W || target.color.height !== H) {
      renderer.setSize(w, h, false);
      const rt = depth => { const t = new THREE.WebGLRenderTarget(W, H, {samples: depth ? 0 : 4}); if (depth) { t.depthTexture = new THREE.DepthTexture(W, H); t.depthTexture.type = THREE.UnsignedIntType; } return t; };
      if (target.color) { target.color.dispose(); target.normal.dispose(); }
      target.color = rt(false); target.normal = rt(true);
      camera.aspect = w / h;
    }
    dirty = false; settle(); move();
    renderer.setRenderTarget(target.color); renderer.render(scene, camera);
    scene.overrideMaterial = normalMat; const bg = scene.background, shown = []; scene.background = null;
    world.traverse(o => { if (o.isMesh && o.visible && o.userData.kind === 'ground') { o.visible = false; shown.push(o); } });
    overlays.forEach(o => { o.was = o.g.visible; o.g.visible = false; });
    renderer.setRenderTarget(target.normal); renderer.setClearColor(0x8080ff, 1); renderer.clear(); renderer.render(scene, camera);
    scene.overrideMaterial = null; scene.background = bg; shown.forEach(o => o.visible = true); overlays.forEach(o => o.g.visible = o.was);
    const u = post.uniforms; u.tColor.value = target.color.texture; u.tNormal.value = target.normal.texture; u.tDepth.value = target.normal.depthTexture;
    u.uPx.value.set(LOOK.edgePx * dpr / W, LOOK.edgePx * dpr / H); u.uNear.value = camera.near; u.uFar.value = camera.far;
    renderer.setRenderTarget(null); renderer.render(postScene, postCam);
  }

  // put the model's canvas in a box of the page and set the scene for that step. Nothing is drawn until the files are in.
  function stage(el, where) {
    if (!ready) return;
    if (alone) leave();
    const moved = host !== el; if (moved) { host = el; el.appendChild(canvas); if (target.color) { target.color.dispose(); target.color = null; } }
    const s = sceneFor(where.row, where.step); if (s) apply(s, moved);
    dirty = true;
  }

  return {start, stage, lights, apply, parts, markers, board, leave, apart, pick, light, under, orbit, turn, size, groups, get rig() { return rig; }, get ready() { return ready; }};
})();

// what the model shows at each step of each section; cameras are the markers of that name in the GLB
function sceneFor(row, step) {
  const steps = PFM.rows[row].steps, k = steps[step].k, nth = kind => steps.slice(0, step + 1).filter(s => s.k === kind).length;
  if (row === 0) { const n = Math.max(1, nth('image')); return {cam: 'condition ' + String(n).padStart(2, '0'), building: n <= 12 ? '03' : '02', prosthetic: false}; }
  if (row === 1) {
    const n = nth('impact'), at = {building: '03', prosthetic: true};
    if (k !== 'impact') return {cam: n ? 'impact negligence, wide' : 'impact rain, wide', ...at};
    if (n === 1) return {cam: 'impact rain, wide', building: '02', prosthetic: false, then: {after: 1.6, cam: 'impact rain, prosthetic', ...at}};
    if (n === 2) return {cam: 'impact war, wide', building: '02', prosthetic: false, then: {after: 1.6, cam: 'impact war, contact modules', ...at}};
    return {cam: 'impact negligence, wide', ...at};
  }
  if (row === 2) {
    const n = nth('sensor'), at = {building: '03', prosthetic: true};
    if (k !== 'sensor') return {cam: 'sensors fragment', ...at};
    if (n === 1) return {cam: 'sensors site', ...at, then: {after: 1.6, cam: 'sensors fragment', ...at}};
    return [{cam: 'sensors moisture', focus: /moisture/i}, {cam: 'sensors crack', focus: /CK1|Crack/}, {cam: 'sensors tilt', focus: /TL1|tilt/i}].map(s => ({...s, ...at}))[n - 2];
  }
  return {cam: 'memoir', building: '03', prosthetic: true};
}
