/* 첫 장면: 라이트박스 위 반투명 종이.
   ① 오프닝: 글자 하나씩 찍힌 한지가 비스듬히 한 장씩 밀려 들어와 쌓인다 (맨 앞 글자는 검게, 덮이면 회색으로 비친다)
   ② 그 위로 오프닝 글자를 인쇄한 종이 세 장이 천천히 들어와 완전히 겹치고, 이름 · CMF 겹이 모여 한 겹이 된다
   ③ Enter → 세 장이 펼쳐져 본화면. 커서 = 종이 뒤에 댄 손. 본화면은 겹친 종이만 (누르면 words.js 의 포트폴리오별 단어 묶음). */
(() => {
  const { reduce, $, $$, clamp, sstep } = window.Site;
  const lb = $('#lb'); if (!lb) return;

  /* ═════════ 값 ═════════ */
  // ① 한 장씩 빠르게 넘어오는 단어: 성 · 이름, 그리고 포트폴리오 단어들 (serif: true = 이름 글꼴)
  //    나 → 하는 일 → 만드는 방식 → 작업(morph lab 의 일곱 현상, 다시마 CMF) → 태도 → 마지막에 멈추는 한 단어
  //    ko: true = 한글 (Pretendard), red: true = 키워드 (흰 글자 + 검은 외곽선), | = 줄바꿈
  //    thin: true = 아주 가는 글자
  //    name: true = 이름 글꼴 (Instrument Serif)
  //    d = 본화면에서 종이를 눌러 내려 볼 때 단어와 함께 뜨는 설명 (words.js)
  const PARADE = [
    { w: 'Portfolio', d: '자연이 형태를 바꾸는 방식을 관찰하고, 그것을 옮긴 작업들의 기록' },
    { w: 'Designer', d: '그래픽 · 웹 · CMF 를 오가며, 보이는 것과 만져지는 것을 함께 디자인합니다' },
    { w: 'Graphic|design', d: '현상을 규칙으로 바꾸는 일 — 얼고, 자라고, 부식되는 과정을 그래픽 언어로 옮깁니다' },
    { w: 'UI', d: '정답을 고르는 대신, 조건을 조절하며 변화를 지켜보게 하는 인터페이스' },
    { w: 'Web', d: '기획부터 구현까지 직접 — 아이디어를 브라우저 위에서 바로 움직이게 만듭니다' },
    { w: 'Interaction', d: '화면 속 클릭부터 손 위의 소재까지, 반응을 느끼는 순간을 설계합니다' },
    { w: '몰입', ko: true, serif: true, red: true, d: '보는 사람이 현상 속으로 빠져드는 경험 — 모든 작업의 출발점' },
    { w: 'Generative', d: '규칙을 세우면 형태가 스스로 자란다 — 제너레이티브 캡스톤 디자인' }, { w: 'AI', d: 'Claude Code 와 대화하며 morph lab. 과 이 웹을 만들었습니다 — 방향과 판단은 제가, 코드는 함께' },
    { w: '경험', ko: true, serif: true, red: true, d: '직접 만지고 실험해 본 것을 믿습니다 — 손으로 얻은 감각을 디자인으로' },
    { w: 'morph lab.', serif: true, d: '일곱 가지 자연현상을 그래픽 규칙으로 옮긴 웹 실험실 (2026)' },
    { w: 'Frost', d: '결빙 — 사진 위로 얼음 결정이 번져 나갑니다' },
    { w: 'Moss', d: '이끼 — 가장자리부터 천천히 자라 형태를 감쌉니다' },
    { w: 'Corrode', d: '부식 — 시간이 지나며 녹슬고 깎여 나갑니다' },
    { w: '결', ko: true, d: '현상이 표면에 남기는 결 — 질감은 변화의 흔적입니다' },
    { w: 'Kelp', d: '다시마 — 자연물로 자연의 상태를 읽는 KELP CMF 의 소재' },
    { w: 'CMF', d: 'Color · Material · Finish — 다시마 화분 커버로 식물의 상태를 알려줍니다 (5인 팀)' },
    { w: '물성', ko: true, d: '글리세린으로 다시마를 가죽처럼 — 소재의 성질을 손으로 실험했습니다' }, { w: 'This|site', d: '이 포트폴리오도 하나의 작업 — 빛 비친 종이, 25개의 단어, 일곱 가지 테마와 소리' }, { w: 'Tools', d: 'Figma · Adobe · Rhino · KeyShot · Arduino · Claude Code — 작업마다 손에 쥐는 도구' },
    { w: 'Observe', d: '모든 작업은 관찰에서 시작합니다 — 자연이 스스로 상태를 말하는 방식을 봅니다' },
    { w: '감각', ko: true, serif: true, red: true, d: '얼고, 자라고, 부식되는 순간을 감각으로 읽습니다' },
    { w: 'Nature|into form', d: '자연을 형태로 — 관찰한 현상을 그래픽과 인터랙션으로 옮깁니다' },
    { w: '변화', ko: true, serif: true, red: true, d: '형태가 바뀌는 순간 — 변화가 제 작업의 주제입니다' },
    { w: 'Kim Yewon', name: true, d: '디자이너 김예원 — 자연을 관찰하고, 형태를 바꾸고, 놀게 합니다' },   // 마지막: 이름에서 멈춘다
  ];
  // 단어가 다 쌓인 뒤 멈춘 상태의 진하기: 맨 앞 → 뒤로 갈수록 (뒤 종이 흐림도 거의 걷힌다)
  const HOLD_INK = [.95, .5, .34, .24, .16];
  const P_AT = .3, P_GAP = .19, P_DUR = .22;        // 시작 · 장 사이 간격 · 막 찍힌 글자가 검게 남아 있는 시간 (s)
  const FIRST_HOLD = .55;                         // 첫 단어(Portfolio)가 머무는 시간 (s)
  const LAST_GAP = .55, LAST_IN = .6;             // 마지막 이름 직전의 쉼 · 이름이 천천히 떠오르는 시간 (s)
  const APPEAR = .22;                              // 단어가 스며 나타나는 시간 (흐림 → 또렷)
  const P_SIZE = 'min(15vw, 30vh)';                // 모든 단어 같은 크기 · 같은 자리 (한가운데)
  const P_KEEP = 6;                                // 이만큼 덮이면 사라진다
  // ② 오프닝 글자 종이 세 장: 번갈아 옆에서 비스듬히 밀려 들어온다 (x/y = 화면 비율, r = 기울기)
  const FLY = [{ x: 0, y: 0, r: 0 }, { x: 0, y: 0, r: 0 }, { x: 0, y: 0, r: 0 }];   // 제자리에서 나타난다 (옆에서 날아오지 않음)
  const FLY_GAP = .16, FLY_DUR = .35;
  // 단어마다 나타나는 때: 첫 단어는 오래, 중간은 빠르게, 이름 직전엔 한 박자 쉬고
  const STARTS = PARADE.map((_, i) => i === 0 ? P_AT : P_AT + FIRST_HOLD + (i - 1) * P_GAP + (i === PARADE.length - 1 ? LAST_GAP - P_GAP : 0));
  const P_END = STARTS[PARADE.length - 1] + LAST_IN;   // 이름이 다 떠오른 때 — 여기서 멈추고 Enter 를 기다린다
  let FLY_AT = Infinity;                                     // 세 장 종이는 Enter 를 누른 뒤에 나온다
  const GATHER = .55;                              // 이름 · CMF 겹이 모이는 시간 (s)
  const NAME = 'Kim<br>Yewon';
  // 앞장 이름 겹: o = 진하기, b = 번짐(px), s = 크기, x/y = 어긋남(px), k = 커서 따라 벌어지는 정도
  const COPIES = [
    { o: .16, b: 10, s: 1.12, x: 26, y: 22, k: 2.4 },
    { o: .2, b: 7, s: 1.08, x: -20, y: 14, k: -1.9 },
    { o: .24, b: 4, s: 1.05, x: 14, y: -10, k: 1.5 },
    { o: .3, b: 2, s: 1.025, x: -9, y: 7, k: -1 },
    { o: .36, b: 1, s: 1.01, x: 5, y: -4, k: .6 },
    { o: .86, b: 0, s: 1, x: 0, y: 0, k: 0 },
  ];
  // 앞장 CMF 겹 (오른쪽 아래 기준으로 커진다)
  const CMF = [
    { o: .14, b: 9, s: 1.1, x: -30, y: -18, k: -2.2 },
    { o: .2, b: 5, s: 1.06, x: 22, y: -10, k: 1.7 },
    { o: .28, b: 2, s: 1.03, x: -10, y: 6, k: -1 },
    { o: .7, b: 0, s: 1, x: 0, y: 0, k: 0 },
  ];
  const GHOSTS = [{ o: .5, b: 0, s: 1.02, x: 0, y: 0, k: 1 }, { o: .25, b: 3, s: 1.08, x: 20, y: 18, k: 2 }];
  const PARALLAX = 0, SWAY = 0, FOLLOW = 0;   // 카메라 고정: 커서 · 흔들림에 화면이 움직이지 않는다
  const OUT = [.32, .74];   // 스크롤(첫 챕터 높이 비율) 이 구간에서 불이 꺼진다

  /* ---------- 그레인: 무작위 점 한 장을 깔아 둔다 (정지) ---------- */
  const grain = $('#grain');
  {
    const c = document.createElement('canvas'); c.width = c.height = 160;
    const x = c.getContext('2d'), im = x.createImageData(160, 160), d = im.data;
    for (let k = 0; k < d.length; k += 4) { const v = Math.random() * 255 | 0; d[k] = v * .9; d[k + 1] = v * .95; d[k + 2] = v; /* 살짝 푸른 그레인 */ d[k + 3] = 4 + Math.random() * 8; }   // 숫자를 키우면 진해진다
    x.putImageData(im, 0, 0); grain.style.backgroundImage = `url(${c.toDataURL()})`;
  }

  // 한글 명조(몰입 · 경험 · 감각)는 쓰일 때 받아지면 처음 한 번 다른 글꼴로 보이므로 미리 받아 둔다
  if (document.fonts) ['400 100px "KY Ddag"', '400 100px "Nanum Myeongjo"', '300 100px "Noto Serif KR"', '400 100px "KY Sungkok"', '200 100px "Pretendard Variable"', '600 100px "Pretendard Variable"'].forEach(f => document.fonts.load(f, '몰입경험감각변화 나의당신이느낄수있도록 Kim Yewon').catch(() => {}));

  /* ---------- 글자 겹 만들기 ---------- */
  const fill = (box, list, html) => !box ? [] : list.map(c => {
    const p = document.createElement('p'); p.className = 'nm'; p.innerHTML = html;
    p.style.opacity = c.o; if (c.b) p.style.filter = `blur(${c.b}px)`;
    box.appendChild(p); return { el: p, ...c };
  });
  const groups = [
    { list: fill($('.s3 .stack:not(.cmf)', lb), COPIES, NAME), at: 0 },
    { list: fill($('.s2 .stack', lb), GHOSTS, NAME), at: 0 },
    { list: fill($('.s3 .cmf', lb), CMF, 'CMF'), at: .35 },
  ];

  /* ---------- ① 글자 한지 ---------- */
  const pBox = document.createElement('div'); pBox.className = 'parade';
  lb.insertBefore(pBox, $('.sheet', lb));
  const pages = PARADE.map((it, i) => {
    const el = document.createElement('div'); el.className = 'pp';
    const b = document.createElement('b'); b.innerHTML = it.w.replace('|', '<br>'); el.appendChild(b);
    if (it.serif) b.classList.add('serif'); if (it.ko) b.classList.add('ko'); if (it.red) b.classList.add('red'); if (it.thin) b.classList.add('thin'); if (it.name) b.classList.add('serif', 'name');   // 이름 = Instrument Serif
    // 참고 이미지처럼: 모든 단어가 같은 크기로 한가운데에 겹친다
    b.style.setProperty('--fs', P_SIZE); b.style.left = b.style.top = '50%';
    el.style.display = 'none'; pBox.appendChild(el);
    return { el, b, red: !!it.red, dir: i % 2 ? -1 : 1, r: (i % 2 ? 3 : -3) + (Math.random() - .5) * 2 };
  });

  const sheets = $$('.sheet', lb).map((el, i) => ({ el, d: parseFloat(el.dataset.d), ph: i * 2.1 + .7 }));
  const sun = $('.lb-sun', lb), shade = $('.shade', lb), front = $('#home .hp.top') || $('.s3', lb);   // 오프닝이 내려앉을 자리 = 본화면 맨 위 포스터
  const chapters = $('.chapters'), hero = $('.ch1'), root = document.documentElement;

  /* ---------- 커서 ---------- */
  const m = { x: 0, y: 0, tx: 0, ty: 0, px: innerWidth * .6, py: innerHeight * .5, cx: innerWidth * .6, cy: innerHeight * .5 };
  addEventListener('pointermove', e => {
    m.tx = e.clientX / innerWidth * 2 - 1; m.ty = e.clientY / innerHeight * 2 - 1;
    m.px = e.clientX; m.py = e.clientY;
    lb.classList.add('hand');
  }, { passive: true });
  document.addEventListener('pointerleave', () => lb.classList.remove('hand'));

  let frontRot = 0, baseRot = 0; const s3d = parseFloat(front.dataset.d);
  const measure = () => { baseRot = parseFloat(getComputedStyle(front).rotate) || 0; };
  measure(); addEventListener('resize', measure);
  function toSheet(x, y) {   // 앞장 기준 좌표 (기울기를 되돌린다)
    const r = front.getBoundingClientRect(), a = -frontRot * Math.PI / 180;
    const ox = x - (r.left + r.width / 2), oy = y - (r.top + r.height / 2);
    return [ox * Math.cos(a) - oy * Math.sin(a) + front.offsetWidth / 2, ox * Math.sin(a) + oy * Math.cos(a) + front.offsetHeight / 2];
  }

  /* ---------- 첫 화면 ----------
     (누르면 소리가 켜지며) My immersion, → for you to feel 이 둥 · 두웅 소리와 함께 뜨고 → 아래 링이 올라온다.
     스크롤 = 링이 한 칸씩 돌며 딸깍 · 더블클릭(Enter) = 링이 가리키는 색으로 바뀌고 잠시 뒤 Portfolio 가 시작된다.
     문장에 커서를 올리면 잠깐 한국어, 누르면 한국어로 바뀐 채 머문다.
     a = 화면 바탕색, b = 글자색 (링 칸에 칠해진다). 실제 색 · 결은 style.css 맨 아래 html[data-theme] */
  const THEMES = [
    { id: 'light', name: 'Lightbox', a: '#e3ebf3', b: '#151212' },              // 지금 그대로
    { id: 'colony', name: 'Echo', a: '#c9cace', b: '#0b0f18' },               // 하늘색 위 군청 균, 붉은 가장자리
    { id: 'pulse', name: 'Pulse', a: '#ec1408', b: '#22e2f0', dark: 1 },        // 새빨강 위 청록 입자
    { id: 'static', name: 'Static', a: '#f6fafa', b: '#17b8c8' },               // 흰 종이 위 타자 글자 · 청록 얼룩
    { id: 'haze', name: 'Haze', a: '#46e0bd', b: '#2b38ee' },                   // 민트 위 흐릿한 파랑
    { id: 'ripple', name: 'Ripple', a: '#d3e9e3', b: '#0a0f0e' },               // 옅은 민트 위 검정 · 초록 빛
    { id: 'halftone', name: 'Dusk', a: '#130c40', b: '#f3f0a8', dark: 1 },  // 보라 망점 위 옅은 노랑
    { id: 'aura', name: 'Aura', a: '#2a9dd7', b: '#f4ef6a', dark: 1 },          // 파랑 위 노랑 점
  ];
  const STEP = 7.2;   // 링 한 칸의 각도 (deg)
  let themeI = 0, sel = 0, goT = 0;
  const mood = document.createElement('div'); mood.className = 'mood'; mood.id = 'mood';
  mood.innerHTML = `    <p class="md-t"><span class="md-1 tx"><span class="en">My immersion,</span><span class="ko" lang="ko">나의 몰입,</span></span><span class="md-2 tx"><span class="en">for you to feel</span><span class="ko" lang="ko">당신이 느낄 수 있도록</span></span></p>
    <div class="ring" role="listbox" aria-label="Colour"><div class="rg-arc"></div><div class="rg-rot">${THEMES.map((T, i) => `<div class="rg-it" data-i="${i}" style="--i:${i};--a:${T.a};--b:${T.b}"><div><button type="button" class="rg-pill" role="option" aria-label="${T.name}"></button><span class="rg-lab">${T.name}</span></div></div>`).join('')}</div><i class="rg-notch"></i></div>
    <div class="pv" aria-hidden="true"><i class="pv-sun"></i><i class="pv-paper"></i><p class="pv-w"><b class="g">Portfolio</b><b class="serif">Kim Yewon</b></p><i class="pv-tex"></i><p class="pv-name"></p></div>`;
  document.body.insertAdjacentHTML('beforeend', '<button type="button" class="snd-chip" aria-label="Sound on / off" aria-pressed="true"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w1" d="M16 9.5a3.5 3.5 0 0 1 0 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="w2" d="M18.5 7a7 7 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path class="x" d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button>');
  document.body.appendChild(mood);
  let heardLine = false;
  addEventListener('snd:on', () => { if (!heardLine && moodGo() && !started) { heardLine = true; Sound.line(0); } }, { once: true });
  // 소리가 늦게 켜지면 (처음 누른 순간) 놓친 문장 소리를 한 번 들려준다
  const ring = $('.ring', mood), rot = $('.rg-rot', mood), items = $$('.rg-it', mood), pv = $('.pv', mood);
  ring.style.setProperty('--STEP', STEP + 'deg');
  function render() {
    rot.style.rotate = `${-sel * STEP}deg`;
    items.forEach((el, k) => {
      const d = Math.abs(k - sel);
      el.classList.toggle('sel', k === sel); $('.rg-pill', el).setAttribute('aria-selected', k === sel);
      el.style.setProperty('--o', [1, .7, .45, .25, .1][d] ?? 0);   // 멀어질수록 흐리게
    });
    pv.dataset.theme = THEMES[sel].id; $('.pv-name', pv).textContent = THEMES[sel].name;   // 미리보기 = 지금 가리키는 색
  }
  function turn(i, quiet) {   // 링을 i 칸으로 (끝에 닿으면 툭)
    const n = clamp(i, 0, THEMES.length - 1), moved = n !== sel;
    sel = n; render();
    if (!quiet) Sound.tick(moved ? sel : -1);
    if (moved) { clearTimeout(goT); root.classList.add('md-turned'); }   // 다시 굴리면 시작을 미룬다 · 링의 빛은 잦아든다
  }
  function setTheme(i) {
    themeI = i; const T = THEMES[i];
    root.dataset.theme = T.id;
    if (T.dark) root.dataset.dark = ''; else delete root.dataset.dark;
    items.forEach((el, k) => el.classList.toggle('cur', k === i));
    try { localStorage.setItem('kyw-theme', T.id); } catch (e) {}
  }
  { let saved = 'light'; try { saved = localStorage.getItem('kyw-theme') || 'light'; } catch (e) {}
    if (root.classList.contains('intro')) root.dataset.theme = 'plain';   // 첫 화면은 플레인한 흰 바탕 (색은 고른 뒤에)
    else setTheme(Math.max(0, THEMES.findIndex(T => T.id === saved)));    // 바로 들어오면 마지막으로 고른 색
    sel = themeI; render(); }
  let moodAt = Infinity;
  const moodGo = () => root.classList.contains('md-go');
  const skipMood = () => { if (moodGo()) root.classList.add('md-now'); };   // 기다리지 않고 바로 다 보이게
  function beginMood() {   // 문장이 뜨기 시작 (소리와 함께)
    if (moodGo() || started) return;
    root.classList.add('md-go'); moodAt = performance.now();
    // 소리는 브라우저가 허락했을 때만 난다 (한 번도 누르지 않았으면 조용히 지나간다)
    setTimeout(() => { if (Sound.ok()) heardLine = true; Sound.line(0); }, reduce ? 0 : 500);     // My immersion, — 두웅
    setTimeout(() => Sound.line(1), reduce ? 0 : 2000);    // for you to feel — 조금 높게
    setTimeout(() => Sound.ringIn(), reduce ? 0 : 3300);   // 링이 올라오며 톡톡
  }
  function choose() {   // 더블클릭 · Enter: 링이 가리키는 색으로 바꾸고, 잠시 뒤 Portfolio
    if (!moodGo() || started) return;
    skipMood(); setTheme(sel); Sound.choose();
    const it = items[sel]; it.classList.remove('hit'); void it.offsetWidth; it.classList.add('hit'); setTimeout(() => it.classList.remove('hit'), 950);   // 아이콘이 두 번 반짝
    clearTimeout(goT); goT = setTimeout(start, reduce ? 0 : 1700);
  }
  /* ---------- 슬로건 녹이기: 커서가 지나간 자리가 녹아 번지며 안의 한글이 드러나고, 그대로 남는다 ----------
     글줄마다 작은 캔버스에 번진 자국(가운데 짙고 가장자리 흐린 원 + 튄 자국 + 아래로 흘러내린 자국)을 쌓아
     한글엔 그 모양을, 영어엔 뒤집은 모양을 mask 로 씌운다. 누르면 그 줄 전체가 누른 곳부터 녹는다. */
  const MS = 3;   // 마스크 해상도 = 화면 픽셀 / MS
  const MELT_HOLD = 3200, MELT_BACK = 900;   // 녹은 자국이 머무는 시간 · 다시 영어로 아무는 시간 (ms)
  const melts = $$('.md-t .tx', mood).map(el => ({ el, c: document.createElement('canvas'), ci: document.createElement('canvas'), blobs: [], last: null, live: false }));
  function meltAdd(m, x, y, r, delay = 0) {   // x, y, r = 글줄 안 px
    const t = performance.now() + delay;
    m.blobs.push({ x, y, r, t, k: 1 });
    for (let j = 0; j < 4; j++) {   // 둘레로 튄 자국
      const a = Math.random() * 6.283, d = r * (.55 + Math.random() * .6);
      m.blobs.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d * .7, r: r * (.16 + Math.random() * .26), t: t + 80 + Math.random() * 260, k: .9 });
    }
    if (Math.random() < .45) m.blobs.push({ x: x + (Math.random() - .5) * r * .8, y: y + r * .2, r: r * (.16 + Math.random() * .1), t: t + 150, k: 1, drip: r * (.5 + Math.random() * 1.1) });   // 흘러내린 자국
    if (!m.live) { m.live = true; requestAnimationFrame(() => meltDraw(m)); }
  }
  function blob(g, x, y, r, k) {
    if (r <= 0) return;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(0,0,0,${k})`); gr.addColorStop(.5, `rgba(0,0,0,${k * .85})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 6.283); g.fill();
  }
  function meltDraw(m) {
    const W = m.el.offsetWidth, H = m.el.offsetHeight, cw = Math.max(1, Math.ceil(W / MS)), ch = Math.max(1, Math.ceil(H / MS));
    if (m.c.width !== cw || m.c.height !== ch) { m.c.width = m.ci.width = cw; m.c.height = m.ci.height = ch; }
    const g = m.c.getContext('2d'), now = performance.now(); let busy = false;
    g.clearRect(0, 0, cw, ch);
    m.blobs = m.blobs.filter(b => now - b.t < MELT_HOLD + MELT_BACK);   // 다 아문 자국은 버린다
    for (const b of m.blobs) {
      busy = true;
      const p = clamp((now - b.t) / 1000, 0, 1); if (p <= 0) continue;
      const back = clamp((now - b.t - MELT_HOLD) / MELT_BACK, 0, 1), kb = b.k * (1 - back * back * (3 - 2 * back));   // 머문 뒤 흐려지며 아문다
      const e = 1 - Math.pow(1 - p, 3), r = b.r * (.3 + .7 * e) * (1 - .35 * back) / MS, x = b.x / MS, y = b.y / MS;
      if (b.drip) { const y1 = (b.y + b.drip * e) / MS; for (let s2 = 0; s2 <= 7; s2++) blob(g, x, y + (y1 - y) * s2 / 7, r * (1 - s2 / 11), kb); }   // 천천히 흘러내린다
      else blob(g, x, y, r, kb);
    }
    const gi = m.ci.getContext('2d');
    gi.globalCompositeOperation = 'source-over'; gi.clearRect(0, 0, cw, ch); gi.fillStyle = '#000'; gi.fillRect(0, 0, cw, ch);
    gi.globalCompositeOperation = 'destination-out'; gi.drawImage(m.c, 0, 0);
    m.el.style.setProperty('--m', `url(${m.c.toDataURL()})`);
    m.el.style.setProperty('--mi', `url(${m.ci.toDataURL()})`);
    if (busy) requestAnimationFrame(() => meltDraw(m)); else m.live = false;
  }
  melts.forEach(m => {
    m.el.addEventListener('pointermove', e => {
      if (!moodGo()) return;
      const rc = m.el.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top, r = rc.height * .42;
      if (m.last && Math.hypot(x - m.last[0], y - m.last[1]) < r * .38) return;
      m.last = [x, y]; meltAdd(m, x, y, r);
      const now = performance.now(); if (now - (m.dropAt || 0) > 420) { m.dropAt = now; Sound.melt(); }   // 녹을 때: 낮고 무거운 소리
    });
    m.el.addEventListener('pointerleave', () => { m.last = null; });
    m.el.addEventListener('click', e => {   // 누르면: 누른 곳부터 그 줄 전체가 녹아 한글이 된다
      const rc = m.el.getBoundingClientRect(), x0 = e.clientX - rc.left, r = rc.height * .5;
      for (let x = r * .3; x < rc.width; x += r * .55) for (const y of [rc.height * .3, rc.height * .7]) meltAdd(m, x + (Math.random() - .5) * r * .3, y, r * (.8 + Math.random() * .3), Math.abs(x - x0) * 1.1);
    });
  });

  /* ---------- 시간 · Enter ---------- */
  const ease = t => 1 - Math.pow(1 - clamp(t, 0, 1), 4);
  let t0 = performance.now();
  let mg = root.classList.contains('intro') ? 1 : 0, mgT = 0;   // mg 1 = 세 장이 완전히 겹침
  if (!mg) FLY_AT = -100;                                        // 오프닝 없이 바로 본화면
  if (reduce) t0 -= P_END * 1000;
  // 첫 화면(색 고르기)에서 기다린다. 누르면(Enter · 스페이스) 그때부터 Portfolio → 단어들이 소리와 함께 이어진다
  //       (브라우저는 한 번 누르기 전엔 소리를 막기 때문)
  let started = !mg;
  const COVER_T = STARTS[0] + APPEAR + .01;   // 표지에서 멈춰 있는 때
  const ENTER_DELAY = 1.6;   // 이름이 뜬 뒤 Enter 가 나오기까지 (s)
  const ready = () => setTimeout(() => root.classList.add('op-ready'), reduce ? 0 : (P_END + ENTER_DELAY) * 1000);
  const start = () => {
    if (started) return;
    started = true; t0 = performance.now() - (reduce ? P_END * 1000 : 0);   // 여기서부터 Portfolio 가 뜬다 (첫 단어 소리는 frame 이 낸다)
    Sound.wake(); Sound.play('start-chime');
    root.classList.remove('gate'); ready();
  };
  if (started) ready(); else root.classList.add('gate');
  if (mg) {
    scrollTo(0, 0);
    if (window.Site.lenis) window.Site.lenis.stop();
    const go = () => {
      if (!started || !root.classList.contains('intro')) return;
      const now = performance.now();
      // 오프닝 화면 전체가 그대로 작아지며 앞장 종이 자리로 내려앉는다 → 그 위에 본화면 종이들이 이어진다
      const cs = getComputedStyle(front), tr = (cs.translate || '0px 0px').split(' ').map(parseFloat);
      const W = innerWidth, H = innerHeight, k = front.offsetWidth / W;   // 글자가 종이 폭 안에 다 들어오게
      shrink = { at: (now - t0) / 1000, k, tx: tr[0] || 0, ty: tr[1] || 0, rot: parseFloat(cs.rotate) || 0, iy: (H - front.offsetHeight / k) / 2 };
      FLY_AT = shrink.at + SHRINK * .82;
      pBox.classList.add('paper');
      root.classList.remove('intro'); mgT = now;
      // 본화면은 겹친 종이만: 스크롤 없이 머문다 (Lenis 는 멈춘 채)
      $('#opgo').blur();
      Sound.enter(); root.classList.add('entered');
      dispatchEvent(new Event('site:enter'));
    };
    $('#opgo').addEventListener('click', go);
    addEventListener('keydown', e => {
      if (!started) {   // 첫 화면: 아무 키 = 시작(소리), 화살표 = 링 돌리기, Enter · 스페이스 = 그 색으로
        e.preventDefault();
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { skipMood(); turn(sel + d); return; }
        if ((e.key === 'Enter' || e.key === ' ' || e.code === 'Space') && !(e.target.closest && e.target.closest('.snd-chip'))) choose();
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ' || e.code === 'Space') && root.classList.contains('intro')) { e.preventDefault(); go(); }   // Enter 또는 스페이스
    });
    addEventListener('pointerdown', e => {
      if (started) return;
      const it = e.target.closest('.rg-it');
      if (it) { skipMood(); turn(+it.dataset.i); }   // 링의 칸 = 그 칸으로 돌리기
    });
    addEventListener('dblclick', e => { if (!started && !e.target.closest('.snd-chip')) { e.preventDefault(); choose(); } });
    items.forEach(el => $('.rg-pill', el).addEventListener('pointerenter', () => { if (moodGo() && !started) Sound.play('hover-tick', { volume: .15 }); }));
    // 스크롤 = 링이 한 칸씩 돈다
    let wAcc = 0, wLock = 0;
    addEventListener('wheel', e => {
      if (started) return;
      e.preventDefault();
      if (!moodGo()) return;
      skipMood();
      const now = performance.now(); if (now < wLock) { wAcc = 0; return; }
      wAcc += e.deltaY + e.deltaX;
      if (Math.abs(wAcc) > 24) { turn(sel + Math.sign(wAcc)); wAcc = 0; wLock = now + 170; }
    }, { passive: false });
    let tx0 = null, ty0 = null;   // 터치: 쓸면 돈다
    addEventListener('touchstart', e => { if (!started) { tx0 = e.touches[0].clientX; ty0 = e.touches[0].clientY; } }, { passive: true });
    addEventListener('touchend', e => {
      if (started || tx0 == null || !moodGo()) return;
      const dx = tx0 - e.changedTouches[0].clientX, dy = ty0 - e.changedTouches[0].clientY, d = Math.abs(dx) > Math.abs(dy) ? dx : dy; tx0 = ty0 = null;
      if (Math.abs(d) > 30) { skipMood(); turn(sel + Math.sign(d) * Math.max(1, Math.round(Math.abs(d) / 90))); }
    }, { passive: true });
  }
  let lastOp = -1, lastTop = -1, shrink = null, peekV = 0;
  const SHRINK = 1.4;   // Enter 뒤 오프닝이 종이 크기로 작아지는 시간 (s)

  /* ---------- 소리: 단어가 찍히는 박자마다 (WebAudio 로 직접 만든다) ----------
     단어마다 낮은 북 소리 둥 (빨강 단어는 조금 더 낮고 길게), 이름이 나올 때와 Enter 때 길게 두웅-.
     브라우저는 사용자가 한 번 누르기 전에는 소리를 막으므로, 막혀 있으면 아무 데나 누르는 순간부터 난다. */
  const Sound = (() => {
    const AC = window.AudioContext || window.webkitAudioContext;
    let ac = null, out = null, noise = null, verb = null, master = null;
    const VOL = .55;
    let muted = false; try { muted = localStorage.getItem('kyw-sound') === 'off'; } catch (e) {}
    /* ---------- 효과음 파일 (sounds/) — 못 불러오면 아래 합성 소리로 ---------- */
    const FILES = ['hover-tick', 'click-select', 'theme-swish', 'start-chime', 'swatch-pop', 'page-whoosh', 'ink-drop', 'word-note-1-c', 'word-note-2-d', 'word-note-3-e', 'word-note-4-g', 'word-note-5-a'];
    const NOTES = FILES.filter(n => n.startsWith('word-note'));
    const buf = {}, lastAt = {}; let loading = null, noteI = 0;
    function load() {
      if (loading || !ac) return loading;
      loading = Promise.all(FILES.map(async n => {
        try {
          let ab;
          const emb = window.SOUND_DATA && window.SOUND_DATA[n];
          if (emb) { const bin = atob(emb), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); ab = u.buffer; }
          else { const r = await fetch('sounds/' + n + '.mp3'); if (!r.ok) throw 0; ab = await r.arrayBuffer(); }
          buf[n] = await new Promise((res, rej) => { const p = ac.decodeAudioData(ab, res, rej); if (p && p.then) p.then(res, rej); });
        } catch (e) { /* 이 소리는 합성으로 */ }
      }));
      return loading;
    }
    // play(name, {volume, rate}) — 파일 소리를 냈으면 true (같은 소리는 80ms 안에 다시 울리지 않는다), 파일이 없으면 false
    function play(name, { volume = .3, rate = 1 } = {}) {
      const b = buf[name]; if (!b) return false;
      if (!ok() || reduce) return true;
      const now = performance.now(); if (now - (lastAt[name] || 0) < 80) return true; lastAt[name] = now;
      const src = ac.createBufferSource(), g = ac.createGain(); src.buffer = b; src.playbackRate.value = rate; g.gain.value = volume;
      src.connect(g); g.connect(master); src.start(); (window.__sndPlayed = window.__sndPlayed || []).push(name); return true;
    }
    function setMuted(m) {
      muted = m; try { localStorage.setItem('kyw-sound', m ? 'off' : 'on'); } catch (e) {}
      if (master) master.gain.setTargetAtTime(m ? 0 : 1, ac.currentTime, .03);
      root.classList.toggle('snd-mute', m);
      const b = document.querySelector('.snd-chip'); if (b) b.setAttribute('aria-pressed', String(!m));
    }
    function init() {
      if (ac || !AC) return ac;
      ac = new AC(); out = ac.createGain(); out.gain.value = VOL;
      master = ac.createGain(); master.gain.value = muted ? 0 : 1; master.connect(ac.destination);   // 켜기/끄기
      const comp = ac.createDynamicsCompressor(); out.connect(comp); comp.connect(master);
      // 울림(잔향): 길게 사라지는 소음으로 만든 공간 — 두웅- 의 여운이 오래 남는다
      const len = ac.sampleRate * 7, ir = ac.createBuffer(2, len, ac.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
      verb = ac.createConvolver(); verb.buffer = ir;
      const wet = ac.createGain(); wet.gain.value = .55; verb.connect(wet); wet.connect(comp);
      noise = ac.createBuffer(1, ac.sampleRate * .3, ac.sampleRate);
      const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2);
      load();   // 파일 소리를 미리 풀어 둔다 (멈춘 상태에서도 풀 수 있다)
      return ac;
    }
    const ok = () => ac && ac.state === 'running' && !muted;
    const wake = () => { init(); load(); setTimeout(flag, 60); return ac && ac.state === 'suspended' ? ac.resume().catch(() => {}) : Promise.resolve(); };
    const flag = () => root.classList.toggle('snd-off', !(ac && ac.state === 'running'));   // 브라우저가 막고 있음
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, wake, { passive: true }));
    try { init(); if (ac) ac.onstatechange = () => { flag(); if (ok()) dispatchEvent(new Event('snd:on')); }; ac && ac.resume && ac.resume().then(flag, flag); } catch (e) {}
    setTimeout(flag, 300);
    // 둥: 낮은 북 소리 (높은 음에서 낮게 떨어지는 사인파 + 아주 짧은 두드림)
    function drum(t, f0, f1, v, dur, drop) {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine';
      o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + drop);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05);
      const s = ac.createBufferSource(); s.buffer = noise;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
      const ng = ac.createGain(); ng.gain.setValueAtTime(v * .25, t); ng.gain.exponentialRampToValueAtTime(.0001, t + .05);
      s.connect(lp); lp.connect(ng); ng.connect(out); s.start(t); s.stop(t + .08);
    }
    // 두웅-: 길게 울리는 낮은 북 + 그 아래 깔리는 저음, 옥타브 위 배음
    function boom(t, base, tail = 4) {   // tail = 여운 길이 배율 (클수록 오래 남는다)
      drum(t, base * 2.2, base, .9, 3.6 * tail / 4, .35);
      const bus = ac.createGain(); bus.connect(out); bus.connect(verb);   // 마른 소리 + 울림
      const sub = ac.createOscillator(), sg = ac.createGain(); sub.type = 'sine'; sub.frequency.value = base / 2;
      sg.gain.setValueAtTime(.0001, t); sg.gain.exponentialRampToValueAtTime(.45, t + .08); sg.gain.exponentialRampToValueAtTime(.0001, t + tail);
      sub.connect(sg); sg.connect(bus); sub.start(t); sub.stop(t + tail + .1);
      const h = ac.createOscillator(), hg = ac.createGain(); h.type = 'triangle'; h.frequency.value = base * 2;
      hg.gain.setValueAtTime(.0001, t); hg.gain.exponentialRampToValueAtTime(.07, t + .05); hg.gain.exponentialRampToValueAtTime(.0001, t + tail * .7);
      h.connect(hg); hg.connect(bus); h.start(t); h.stop(t + tail * .7 + .1);
      const hit = ac.createOscillator(), hitg = ac.createGain(); hit.type = 'sine';   // 울림으로 보내는 북 몸통
      hit.frequency.setValueAtTime(base * 2.2, t); hit.frequency.exponentialRampToValueAtTime(base, t + .35);
      hitg.gain.setValueAtTime(.0001, t); hitg.gain.exponentialRampToValueAtTime(.5, t + .01); hitg.gain.exponentialRampToValueAtTime(.0001, t + 1.2);
      hit.connect(hitg); hitg.connect(verb); hit.start(t); hit.stop(t + 1.3);
    }
    window.__snd = () => ac ? ac.state : 'none';   // 확인용
    window.__sndFiles = () => Object.keys(buf).length;
    root.classList.toggle('snd-mute', muted);
    return {
      wake, play, setMuted, muted: () => muted,
      word(i, it, last) {   // 단어마다 word-note 1~5 를 돌아가며 (파일이 없으면 둥, 이름에서 두웅-)
        if (play(NOTES[noteI % NOTES.length], { volume: last ? .4 : .3, rate: last ? .5 : 1 })) { noteI++; return; }
        if (!ok() || reduce) return;
        const t = ac.currentTime + .005;
        if (last) return boom(t, 55, 8);   // 이름: 여운이 아주 길게
        drum(t, it.red ? 120 : 160, it.red ? 50 : 62, it.red ? .75 : .6, it.red ? .4 : .26, .09);
      },
      enter() { if (play('page-whoosh', { volume: .25 })) return; if (ok() && !reduce) boom(ac.currentTime + .005, 49); },   // Enter: 종이가 휙 (없으면 두웅-)
      ok,
      // 첫 화면 문장: My immersion, = 낮은 두웅 · for you to feel = 조금 높게
      line(k) { if (ok() && !reduce) boom(ac.currentTime + .005, k ? 66 : 52, k ? 4 : 3); },
      // 링이 한 칸 돌 때: 짧은 딸깍 (칸마다 음이 조금씩 오른다 · -1 = 끝에 닿아 툭)
      tick(i) {   // 링이 한 칸 돌 때: 둥 (끝에 닿으면 더 낮게 툭)
        if (!ok() || reduce) return;
        const t = ac.currentTime + .004;
        if (i < 0) drum(t, 90, 42, .55, .32, .1);
        else drum(t, 128 - i * 4, 54, .62, .34, .09);
      },
      // 슬로건이 녹을 때: 낮게 가라앉는 묵직한 울림 (먹이 번지듯 부드럽게 부풀었다 사라진다)
      melt() {
        if (!ok() || reduce) return;
        const t = ac.currentTime + .005, f = 58 + Math.random() * 10;
        const bus = ac.createGain(); bus.gain.value = 1; bus.connect(out);
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine';
        o.frequency.setValueAtTime(f * 1.15, t); o.frequency.exponentialRampToValueAtTime(f, t + .3);
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.32, t + .09); g.gain.exponentialRampToValueAtTime(.0001, t + .9);
        o.connect(g); g.connect(bus); o.start(t); o.stop(t + 1);
      },
      dung(i = 0) { if (!ok() || reduce) return; drum(ac.currentTime + .004, 104 - (i % 4) * 7, 48, .5, .34, .09); },   // 카드: 낮은 둥
      ringIn() { for (let j = 0; j < 3; j++) setTimeout(() => this.tick(j * 2), j * 140); },   // 링이 올라올 때 둥둥둥   // 링이 올라올 때 딸깍딸깍
      // 색을 고를 때: 맑은 종소리 + 낮은 둥
      choose() {
        if (play('click-select')) return;
        if (!ok() || reduce) return;
        const t = ac.currentTime + .005, bus = ac.createGain(); bus.connect(out); bus.connect(verb);
        [523, 784, 1047].forEach((f, j) => {
          const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f;
          g.gain.setValueAtTime(.0001, t + j * .06); g.gain.exponentialRampToValueAtTime(.16 / (j + 1), t + j * .06 + .01); g.gain.exponentialRampToValueAtTime(.0001, t + j * .06 + 1.8);
          o.connect(g); g.connect(bus); o.start(t + j * .06); o.stop(t + j * .06 + 1.9);
        });
        drum(t, 150, 60, .5, .3, .08);
      },
    };
  })();
  window.Site.parade = PARADE; window.Site.sound = Sound;
  // 소리 켜기/끄기 (구석 버튼) — 브라우저가 막고 있을 땐 누르면 켜지기만 한다
  { const chip = $('.snd-chip'); chip.setAttribute('aria-pressed', String(!Sound.muted()));
    chip.addEventListener('click', e => { e.stopPropagation(); if (root.classList.contains('snd-off')) { Sound.wake(); if (Sound.muted()) Sound.setMuted(false); return; } Sound.setMuted(!Sound.muted()); if (!Sound.muted()) Sound.play('hover-tick', { volume: .2 }); }); }   // words.js (단어 읽기) 와 함께 쓴다
  if (mg) setTimeout(beginMood, 250);   // 첫 화면: 누르지 않아도 바로 문장이 뜬다
  function frame(now) {
    requestAnimationFrame(frame);
    const H = hero.offsetHeight || innerHeight;
    const p = (scrollY - chapters.offsetTop) / H;
    const out = reduce ? (p > (OUT[0] + OUT[1]) / 2 ? 1 : 0) : sstep(OUT[0], OUT[1], p);
    const op = Math.round((1 - out) * 1000) / 1000;
    if (op !== lastOp) {
      lastOp = op;
      lb.style.opacity = op; grain.style.opacity = op;
      lb.classList.toggle('gone', out > .995);
      root.classList.toggle('lit', p < .56);
    }
    if (out > .995) return;

    if (window.__seekT != null) { started = true; root.classList.remove('gate'); t0 = now - window.__seekT * 1000; }   // 확인용: 특정 순간에 멈춰 보기
    if (!started) t0 = now;   // 색을 고르는 동안엔 시간이 멈춘다 (Portfolio 는 고른 뒤에 뜬다)
    const t = (now - t0) / 1000;
    if (mgT) { mg = reduce ? 0 : 1 - ease((now - mgT) / 1900); if (!mg) mgT = 0; }
    const free = 1 - mg;
    peekV += ((lb.classList.contains('peek') ? 1 : 0) - peekV) * .1;
    m.x += (m.tx - m.x) * .06; m.y += (m.ty - m.y) * .06;
    m.cx += (m.px - m.cx) * .12; m.cy += (m.py - m.cy) * .12;

    // ① 글자 한지: 한 장씩 비스듬히 밀려 와 앞을 덮는다
    const pOut = clamp((t - FLY_AT - 2 * FLY_GAP) / .45, 0, 1);   // 작아진 뒤 앞장 종이로 바뀌며 걷힌다
    if (pOut < 1) {
      pBox.style.opacity = 1 - pOut;
      if (shrink) {
        const a = clamp((t - shrink.at) / SHRINK, 0, 1), e = a < .5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2;
        pBox.style.transform = `translate(${(shrink.tx * e).toFixed(1)}px,${(shrink.ty * e).toFixed(1)}px) rotate(${(shrink.rot * e).toFixed(3)}deg) scale(${(1 - (1 - shrink.k) * e).toFixed(4)})`;
        pBox.style.top = pBox.style.bottom = (shrink.iy * e).toFixed(1) + 'px';   // 위아래가 늘거나 줄어 종이 비율이 된다
      }
      pBox.classList.toggle('hold', t > P_END);
      let top = -1; while (top < PARADE.length - 1 && t >= STARTS[top + 1]) top++;   // 지금 맨 앞 장 (마지막 장에서 멈춘다)
      if (top !== lastTop && top >= 0 && !root.classList.contains('entered')) { lastTop = top; Sound.word(top, PARADE[top], top === PARADE.length - 1); }
      pages.forEach((g, i) => {
        const lt = t - STARTS[i], last = i === PARADE.length - 1, inT = last ? LAST_IN : APPEAR;
        const show = lt > 0 && i > top - P_KEEP;
        if (g.el.style.display !== (show ? '' : 'none')) g.el.style.display = show ? '' : 'none';
        if (!show) return;
        // 스며 나타난다: 흐리고 살짝 큰 상태에서 또렷하게 (딱 끊기지 않게)
        const a = clamp(lt / inT, 0, 1), e = a * a * (3 - 2 * a);
        const gone = (top - i > P_KEEP - 2 && STARTS[i + P_KEEP - 1] !== undefined) ? clamp((t - STARTS[i + P_KEEP - 1]) / .4, 0, 1) : 0;
        g.el.style.opacity = (e * (1 - gone)).toFixed(3);
        g.b.style.filter = e < 1 ? `blur(${((1 - e) * (last ? 14 : 8)).toFixed(1)}px)` : '';
        g.b.style.transform = `translate(-50%,-52%) scale(${(1 + (1 - e) * (last ? .05 : .025)).toFixed(4)})`;
        // 검게 찍혔다가, 다음 단어가 덮이며 천천히 종이에 스며 회색이 된다
        let ink = STARTS[i + 1] === undefined ? .92 : .92 - .6 * clamp((t - STARTS[i + 1] - P_DUR * .3) / .6, 0, 1);   // 다음 단어가 덮을 때부터
        const hold = clamp((t - P_END + .4) / .8, 0, 1);   // 멈추면 글자가 또렷해진다
        if (hold > 0) { const tgt = g.red ? 0 : HOLD_INK[top - i] ?? 0; ink += (tgt - ink) * hold * hold * (3 - 2 * hold); }   // 멈추면 이름 뒤의 빨강 단어는 걷힌다
        g.b.style.opacity = ink.toFixed(3);
      });
    } else if (pBox.style.display !== 'none') pBox.style.display = 'none';

    // ② 오프닝 글자 종이 세 장
    sheets.forEach((s, i) => {
      const k = reduce ? 1 : clamp((t - FLY_AT - i * FLY_GAP) / FLY_DUR, 0, 1), e = 1 - Math.pow(1 - k, 4), F = FLY[i], back = 1 - e;
      const sw = reduce ? 0 : SWAY;
      const d = s.d * free + .6 * mg, ph = s.ph * free + .7 * mg;   // 겹쳐 있는 동안은 한 몸으로 움직인다
      const dx = m.x * PARALLAX * d + Math.sin(t * .5 + ph) * 4 * sw + back * F.x * innerWidth - out * (40 + 120 * s.d) * (i - 1);
      const dy = m.y * PARALLAX * .7 * d + Math.cos(t * .42 + ph) * 5 * sw + back * F.y * innerHeight - out * innerHeight * .25 * s.d;
      const pk = peekV * (i - 1);   // 종이 위에 올리면 세 장이 살짝 벌어진다
      const dr = pk * 2.2 + m.x * 1.4 * d * (PARALLAX ? 1 : 0) + Math.sin(t * .33 + ph) * .5 * sw + back * F.r;
      s.el.style.transform = `translate3d(${(dx + pk * 26).toFixed(2)}px,${(dy - pk * 10).toFixed(2)}px,0) rotate(${dr.toFixed(3)}deg)`;
      s.el.style.visibility = k > 0 ? 'visible' : 'hidden';
      s.el.style.opacity = reduce ? 1 : e.toFixed(3);
    });
    // 이름 · CMF 겹: 앞장이 닿은 뒤 사방에서 모여 한 겹이 되고, 커서가 멀어질수록 다시 벌어진다
    const spread = reduce ? 0 : FOLLOW, gAt = FLY_AT + 2 * FLY_GAP + FLY_DUR * .45;
    groups.forEach(G => G.list.forEach((c, j) => {
      const kc = reduce ? 1 : clamp((t - gAt - G.at * .5 - j * .05) / GATHER, 0, 1), fly = Math.pow(1 - kc, 3);
      const fx = 0, fy = 0;
      c.el.style.opacity = (c.o * kc).toFixed(3);   // 제자리에서 한 겹씩 짙어진다
      const bx = fx + (c.x + m.x * 14 * c.k * spread + Math.sin(t * .6 + c.k * 3) * 1.5 * Math.abs(c.k) * spread) * free;
      const by = fy + (c.y + m.y * 10 * c.k * spread) * free;
      c.el.style.transform = `translate3d(${bx.toFixed(2)}px,${by.toFixed(2)}px,0) scale(${(1 + (c.s - 1) * free ).toFixed(4)})`;
    }));
    if (FOLLOW) sun.style.transform = `translate3d(${(m.x * innerWidth * .12 * FOLLOW).toFixed(1)}px,${(m.y * innerHeight * .1 * FOLLOW).toFixed(1)}px,0)`;
    if (shade && lb.classList.contains('hand')) {
      if (mgT || mg) measure();
      frontRot = baseRot + m.x * 1.4 * (s3d * free + .6 * mg) * (PARALLAX ? 1 : 0);
      const [sx, sy] = toSheet(m.cx, m.cy);
      shade.style.transform = `translate3d(${sx.toFixed(1)}px,${sy.toFixed(1)}px,0) rotate(${(-20 + m.x * 10).toFixed(1)}deg)`;
    }
  }
  requestAnimationFrame(frame);
})();
