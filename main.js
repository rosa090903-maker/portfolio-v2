/* 첫 페이지: 입자 장면 (오프닝 글자 — 어둠 속, 커서가 지나간 자리만 보였다 사라진다 → 감각 → 실험 → 고리) → 작업 · 경력 · 연락 */
(() => {
  const { reduce, $, $$, clamp, sstep, lenis, scrollToEl, scramble } = window.Site;

  /* ═════════ 값 (여기만 고치면 된다) ═════════ */
  // 첫 화면 뒤에 깔리는 글자 = 원래 포트폴리오 오프닝의 이름과 키워드 (자리 x · y = 화면 비율, 원래 SEED_SLOTS)
  const OPENING = {
    name: { text: 'KIM YEWON', x: .5, y: .5, size: .1, font: '500 %px "Pretendard Variable", "Pretendard", sans-serif' },   // size = 화면 폭 비율
    words: [
      { text: 'Natural phenomena', x: .17, y: .24 }, { text: 'CMF', x: .44, y: .16 }, { text: 'Graphic tool', x: .8, y: .22 },
      { text: 'Experiment', x: .23, y: .8 }, { text: 'Web tool', x: .57, y: .85 }, { text: 'Natural interaction', x: .85, y: .77 },
    ],
    wordSize: .026, wordFont: '500 %px "Pretendard Variable", "Pretendard", sans-serif',
  };
  // 커서가 비추는 방식: 지나간 자리의 글자가 보였다가 다시 어두워진다
  const REVEAL = {
    radius: .42,       // 비추는 반경 (화면 높이 비율)
    fade: 1.3,         // 지나간 자리가 다시 어두워지는 시간 (s)
    dim: .05,          // 어두울 때 밝기 (0 = 완전히 안 보임)
    boost: 1.7,        // 비출 때 밝기 (1 = 보통)
    every: 30,         // 자취를 남기는 간격 (ms)
    idle: 3000,        // 커서가 이만큼 멈춰 있으면 빛이 혼자 천천히 떠돈다 (ms)
  };
  // 챕터마다 입자가 그리는 모양: { opening } · 글자 하나 · { path: SVG } · { img: PNG data URL } (마지막 챕터는 고리)
  const GLYPHS = [{ opening: OPENING }, '감각', '실험'];
  const GLYPH_FONT = '400 %px "KY Ddag", "Pretendard Variable", sans-serif';
  // 챕터별 자리: x / y = 화면 반폭·반높이 비율, s = 크기 (월드 단위)
  const LAYOUT_DESK = [{ full: true }, { x: .12, y: .3, s: 1.45 }, { x: -.56, y: .02, s: 1.4 }, { x: 0, y: .3, s: 1.4 }];
  const LAYOUT_PHONE = [{ full: true }, { x: 0, y: .3, s: 1.1 }, { x: 0, y: .3, s: 1.1 }, { x: 0, y: -.1, s: 1.15 }];
  const GAIN = [.6, .75, .75, .95];                 // 챕터별 밝기 (획이 빽빽할수록 낮게)
  const BLOOM = { strength: .45, radius: .6, threshold: .18 };

  const isMobile = innerWidth < 900 || (matchMedia('(hover:none) and (pointer:coarse)').matches && screen.width < 900);
  const N = isMobile ? 12000 : 20000, TRAIL = 32;
  const loadFont = () => (document.fonts ? document.fonts.load(GLYPH_FONT.replace('%', 100), GLYPHS.filter(g => typeof g === 'string').join('')).catch(() => {}) : Promise.resolve());

  $('#orb').addEventListener('click', () => scrollToEl(0, 2));

  /* ---------- 떠다니는 먼지 ---------- */
  const dust = $('#dust');
  for (let i = 0; i < 28; i++) {
    const d = document.createElement('i');
    d.style.left = Math.random() * 100 + '%'; d.style.top = Math.random() * 100 + '%';
    d.style.animationDelay = (-Math.random() * 14) + 's';
    d.style.opacity = (.25 + Math.random() * .5).toFixed(2);
    dust.appendChild(d);
  }

  /* ---------- 글자 → 입자 ---------- */
  function buildMask(ch, w = 520, h = 520) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = GLYPH_FONT.replace('%', Math.round(Math.min(h * .86, w * .9 / [...ch].length)));   // 여러 글자도 폭 안에
    x.fillText(ch, w / 2, h / 2 + h * .03);
    const d = x.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
    for (let k = 0; k < w * h; k++) if (d[k * 4 + 3] > 140) a[k] = 1;
    return { a, w, h };
  }
  // 마스크의 점들 + 가장자리 값 (1 = 획의 테두리, 0 = 획 깊숙이)
  function maskPoints({ a, w, h, frame }) {
    const list = [];
    let x0 = w, x1 = 0, y0 = h, y1 = 0;
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (a[y * w + x]) {
      list.push(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    const R = Math.max(3, Math.round(w / 110)), dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [.7, .7], [-.7, .7], [.7, -.7], [-.7, -.7]];
    const on = (px, py) => (px < 0 || py < 0 || px >= w || py >= h) ? 0 : a[(py | 0) * w + (px | 0)];
    const edgeOf = (px, py) => { let e = 0; for (const [dx, dy] of dirs) { if (!on(px + dx * R, py + dy * R)) e += .6; if (!on(px + dx * R * 2.2, py + dy * R * 2.2)) e += .4; } return Math.min(1, e / 3); };
    // 바깥을 향한 방향 (양각 음영용): 둘레에서 모양 밖인 쪽들의 합
    const normalOf = (px, py) => {
      let nx = 0, ny = 0;
      for (const [dx, dy] of dirs) for (const q of [1, 2]) if (!on(px + dx * R * q, py + dy * R * q)) { nx += dx / q; ny += dy / q; }
      const l = Math.hypot(nx, ny); return l < .3 ? [0, 0, 0] : [nx / l, ny / l, Math.min(1, l / 3)];
    };
    if (frame) return { list, cx: w / 2, cy: h / 2, half: w / 2, edgeOf, normalOf, flat: true };   // 화면 틀 그대로 (오프닝 글자)
    return { list, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, half: Math.max(x1 - x0, y1 - y0) / 2 || 1, edgeOf, normalOf };
  }
  function sampleShape(mp) {
    const { list, cx, cy, half, edgeOf } = mp, cnt = list.length / 2, s = 1 / half, out = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      const k = (Math.random() * cnt | 0) * 2, px = list[k] + Math.random() * 2, py = list[k + 1] + Math.random() * 2;
      out[i * 4] = (px - cx) * s; out[i * 4 + 1] = -(py - cy) * s; out[i * 4 + 2] = (Math.random() - .5) * (mp.flat ? .004 : .3); out[i * 4 + 3] = edgeOf(list[k], list[k + 1]);
    }
    return out;
  }
  function ring() {
    const o = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) {
      const u = Math.random() * Math.PI * 2, v = Math.random() * Math.PI * 2, R = .7, r = .3 * Math.sqrt(Math.random()) + .02;
      o[i * 4] = (R + r * Math.cos(v)) * Math.cos(u); o[i * 4 + 1] = (R + r * Math.cos(v)) * Math.sin(u); o[i * 4 + 2] = r * Math.sin(v);
      o[i * 4 + 3] = Math.pow(Math.abs(Math.cos(v)), 1.5) * (r / .32);
    }
    return o;
  }
  // 이미지 실루엣 → 마스크 (불투명한 픽셀)
  async function imageMask(src, max = 520) {
    const im = new Image(); im.src = src; await im.decode();
    const k = max / Math.max(im.naturalWidth, im.naturalHeight), w = Math.round(im.naturalWidth * k), h = Math.round(im.naturalHeight * k);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(im, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 140) a[i] = 1;
    return { a, w, h };
  }
  // SVG 모양 (로고) → 마스크
  function pathMask(L, size = 520) {
    const c = document.createElement('canvas'); c.width = c.height = size;
    const x = c.getContext('2d', { willReadFrequently: true }), k = size / L.size * .94;
    x.fillStyle = '#fff'; x.translate(size * .03, size * .03); x.scale(k, k); x.fill(new Path2D(L.d), 'evenodd');
    const d = x.getImageData(0, 0, size, size).data, a = new Uint8Array(size * size);
    for (let i = 0; i < size * size; i++) if (d[i * 4 + 3] > 140) a[i] = 1;
    return { a, w: size, h: size };
  }
  // 오프닝 글자 → 마스크 (화면 비율 그대로, 화면 폭 = -1 ~ 1)
  async function openingMask(O, w = 1600) {
    const fonts = [O.name.font.replace('%', 100), O.wordFont.replace('%', 100)];
    if (document.fonts) await Promise.all(fonts.map(f => document.fonts.load(f).catch(() => {})));
    const h = Math.round(w * innerHeight / innerWidth) || 900;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const put = (t, fx, fy, px, font) => {
      x.font = font.replace('%', Math.round(px));
      const half = x.measureText(t).width / 2;
      x.fillText(t, clamp(fx * w, half + w * .02, w - half - w * .02), fy * h);
    };
    put(O.name.text, O.name.x, O.name.y, O.name.size * w, O.name.font);
    for (const t of O.words) put(t.text, t.x, t.y, O.wordSize * w, O.wordFont);
    const d = x.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 120) a[i] = 1;
    return { a, w, h, frame: true };
  }
  let glyphsP = null;
  const glyphs = () => glyphsP || (glyphsP = loadFont().then(() =>
    Promise.all(GLYPHS.map(g => typeof g === 'string' ? buildMask(g) : g.opening ? openingMask(g.opening) : g.path ? pathMask(g.path) : imageMask(g.img))).then(ms => ms.map(maskPoints))));

  /* ---------- 입자 장면 (three.js) ---------- */
  const canvas = $('#gl'), hero = $('.ch1'), chapters = $('.chapters'), chs = $$('.ch');
  let renderer, composer, bloom, scene, camera, points, geo, mat, seeds, shapes = [], ready = false, visible = true;
  let vw = 1, vh = 1, lay = [], lastK = -1, lastF = -1;

  async function initGL() {
    if (!window.THREE) throw new Error('no three');
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: false, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 1);
    renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1 : 2));
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(35, 1, .1, 100);
    camera.position.z = 10;

    const g = await glyphs();
    g.forEach(mp => shapes.push(sampleShape(mp)));
    shapes.push(ring());

    geo = new THREE.BufferGeometry();
    const size = new Float32Array(N), rnd = new Float32Array(N * 3);
    seeds = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      size[i] = 1.5 + Math.pow(Math.random(), 3) * 3.4;
      seeds[i] = Math.random();
      const a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1), m = .3 + Math.random() * 1.1;
      rnd.set([Math.sin(b) * Math.cos(a) * m, Math.sin(b) * Math.sin(a) * m, Math.cos(b) * m], i * 3);
    }
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 3));
    geo.setAttribute('aEdge', new THREE.BufferAttribute(new Float32Array(N), 1));

    const U = { uCenter: { value: new THREE.Vector2() }, uScale: { value: 1 }, uTime: { value: 0 }, uPix: { value: renderer.getPixelRatio() },
      uScatter: { value: 0 }, uGain: { value: 1 }, uSizeMul: { value: 1 }, uHalo: { value: 1 },
      uTrail: { value: Array.from({ length: TRAIL }, () => new THREE.Vector3()) }, uReveal: { value: 1 }, uAspect: { value: 1 },
      uRad: { value: REVEAL.radius }, uDim: { value: REVEAL.dim }, uBoost: { value: REVEAL.boost } };
    // 빛나는 먼지: 아래(오른쪽 아래)는 주황 → 흰색 → 라벤더 → 보라(왼쪽 위)
    const vert = (mul, cap) => `
      attribute float aSize, aSeed, aEdge; attribute vec3 aRand;
      uniform float uTime, uPix, uScatter, uScale, uGain, uSizeMul; uniform vec2 uCenter;
      uniform vec3 uTrail[${TRAIL}]; uniform float uReveal, uAspect, uRad, uDim, uBoost;
      varying vec3 vCol; varying float vA; varying float vWarm;
      vec3 grad(float t){
        t = clamp(t, 0., 1.);
        vec3 c = mix(vec3(.98,.22,.16), vec3(.98,.88,.9), smoothstep(-.1,.62,t));
        c = mix(c, vec3(.8,.7,1.), smoothstep(.38,.86,t));
        return mix(c, vec3(.58,.42,1.), smoothstep(.68,1.12,t));
      }
      void main(){
        float ph = aSeed * 6.2831;
        vec3 p = position;
        p += vec3(sin(uTime*.5 + p.y*2.3 + ph), cos(uTime*.43 + p.x*2.1 + ph), sin(uTime*.37 + ph)) * .016;
        float sc = uScatter * (.5 + aSeed * .9);
        p += aRand * sc;
        float ang = sc * 1.1, cs = cos(ang), sn = sin(ang);
        vec2 q = p.xy - uCenter; p.xy = vec2(cs*q.x - sn*q.y, sn*q.x + cs*q.y) + uCenter;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = mv.z > -.35 ? 0. : min(aSize * ${mul} * uSizeMul * uPix * (10. / -mv.z), ${cap} * uPix);
        // 커서 자취: 화면 위 자리로 재서, 지나간 곳일수록(최근일수록) 밝다
        float rv = 0.;
        if (uReveal > .001) {
          vec2 nd = gl_Position.xy / gl_Position.w;
          for (int i = 0; i < ${TRAIL}; i++) { vec2 d = (nd - uTrail[i].xy) * vec2(uAspect, 1.); rv = max(rv, uTrail[i].z * exp(-dot(d, d) / (uRad * uRad))); }
        }
        float lit = mix(1., uDim + (uBoost - uDim) * rv, uReveal);
        gl_PointSize *= mix(.8, .8 + .15 * rv, uReveal);
        float t = dot(position.xy - uCenter, normalize(vec2(-1., 1.))) / (uScale * 2.2) + .5 + (aSeed - .5) * .08;
        vec3 c = grad(t);
        float e = smoothstep(.1, .8, aEdge);
        float tw = (.86 + .14 * sin(uTime * (.7 + aSeed * 1.1) + ph * 3.)) * (.94 + .06 * sin(uTime * .6));
        vCol = mix(c * .85, mix(c, vec3(1.), .45), e);
        vWarm = 1. - smoothstep(-.05, .6, t);
        vCol = mix(vCol, mix(vec3(.95,.25,.2), vec3(1.,.6,.55), e), vWarm * .35);
        vCol = mix(vCol, vec3(1.), .1);
        vA = (.55 + .55 * e) * tw * (1. - min(uScatter, .55) * .3) * (1. + vWarm * .25) * uGain * lit;
      }`;
    mat = new THREE.ShaderMaterial({
      uniforms: U, vertexShader: vert('1.', isMobile ? '28.' : '96.'),
      fragmentShader: `
        varying vec3 vCol; varying float vA; varying float vWarm;
        void main(){
          vec2 c = gl_PointCoord * 2. - 1.; float d = dot(c, c); if (d > 1.) discard;
          gl_FragColor = vec4(vCol + exp(-d * 10.) * mix(vec3(.7), vec3(.8,.42,.38), vWarm), pow(1. - d, 1.6) * vA);
        }`,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending
    });
    // 후광: 아주 크고 아주 옅은 점 — 글자 전체가 은은히 빛난다
    const glowMat = new THREE.ShaderMaterial({
      uniforms: U, vertexShader: vert('7.', isMobile ? '110.' : '400.'),
      fragmentShader: `
        uniform float uHalo; varying vec3 vCol; varying float vA; varying float vWarm;
        void main(){
          vec2 c = gl_PointCoord * 2. - 1.; float d = dot(c, c); if (d > 1.) discard;
          gl_FragColor = vec4(mix(vCol, vec3(1.,.25,.2), vWarm * .35), exp(-d * 4.) * vA * (.02 + vWarm * .0096) * uHalo);
        }`,
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending
    });
    points = new THREE.Points(geo, mat); points.renderOrder = 1;
    const glow = new THREE.Points(geo, glowMat); glow.renderOrder = 0;
    points.add(glow);
    scene.add(points);
    if (THREE.EffectComposer && THREE.UnrealBloomPass && !isMobile) {
      composer = new THREE.EffectComposer(renderer);
      composer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      U.uPix.value = Math.min(devicePixelRatio, 1.5);
      composer.addPass(new THREE.RenderPass(scene, camera));
      bloom = new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), BLOOM.strength, BLOOM.radius, BLOOM.threshold);
      composer.addPass(bloom);
    }
    resize();
    ready = true;
  }

  const H_REF = 900;   // 이 높이의 화면을 기준으로 입자 크기 · 번짐을 맞춘다
  function resize() {
    if (!renderer) return;
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight, phone = w < 900;
    renderer.setSize(w, h, false);
    if (composer) { composer.setSize(w, h); bloom.setSize(Math.round(w * H_REF / h), H_REF); }
    mat.uniforms.uSizeMul.value = phone ? 1 : h / H_REF;
    mat.uniforms.uHalo.value = phone ? 1 : .8;
    camera.aspect = w / h; camera.updateProjectionMatrix();
    vh = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)); vw = vh * camera.aspect;
    mat.uniforms.uAspect.value = w / h;
    lay = (phone ? LAYOUT_PHONE : LAYOUT_DESK).map(l => {
      if (l.full) return { x: 0, y: 0, s: vw / 2 };   // 오프닝 글자: 화면 폭에 꼭 맞게
      const s = Math.min(l.s, vw / 2 * .84);
      return { x: l.x * vw / 2, y: l.y * vh / 2, s };
    });
    lastK = -1;
  }
  addEventListener('resize', resize);

  const mouse = { x: 0, y: 0, tx: 0, ty: 0, last: -1e9, in: false };
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = e.clientY / innerHeight * 2 - 1; mouse.last = performance.now(); mouse.in = true; }, { passive: true });
  document.addEventListener('pointerleave', () => { mouse.in = false; });
  // 커서 자취 (화면 좌표 -1~1): 일정 간격으로 남기고, 오래된 것부터 어두워진다
  const trail = []; let trailT = 0, head = 0;
  function updateTrail(now, t) {
    const idle = now - mouse.last > REVEAL.idle;
    const hx = idle ? Math.sin(t * .37) * .6 : mouse.tx, hy = idle ? Math.sin(t * .23 + 1) * .35 + .2 : -mouse.ty;   // 멈춰 있으면 혼자 떠도는 빛
    if (now - trailT > REVEAL.every) {
      trailT = now;
      const l = trail[trail.length - 1];
      if (!l || Math.hypot(l.x - hx, l.y - hy) > .004) { trail.push({ x: hx, y: hy, t: now }); if (trail.length > TRAIL - 1) trail.shift(); }
    }
    head += ((idle || mouse.in ? 1 : 0) - head) * .08;
    const arr = mat.uniforms.uTrail.value;
    for (let i = 0; i < TRAIL - 1; i++) {
      const q = trail[i];
      if (!q) { arr[i].set(9, 9, 0); continue; }
      const age = (now - q.t) / 1000 / REVEAL.fade;
      arr[i].set(q.x, q.y, age >= 1 ? 0 : Math.pow(1 - age, 1.6));
    }
    arr[TRAIL - 1].set(hx, hy, head);   // 지금 커서 자리
  }

  let chTop = 0, heroH = 0, solo = false;
  const measure = () => { chTop = chapters.offsetTop; heroH = hero.offsetHeight; solo = chs.length > 1 && !chs[1].offsetHeight; };
  measure();
  new ResizeObserver(measure).observe(chapters);
  const sceneEl = $('.scene'); let sceneShown = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(chapters);

  const t0 = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    if (!heroH) return;
    const t = (now - t0) / 1000, p = solo ? 0 : clamp((scrollY - chTop) / heroH, 0, 4);
    if (visible !== sceneShown) { sceneShown = visible; sceneEl.style.visibility = visible ? 'visible' : 'hidden'; }
    if (!ready || !visible) return;

    // 챕터 글이 머무는 동안 모양도 머물고, 챕터 사이에서 모양이 바뀐다
    const k = Math.min(2, Math.floor(p)), f = reduce ? (p - k > .7 ? 1 : 0) : sstep(.5, .95, p - k);
    const A = shapes[k], B = shapes[k + 1], la = lay[k], lb = lay[k + 1];
    if (k !== lastK || f !== lastF) {
      lastK = k; lastF = f;
      const pos = geo.attributes.position.array, edg = geo.attributes.aEdge.array;
      for (let n = 0, i = 0, j = 0; n < N; n++, i += 3, j += 4) {
        const ax = A[j] * la.s + la.x, ay = A[j + 1] * la.s + la.y, az = A[j + 2] * la.s;
        const bx = B[j] * lb.s + lb.x, by = B[j + 1] * lb.s + lb.y, bz = B[j + 2] * lb.s;
        let g = clamp(f * 1.6 - seeds[n] * .6, 0, 1); g = g * g * (3 - 2 * g);   // 입자마다 떠나는 때가 달라 흐르듯 바뀐다
        pos[i] = ax + (bx - ax) * g; pos[i + 1] = ay + (by - ay) * g; pos[i + 2] = az + (bz - az) * g;
        edg[n] = A[j + 3] + (B[j + 3] - A[j + 3]) * g;
      }
      geo.attributes.position.needsUpdate = true; geo.attributes.aEdge.needsUpdate = true;
    }
    mouse.x += (mouse.tx - mouse.x) * .05; mouse.y += (mouse.ty - mouse.y) * .05;
    const U = mat.uniforms;
    U.uTime.value = reduce ? 0 : t;
    // 휴대폰: Selected work 가 올라오면 글자가 흩어진다
    const sp = solo && !reduce ? sstep(.04, .75, clamp((scrollY - chTop) / heroH, 0, 1)) : 0;
    U.uScatter.value = reduce ? 0 : Math.sin(Math.PI * f) * .55 + sp * sp * 3.4;
    U.uCenter.value.set(la.x + (lb.x - la.x) * f, la.y + (lb.y - la.y) * f);
    U.uScale.value = la.s + (lb.s - la.s) * f;
    U.uGain.value = (GAIN[k] + (GAIN[k + 1] - GAIN[k]) * f) * (1 - sp * .45);
    const SPIN = [.25, .25, .25, .6], spin = SPIN[k] * (1 - f) + SPIN[k + 1] * f;
    const rot = k === 0 ? .04 + .96 * f : 1;   // 오프닝 글자는 화면에 붙어 있게 (거의 돌지 않음)
    points.rotation.y = reduce ? 0 : (Math.sin(t * .35) * .22 * spin + mouse.x * .25) * rot;
    points.rotation.x = reduce ? 0 : mouse.y * .12 * rot;
    U.uReveal.value = k === 0 ? 1 - f : 0;
    if (k === 0) updateTrail(now, t);
    // 마지막 챕터를 떠날 때: 고리 속으로 날아 들어가 입자가 화면을 채운다
    const e = reduce ? 0 : sstep(.1, .75, p - 3);
    points.scale.setScalar(1 + e * e * 7);
    composer ? composer.render() : renderer.render(scene, camera);
  }

  /* ---------- 챕터 글: 화면에 고정, 들어오고 나갈 때 물결 + RGB 갈라짐 ---------- */
  const fx = $('#fx'), NS = 'http://www.w3.org/2000/svg';
  function makeWarp(id, seed) {
    const f = document.createElementNS(NS, 'filter');
    f.setAttribute('id', id); f.setAttribute('x', '-30%'); f.setAttribute('y', '-30%'); f.setAttribute('width', '160%'); f.setAttribute('height', '160%');
    f.innerHTML = `<feTurbulence type="fractalNoise" baseFrequency="0.004 0.05" numOctaves="2" seed="${seed}" result="n"/>` +
      `<feDisplacementMap in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G"/>`;
    fx.appendChild(f);
    return { turb: f.firstChild, disp: f.lastChild };
  }
  const chIn = chs.map((c, i) => ({ el: c, inner: $('.in', c), w: makeWarp('wv' + i, 3 + i), last: -1, seen: false }));
  function chUpdate() {
    if (!heroH) return;
    const p = (scrollY - chTop) / heroH;
    chIn.forEach((c, i) => {
      const d = p - i;
      let w = i === 0 ? 0 : 1 - sstep(-.26, -.1, d);
      w = Math.max(w, sstep(i === 3 ? .28 : .42, i === 3 ? .46 : .58, d));
      if (reduce) w = w > .5 ? 1 : 0;
      const op = 1 - sstep(.55, .95, w);
      if (Math.abs(w - c.last) < .002) return;
      c.last = w;
      c.el.classList.toggle('vis', op > .01);
      c.el.classList.toggle('act', op > .6);
      c.inner.style.opacity = op;
      c.inner.style.setProperty('--k', reduce ? 0 : w);
      const on = !reduce && w > .004, fxOn = on && !isMobile;
      c.inner.style.filter = fxOn ? `url(#wv${i})` : 'none';
      c.inner.style.transform = on ? (isMobile ? `translate3d(${w * 12}px,0,0) skewX(${w * -2}deg)` : `translate3d(${-w * 40}px,0,0) skewX(${w * -6}deg)`) : 'none';
      if (fxOn) {
        c.w.disp.setAttribute('scale', (w * 170).toFixed(1));
        c.w.turb.setAttribute('baseFrequency', `${(.003 + w * .004).toFixed(4)} ${(.03 + w * .05).toFixed(4)}`);
      }
      if (op > .9 && !c.seen) { c.seen = true; $$('.mono', c.inner).forEach(m => scramble(m)); }
      if (op < .05) c.seen = false;
    });
  }

  /* ---------- 작업 카드 시차 ---------- */
  const pcs = $$('.pc[data-speed]');
  function para() {
    if (reduce || innerWidth <= 900) return;
    const mid = innerHeight / 2;
    pcs.forEach(el => {
      const r = el.parentElement.getBoundingClientRect(), c = el.offsetTop + el.offsetHeight / 2 + r.top;
      el.style.transform = `translate3d(0,${clamp((c - mid) * parseFloat(el.dataset.speed), -28, 28)}px,0)`;
    });
  }
  const hd = $('#hd'), orb = $('#orb');
  const onScrollNow = () => {
    orb.hidden = scrollY / (hero.offsetHeight || 1) < 1;
    para();
    hd.classList.toggle('ink', scrollY > chapters.offsetTop + chapters.offsetHeight - 60);
    chUpdate();
  };
  let queued = false;
  const onScroll = () => {
    if (queued) return; queued = true;
    const run = () => { if (!queued) return; queued = false; onScrollNow(); };
    requestAnimationFrame(run); setTimeout(run, 100);
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  /* ---------- 경력: 커서를 따라다니는 카드 ---------- */
  const badge = $('#badge'), bx = $('.bx', badge);
  let bxT = 0, byT = 0, bxC = 0, byC = 0, bOn = false;
  $$('.erow').forEach(row => {
    if (!row.dataset.img && !row.dataset.text) return;
    row.addEventListener('pointerenter', () => {
      bx.innerHTML = row.dataset.img ? `<img src="${row.dataset.img}" alt="">` : `<div class="yr">${row.dataset.text}<small>${row.dataset.sub || ''}</small></div>`;
      bOn = true; badge.classList.add('show');
    });
    row.addEventListener('pointerleave', () => { bOn = false; badge.classList.remove('show'); });
  });
  $('.exp').addEventListener('pointermove', e => { bxT = e.clientX; byT = e.clientY; });
  (function bLoop() {
    requestAnimationFrame(bLoop);
    if (!bOn && !badge.classList.contains('show')) { bxC = bxT; byC = byT; return; }
    bxC += (bxT - bxC) * .14; byC += (byT - byC) * .14;
    const rot = clamp((bxT - bxC) * .08, -12, 12);
    badge.style.transform = `translate3d(${bxC + 40}px,${byC - 200}px,0) rotate(${rot}deg) scale(${bOn ? 1 : .85})`;
  })();

  /* ---------- 이름: 들어오자마자 왼쪽부터 써진다 ---------- */
  const h1 = $('.hero-name');
  if (!reduce) {
    h1.classList.add('wait');
    // 오프닝(겹친 종이)이 있으면 Enter 를 누른 뒤에 써진다
    if (document.documentElement.classList.contains('intro')) addEventListener('site:enter', () => setTimeout(() => h1.classList.remove('wait'), 700), { once: true });
    else setTimeout(() => h1.classList.remove('wait'), 500);
  }
  if (location.hash && location.hash !== '#top') { try { const to = $(location.hash); if (to) setTimeout(() => scrollToEl(to, 0.01), 300); } catch (e) {} }
  onScroll();
  initGL().catch(() => { canvas.hidden = true; });
  requestAnimationFrame(frame);
})();
