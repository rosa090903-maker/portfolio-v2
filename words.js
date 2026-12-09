/* 포트폴리오별 단어 묶음: 본화면의 겹친 종이를 누르면 열린다.
   오프닝에 나왔던 단어들을 포트폴리오마다 묶어, 내릴 때마다 한 장씩 같은 자리에 겹쳐 쌓는다
   (앞 단어는 또렷하게, 덮인 단어는 흐리고 옅게). 다 쌓이면 가운데 띠에 그 조합이 뜻하는 작업을 한 줄로 설명한다. */
(() => {
  const { reduce, $, clamp } = window.Site;
  const wd = $('#wd'), hit = $('#lbhit'), lb = $('#lb'), front = $('.s3'), root = document.documentElement;
  if (!wd || !hit || !window.Site.parade) return;

  /* ═════════ 값 (여기만 고치면 된다) ═════════ */
  // words = 오프닝 단어 (lightbox.js PARADE 의 w 그대로, 마지막이 맨 앞에 남는다) · line = 한 줄 설명
  const GROUPS = [
    { name: 'morph lab.', meta: '2026 — Web tool',
      words: ['Graphic|design', 'UI', 'Web', 'Interaction', 'Frost', 'Microbe', 'Moss', 'Bubble', 'Corrode', '결', 'morph lab.'],
      line: '일곱 가지 자연현상을 그래픽 규칙으로 옮긴 웹 실험실 — 조건을 바꾸면 이미지가 얼고, 자라고, 부식된다' },
    { name: 'KELP CMF', meta: '2026 — CMF · Team of 5',
      words: ['Observe', 'Kelp', '물성', '경험', 'CMF'],
      line: '다시마의 색과 표면 변화로 식물의 상태를 알려주는 화분 커버 — 화면도 센서도 없는 인터랙션' },
    { name: 'Generative design', meta: '2026 — Capstone',
      words: ['몰입', '감각', 'WebGL', 'Generative'],
      line: '파티클 · 셰이더 · 사운드로 만든 웹 실험 — 규칙을 세우면 형태가 스스로 자란다' },
    { name: 'Kim Yewon', meta: 'Designer',
      words: ['Portfolio', 'Designer', 'Nature|into form', '변화', 'Kim Yewon'],
      line: '자연을 관찰하고, 형태를 바꾸고, 놀게 하는 디자이너' },
  ];
  const STEP = .32;     // 단어 한 장이 쌓이는 스크롤 (화면 높이 배)
  const HOLD = 1.1;     // 다 쌓인 뒤 설명과 함께 머무는 스크롤
  const GAP = .55;      // 다음 묶음으로 넘어가는 스크롤
  const APPEAR = .22;   // 한 장이 스며 나타나는 길이 (STEP 안에서)
  const P_SIZE = 'min(15vw, 30vh)';   // 오프닝과 같은 크기 · 같은 자리

  const byW = Object.fromEntries(window.Site.parade.map(it => [it.w, it]));
  const stage = $('.wd-stage', wd), bar = $('.wd-bar i', wd);

  /* ---------- 묶음 만들기 ---------- */
  let at = -APPEAR;   // 열자마자 첫 단어가 보이게
  const groups = GROUPS.map((g, gi) => {
    const el = document.createElement('div'); el.className = 'wg'; el.style.display = 'none';
    const words = g.words.map((w, j) => {
      const it = byW[w] || { w };
      const b = document.createElement('b'); b.innerHTML = w.replace('|', '<br>');
      ['serif', 'ko', 'red', 'thin'].forEach(k => it[k] && b.classList.add(k)); if (it.name || w === g.name && /yewon/i.test(w)) b.classList.add('serif', 'name');
      b.style.setProperty('--fs', P_SIZE); b.style.left = b.style.top = '50%';
      el.appendChild(b);
      return { b, it, start: at + j * STEP };
    });
    const band = document.createElement('div'); band.className = 'wg-band';
    band.innerHTML = `<p class="mono"><span>${String(gi + 1).padStart(2, '0')} / ${String(GROUPS.length).padStart(2, '0')}</span><span>${g.name}</span><span>${g.meta}</span></p><p class="wg-line"></p>`;
    $('.wg-line', band).textContent = g.line;
    el.appendChild(band); stage.appendChild(el);
    const full = at + (g.words.length - 1) * STEP + APPEAR, out = full + HOLD;
    const grp = { el, band, words, begin: at, full, out };
    at = out + GAP;
    return grp;
  });
  const TOTAL = at - GAP;   // 마지막 묶음이 머무는 곳까지
  $('.wd-spacer', wd).style.height = `${TOTAL * 100 + 100}vh`;

  /* ---------- 열기 · 닫기 ---------- */
  let open = false, s = 0, lastHit = -1;
  function show() {
    if (open) return;
    open = true; wd.scrollTop = 0; s = 0; lastHit = -1;
    root.classList.add('wd-on'); wd.classList.add('on'); wd.setAttribute('aria-hidden', 'false');
    $('.wd-close', wd).focus({ preventScroll: true });
  }
  function hide() {
    if (!open) return;
    open = false; root.classList.remove('wd-on'); wd.classList.remove('on'); wd.setAttribute('aria-hidden', 'true');
    hit.focus({ preventScroll: true });
  }
  hit.addEventListener('click', show);
  hit.addEventListener('pointerenter', () => lb.classList.add('peek'));
  hit.addEventListener('pointerleave', () => lb.classList.remove('peek'));
  $('.wd-close', wd).addEventListener('click', hide);
  addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });

  /* ---------- 종이 위 누를 자리: 앞장 종이를 따라간다 ---------- */
  let hitT = 0;
  function placeHit(now) {
    if (now - hitT < 250) return; hitT = now;
    const on = root.classList.contains('entered') && !open;
    hit.hidden = !on;
    if (!on) return;
    const r = front.getBoundingClientRect();
    Object.assign(hit.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  }

  /* ---------- 매 프레임: 스크롤 → 한 장씩 겹쳐 쌓기 ---------- */
  const sm = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  (function frame(now) {
    requestAnimationFrame(frame);
    placeHit(now);
    if (!open) return;
    const target = wd.scrollTop / innerHeight;
    s += (target - s) * (reduce ? 1 : .14);
    bar.style.transform = `scaleX(${clamp(s / TOTAL, 0, 1).toFixed(4)})`;
    wd.classList.toggle('moved', s > .05);
    let hitNow = -1;
    groups.forEach((g, gi) => {
      const live = s > g.begin - .3 && s < g.out + GAP + .1;
      if (g.el.style.display !== (live ? '' : 'none')) g.el.style.display = live ? '' : 'none';
      if (!live) return;
      // 묶음이 걷힐 때: 흐려지며 옅어진다
      const go = sm((s - g.out) / GAP);
      g.el.style.opacity = (1 - go).toFixed(3);
      g.el.style.filter = go > .01 ? `blur(${(go * 10).toFixed(1)}px)` : '';
      const n = g.words.length;
      const a = g.words.map(w => sm((s - w.start) / APPEAR));
      g.words.forEach((w, j) => {
        if (s >= w.start) hitNow = Math.max(hitNow, gi * 100 + j);
        let dep = 0; for (let k = j + 1; k < n; k++) dep += a[k];   // 위에 덮인 장 수
        const op = a[j] * (w.it.red ? .95 : .92) * Math.pow(w.it.red ? .5 : .6, dep);
        w.b.style.opacity = op.toFixed(3);
        const bl = (1 - a[j]) * 8 + Math.min(dep * 1.8, 8);
        w.b.style.filter = bl > .05 ? `blur(${bl.toFixed(1)}px)` : '';
        w.b.style.transform = `translate(-50%,-52%) scale(${(1 + (1 - a[j]) * .025).toFixed(4)})`;
        w.b.classList.toggle('under', j < n - 1 && g.words[n - 1].b.classList.contains('name') && a[n - 1] > 0);   // 이름 뒤 단어는 얇고 작게
      });
      g.band.classList.toggle('in', s > g.full - .05 && s < g.out + GAP * .4);
    });
    // 한 장이 놓일 때마다 둥
    if (hitNow > lastHit && window.Site.sound) {
      const gi = Math.floor(hitNow / 100), j = hitNow % 100, w = groups[gi].words[j];
      window.Site.sound.word(j, w.it, false);
    }
    lastHit = Math.max(lastHit, hitNow);
    if (hitNow < lastHit) lastHit = hitNow;   // 위로 되돌아가면 다시 울릴 수 있게
  })(performance.now());
})();
