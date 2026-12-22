const LOOK = {
  paper: 0xCECEC8, ink: 0x2D2D2D, green: 0x009900,
  context: [0.30, 0.44, 0.90, 0.99], prosthetic: [0.66, 0.80, 0.94, 1.0], ground: [0.28, 0.32, 0.90, 0.94],
  sun: [0.0592, 0.7793, -0.6238],
  thin: 0.5, heavy: 1.0,
  around: 'marks',
  mark: 0.02, gap: 6, share: 1, soft: 0.6, softGuided: 0.7, halo: 2, fade: 20, build: 0.9, inkLow: 0.14, inkHigh: 0.92, floor: [0.8, 1.25],
  render: {shadow: 0x489A51, building: 0xCECEC8, prosthetic: 0x8FC08A, ground: 0xCECEC8, sky: 0xB9CE9F, tone: [0, 0.14, 0.9, 1], flat: [0, 0.05, 0.94, 1]},
  site: [0xCECEC8, 0xB7B7B2, 0xA0A09C, 0x898986, 0x72726F, 0x5B5B59, 0x444443, 0x2D2D2D], body: [0xCECEC8, 0xC4C4BF, 0xBBBBB5, 0xAEAEA9, 0xA1A19D, 0x94948F],
  shade: 0x6F00FF, inks: 1, force: 1, dusk: 0.45, night: 0.5, reach: [0.5, 3], hollow: 0.8,
  noise: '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',
  close: 2.6, grain: 3, violet: 0.34, turn: 1.35,
  ramp: ' .:-=+*#%@', cell: [5, 9], dot: 2
};
const scales = () => { const all = a => Array.from({length: 8}, (_, i) => new THREE.Color(a[Math.min(i, a.length - 1)])); return {uSite: {value: all(LOOK.site)}, uPro: {value: all(LOOK.body)}, uMany: {value: new THREE.Vector2(LOOK.site.length, LOOK.body.length)}, uSun: {value: new THREE.Vector3(...LOOK.sun).normalize()}}; };
const Model = (() => {
  let renderer, scene, camera, sun, target, post, postScene, postCam, normalMat, normalBack, plainMat, plainBack, floorMat, floorBack, near, reach = 0, canvas, host, ready = false, dirty = true;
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
  const FRAG = `
    uniform vec3 uPaper, uInk; uniform vec4 uTone; uniform float uFade, uGlow, uTinted, uFlat; uniform vec3 uTint;
    varying vec3 vN;
    #include <common>
    #include <packing>
    #include <lights_pars_begin>
    #include <shadowmap_pars_fragment>
    float lightFrom(sampler2D map, vec3 c, vec2 texel) {
      float light = 0.0;
      for (int i = 0; i < 16; i++) {
        float r = sqrt((float(i) + 0.5) / 16.0), t = 0.7 + float(i) * 2.4;
        light += step(c.z, unpackRGBAToDepth(texture2D(map, c.xy + vec2(cos(t), sin(t)) * r * texel * 1.2)));
      }
      return light / 16.0;
    }
    float sunlight(float facing) {
      vec4 a = vDirectionalShadowCoord[1]; a.xyz /= a.w; a.z += directionalLightShadows[1].shadowBias * (1.0 + 6.0 * (1.0 - facing));
      if (a.x > 0.01 && a.x < 0.99 && a.y > 0.01 && a.y < 0.99 && a.z < 1.0) return lightFrom(directionalShadowMap[1], a.xyz, 1.0 / directionalLightShadows[1].shadowMapSize);
      vec4 c = vDirectionalShadowCoord[0]; c.xyz /= c.w; c.z += directionalLightShadows[0].shadowBias * (1.0 + 6.0 * (1.0 - facing));
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
      return lightFrom(directionalShadowMap[0], c.xyz, 1.0 / directionalLightShadows[0].shadowMapSize);
    }
    void main() {
      vec3 n = normalize(gl_FrontFacing ? vN : -vN);
      vec3 sunDir = directionalLights[0].direction, up = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), side = normalize(cross(up, sunDir));
      float f = dot(n, sunDir);
      float shade = mix(uTone.x, uTone.y, dot(n, up) * 0.5 + 0.5) + 0.05 * dot(n, side);
      float lit = mix(uTone.z, uTone.w, clamp(f, 0.0, 1.0));
      float sunny = smoothstep(0.0, uFlat > 0.5 ? 0.02 : 0.08, f) * smoothstep(0.3, 0.7, sunlight(clamp(f, 0.0, 1.0)));
      float tone = mix(mix(shade, lit, sunny), 0.93, uFade);
      gl_FragColor = vec4(mix(mix(mix(uInk, uPaper, tone), vec3(1.0), uGlow), uTint * (0.55 + 0.45 * tone), uTinted), 1.0);
    }`;
  const rendered = (paper, tone, fade) => { const m = material(tone, fade); m.uniforms.uPaper.value.set(paper); m.uniforms.uInk.value.set(LOOK.render.shadow); m.uniforms.uFlat.value = 1; return m; };
  const material = (tone, fade) => new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.lights, {
      uPaper: {value: new THREE.Color(LOOK.paper)}, uInk: {value: new THREE.Color(LOOK.ink)}, uTone: {value: new THREE.Vector4(...tone)},
      uFade: {value: fade || 0}, uGlow: {value: 0}, uTint: {value: new THREE.Color(LOOK.green)}, uTinted: {value: 0}, uFlat: {value: 0}}]),
    vertexShader: VERT, fragmentShader: FRAG, lights: true, side: THREE.DoubleSide});
  const EDGE = `
    uniform sampler2D tColor, tNormal, tDepth, tGlyph; uniform vec2 uPx, uCell; uniform vec3 uEdge, uPaper; uniform float uNear, uFar, uThin, uHeavy, uGlyphs, uDot, uZoom; uniform int uAround;
    uniform sampler2D tMark, tSoft; uniform mat4 uUnproject, uCamWorld, uViewProj; uniform vec3 uCamPos, uDraw, uBare, uLine, uShade, uDeep; uniform vec3 uSite[8], uPro[8], uSun; uniform vec2 uMany; uniform float uStrong, uInks, uDusk, uNight; uniform sampler2D tShade, tNoise; uniform float uViolet, uTurn, uCome; uniform float uS0, uGapPx, uShare, uPerPx, uLag, uLo, uHi, uInkLo, uInkHi, uAll, uBack; uniform vec2 uFloor; uniform vec3 uFwd;
    varying vec2 vUv;
    #include <packing>
    float z(vec2 uv) { return perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
    float line(vec2 p) {
      vec4 c = texture2D(tNormal, p);
      vec2 n = uPx * uThin * uZoom, w = uPx * uHeavy * uZoom;
      float dn = length(texture2D(tNormal, p - n).xyz - texture2D(tNormal, p + n).xyz) + length(texture2D(tNormal, p + vec2(-n.x, n.y)).xyz - texture2D(tNormal, p + vec2(n.x, -n.y)).xyz);
      vec2 a = p - w, b = p + w, d = p + vec2(-w.x, w.y), e = p + vec2(w.x, -w.y);
      float za = z(a), zb = z(b), zd = z(d), ze = z(e);
      float zn = za, m = texture2D(tNormal, a).a;
      if (zb > zn) { zn = zb; m = texture2D(tNormal, b).a; }
      if (zd > zn) { zn = zd; m = texture2D(tNormal, d).a; }
      if (ze > zn) { zn = ze; m = texture2D(tNormal, e).a; }
      float dz = (abs(za - zb) + abs(zd - ze)) / abs(z(p)) / clamp(uPerPx / uPx.y, 0.12, 1.5) * (c.a > 0.5 ? abs(c.z * 2.0 - 1.0) : uAll > 0.0 ? abs(dot(normalize(c.xyz * 2.0 - 1.0), uFwd)) : 1.0);
      float ia = texture2D(tNormal, p - n).a, ib = texture2D(tNormal, p + n).a, ic = texture2D(tNormal, p + vec2(-n.x, n.y)).a, id = texture2D(tNormal, p + vec2(n.x, -n.y)).a;
      float part = max(step(0.5, min(ia, ib)) * step(0.004, abs(ia - ib)), step(0.5, min(ic, id)) * step(0.004, abs(ic - id)));
      float own = c.a > 0.75 ? 1.0 : c.a > 0.5 ? uBack : 0.0, front = m > 0.75 ? 1.0 : m > 0.5 ? uBack : 0.0;
      return max(max(smoothstep(0.15, 0.4, dn) * max(own, uAll), smoothstep(0.02, 0.05, dz) * max(front, uAll)), part * own);
    }
    float tone(vec3 c) { return clamp((c.g - uEdge.g) / (uPaper.g - uEdge.g), 0.0, 1.0); }
    float toneAt(vec2 uv) { return uInks > 0.5 ? texture2D(tShade, uv).r : tone(texture2D(tColor, uv).rgb); }
    float mark(vec2 q, vec2 at, vec3 P, vec3 eu, vec3 ev, vec3 ek, vec2 nuv, float nk, float span, float px, float more, float deep) {
      vec2 dq = at - q;
      vec3 centre = P + eu * dq.x + ev * dq.y - ek * (dot(nuv, dq) / nk);
      vec4 cl = uViewProj * vec4(centre, 1.0); vec2 cuv = cl.xy / cl.w * 0.5 + 0.5;
      float ink = mix(uInkLo, uInkHi, clamp((uHi - toneAt(cuv)) / max(uHi - uLo, 0.02), 0.0, 1.0));
      if (uInks > 0.5) ink = deep > 0.5 ? clamp((ink - uNight) / (uInkHi - uNight), 0.0, 1.0) : clamp(ink / uDusk, 0.0, 1.0);
      ink = min(1.0, ink * more);
      float size = span * sqrt(ink); if (size < px * 0.7) return 0.0;
      vec2 m = (q - at) / size + 0.5; if (m.x <= 0.0 || m.y <= 0.0 || m.x >= 1.0 || m.y >= 1.0) return 0.0;
      return textureLod(tMark, m, max(0.0, log2(128.0 * px / size))).a;
    }
    vec2 stray(vec2 g) { vec2 k = floor(g / uS0 + 0.5); return fract(sin(vec2(dot(k, vec2(12.9898, 78.233)), dot(k, vec2(39.346, 11.135)))) * vec2(4375.85, 2263.47)) * 2.0 - 1.0; }
    vec2 surround(vec2 uv, vec4 nm) {
      float d = texture2D(tDepth, uv).x; if (d > 0.999999) return vec2(0.0);
      float deep = uInks * step(uDusk, mix(uInkLo, uInkHi, clamp((uHi - toneAt(uv)) / max(uHi - uLo, 0.02), 0.0, 1.0)));
      vec4 v = uUnproject * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); vec3 P = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz, N = nm.xyz * 2.0 - 1.0, a; float len = length(N); bool floor_ = len < 0.65, back = len < 0.4 || (len > 0.65 && len < 0.9); N = normalize(N); a = abs(N);
      float gap = uGapPx * (floor_ ? uFloor.x : 1.0), more = floor_ ? uFloor.y : 1.0;
      vec3 eu, ev, ek; vec2 q, nuv; float nk;
      if (a.x > a.y && a.x > a.z) { q = P.yz; nuv = N.yz; nk = N.x; eu = vec3(0, 1, 0); ev = vec3(0, 0, 1); ek = vec3(1, 0, 0); }
      else if (a.y > a.z) { q = P.zx; nuv = N.zx; nk = N.y; eu = vec3(0, 0, 1); ev = vec3(1, 0, 0); ek = vec3(0, 1, 0); }
      else { q = P.xy; nuv = N.xy; nk = N.z; eu = vec3(1, 0, 0); ev = vec3(0, 1, 0); ek = vec3(0, 0, 1); }
      float far = distance(P, uCamPos), facing = abs(dot(N, normalize(uCamPos - P))), px = uPerPx * far;
      float need = log2(gap * px / sqrt(max(facing, 0.05)) / uS0) + uLag, L = ceil(need), f = L - need, coarse = uS0 * exp2(L), fine = coarse * 0.5;
      float span = uShare * coarse * (1.0 - 0.5 * f);
      float cover = 0.0;
      if (uInks > 0.5) {
        float loose = 0.44 * uS0 * exp2(need) * 0.5; vec2 c0 = floor(q / coarse), f0 = floor(q / fine);
        for (int k = 0; k < 4; k++) {
          vec2 o = vec2(mod(float(k), 2.0), floor(float(k) * 0.5)), g = (c0 + o) * coarse, i = f0 + o;
          cover = max(cover, mark(q, g + stray(g) * loose, P, eu, ev, ek, nuv, nk, span, px, more, deep));
          if (mod(i.x, 2.0) > 0.5 || mod(i.y, 2.0) > 0.5) cover = max(cover, mark(q, i * fine + stray(i * fine) * loose, P, eu, ev, ek, nuv, nk, span * f, px, more, deep));
        }
      } else {
        cover = mark(q, floor(q / coarse + 0.5) * coarse, P, eu, ev, ek, nuv, nk, span, px, more, deep);
        vec2 i = floor(q / fine + 0.5);
        if (mod(i.x, 2.0) > 0.5 || mod(i.y, 2.0) > 0.5) cover = max(cover, mark(q, i * fine, P, eu, ev, ek, nuv, nk, span * f, px, more, deep));
      }
      float seen = (back ? 0.5 : 1.0) * smoothstep(0.03, 0.12, facing) * (1.0 - smoothstep(0.02, 0.4, texture2D(tSoft, uv).r));
      return vec2(cover * (uInks > 0.5 ? 1.0 : seen), uInks > 0.5 ? (deep > 0.5 ? -seen : seen) : 1.0);
    }
    float toned(vec2 uv) {
      float t = texture2D(tShade, uv).r, w = max(uHi - uLo, 0.4), m = (uHi + uLo) * 0.5; t = mix(t, clamp((t - m) / w * 0.80 + 0.58, 0.0, 1.0), 0.45);
      t = clamp((t - 0.5) * uTurn + 0.5, 0.0, 0.965); return mix(1.0, t, uCome * (1.0 - smoothstep(0.02, 0.4, texture2D(tSoft, uv).r)));
    }
    float grain(vec2 i) { return texture2D(tNoise, (mod(i, 64.0) + 0.5) / 64.0).r; }
    float speck(vec2 q, vec2 g, float loose, float span, float px) {
      vec2 dq = g + stray(g) * loose - q; float size = span * 1.18; if (max(abs(dq.x), abs(dq.y)) > size * 0.5) return 0.0;
      return textureLod(tMark, -dq / size + 0.5, max(0.0, log2(128.0 * px / size))).a;
    }
    vec3 specks(vec2 uv, vec4 nm) {
      float d = texture2D(tDepth, uv).x; if (d > 0.999999) return uBare;
      vec4 v = uUnproject * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); vec3 P = (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz, N = nm.xyz * 2.0 - 1.0; float len = length(N); N = normalize(N); vec3 a = abs(N);
      float rest = len < 0.4 || (len > 0.65 && len < 0.9) ? 0.5 : 0.0, many = uMany.x - 1.0;
      vec2 q = a.x > a.y && a.x > a.z ? P.yz : a.y > a.z ? P.zx : P.xy;
      float far = distance(P, uCamPos), facing = abs(dot(N, normalize(uCamPos - P))), px = uPerPx * far;
      float need = log2(uGapPx * px / sqrt(max(facing, 0.05)) / uS0) + uLag, L = ceil(need), f = L - need, coarse = uS0 * exp2(L), fine = coarse * 0.5, span = coarse * (1.0 - 0.5 * f), loose = 0.30 * uS0 * exp2(need);
      float k = (0.965 - min(mix(toned(uv), 1.0, rest), 0.965)) / 0.965 * many, at0 = min(floor(k), many - 1.0); bool flip = k - at0 > 0.5; int i = int(at0);
      vec3 low = uSite[i], high = uSite[i + 1];
      if (facing < 0.06) return texture2D(tNoise, (floor(gl_FragCoord.xy / 2.0) + 0.5) / 64.0).r < k - at0 ? high : low;
      float cover = 0.0; vec2 c0 = floor(q / coarse), f0 = floor(q / fine);
      float share = 2.0 * (flip ? 1.0 - (k - at0) : k - at0);
      for (int n = 0; n < 4; n++) {
        vec2 o = vec2(mod(float(n), 2.0), floor(float(n) * 0.5)), c = c0 + o, j = f0 + o;
        if (mix(grain(c), grain(c * 2.0), f) < share) cover = max(cover, speck(q, c * coarse, loose, span, px));
        if ((mod(j.x, 2.0) > 0.5 || mod(j.y, 2.0) > 0.5) && grain(j) < share) cover = max(cover, speck(q, j * fine, loose, span * f, px));
      }
      return flip ? mix(high, low, cover) : mix(low, high, cover);
    }
    vec3 plain(vec4 nm, vec3 col) {
      if (abs(col.r - col.g) > 0.06) return col;
      vec3 N = normalize(mat3(uCamWorld) * (nm.xyz * 2.0 - 1.0)); float lit = smoothstep(0.84, 0.9, tone(col)), sun = max(dot(N, uSun), 0.0);
      float t = mix(0.16 + 0.30 * (N.y * 0.5 + 0.5) + 0.12 * dot(N, vec3(0.8, 0.0, 0.6)), 0.66 + 0.34 * sun, lit); if (nm.a < 0.75) t = mix(t, 1.0, 0.5);
      return uPro[int(clamp(floor((1.0 - t) * uMany.y), 0.0, uMany.y - 1.0))];
    }
    float bayer(vec2 p) {
      vec2 a = mod(p, 4.0); float i = a.x + a.y * 4.0;
      float m = i < 0.5 ? 0.0 : i < 1.5 ? 8.0 : i < 2.5 ? 2.0 : i < 3.5 ? 10.0 : i < 4.5 ? 12.0 : i < 5.5 ? 4.0 : i < 6.5 ? 14.0 : i < 7.5 ? 6.0 : i < 8.5 ? 3.0 : i < 9.5 ? 11.0 : i < 10.5 ? 1.0 : i < 11.5 ? 9.0 : i < 12.5 ? 15.0 : i < 13.5 ? 7.0 : i < 14.5 ? 13.0 : 5.0;
      return (m + 0.5) / 16.0;
    }
    void main() {
      vec2 q = uPx * 0.25;
      float e = (line(vUv + q) + line(vUv - q) + line(vUv + vec2(-q.x, q.y)) + line(vUv + vec2(q.x, -q.y))) * 0.25;
      vec3 col = texture2D(tColor, vUv).rgb;
      vec4 nm = texture2D(tNormal, vUv);
      if (uAround == 3 && uInks > 0.5 && nm.a < 0.5) col = specks(vUv, nm);
      else if (nm.a > 0.5 && uInks > 0.5) col = plain(nm, col);
      else if (uAround == 3 && nm.a < 0.5) {
        vec2 s = surround(vUv, nm);
        col = uInks > 0.5 ? mix(uBare, s.y < 0.0 ? mix(uShade, uDeep, s.x) : mix(uBare, uShade, s.x), abs(s.y) * uStrong) : mix(uBare, uDraw, s.x);
      }
      else if (uAround == 2 && uInks > 0.5 && nm.a < 0.5) {
        vec2 cell = floor(gl_FragCoord.xy / uDot), at = (cell + 0.5) * uDot * uPx; vec4 there = texture2D(tNormal, at); col = uBare;
        if (texture2D(tDepth, at).x < 0.999999) {
          float t = clamp((texture2D(tShade, at).r - 0.5) * uTurn + 0.5, 0.0, 1.0), len = length(there.xyz * 2.0 - 1.0);
          if (len < 0.4 || (len > 0.65 && len < 0.9)) t = mix(t, 1.0, 0.5);
          t = mix(1.0, t, uCome * (1.0 - smoothstep(0.02, 0.4, texture2D(tSoft, at).r)));
          float n = texture2D(tNoise, (cell + 0.5) / 64.0).r * 0.996 + 0.002;
          col = t < uViolet ? (t / uViolet > n ? uShade : uDeep) : ((t - uViolet) / (1.0 - uViolet) > n ? uBare : uShade);
        }
      }
      else if (uAround > 0 && texture2D(tNormal, vUv).a < 0.5) {
        vec2 size = uAround == 1 ? uCell : vec2(uDot), cell = floor(gl_FragCoord.xy / size), in_ = fract(gl_FragCoord.xy / size);
        float ink = clamp((1.0 - tone(texture2D(tColor, (cell + 0.5) * size * uPx).rgb)) * (uAround == 1 ? 1.3 : 1.0), 0.0, 1.0), on;
        float t = bayer(cell);
        if (uAround == 1) { float k = min(uGlyphs - 1.0, floor(ink * (uGlyphs - 1.0) + t)); on = texture2D(tGlyph, vec2((k + in_.x) / uGlyphs, in_.y)).r; }
        else on = step(t, ink) * step(0.14, in_.x) * step(in_.x, 0.86) * step(0.14, in_.y) * step(in_.y, 0.86);
        col = mix(uPaper, uEdge, on);
      }
      gl_FragColor = vec4(mix(col, uLine, e), 1.0);
    }`;
  const blurScene = new THREE.Scene(), blurMat = new THREE.ShaderMaterial({depthTest: false,
    uniforms: {tSrc: {value: null}, uStep: {value: new THREE.Vector2()}, uFirst: {value: 1}},
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D tSrc; uniform vec2 uStep; uniform float uFirst; varying vec2 vUv;
      float at(float i) { vec4 c = texture2D(tSrc, vUv + uStep * i); return uFirst > 0.5 ? c.a : c.r; }
      void main() {
        float v = at(0.0) * 0.2042 + (at(1.0) + at(-1.0)) * 0.1802 + (at(2.0) + at(-2.0)) * 0.1238 + (at(3.0) + at(-3.0)) * 0.0663 + (at(4.0) + at(-4.0)) * 0.0276;
        gl_FragColor = vec4(v, v, v, 1.0);
      }`});
  blurScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), blurMat));
  const shadeScene = new THREE.Scene(), shadeMat = new THREE.ShaderMaterial({depthTest: false,
    uniforms: {tColor: {value: null}, tNormal: {value: null}, tDepth: {value: null}, uUnproject: {value: new THREE.Matrix4()}, uCamWorld: {value: new THREE.Matrix4()}, uViewProj: {value: new THREE.Matrix4()}, uCamPos: {value: new THREE.Vector3()}, uEdge: {value: new THREE.Color(LOOK.ink)}, uPaper: {value: new THREE.Color(LOOK.paper)}, uReach: {value: new THREE.Vector2(...LOOK.reach)}, uHollow: {value: LOOK.hollow}, uWide: {value: 0}, uAway: {value: 1}},
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D tColor, tNormal, tDepth; uniform mat4 uUnproject, uCamWorld, uViewProj; uniform vec3 uCamPos, uEdge, uPaper; uniform vec2 uReach; uniform float uHollow, uWide, uAway; varying vec2 vUv;
      vec3 place(vec2 uv) { vec4 v = uUnproject * vec4(uv * 2.0 - 1.0, texture2D(tDepth, uv).x * 2.0 - 1.0, 1.0); return (uCamWorld * vec4(v.xyz / v.w, 1.0)).xyz; }
      float hidden(vec3 P, vec3 N, float reach, float turn) {
        float sum = 0.0, all = 0.0; vec3 a = normalize(abs(N.y) < 0.9 ? cross(N, vec3(0, 1, 0)) : cross(N, vec3(1, 0, 0))), b = cross(N, a);
        for (int i = 0; i < 20; i++) {
          float k = (float(i) + 0.5) / 20.0, t = turn + float(i) * 2.39996, z = 1.0 - 0.85 * k, r = sqrt(1.0 - z * z);
          vec3 S = P + (a * cos(t) * r + b * sin(t) * r + N * z) * reach * (0.15 + 0.85 * fract(k * 7.0 + turn)); vec4 c = uViewProj * vec4(S, 1.0); vec2 uv = c.xy / c.w * 0.5 + 0.5;
          if (c.w <= 0.0 || uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) continue;
          vec3 Q = place(uv); float near = distance(S, uCamPos) - distance(Q, uCamPos); all += 1.0;
          sum += step(0.01 * reach, near) * (1.0 - smoothstep(reach, reach * 2.5, near));
        }
        return all > 0.0 ? sum / all : 0.0;
      }
      void main() {
        float t = clamp((texture2D(tColor, vUv).g - uEdge.g) / (uPaper.g - uEdge.g), 0.0, 1.0), turn = 6.2832 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(0.06711, 0.00584)))), sunny = 0.0;
        vec4 nm = texture2D(tNormal, vUv); if (nm.a < 0.5 && texture2D(tDepth, vUv).x < 0.999999) {
          vec3 P = place(vUv), N = normalize(nm.xyz * 2.0 - 1.0); if (dot(N, uCamPos - P) < 0.0) N = -N;
          if (uWide > 0.5) {
            float shut = 0.5 * hidden(P, N, uReach.x, turn) + 0.9 * hidden(P, N, uReach.y, turn + 1.7), lit = smoothstep(0.5, 0.88, t); sunny = lit;
            float open_ = 1.0 - clamp(shut, 0.0, 1.0), up = N.y * 0.5 + 0.5, sky = 0.02 + 0.50 * open_ + 0.10 * up + 0.10 * dot(N, normalize(vec3(0.8, 0.0, 0.6)));
            float sun_ = 0.42 + 0.46 * open_ - (length(nm.xyz * 2.0 - 1.0) < 0.65 ? 0.05 : 0.0);
            t = mix(sky, sun_, lit); t = mix(t, 0.88, 0.5 * (1.0 - exp(-max(0.0, distance(P, uCamPos) - uAway) / (uAway * 2.5))));
          } else t *= 1.0 - uHollow * clamp(0.5 * hidden(P, N, uReach.x, turn) + 0.9 * hidden(P, N, uReach.y, turn + 1.7), 0.0, 1.0);
        }
        gl_FragColor = vec4(t, sunny, t, 1.0);
      }`});
  shadeScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shadeMat));
  const evenScene = new THREE.Scene(), evenMat = new THREE.ShaderMaterial({depthTest: false, uniforms: {tSrc: {value: null}, tDepth: {value: null}, uStep: {value: new THREE.Vector2()}, uNear: {value: 1}, uFar: {value: 1}},
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `
      uniform sampler2D tSrc, tDepth; uniform vec2 uStep; uniform float uNear, uFar; varying vec2 vUv;
      #include <packing>
      float z(vec2 uv) { return perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar); }
      void main() { vec2 own = texture2D(tSrc, vUv).rg; float c = own.x, d = z(vUv), sum = c, all = 1.0; float slope = (z(vUv + uStep) - z(vUv - uStep)) * 0.5;
        for (int i = -4; i <= 4; i++) { if (i == 0) continue; float k = float(i); vec2 p = vUv + uStep * k; vec2 there = texture2D(tSrc, p).rg; float v = there.x, w = exp(-k * k / 10.0) * exp(-abs(z(p) - d - slope * k) / (abs(d) * 0.006)) * exp(-abs(there.y - own.y) * 14.0); sum += v * w; all += w; }
        gl_FragColor = vec4(sum / all, own.y, 0.0, 1.0); }`});
  evenScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), evenMat));
  function noise() { const a = Uint8Array.from(atob(LOOK.noise), c => c.charCodeAt(0)), d = new Uint8Array(a.length * 4); a.forEach((v, i) => d.fill(v, 4 * i, 4 * i + 4)); const t = new THREE.DataTexture(d, 64, 64, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; }
  let shaded = null, even = null;
  let softA = null, softB = null;
  const MARK = 'M10.74,21.13c-.97,0-1.77-.8-1.77-1.78,0-3.76-3.06-6.82-6.82-6.82-.98,0-1.78-.8-1.78-1.78s.8-1.78,1.78-1.78c3.76,0,6.82-3.06,6.82-6.82,0-.98.8-1.77,1.77-1.77s1.78.79,1.78,1.77c0,3.76,3.06,6.82,6.82,6.82.98,0,1.79.8,1.79,1.78s-.81,1.78-1.79,1.78c-3.76,0-6.82,3.06-6.82,6.82C12.52,20.33,11.72,21.13,10.74,21.13Z';
  function markPicture() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
    g.scale(128 / 21.5, 128 / 21.5); g.fillStyle = '#fff'; g.fill(new Path2D(MARK));
    const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; return t;
  }
  const markScene = new THREE.Scene(), markMat = new THREE.ShaderMaterial({transparent: true, depthTest: false, depthWrite: false,
    uniforms: {tColor: {value: null}, tDepth: {value: null}, tMask: {value: null}, uPix: {value: new THREE.Vector2()}, tMark: {value: markPicture()}, tSoft: {value: null}, uHalo: {value: 1}, uShare: {value: 1}, uNear: {value: 1}, uFar: {value: 1}, uH: {value: 1}, uGap: {value: 1}, uTan: {value: 1}, uS: {value: LOOK.mark},
      uInk: {value: new THREE.Color(LOOK.ink)}, uPaper: {value: new THREE.Color(LOOK.paper)}, uDraw: {value: new THREE.Color(LOOK.ink).lerp(new THREE.Color(LOOK.paper), LOOK.soft)}},
    vertexShader: `
      attribute float lvl; uniform sampler2D tColor, tDepth, tMask, tSoft; uniform vec2 uPix; uniform float uNear, uFar, uH, uGap, uTan, uS, uHalo, uShare; uniform vec3 uInk, uPaper; varying float vSize, vFade;
      #include <packing>
      void main() {
        vec4 mv = viewMatrix * vec4(position, 1.0), clip = projectionMatrix * mv; gl_Position = clip;
        vec2 uv = clip.xy / clip.w * 0.5 + 0.5; float far = -mv.z;
        float behind = -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
        float need = log2(uGap * 2.0 * uTan * far / uH / uS), c = max(ceil(need), 0.0), f = c - need;
        float ink = min(1.0, 1.3 * (1.0 - clamp((texture2D(tColor, uv).g - uInk.g) / (uPaper.g - uInk.g), 0.0, 1.0)));
        float size = uShare * uGap * exp2(f) * (c > 0.5 ? 1.0 - 0.5 * f : 1.0) * sqrt(ink) * clamp(lvl - need + 1.0, 0.0, 1.0);
        vec2 r = (size * 0.5 + uHalo) * uPix, k = r * 0.7071;
        float on = texture2D(tMask, uv).a + texture2D(tMask, uv + vec2(r.x, 0.0)).a + texture2D(tMask, uv - vec2(r.x, 0.0)).a + texture2D(tMask, uv + vec2(0.0, r.y)).a + texture2D(tMask, uv - vec2(0.0, r.y)).a
          + texture2D(tMask, uv + k).a + texture2D(tMask, uv - k).a + texture2D(tMask, uv + vec2(k.x, -k.y)).a + texture2D(tMask, uv + vec2(-k.x, k.y)).a;
        if (clip.w <= 0.0 || far > behind + max(0.03, far * 0.004) || size < 0.7 || on > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); size = 0.0; }
        vFade = 1.0 - smoothstep(0.02, 0.4, texture2D(tSoft, uv).r);
        gl_PointSize = vSize = size;
      }`,
    fragmentShader: `
      uniform vec3 uDraw; uniform sampler2D tMark; varying float vSize, vFade;
      void main() { gl_FragColor = vec4(uDraw, texture2D(tMark, gl_PointCoord).a * vFade); }`});
  const zeros = i => i === 0 ? 8 : Math.min(8, 31 - Math.clz32(i & -i));
  function mark(o) {
    const P = o.geometry.attributes.position, I = o.geometry.index, n = I ? I.count : P.count, T = [], A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3();
    let area = 0;
    for (let t = 0; t < n; t += 3) {
      const v = [0, 1, 2].map(k => new THREE.Vector3().fromBufferAttribute(P, I ? I.getX(t + k) : t + k).applyMatrix4(o.matrixWorld));
      T.push(v); area += N.crossVectors(B.subVectors(v[1], v[0]), C.subVectors(v[2], v[0])).length() / 2;
    }
    let s = LOOK.mark, shift = 0; while (area / (s * s) > 900000) { s *= 2; shift++; }
    const at = [], lv = [];
    T.forEach(([a, b, c]) => {
      N.crossVectors(B.subVectors(b, a), C.subVectors(c, a)); const q = N.toArray().map(Math.abs), k = q[0] > q[1] && q[0] > q[2] ? 0 : q[1] > q[2] ? 1 : 2, u = (k + 1) % 3, w = (k + 2) % 3;
      const a_ = a.toArray(), b_ = b.toArray(), c_ = c.toArray(), n_ = N.toArray(); if (q[k] < 1e-9) return;
      const den = (b_[u] - a_[u]) * (c_[w] - a_[w]) - (c_[u] - a_[u]) * (b_[w] - a_[w]);
      for (let i = Math.ceil(Math.min(a_[u], b_[u], c_[u]) / s); i <= Math.max(a_[u], b_[u], c_[u]) / s; i++)
        for (let j = Math.ceil(Math.min(a_[w], b_[w], c_[w]) / s); j <= Math.max(a_[w], b_[w], c_[w]) / s; j++) {
          const x = i * s - a_[u], y = j * s - a_[w], e = (x * (c_[w] - a_[w]) - (c_[u] - a_[u]) * y) / den, g = ((b_[u] - a_[u]) * y - x * (b_[w] - a_[w])) / den;
          if (e < 0 || g <= 0 || e + g >= 1) continue;
          const p = []; p[u] = i * s; p[w] = j * s; p[k] = a_[k] - (n_[u] * x + n_[w] * y) / n_[k];
          at.push(p[0], p[1], p[2]); lv.push(Math.min(zeros(i), zeros(j)) + shift);
        }
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('lvl', new THREE.Float32BufferAttribute(lv, 1));
    const pts = new THREE.Points(g, markMat); pts.frustumCulled = false; markScene.add(pts); o.userData.marks = pts;
  }
  function glyphs() {
    const [w, h] = LOOK.cell.map(x => x * 4), c = document.createElement('canvas'); c.width = w * LOOK.ramp.length; c.height = h;
    const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, h); g.fillStyle = '#fff';
    g.font = `${h * 0.86}px Menlo, Monaco, Consolas, monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
    [...LOOK.ramp].forEach((ch, i) => g.fillText(ch, (i + 0.5) * w, h * 0.52));
    const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; return t;
  }
  function init() {
    if (renderer || !window.THREE) return;
    canvas = document.createElement('canvas');
    renderer = new THREE.WebGLRenderer({canvas, antialias: true});
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.BasicShadowMap;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    scene = new THREE.Scene(); scene.background = new THREE.Color(LOOK.paper);
    camera = new THREE.PerspectiveCamera(30, 1.6, 0.1, 5000);
    sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -0.0006;
    near = new THREE.DirectionalLight(0xffffff, 1); near.castShadow = true; near.shadow.mapSize.set(4096, 4096); near.shadow.bias = -0.0006;
    scene.add(sun, sun.target, near, near.target);
    normalMat = new THREE.ShaderMaterial({side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vN; void main() { vN = normalMatrix * normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      uniforms: {uA: {value: new THREE.Vector2(0.8, 0.2)}, uId: {value: 0}}, fragmentShader: 'varying vec3 vN; uniform vec2 uA; uniform float uId; void main() { vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; gl_FragColor = vec4(n * 0.5 + 0.5, uA.x + uA.y * uId); }'});
    normalBack = normalMat.clone(); normalBack.uniforms.uA.value.set(0.55, 0.15);
    plainMat = new THREE.ShaderMaterial({side: THREE.DoubleSide,
      vertexShader: 'varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      uniforms: {uLen: {value: 0.5}}, fragmentShader: 'varying vec3 vW; uniform float uLen; void main() { gl_FragColor = vec4(normalize(cross(dFdx(vW), dFdy(vW))) * uLen + 0.5, 0.0); }'});
    floorMat = plainMat.clone(); floorMat.uniforms.uLen.value = 0.25; plainBack = plainMat.clone(); plainBack.uniforms.uLen.value = 0.4; floorBack = plainMat.clone(); floorBack.uniforms.uLen.value = 0.15;
    target = {color: null, normal: null};
    post = new THREE.ShaderMaterial({
      uniforms: {tColor: {value: null}, tNormal: {value: null}, tDepth: {value: null}, uPx: {value: new THREE.Vector2()}, uEdge: {value: new THREE.Color(LOOK.ink)}, uNear: {value: 1}, uFar: {value: 1}, uZoom: {value: 1}, tMark: {value: null}, tSoft: {value: null}, uUnproject: {value: new THREE.Matrix4()}, uCamWorld: {value: new THREE.Matrix4()}, uViewProj: {value: new THREE.Matrix4()}, uCamPos: {value: new THREE.Vector3()}, uDraw: {value: new THREE.Color()}, uShade: {value: new THREE.Color(LOOK.shade)}, ...scales(), uDeep: {value: new THREE.Color(LOOK.ink)}, uInks: {value: 0}, uStrong: {value: 1}, uDusk: {value: LOOK.dusk}, uNight: {value: LOOK.night}, tShade: {value: null}, tNoise: {value: null}, uViolet: {value: LOOK.violet}, uTurn: {value: LOOK.turn}, uCome: {value: 1},
        uS0: {value: LOOK.mark}, uGapPx: {value: 1}, uShare: {value: 1}, uPerPx: {value: 1}, uLag: {value: 0}, uLo: {value: 0.4}, uHi: {value: 1}, uInkLo: {value: LOOK.inkLow}, uInkHi: {value: LOOK.inkHigh}, uFloor: {value: new THREE.Vector2(LOOK.floor[0], LOOK.floor[1])}, uAll: {value: 0}, uBack: {value: 0.6}, uBare: {value: new THREE.Color(LOOK.paper)}, uLine: {value: new THREE.Color(LOOK.ink)}, uFwd: {value: new THREE.Vector3()}, uThin: {value: LOOK.thin}, uHeavy: {value: LOOK.heavy},
        tGlyph: {value: glyphs()}, uGlyphs: {value: LOOK.ramp.length}, uCell: {value: new THREE.Vector2()}, uDot: {value: 1}, uPaper: {value: new THREE.Color(LOOK.paper)}, uAround: {value: 0}},
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: EDGE, depthTest: false});
    postScene = new THREE.Scene(); postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post)); postCam = new THREE.Camera();
    let was = '';
    (function loop() { requestAnimationFrame(loop); if (!host || !ready) return; const now = host.clientWidth + 'x' + host.clientHeight + 'x' + sharp().toFixed(2); if (now !== was) { was = now; dirty = true; } if (dirty) draw(); })();
  }
  const FILES = ['models/context/site-and-city.glb', 'models/context/building-03-ruin.glb', 'models/context/building-02-museum.glb', 'models/context/building-01-as-built.glb', 'models/prosthetic/prosthetic.glb'];
  const GROUND = /Terrain|Ground|Street surfaces|Sea \(|Contours|Traced from the satellite|0[123] [^/]*\/Site\//, HIDE = /Satellite reference/;
  const world = new THREE.Group(), M = {}, G = {}, overlays = [], tween = {};
  let building = '03', prosthetic = true, focus = null, later = 0;
  let show = {};
  let alone = false, knoll = 0, knollTo = 0, rig = [];
  const groups = new Map(), forced = new Map();
  function tell(r, sc, cam, geo, m) { if (m.uniforms && m.uniforms.uId) { m.uniforms.uId.value = this.userData.id; m.uniformsNeedUpdate = true; } }
  function adopt(gltf) {
    const names = gltf.parser ? gltf.parser.json.nodes : null, at = gltf.parser ? gltf.parser.associations : null;
    gltf.scene.traverse(o => {
      const n = at && at.get(o); if (n && n.nodes !== undefined) o.userData.name = names[n.nodes].name; else o.userData.name = o.name;
    });
    gltf.scene.traverse(o => {
      const name = o.userData.name, p = path(o); o.userData.path = p;
      if (o.isMesh) {
        o.userData.kind = GROUND.test(p) ? 'ground' : /04 Prosthetic/.test(p) ? 'pro' : 'lit';
        if (o.userData.kind === 'pro') { let h = 0; for (const ch of name || '') h = (h * 31 + ch.charCodeAt(0)) >>> 0; o.userData.id = (h % 24) / 24; o.onBeforeRender = tell; }
        o.material = M[o.userData.kind]; o.castShadow = o.userData.kind !== 'ground'; o.receiveShadow = true;
        (parts.get(name) || parts.set(name, []).get(name)).push(o);
      } else if (/\/Markers\//.test(p) && name !== 'Markers') markers.set(name, o);
    });
    world.add(gltf.scene);
  }
  const path = o => { let s = ''; for (let n = o; n && n !== world; n = n.parent) s = (n.userData.name || n.name) + '/' + s; return s; };
  const off = o => { if (/0[12] [^/]*\//.test(o.userData.path)) return false; if (o.userData.hidden_in_source && /0[35] /.test(o.userData.path)) return true; for (let n = o; n && n !== world; n = n.parent) { const d = n.userData; if (d.layer_visible === false && !/^03 /.test(d.name || '')) return true; } return false; };
  function join() {
    const find = re => { let m = null; world.traverse(o => { if (o.isMesh && re.test(o.userData.part || '') && (!m || o.geometry.attributes.position.count > m.geometry.attributes.position.count)) m = o; }); return m; };
    const cord = find(/^V3 Wire pipe, coiled/), wire = find(/^LM wire, sensors/); if (!cord || !wire) return;
    const b = new THREE.Box3().setFromObject(cord), c = b.getCenter(new THREE.Vector3()), top = new THREE.Vector3(c.x, b.min.y, c.z);
    const at = wire.geometry.attributes.position, v = new THREE.Vector3(), near = []; let high = -Infinity;
    for (let i = 0; i < at.count; i++) { v.fromBufferAttribute(at, i).applyMatrix4(wire.matrixWorld); if (v.y < top.y && Math.hypot(v.x - top.x, v.z - top.z) < 0.04) { near.push(v.clone()); high = Math.max(high, v.y); } }
    const end = near.filter(p => p.y > high - 0.002); if (!end.length) return;
    const from = end.reduce((a, p) => a.add(p), new THREE.Vector3()).multiplyScalar(1 / end.length), radius = Math.max(0.002, Math.max(...end.map(p => Math.hypot(p.x - from.x, p.z - from.z))));
    const long = from.distanceTo(top); if (long < 0.001 || long > 0.2) return;
    const g = new THREE.CylinderGeometry(radius, radius, long, 20, 1, true); g.translate(0, long / 2, 0);
    const m = new THREE.Mesh(g, M.pro); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(from).normalize()); m.position.copy(from);
    m.updateMatrix(); m.applyMatrix4(new THREE.Matrix4().copy(wire.parent.matrixWorld).invert());
    Object.assign(m.userData, {name: wire.userData.name, path: wire.userData.path, kind: 'pro', part: wire.userData.part, group: wire.userData.group, id: wire.userData.id, home: m.position.clone(), shift: wire.userData.shift});
    m.onBeforeRender = tell; m.castShadow = m.receiveShadow = true; wire.parent.add(m); world.updateMatrixWorld(true);
    join.made = {gap: long, radius};
  }
  function start() {
    if (!window.THREE || !/^http/.test(location.protocol)) return Promise.resolve(false);
    const began = performance.now(); init();
    Object.assign(M, {lit: material(LOOK.context), pro: material(LOOK.prosthetic), ground: material(LOOK.ground), faded: material(LOOK.context, 0.8), picked: material(LOOK.prosthetic), back: material(LOOK.prosthetic, 0.5), green: material(LOOK.prosthetic)}); M.green.uniforms.uTinted.value = 0.85;
    M.blank = material(LOOK.prosthetic, 1); M.blank.uniforms.uTinted.value = 1; M.blank.uniforms.uTint.value.setScalar(0);
    const R = LOOK.render; Object.assign(G, {lit: rendered(R.building, R.tone), pro: rendered(R.prosthetic, R.tone), ground: rendered(R.ground, R.flat), litBack: rendered(R.building, R.tone, 0.5), proBack: rendered(R.prosthetic, R.tone, 0.5), groundBack: rendered(R.ground, R.flat, 0.5)});
    scene.add(world);
    const loader = new THREE.GLTFLoader();
    const json = f => fetch(f).then(r => r.ok ? r.json() : null).catch(() => null);
    return Promise.all([json('models/glb-parts.json'), json('models/rig.json'), ...FILES.map(f => new Promise(ok => loader.load(f + '?v=2', g => { adopt(g); ok(); }, undefined, () => ok())))]).then(([list, controls]) => {
      if (!parts.size) return false;
      world.updateMatrixWorld(true);
      group(list, controls); join();
      const box = new THREE.Box3(); world.traverse(o => { if (o.isMesh && /0[34] /.test(o.userData.path) && !off(o) && o.userData.kind !== 'ground') box.expandByObject(o); });
      const ball = box.getBoundingSphere(new THREE.Sphere()), d = new THREE.Vector3(...LOOK.sun).normalize(), c = sun.shadow.camera, r = ball.radius * 1.05;
      sun.position.copy(ball.center).addScaledVector(d, r * 2); sun.target.position.copy(ball.center);
      sun.shadow.normalBias = 4 * r / 4096; reach = r;
      c.left = c.bottom = -r; c.right = c.top = r; c.near = r * 0.5; c.far = r * 3.5; c.updateProjectionMatrix();
      ready = true; start.took = Math.round(performance.now() - began); visible(); dirty = true;
      return true;
    });
  }
  function visible() {
    scene.background.set(show.only ? 0x000000 : show.green && LOOK.around === 'tone' ? LOOK.render.sky : LOOK.paper);
    world.traverse(o => { if (!o.isMesh) return; const p = o.userData.path;
      const state = (p.match(/(0[123]) [^/]*\//) || [])[1];
      o.visible = !HIDE.test(p) && (forced.has(o.userData.part) ? forced.get(o.userData.part) : !off(o)) && (!state || state === building) && (prosthetic || !/04 Prosthetic/.test(p)) && (!alone || o.userData.kind === 'pro') && (!show.bare || (state === building && o.userData.kind !== 'ground'));
      if (show.only) { o.visible = o.visible && o.userData.kind === 'pro' && show.only(o); o.userData.back = false; if (o.visible) o.material = M.blank; return; }
      if (show.lone && !show.lone(o)) o.visible = false;
      if (show.without && show.without.test(o.userData.part || '')) o.visible = false;
      o.userData.back = !!show.keep && !show.keep(o);
      if (o.userData.kind === 'pro' && (show.tint || show.keep)) o.material = show.tint && show.tint.test(o.userData.part || '') ? M.green : o.userData.back ? M.back : M.pro;
      else if (o.userData.kind === 'pro') { o.userData.back = !!focus && !(focus.test ? focus.test(o.userData.name) : focus(o)); o.material = focus && !(focus.test ? focus.test(o.userData.name) : focus(o)) ? M.faded : focus ? M.picked : M.pro; }
      else if (o.userData.kind === 'lit') o.material = focus ? M.faded : M.lit; else o.material = M.ground;
      o.userData.main = !!show.main && show.main(o); if (o.userData.main) { o.material = G.pro; return; }
      if (show.green && (o.userData.kind === 'pro' || LOOK.around === 'tone')) o.material = G[o.userData.kind + (o.userData.back ? 'Back' : '')];
    });
    dirty = true;
  }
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
  const MAST = [29.675, -11.92];
  function move() {
    if (!tween.b) return;
    let k = tween.t0 ? Math.min(1, (performance.now() - tween.t0) / 1400) : 1; const e = k * k * (3 - 2 * k), A = tween.a, B = tween.b;
    tween.now = {from: A.from.clone().lerp(B.from, e), at: A.at.clone().lerp(B.at, e), lens: A.lens + (B.lens - A.lens) * e, round: B.round};
    if (A.round && B.round) {
      const c = MAST, p = Math.atan2(A.from.z - c[1], A.from.x - c[0]), q = Math.atan2(B.from.z - c[1], B.from.x - c[0]), turn = Math.atan2(Math.sin(q - p), Math.cos(q - p));
      const r = Math.hypot(A.from.x - c[0], A.from.z - c[1]) * (1 - e) + Math.hypot(B.from.x - c[0], B.from.z - c[1]) * e;
      tween.now.from.x = c[0] + r * Math.cos(p + turn * e); tween.now.from.z = c[1] + r * Math.sin(p + turn * e);
    }
    camera.position.copy(tween.now.from); camera.lookAt(tween.now.at);
    const half = Math.atan(18 / tween.now.lens); camera.fov = 2 * Math.atan(Math.tan(half) / camera.aspect) * 180 / Math.PI;
    const far = tween.now.from.distanceTo(tween.now.at); camera.near = Math.max(0.02, far / 300); camera.far = Math.max(3000, far * 40); camera.updateProjectionMatrix();
    if (k < 1) dirty = true; else tween.t0 = 0;
  }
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
  function look(dir, name, jump, lens, wide) {
    world.updateMatrixWorld(true);
    const box = new THREE.Box3();
    if (typeof name === 'function') world.traverse(o => { if (o.isMesh && o.visible && name(o)) box.expandByObject(o); });
    else groups.forEach(g => { if (!name || g.name === name) g.meshes.forEach(o => { if (o.visible) box.expandByObject(o); }); });
    if (box.isEmpty()) return;
    const ball = box.getBoundingSphere(new THREE.Sphere()), half = Math.atan(18 / (lens || 35)), tall = Math.atan(Math.tan(half) / camera.aspect);
    const to = {at: ball.center, from: ball.center.clone().addScaledVector(new THREE.Vector3(...dir).normalize(), (name ? Math.max(ball.radius * 1.15, 0.5) : ball.radius * (knollTo ? 0.72 : 1.02)) / Math.sin(Math.min(half, tall))), lens: lens || 35};
    if (lens) {
      const d = new THREE.Vector3(...dir).normalize(), right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), d).normalize(), up = new THREE.Vector3().crossVectors(d, right);
      const c = box.getCenter(new THREE.Vector3()), e = box.getSize(new THREE.Vector3()).multiplyScalar(0.5), ext = v => Math.abs(v.x) * e.x + Math.abs(v.y) * e.y + Math.abs(v.z) * e.z;
      to.at = c; to.from = c.clone().addScaledVector(d, ext(d) + 1.1 * (wide || 1) * Math.max(ext(right) / Math.tan(half), ext(up) / Math.tan(tall)));
    }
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
  function free(el) {
    if (!ready) return false;
    clearTimeout(later);
    if (host !== el) { host = el; el.appendChild(canvas); if (target.color) { target.color.dispose(); target.color = null; } camera.aspect = el.clientWidth / Math.max(1, el.clientHeight); }
    strength = 1 - LOOK.soft; cross = null; show = {}; alone = false; prosthetic = true; building = '03'; focus = null; knoll = knollTo = 0; visible();
    if (!free.seen) { look(VIEW.together, null, true); free.seen = true; }
    dirty = true; return true;
  }
  const SENSOR = {moisture: /^V3 Moisture [AB]|Pad moisture/, heat: /^V3 Heat:|heat probe|Insert L \(heat\)/, dust: /^V3 Grains|Pad piezo/, crack: /^V3 Crack: .*Hall/, tilt: /^V3 Tilt:/};
  const contact = o => /^1/.test(o.userData.group || ''), ISO = [0.62, 0.5, 0.6];
  const head = o => contact(o) && !/^V3 Wire pipe/.test(o.userData.part || '');
  const pro = o => o.userData.kind === 'pro', processing = o => o.userData.group === '2 Processing module', projection = o => /^3/.test(o.userData.group || ''), tube = o => /^LM plate \d of 3/.test(o.userData.part || '');
  const inside = re => o => re.test(o.userData.group || '');
  const house = o => o.userData.kind === 'lit' && /0[123] [^/]*\//.test(o.userData.path);
  const within = o => processing(o) && /^LM (board|Case|light tube|LED|centre tube|terminal|lead|spine|top ring|bottom ring|support|wire|Arduino)/.test(o.userData.part || '');
  const lamp = (name, y) => { const own = new RegExp(`^LM (Light ${name}|light bay ${name}|lead to the ${name})`), box = new RegExp('^LM Light ' + name);
    return {eye: [29.11, y + 0.1, -11.68], tall: 0.27, frame: o => box.test(o.userData.part || ''), keep: o => own.test(o.userData.part || '')}; };
  const GUIDE = {
    landing: {dir: [0.45, 0.1, 0.88], lens: 35}, right: {dir: [1, 0, 0], lens: 300},
    contact: {dir: 'wall', lens: 300, frame: head, alone: true},
    moisture: {dir: 'wall', lens: 300, frame: head, alone: true, tint: SENSOR.moisture},
    heat: {dir: 'wall', lens: 300, frame: head, alone: true, tint: SENSOR.heat}, dust: {dir: 'wall', lens: 300, frame: head, alone: true, tint: SENSOR.dust},
    crack: {dir: 'wall', lens: 300, frame: head, alone: true, tint: /^V3 (Crack:|CK1)/}, tilt: {dir: 'wall', lens: 300, frame: head, alone: true, tint: SENSOR.tilt},
    processing: {dir: [1, 0, 0], lens: 300, frame: o => /^LM plate \d of 3/.test(o.userData.part || ''), keep: o => o.userData.group === '2 Processing module'},
    casing: {dir: [1, 0, 0], lens: 300, frame: tube, lone: o => processing(o) && !/^LM (lead|wire)/.test(o.userData.part || ''), alone: true},
    fragment: {dir: ISO, lens: 300, frame: o => o.userData.kind === 'lit', bare: true, prosthetic: false, fine: 0.5, lines: true, weight: 0.5},
    instrument: {dir: ISO, lens: 300, keep: true},
    wall: {eye: [33.246, 2.595, -10.1], tall: 0.583, frame: pro}, along: {eye: [29.52, 3.65, -9.99], tall: 1.8, frame: pro, raise: 0.45},
    touch: {eye: [29.413, 2.059, -11.659], tall: 0.583, frame: o => /^V3 CM2 Base/.test(o.userData.part || '')},
    below: {eye: [28.44, 0.98, -12], tall: 0.62, frame: contact, alone: true},
    plates: {eye: [30.55, 2.85, -12.7], tall: 0.53, frame: tube, keep: processing}, inside: {eye: [30.511, 2.657, -11.878], tall: 0.62, frame: tube, keep: processing, without: /^LM plate 1 /},
    under: {eye: [30.596, 2.126, -12.442], tall: 0.533, frame: tube, keep: processing},
    built: {eye: [54.41, 4.01, 1.69], tall: 0.6, frame: house, building: '01', prosthetic: false, main: house}, builtAbove: {dir: [0.56, 0.68, 0.473], lens: 300, frame: house, building: '01', prosthetic: false, main: house, green: true},
    ruin: {eye: [53.68, 4.1, 1.76], tall: 0.6, frame: house, prosthetic: false, main: house}, ruinAbove: {dir: [0.56, 0.68, 0.473], lens: 300, frame: house, prosthetic: false, main: house, green: true},
    above: {eye: [32.4, 7.3, -10.2], tall: 0.42, frame: pro},
    moistureLight: lamp('Moisture', 3.345), heatLight: lamp('Heat', 3.45), dustLight: lamp('Dust', 3.24),
    readings: {dir: [1, 0, 0], lens: 300, frame: tube, keep: () => false, through: within},
    whole: {dir: [0.45, 0.1, 0.88], lens: 35, green: true}, elevation: {dir: [1, 0, 0], lens: 300, green: true},
    ...Object.fromEntries([['mast', /^4\.1/], ['legs', /^4\.2/], ['arms', /^4\.3/], ['parasol', /^4\.5/]].map(([k, g]) => [k, {dir: [0.72, 0.3, 0.6], lens: 60, frame: inside(g), keep: inside(g), green: true}])),
    ...Object.fromEntries([['moduleA', /^1A/], ['moduleB', /^1B/], ['moduleC', /^1C/]].map(([k, g]) => [k, {dir: 'wall', lens: 300, frame: o => inside(g)(o) && head(o), keep: inside(g), alone: true, green: true}])),
    hall: {dir: 'wall', lens: 300, wide: 15, frame: o => SENSOR.crack.test(o.userData.part || ''), keep: o => SENSOR.crack.test(o.userData.part || ''), alone: true, green: true}, lean: {dir: 'wall', lens: 300, wide: 2.6, frame: o => SENSOR.tilt.test(o.userData.part || ''), keep: o => SENSOR.tilt.test(o.userData.part || ''), alone: true, green: true},
    arduino: {dir: [1, 0, 0], lens: 300, frame: o => /^LM Case: Arduino/.test(o.userData.part || ''), keep: () => false, through: within, wide: 2.6},
    ruinFront: {eye: [53.68, 4.1, 1.76], tall: 1.2, frame: house, prosthetic: false, main: house}, builtFront: {eye: [54.41, 4.01, 1.69], tall: 1.2, frame: house, building: '01', prosthetic: false, main: house},
    museum: {eye: [54.41, 4.01, 1.69], tall: 1.2, frame: house, building: '02', prosthetic: false, main: house}, museumAbove: {dir: [0.56, 0.68, 0.473], lens: 300, frame: house, building: '02', prosthetic: false, main: house, green: true},
    region: {dir: [0.5, 0.62, 0.6], lens: 50, frame: house, prosthetic: false, main: house, green: true, wide: 4.5},
    lights: {eye: [28.822, 3.847, -11.539], tall: 0.666, frame: projection, keep: projection}, behind: {eye: [30.285, 3.386, -11.845], tall: 0.601, frame: projection, keep: projection}};
  function guide(el, name) { const seen = free.seen; free.seen = true; const ok = free(el); free.seen = seen; if (ok) { strength = 1 - LOOK.softGuided; go(name || 'landing', true); } return ok; }
  function at(el, name, jump) {
    at.small = 0.55; const same = host && at.host === host && host.isConnected;
    if (!same) { if (!guide(el, name)) return false; }
    else { if (host !== el) { host = el; el.appendChild(canvas); } go(name, jump); }
    at.host = el; at.small = 0; return true;
  }
  function fix(scale) { at.scale = scale; }
  function still(into) {
    if (!ready || !host) return; cross = null; out = null; if (tween.b) Object.assign(tween, {a: tween.b, now: tween.b, t0: 0}); grow.lag = 0;
    paint(); const r = range(), u = post.uniforms; if (r) { [grow.lo, grow.hi] = r; u.uLo.value = r[0]; u.uHi.value = r[1]; } grow.lag = 0; paint();
    into.width = canvas.width; into.height = canvas.height; into.getContext('2d').drawImage(canvas, 0, 0);
  }
  function wall() {
    if (wall.name !== undefined) return wall.name;
    const at = new THREE.Box3(); world.traverse(o => { if (o.isMesh && contact(o)) at.expandByObject(o); }); const c = at.getCenter(new THREE.Vector3());
    let best = Infinity; wall.name = null;
    world.traverse(o => { if (!o.isMesh || o.userData.kind !== 'lit' || !/03 /.test(o.userData.path) || off(o)) return; const d = new THREE.Box3().setFromObject(o).distanceToPoint(c); if (d < best) { best = d; wall.name = o.userData.name; } });
    return wall.name;
  }
  function build() { grow.lag = 6; cross = {from: {show: show.green ? {green: true} : {}, alone: false, prosthetic: false, building}, to: {show, alone, prosthetic, building}, t0: performance.now(), ms: 2400}; dirty = true; }
  function stand(v, jump) {
    const box = new THREE.Box3(); world.traverse(o => { if (o.isMesh && o.visible && v.frame(o)) box.expandByObject(o); }); if (box.isEmpty()) return;
    const from = new THREE.Vector3(...v.eye), to = {from, at: box.getCenter(new THREE.Vector3()), lens: 18 / (v.tall * Math.max(0.7, host.clientWidth / Math.max(1, host.clientHeight))), round: true}; to.at.y += v.raise || 0;
    if (jump || !tween.now) Object.assign(tween, {a: to, b: to, now: to, t0: 0}); else Object.assign(tween, {a: tween.now, b: to, t0: performance.now()});
    dirty = true;
  }
  function go(name, jump) {
    const v = GUIDE[name] || GUIDE.landing; let dir = v.dir, frame = v.frame || null;
    world.updateMatrixWorld(true);
    if (dir === 'wall') {
      const a = new THREE.Box3(), b = new THREE.Box3(); groups.forEach(g => g.meshes.forEach(o => { if (contact(o)) a.expandByObject(o); else if (/^4\.1/.test(g.name)) b.expandByObject(o); }));
      const d = a.getCenter(new THREE.Vector3()).sub(b.getCenter(new THREE.Vector3())); dir = Math.abs(d.x) > Math.abs(d.z) ? [Math.sign(d.x), 0, 0] : [0, 0, Math.sign(d.z)];
    }
    const from = {show, alone, prosthetic, building};
    show = {bare: !!v.bare, tint: v.tint || null, keep: null, fine: v.fine, lines: !!v.lines, weight: v.weight, without: v.without, lone: v.lone, through: v.through, small: at.small}; building = v.building || '03'; alone = !!v.alone; prosthetic = v.prosthetic !== false;
    if (typeof v.keep === 'function') show.keep = v.keep;
    else if (v.keep) { const w = wall(); show.keep = o => contact(o) || (w !== null && o.userData.name === w); frame = show.keep; }
    visible(); if (v.eye) stand(v, jump); else look(dir, frame, jump, v.lens, v.wide);
    cross = jump ? null : {from, to: {show, alone, prosthetic, building}, t0: performance.now(), ms: 1400};
  }
  let strength = 1 - LOOK.soft;
  function marks(gap, strong, share) {
    if (gap) { LOOK.gap = gap; LOOK.share = share; LOOK.soft = 1 - strong; strength = strong; dirty = true; }
    return {gap: LOOK.gap, share: LOOK.share, strength};
  }
  function around(how) { LOOK.around = how; dirty = true; }
  function only(name) { focus = name ? o => o.userData.group === name : null; visible(); }
  function pan(dx, dy) {
    if (!tween.now) return; const n = tween.now, k = n.from.distanceTo(n.at) * 0.0012;
    const d = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).multiplyScalar(-dx * k).add(new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1).multiplyScalar(dy * k));
    const to = {at: n.at.clone().add(d), from: n.from.clone().add(d), lens: n.lens};
    Object.assign(tween, {a: to, b: to, now: to, t0: 0}); dirty = true;
  }
  function site(on) {
    const from = {show, alone, prosthetic, building}; alone = !on; visible(); cross = {from, to: {show, alone, prosthetic, building}, t0: performance.now(), ms: 1400}; dirty = true;
  }
  function shut(k) {
    world.traverse(o => { const m = o.isMesh && /^LM plate (\d)/.exec(o.userData.part || ''); if (!m) return;
      const a = [0, -120, 120][m[1] - 1] * Math.PI / 180, d = -0.0173205 * k, p = (o.userData.stood = o.userData.stood || o.getWorldPosition(new THREE.Vector3())).clone();
      p.x += Math.cos(a) * d; p.z += Math.sin(a) * d; o.parent.worldToLocal(p); o.position.copy(p); });
    world.updateMatrixWorld(true); dirty = true;
  }
  function leave() { alone = false; focus = null; knoll = knollTo = 0; groups.forEach(g => g.meshes.forEach(o => o.position.copy(o.userData.home))); visible(); }
  function apart(on) {
    knollTo = on ? 1 : 0; if (on) { focus = null; visible(); }
    const keep = knoll, e = knollTo; groups.forEach(g => g.meshes.forEach(o => o.position.copy(o.userData.home).addScaledVector(o.userData.shift, e)));
    look(on ? VIEW.apart : VIEW.together);
    const k = keep * keep * (3 - 2 * keep); groups.forEach(g => g.meshes.forEach(o => o.position.copy(o.userData.home).addScaledVector(o.userData.shift, k)));
  }
  function pick(name) {
    focus = name ? o => o.userData.group === name : null; visible();
    if (name && knollTo) return apart(false);
    if (!knollTo) look(VIEW.together, name);
  }
  function light(re) { focus = o => re.test(o.userData.part || ''); visible(); }
  const ray = new THREE.Raycaster();
  function under(x, y) {
    const r = canvas.getBoundingClientRect(); ray.setFromCamera({x: (x - r.left) / r.width * 2 - 1, y: -((y - r.top) / r.height) * 2 + 1}, camera);
    const list = []; groups.forEach(g => g.meshes.forEach(o => { if (o.visible) list.push(o); }));
    const hit = ray.intersectObjects(list, false)[0]; return hit ? hit.object.userData.group : null;
  }
  function orbit(dx, dy, zoom) {
    if (!tween.now) return; const n = tween.now, v = n.from.clone().sub(n.at), s = new THREE.Spherical().setFromVector3(v);
    s.theta -= dx * 0.006; s.phi = Math.max(0.05, Math.min(Math.PI / 2 - 0.02, s.phi - dy * 0.006)); s.radius *= zoom || 1;
    const to = {at: n.at, from: n.at.clone().add(new THREE.Vector3().setFromSpherical(s)), lens: n.lens};
    Object.assign(tween, {a: to, b: to, now: to, t0: 0}); dirty = true;
  }
  const size = name => { const g = groups.get(name), v = g.cm.getSize(new THREE.Vector3()); return {parts: g.nodes.size, cm: [v.x, v.y, v.z]}; };
  const pinch = () => (window.visualViewport && visualViewport.scale) || 1;
  function sharp() { const r = host.getBoundingClientRect(), w = host.clientWidth || 1; return Math.min(Math.max(Math.min(2, devicePixelRatio || 1), (at.host === host && at.scale || r.width / w) * (devicePixelRatio || 1) * pinch()), 6144 / Math.max(w, host.clientHeight)); }
  let cross = null, out = null, crossA = null, crossB = null;
  const mixMat = new THREE.ShaderMaterial({depthTest: false, uniforms: {tA: {value: null}, tB: {value: null}, uK: {value: 0}},
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D tA, tB; uniform float uK; varying vec2 vUv; void main() { gl_FragColor = mix(texture2D(tA, vUv), texture2D(tB, vUv), uK); }'});
  const mixScene = new THREE.Scene(); mixScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mixMat));
  const put = s => { show = s.show; alone = s.alone; prosthetic = s.prosthetic; building = s.building || building; visible(); };
  function draw() {
    const now = performance.now();
    if (!cross || now >= cross.t0 + cross.ms) { cross = null; out = null; return paint(); }
    const res = sharp(), W = Math.round(host.clientWidth * res), H = Math.round(host.clientHeight * res); if (!W || !H) return;
    if (!crossA || crossA.width !== W || crossA.height !== H) { if (crossA) { crossA.dispose(); crossB.dispose(); } crossA = new THREE.WebGLRenderTarget(W, H); crossB = new THREE.WebGLRenderTarget(W, H); }
    put(cross.from); out = crossA; paint(); put(cross.to); out = crossB; paint(); out = null;
    const k = (now - cross.t0) / cross.ms; mixMat.uniforms.tA.value = crossA.texture; mixMat.uniforms.tB.value = crossB.texture; mixMat.uniforms.uK.value = k * k * (3 - 2 * k);
    renderer.setRenderTarget(null); renderer.render(mixScene, postCam); dirty = true;
  }
  let overA = null, overB = null;
  const overMat = new THREE.ShaderMaterial({depthTest: false, uniforms: {tA: {value: null}, tB: {value: null}, uInk: {value: new THREE.Color(LOOK.ink)}, uPaper: {value: new THREE.Color(LOOK.paper)}},
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D tA, tB; uniform vec3 uInk, uPaper; varying vec2 vUv; void main() { gl_FragColor = vec4(mix(texture2D(tA, vUv).rgb, uInk, clamp(texture2D(tB, vUv).r / uPaper.r, 0.0, 1.0)), 1.0); }'});
  const overScene = new THREE.Scene(); overScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), overMat));
  function paint() {
    if (!show.through) return picture();
    const end = out, was = show, res = sharp(), W = Math.round(host.clientWidth * res), H = Math.round(host.clientHeight * res); if (!W || !H) return;
    if (!overA || overA.width !== W || overA.height !== H) { if (overA) { overA.dispose(); overB.dispose(); } overA = new THREE.WebGLRenderTarget(W, H); overB = new THREE.WebGLRenderTarget(W, H); }
    out = overA; picture(); const more = dirty, range_ = grow.read, lag = grow.lag;
    show = {only: was.through, weight: 1.7, green: true}; visible(); grow.read = Infinity; out = overB; picture(); grow.read = range_; grow.lag = lag;
    show = was; visible(); out = end; dirty = more;
    overMat.uniforms.tA.value = overA.texture; overMat.uniforms.tB.value = overB.texture; renderer.setRenderTarget(end); renderer.render(overScene, postCam);
  }
  function picture() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    const res = sharp(); if (res !== renderer.getPixelRatio()) { renderer.setPixelRatio(res); if (target.color) { target.color.dispose(); target.normal.dispose(); target.color = null; } }
    const dpr = res, W = Math.round(w * res), H = Math.round(h * res);
    if (!target.color || target.color.width !== W || target.color.height !== H) {
      renderer.setSize(w, h, false);
      const k = Math.max(1, Math.min(2, 4096 / Math.max(W, H))), W2 = Math.round(W * k), H2 = Math.round(H * k);
      const rt = depth => { const t = depth ? new THREE.WebGLRenderTarget(W2, H2) : new THREE.WebGLRenderTarget(W, H, {samples: 4}); if (depth) { t.depthTexture = new THREE.DepthTexture(W2, H2); t.depthTexture.type = THREE.UnsignedIntType; } return t; };
      if (target.color) { target.color.dispose(); target.normal.dispose(); }
      target.color = rt(false); target.normal = rt(true);
      camera.aspect = w / h;
    }
    const around = show.only ? 'tone' : show.green && LOOK.around === 'dither' ? 'marks' : LOOK.around; dirty = false; settle(); move();
    if (tween.now && reach) {
      const at = tween.now.at, r = Math.min(reach, Math.max(1.5, tween.now.from.distanceTo(at) * 0.8)), c = near.shadow.camera;
      near.position.copy(at).addScaledVector(new THREE.Vector3(...LOOK.sun).normalize(), reach * 2); near.target.position.copy(at);
      c.left = c.bottom = -r; c.right = c.top = r; c.near = reach * 0.5; c.far = reach * 3.5; c.updateProjectionMatrix(); near.shadow.normalBias = 3 * r / 4096;
    }
    renderer.setRenderTarget(target.color); renderer.render(scene, camera);
    const bg = scene.background, shown = [], had = []; scene.background = null;
    world.traverse(o => { if (!o.isMesh || !o.visible) return; had.push(o, o.material); const k = o.userData.kind, back = o.userData.back; o.material = k === 'pro' || o.userData.main ? (back ? normalBack : normalMat) : k === 'ground' ? (back ? floorBack : floorMat) : back ? plainBack : plainMat; });
    overlays.forEach(o => { o.was = o.g.visible; o.g.visible = false; });
    renderer.setRenderTarget(target.normal); renderer.setClearColor(0x8080ff, 0); renderer.clear(); renderer.shadowMap.autoUpdate = false; renderer.render(scene, camera); renderer.shadowMap.autoUpdate = true;
    for (let i = 0; i < had.length; i += 2) had[i].material = had[i + 1];
    scene.background = bg; shown.forEach(o => o.visible = true); overlays.forEach(o => o.g.visible = o.was);
    const u = post.uniforms; u.uInks.value = show.only ? 0 : LOOK.inks; const light = (show.weight || 1) * (show.small || 1); u.uAll.value = show.lines ? 1 : show.green && around === 'tone' && !show.only ? show.keep ? 0.25 : 0.5 : 0; u.uLine.value.set(show.green ? LOOK.paper : LOOK.ink); u.uBack.value = show.through ? 0.25 : 0.6; u.uThin.value = LOOK.thin * light; u.uHeavy.value = LOOK.heavy * light; camera.getWorldDirection(u.uFwd.value); u.tColor.value = target.color.texture; u.tNormal.value = target.normal.texture; u.tDepth.value = target.normal.depthTexture;
    u.uPx.value.set(1 / W, 1 / H); u.uZoom.value = res / Math.min(2, devicePixelRatio || 1); u.uCell.value.set(LOOK.cell[0] * dpr, LOOK.cell[1] * dpr); u.uDot.value = Math.max(1, Math.round(LOOK.grain * dpr / 2)); u.uAround.value = {ascii: 1, dither: 2, marks: 3, points: 3}[around] || 0; u.uNear.value = camera.near; u.uFar.value = camera.far;
    if (around !== 'tone') {
      const w4 = Math.max(1, Math.round(W / 4)), h4 = Math.max(1, Math.round(H / 4));
      if (!softA || softA.width !== w4 || softA.height !== h4) { if (softA) { softA.dispose(); softB.dispose(); } softA = new THREE.WebGLRenderTarget(w4, h4); softB = new THREE.WebGLRenderTarget(w4, h4); }
      const b = blurMat.uniforms, reach = LOOK.fade * dpr / 4;
      b.tSrc.value = target.normal.texture; b.uStep.value.set(reach / W, 0); b.uFirst.value = 1; renderer.setRenderTarget(softA); renderer.render(blurScene, postCam);
      b.tSrc.value = softA.texture; b.uStep.value.set(0, reach / H); b.uFirst.value = 0; renderer.setRenderTarget(softB); renderer.render(blurScene, postCam);
    }
    if (around === 'marks' || around === 'dither') {
      if (LOOK.inks && !show.green) {
        const w2 = Math.max(1, Math.round(W / 2)), h2 = Math.max(1, Math.round(H / 2)), m = shadeMat.uniforms;
        if (!shaded || shaded.width !== w2 || shaded.height !== h2) { if (shaded) { shaded.dispose(); even.dispose(); } shaded = new THREE.WebGLRenderTarget(w2, h2); even = new THREE.WebGLRenderTarget(w2, h2); }
        m.tColor.value = target.color.texture; m.tNormal.value = target.normal.texture; m.tDepth.value = target.normal.depthTexture; m.uUnproject.value.copy(camera.projectionMatrixInverse); m.uCamWorld.value.copy(camera.matrixWorld); m.uViewProj.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); m.uCamPos.value.copy(camera.position);
        m.uWide.value = 1; m.uAway.value = tween.now ? tween.now.from.distanceTo(tween.now.at) : 5;
        renderer.setRenderTarget(shaded); renderer.render(shadeScene, postCam); u.tShade.value = shaded.texture;
        {
          const v = evenMat.uniforms; v.tDepth.value = target.normal.depthTexture; v.uNear.value = camera.near; v.uFar.value = camera.far;
          for (let k = 0; k < 2; k++) { v.tSrc.value = shaded.texture; v.uStep.value.set((k + 1) / w2, 0); renderer.setRenderTarget(even); renderer.render(evenScene, postCam); v.tSrc.value = even.texture; v.uStep.value.set(0, (k + 1) / h2); renderer.setRenderTarget(shaded); renderer.render(evenScene, postCam); }
          u.tNoise.value = u.tNoise.value || noise(); u.uViolet.value = LOOK.violet; u.uTurn.value = LOOK.turn;
        }
      }
      const now = performance.now(), dt = Math.min(0.5, (now - (grow.t || now)) / 1000); grow.t = now;
      const here = camera.position, span = tween.now ? tween.now.from.distanceTo(tween.now.at) : 1;
      if (grow.at) grow.lag = Math.min(Math.max(2.5, grow.lag), grow.lag + 6 * here.distanceTo(grow.at) / span); (grow.at = grow.at || new THREE.Vector3()).copy(here);
      grow.lag *= Math.exp(-dt / LOOK.build);
      if (now - (grow.read || 0) > 200) { grow.read = now; const r = range(); if (r) { grow.lo = r[0]; grow.hi = r[1]; } }
      const ease = 1 - Math.exp(-dt / 0.5); u.uLo.value += (grow.lo - u.uLo.value) * ease; u.uHi.value += (grow.hi - u.uHi.value) * ease;
      if (grow.lag > 0.01 || Math.abs(grow.lo - u.uLo.value) + Math.abs(grow.hi - u.uHi.value) > 0.004) dirty = true; else grow.t = 0;
      u.uLag.value = grow.lag; u.uCome.value = Math.max(0, Math.min(1, (6 - grow.lag) / 3.5)); u.tMark.value = u.tMark.value || markPicture(); u.tSoft.value = softB.texture;
      u.uUnproject.value.copy(camera.projectionMatrixInverse); u.uCamWorld.value.copy(camera.matrixWorld); u.uViewProj.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); u.uCamPos.value.copy(here);
      u.uGapPx.value = (show.green ? LOOK.gap : LOOK.close) * dpr * (show.small ? 0.8 : 1); u.uShare.value = LOOK.share; u.uInks.value = show.green ? 0 : LOOK.inks; u.uStrong.value = LOOK.force || strength; u.uDusk.value = LOOK.dusk; u.uNight.value = LOOK.night; u.uPerPx.value = 2 * Math.tan(camera.fov * Math.PI / 360) / H; if (show.green) { u.uBare.value.set(LOOK.render.sky); u.uDraw.value.set(LOOK.render.shadow); }
      else { u.uBare.value.set(LOOK.paper); u.uDraw.value.set(LOOK.ink).lerp(new THREE.Color(LOOK.paper), 1 - strength); }
    }
    renderer.setRenderTarget(out); renderer.render(postScene, postCam);
    if (around === 'points') {
      world.traverse(o => { if (o.isMesh && o.userData.kind !== 'pro') { if (o.visible && !o.userData.marks) mark(o); if (o.userData.marks) o.userData.marks.visible = o.visible; } });
      const m = markMat.uniforms; m.tSoft.value = softB.texture; m.tColor.value = target.color.texture; m.tDepth.value = target.normal.depthTexture; m.tMask.value = target.normal.texture; m.uPix.value.set(1 / W, 1 / H); m.uHalo.value = LOOK.halo * dpr; m.uShare.value = LOOK.share; m.uNear.value = camera.near; m.uFar.value = camera.far;
      m.uH.value = H; m.uGap.value = LOOK.gap * dpr; m.uTan.value = Math.tan(camera.fov * Math.PI / 360);
      renderer.setRenderTarget(out); renderer.autoClear = false; renderer.render(markScene, camera); renderer.autoClear = true;
    }
  }
  const grow = {lag: 0, lo: 0.4, hi: 1};
  let seenA = null, seenB = null; const seen = new Uint8Array(48 * 48 * 4), whose = new Uint8Array(48 * 48 * 4);
  function range() {
    if (!seenA) { seenA = new THREE.WebGLRenderTarget(48, 48); seenB = new THREE.WebGLRenderTarget(48, 48); }
    const b = blurMat.uniforms; b.uStep.value.set(0, 0);
    const own = LOOK.inks && !show.green && shaded; b.tSrc.value = own ? shaded.texture : target.color.texture; b.uFirst.value = 0; renderer.setRenderTarget(seenA); renderer.render(blurScene, postCam); renderer.readRenderTargetPixels(seenA, 0, 0, 48, 48, seen);
    b.tSrc.value = target.normal.texture; b.uFirst.value = 1; renderer.setRenderTarget(seenB); renderer.render(blurScene, postCam); renderer.readRenderTargetPixels(seenB, 0, 0, 48, 48, whose);
    const ink = new THREE.Color(LOOK.ink).g, paper = new THREE.Color(LOOK.paper).g, t = [];
    for (let i = 0; i < seen.length; i += 4) { if (whose[i] > 40) continue; const v = own ? seen[i] / 255 : (seen[i + 1] / 255 - ink) / (paper - ink); if (v < 0.985) t.push(v); }
    if (t.length < 40) return null; t.sort((x, y) => x - y);
    return [t[Math.floor(t.length * 0.05)], t[Math.floor(t.length * 0.95)]];
  }
  function stage(el, where) {
    if (!ready) return;
    if (alone) leave();
    const moved = host !== el; if (moved) { host = el; el.appendChild(canvas); if (target.color) { target.color.dispose(); target.color = null; } }
    const s = sceneFor(where.row, where.step); if (s) apply(s, moved);
    dirty = true;
  }
  return {shut, get camera() { return camera; }, start, build, get took() { return start.took; }, stage, apply, parts, join, markers, board, free, guide, go, at, still, fix, only, around, marks, pan, site, leave, apart, pick, light, under, orbit, turn, size, groups, get rig() { return rig; }, get ready() { return ready; }};
})();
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
