/* 본화면: 포스터 세 장 (나 · CMF · WEB) 과 빈 종이 더미가 겹쳐 있다. 장마다 표지 레이아웃이 다르고, 글꼴은 오프닝 단어 그대로
   (Inter Tight · Instrument Serif · Pretendard · 키워드는 Noto Serif KR 흰 글자에 검은 외곽선).
   겹친 종이를 누르면 네 장이 펼쳐지고 → 한 장을 누르면 화면에 꽉 차고 → 내리면 그 작업의 이야기가 한 단어씩 쌓인다:
   처음엔 아주 크게, 단어가 늘수록 작아지며 화면을 꽉 채우는 양쪽 맞춤 글이 되고, 단어 사이에 사진이 끼어들다가 마지막엔 사진이 배경이 된다. */
(() => {
  const { reduce, $, $$, clamp } = window.Site;
  const root = document.documentElement;
  /* 버튼 글자: 평소엔 영어, 커서를 올리면 한국어 (같은 칸에 겹쳐 두어 폭이 흔들리지 않음) */
  const sw = (en, ko) => `<span class="sw"><span class="en">${en}</span><span class="ko" lang="ko" aria-hidden="true">${ko}</span></span>`;

  /* ═════════ 내용 (여기만 고치면 된다) ═════════
     cover: 표지에 놓이는 글 (레이아웃은 style.css 의 .hp-<id>)
     story: 꽉 찬 뒤 내리면 쌓이는 이야기. 문자열은 띄어쓰기 단위로 한 단어씩,
            { k: '몰입' } = 키워드 (명조 · 외곽선), { s: 'morph lab.' } = 이름 글꼴 (Instrument Serif), { img: '그림', alt } = 단어 사이 사진
     bg: 이야기가 끝나면 배경이 되는 사진 · links: 끝에 나오는 링크 */
  const POSTERS = [
    { id: 'cmf', label: 'CMF',
      cover: { a: ['Kelp', 'CMF'], b: '물성', c: '다시마의 색과 표면 변화로 식물의 상태를 알려주는 화분 커버', d: 'Color, material, finish. Kelp and glycerin — no screen, no sensor. A natural material that tells the state of another.', e: ['Material', 'Team of 5', '2026'] },
      story: ['Nature', 'reads', 'nature.', { img: 'assets/kelp.jpg', alt: '다시마로 만든 화분 커버' }, '다시마로', '만든', '화분', '커버는', '색과', '표면이', '변하며', '식물의', '상태를', '말해', '줍니다.', '화면도', '센서도', '없이,', '글리세린으로', '가죽처럼', '만든', { k: '물성' }, '이', 'Interaction', '이', '됩니다.', 'KELP', 'CMF', '—', 'Team', 'of', '5.'],
      bg: ['assets/kelp.jpg', '다시마 화분 커버'], links: [['View project →', '작업 자세히 보기 →', 'project.html?p=kelp-cmf']] },
    { id: 'web', label: 'WEB',
      cover: { a: ['morph', 'lab.'], b: ['Frost', 'Microbe', 'Moss', 'Slime', 'Bubble', 'Desert', 'Corrode'], c: '일곱 가지 자연현상을 그래픽 규칙으로 옮긴 웹 실험실', d: 'A web lab for natural phenomena. Change the conditions — temperature, humidity, light, air — and watch an image freeze, grow and corrode.', e: ['Web', 'Tool', '2026'] },
      story: [{ s: 'morph lab.' }, '은', '사진', '한', '장', { img: 'assets/morph-normal.jpg', alt: 'morph lab 화면' }, '위에서', '온도,', '습도,', '빛,', '공기를', '바꾸면', '이미지가', 'Frost', { img: 'assets/frost.jpg', alt: '결빙 모드' }, '얼고,', 'Moss', { img: 'assets/moss.jpg', alt: '이끼 모드' }, '자라고,', 'Corrode', { img: 'assets/corrode.jpg', alt: '부식 모드' }, '부식되는', '일곱', '가지', '현상의', 'Web', 'Lab', '입니다.', '코드는', 'Claude', 'Code', '와', 'ChatGPT', '의', '도움으로', '짜고,', '사진', '속', '대상은', '브라우저', '안의', 'AI', '가', '오려', '냅니다.'],
      bg: ['assets/morph-lab.jpg', 'morph lab Lab 모드 화면'], links: [['Open morph lab. ↗', 'morph lab. 열어 보기 ↗', 'https://rosa090903-maker.github.io/morph-lab/'], ['View project →', '작업 자세히 보기 →', 'project.html?p=morph-lab']] },
    { id: 'site', lay: 'cmf', label: 'This site',
      cover: { a: ['This', 'Site'], b: '감각', t: 'Light · Sound · AI', c: '빛 비친 종이 위로 단어가 쌓이고, 테마를 고르면 화면의 결이 바뀌는 이 포트폴리오 웹', d: 'This portfolio itself. Paper on a lightbox, a parade of 25 words, seven themes, melting type and sound — directed by me, coded in conversation with Claude Code.', e: ['Web', 'Solo', '2026'] },
      story: ['이', '포트폴리오도', '하나의', '작업입니다.', { img: 'assets/site-intro.png', alt: '첫 화면 — My immersion, for you to feel 과 테마 링' }, '빛', '비친', '종이', '위로', '스물다섯', '개의', '단어가', '쌓이고,', '일곱', '가지', '테마가', '화면의', '결을', '바꿉니다.', { img: 'assets/site-echo.png', alt: 'Echo 테마의 이름 화면' }, '슬로건은', '커서에', '녹아', '한글이', '드러나고,', '고를', '때마다', '낮은', '소리가', '울립니다.', { img: 'assets/site-melt.png', alt: '녹아서 드러난 한글 슬로건' }, '레퍼런스를', '모으고', '무엇을', '바꿀지', '정하는', '것은', '나,', '그', '말을', '코드로', '옮긴', '것은', 'AI', '—', 'Claude', 'Code', '와', '대화하며', '수십', '번', { k: '실험' }, '했습니다.'],
      bg: ['assets/site-posters.png', '펼친 포스터 화면'], links: [['Open this site ↗', '사이트 열기 ↗', 'https://rosa090903-maker.github.io/portfolio-v2/'], ['View project →', '작업 자세히 보기 →', 'project.html?p=portfolio-v2']] },
    { id: 'fanning', lay: 'web', label: 'FANNING',
      cover: { a: ['FANNING'], b: ['Orb', 'Fan', 'House', 'Lead', 'Steerer', 'Rule'], c: '2056년 우주 올림픽 — 바람으로 공을 옮기는 무중력 스포츠와 그 도구', d: 'A sport for zero gravity. Throw the orb, steer it only with wind, and set it in the house. Orb and fan modelled in Rhino, rendered in KeyShot.', e: ['Product', 'Team of 3', '2026'] },
      story: ['위도', '아래도', '없는', '곳에서,', '공은', '떨어지지', '않습니다.', { img: 'assets/fanning/orb-red.jpg', alt: '빨강으로 빛나는 오브' }, '두', '팀이', '동시에', '던진', { s: 'Orb' }, '를', '손이', '아닌', '바람으로', '움직여', '하우스에', '놓는', '경기,', { k: '패닝' }, '.', { img: 'assets/fanning/fan-dark.jpg', alt: '어둠 속의 팬' }, 'Ø', '300', 'mm,', '10', 'g', '의', '오브와', '1,340', 'mm', '의', '팬을', 'Rhino', '로', '빚고', 'KeyShot', '으로', '비췄습니다.'],
      bg: ['assets/fanning/orb-blue.jpg', '파랑으로 빛나는 오브'], links: [['View project →', '작업 자세히 보기 →', 'project.html?p=fanning']] },
    { id: 'ongi', lay: 'cmf', label: 'Ongijongi',
      cover: { a: ['Ongi', 'jongi'], b: '옹기종기', t: 'Product Design IV', c: '구전동화 속 기쁨을 가구로 재해석하다 — 크고 작은 사람들이 정답게 모이는 세 가지 시리즈', d: 'Furniture from Korean folk tales. A jar to hide in, a gourd to ride together, a bench that brings two children closer.', e: ['Furniture', 'Team of 3', '2026'] },
      story: ['두꺼비가', '막아', '준', '독,', { img: 'assets/ppt/ongi-08.jpg', alt: '독 세 개가 모인 의자' }, '함께', '타는', '박,', { img: 'assets/ppt/ongi-11.jpg', alt: '둘로 갈라진 박 흔들의자' }, '서로를', '향해', '놓인', '다리.', { img: 'assets/ppt/ongi-14.jpg', alt: '두 아이가 가까워지는 벤치' }, '그', '안에', '크고', '작은', '사람들이', { k: '옹기종기' }, '모여', '이야기', '속', '인물이', '됩니다.'],
      bg: ['assets/ppt/ongi-01.jpg', '옹기종기 — 아이들이 박 흔들의자를 타는 모습'], links: [['View project →', '작업 자세히 보기 →', 'project.html?p=ongi']] },
    { id: 'imago', lay: 'web', label: 'IMAGO',
      cover: { a: ['IMAGO'], b: ['Feed', 'Poster', 'Colour', 'Type', 'Mirror', 'Instagram'], c: '국민대학교 공업디자인학과 전시 IMAGO — 인스타그램 피드', d: 'Industrial Design Exhibition IMAGO, 12.17 – 12.22. One mirrored image, eleven colourways, for the department feed.', e: ['Graphic', 'Feed', '2026'] },
      story: ['INDUSTRIAL', 'DESIGN', 'EXHIBITION', { img: 'assets/imago/poster.jpg', alt: 'IMAGO 포스터 — 흰색' }, { s: 'IMAGO' }, '.', '하나의', '이미지를', '거울처럼', '펼치고,', '색을', '바꿔', '열한', '장의', { k: '피드' }, '를', '만들었습니다.', { img: 'assets/imago/poster-black.jpg', alt: 'IMAGO 포스터 — 검정' }, '12.17', '—', '12.22,', '@kmuidofficial', '에서', '볼', '수', '있습니다.'],
      bg: ['assets/imago/poster-black.jpg', 'IMAGO 포스터 — 검정'], links: [['See on Instagram ↗', '인스타그램에서 보기 ↗', 'https://www.instagram.com/kmuidofficial/'], ['View project →', '작업 자세히 보기 →', 'project.html?p=imago']] },
  ];
  /* 펜: 펼친 카드를 휠로 가까이 당기면 그 카드의 펜이 아래에서 올라온다 (카드마다 팔레트가 다르다)
     hl = 형광펜 (반투명, 겹치면 곱해짐) · mk = 마커 (불투명) · glow = 빛 번지는 펜 (바깥 색 + 밝은 심)
     w = 선 굵기 (카드 폭 배) */
  const PENS = {
    about: { kind: 'hl', name: 'Highlighter', w: .062, colors: [['#146466'], ['#c92f1c'], ['#5aaba9'], ['#e2e2c4']] },
    cmf: { kind: 'mk', name: 'Marker', w: .026, colors: [['#000000', 'Black'], ['#7d39eb', 'Violet'], ['#c6ff33', 'Lime'], ['#ffffff', 'White']] },
    site: { kind: 'hl', name: 'Highlighter', w: .062, colors: [['#d9d9de'], ['#c23a1c'], ['#22e2f0'], ['#ffd400']] },
    fanning: { kind: 'glow', name: 'Glow pen', w: .034, colors: [['#2f6bff', 'Team A', '#cfe0ff'], ['#e8322b', 'Team B', '#ffd0cc'], ['#f5c400', 'Foul', '#fff3b0']] },
    ongi: { kind: 'hl', name: 'Highlighter', w: .062, colors: [['#f5b21b'], ['#ffd76a'], ['#e8541e'], ['#9aa0a6']] },
    imago: { kind: 'mk', name: 'Marker', w: .026, colors: [['#5a12d6', 'Violet'], ['#00f07a', 'Green'], ['#ff2bd6', 'Pink'], ['#e8f000', 'Yellow']] },
    web: { kind: 'glow', name: 'Glow pen', w: .034, colors: [['#d8312c', 'Parsing', '#ff8fa0'], ['#46661c', 'Planning', '#eaff6e'], ['#5b5ff0', 'Reasoning', '#d2dcff']] },
  };
  const ZOOM_AT = .45;          // 최대 확대의 몇 % 부터 펜이 나오나
  const RATIO = 1.414;          // 포스터 비율 (A 판형)
  const STEP = .2;              // 이야기 한 단어가 쌓이는 스크롤 (화면 높이 배)
  const FILL = .84;             // 글이 채우는 화면 높이 비율
  const LH = 1.02;              // 줄 높이 (글자 크기 배)

  /* ---------- 만들기 ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const KO = /[가-힣]/;
  function cover(p, i) {
    const c = p.cover, no = String(i + 1).padStart(2, '0');
    const ed = `<div class="hp-ed"><p class="hp-no"><span>Edition no.</span><span>${no}</span></p><p class="hp-j">${esc(c.d)}</p></div>`;
    const se = `<p class="hp-se">${c.e.map(w => `<span>${esc(w)}</span>`).join('')}</p>`;
    if (p.id === 'about') return `
      <h2 class="hp-h kw">${c.a.slice(0, 2).map(esc).join('<br>')}</h2>
      <p class="hp-h2 kw">${c.a.slice(2).map(esc).join('<br>')}</p>
      <p class="hp-v" style="--len:${c.b.length}">${esc(c.b)}</p>
      <p class="hp-m">${esc(c.c)}</p>${ed}${se}`;
    const lay = p.lay || p.id;
    if (lay === 'cmf') return `
      <p class="hp-no-top mono"><span>Edition no. ${no}</span><span>${esc(c.t || 'Kelp · Glycerin')}</span></p>
      <h2 class="hp-h">${esc(c.a[0])}</h2>
      <p class="hp-big">${esc(c.a[1])}</p>
      <p class="hp-kw kw">${esc(c.b)}</p>
      <p class="hp-m">${esc(c.c)}</p>
      <p class="hp-j hp-j2">${esc(c.d)}</p>${se}`;
    if (lay === 'web') return `
      <h2 class="hp-h serif">${c.a.map(esc).join('<br>')}</h2>
      <ol class="hp-list">${c.b.map((m, k) => `<li><span>${String(k + 1).padStart(2, '0')}</span><span>${esc(m)}</span></li>`).join('')}</ol>
      <p class="hp-m">${esc(c.c)}</p>${ed}${se}`;
    return '';
  }
  const tokens = p => p.story.map(t => typeof t === 'string' ? { w: t, cls: KO.test(t) ? 'ko' : '' } : t.img ? { img: t.img, alt: t.alt } : t.k ? { w: t.k, cls: 'kw' } : { w: t.s, cls: 'serif' });
  const home = document.createElement('div'); home.className = 'home'; home.id = 'home';
  home.innerHTML = POSTERS.map((p, i) => `
    <article class="hp hp-${p.lay || p.id}${p.lay ? ' hp-' + p.id : ''}${i === 0 ? ' top' : ''}" data-i="${i}" data-lenis-prevent tabindex="0" aria-label="${esc(p.label)}">
      <div class="hp-cover">${cover(p, i)}<canvas class="hp-ink" aria-hidden="true"></canvas></div>
      <section class="st" aria-label="${esc(p.label)} 이야기">
        <div class="st-stage">
          <figure class="st-bg"><img src="${p.bg[0]}" alt="${esc(p.bg[1])}" loading="lazy"></figure>
          <p class="st-text">${tokens(p).map(t => t.img ? `<img class="st-t st-img" src="${t.img}" alt="${esc(t.alt)}" loading="lazy">` : `<span class="st-t ${t.cls}">${esc(t.w)}</span>`).join('')}</p>
          <p class="st-links">${p.links.map(l => `<a class="mono" href="${l[2]}"${/^https?:/.test(l[2]) ? ' target="_blank" rel="noopener"' : ''}>${sw(esc(l[0]), esc(l[1]))}</a>`).join('')}<button type="button" class="hp-up mono">${sw('↑ Back to top', '↑ 처음으로')}</button></p>
          <p class="st-hint mono">Scroll ↓</p>
        </div>
      </section>
    </article>`).join('') + `
    <div class="hp hp-blank" data-i="${POSTERS.length}" tabindex="0" aria-label="빈 종이 더미">
      <i class="bk"></i><i class="bk"></i><i class="bk"></i><i class="bk"></i><i class="bk"></i>
    </div>
    <div class="hp-hint" aria-hidden="true">${[[12, 70, 0], [22, 46, 1.1], [31, 88, .4], [40, 58, 2.2], [48, 96, .8], [55, 40, 1.7], [63, 74, .2], [71, 52, 2.6], [80, 84, 1.3], [88, 44, .6]].map(([y, w, d]) => `<i style="--y:${y}%;--w:${w}%;--d:${d}s"></i>`).join('')}</div><p class="vh">Scroll up to zoom in</p>
    <button class="hp-back mono" type="button" aria-label="Back">←</button>`;
  document.body.appendChild(home);
  const posters = $$('.hp', home), back = $('.hp-back', home);
  const NP = POSTERS.length;   // 이야기가 있는 포스터 수 (마지막 한 장은 빈 종이 더미)

  // 펜 트레이 · 명함 (home 밖: 확대에 따라 움직이지 않게)
  const tray = document.createElement('div'); tray.className = 'pens'; tray.id = 'pens';
  tray.innerHTML = `<p class="pens-l mono"><b></b><span></span></p><div class="pens-row"></div>
    <p class="pens-act mono"><button type="button" class="pens-hand"><span class="sw"><span class="en">Hand</span><span class="ko" lang="ko" aria-hidden="true">손</span></span></button><button type="button" class="pens-undo"><span class="sw"><span class="en">Undo</span><span class="ko" lang="ko" aria-hidden="true">되돌리기</span></span></button><button type="button" class="pens-x"><span class="sw"><span class="en">Clear</span><span class="ko" lang="ko" aria-hidden="true">지우기</span></span></button></p>`;
  document.body.appendChild(tray);
  // Tools: 펼친 화면 위쪽에 오른쪽으로 흐르는 빛 — 누르거나 옆으로 넘기면 Tools 페이지로 넘어간다
  const toTools = document.createElement('a'); toTools.className = 'to-tools mono'; toTools.href = 'tools.html'; toTools.setAttribute('aria-label', 'Tools');
  toTools.innerHTML = `<i class="tt-line" aria-hidden="true"><i class="tt-glint"></i></i><span>→</span>`;
  document.body.appendChild(toTools);
  let leaving = false;
  function goTools() {
    if (leaving) return; leaving = true; drum(2);
    root.classList.add('tt-go'); setTimeout(() => { location.href = 'tools.html'; }, 560);
  }
  addEventListener('pageshow', () => { leaving = false; root.classList.remove('tt-go'); });
  toTools.addEventListener('click', e => { e.preventDefault(); goTools(); });
  const bc = document.createElement('div'); bc.className = 'bc'; bc.id = 'bc'; bc.setAttribute('aria-hidden', 'true');
  bc.innerHTML = `
    <div class="bc-stage">
      <div class="bc-card" role="img" aria-label="김예원 명함. 앞면: Kim Yewon, Designer, Graphic UI Web CMF, Instagram @aeong_99. 뒷면: KY">
        <div class="bc-face bc-front"><canvas class="bc-relief"></canvas><canvas class="bc-ink"></canvas><canvas class="bc-text"></canvas></div>
        <div class="bc-face bc-back"><canvas class="bc-relief"></canvas><canvas class="bc-text"></canvas></div>
      </div>
    </div>
    <p class="bc-side mono" data-side="front"><span class="f">Front</span><span class="b">Back</span><em>Scroll to flip</em></p>
    <p class="bc-empty mono">펜으로 카드에 낙서하면, 그 흔적이 명함 앞면에 남아요</p>
    <p class="bc-acts mono"><button type="button" class="bc-save"><span class="sw"><span class="en">Save card ↓</span><span class="ko" lang="ko" aria-hidden="true">명함 저장 ↓</span></span></button><button type="button" class="bc-kakao"><span class="sw"><span class="en">Send via KakaoTalk</span><span class="ko" lang="ko" aria-hidden="true">카카오톡으로 보내기</span></span></button><a href="https://www.instagram.com/aeong_99/" target="_blank" rel="noopener">Instagram ↗</a><button type="button" class="bc-x">← Back</button></p>
    <p class="bc-toast mono" role="status"></p>`;
  document.body.appendChild(bc);
  const get = document.createElement('button'); get.type = 'button'; get.className = 'bc-get mono'; get.innerHTML = sw('Get my card', '명함 받기'); document.body.appendChild(get);

  /* ---------- 자리: 겹침 · 펼침 · 꽉 참 ---------- */
  const STACK = [{ x: 0, y: 0, r: 1.5 }, { x: 2.6, y: -1.4, r: -3.5 }, { x: -2.8, y: 1.6, r: 4.5 }, { x: 1.8, y: 2.2, r: -5 }, { x: -1.6, y: -2.2, r: 6 }, { x: 1.2, y: 2.4, r: -6.5 }, { x: -2.2, y: -1, r: 5.2 }, { x: 2.4, y: 1, r: -4.2 }, { x: -1, y: 2, r: 3 }, { x: 1.4, y: -2, r: -2.5 }];
  const SPREAD_R = [-2, 1.5, -1, 2.2, -1.6, 1.2, -1.3, 1.8, -.8, 1.4];
  let state = 'stack', cur = -1, peek = false, hov = -1;
  const view = { z: 1, x: 0, y: 0, max: 2.4, bw: 0, bh: 0 };   // 펼친 상태 확대: 화면 자리 = 중심 + 자리 × z + (x, y)
  const spots = [];                                              // 마지막으로 정한 카드 자리 (화면 중심 기준)
  let pen = null;                                                // 고른 펜 { card, k, c } — 없으면 손
  const TOPBAR = () => innerWidth < 760 ? 58 : 70;   // 꽉 찬 포스터 위에 비워 두는 띠 높이
  function layout() {
    const W = innerWidth, H = innerHeight, phone = W < 760;
    posters.forEach((el, i) => {
      let w, h, x, y, r, z;
      if (state === 'full' && i === cur) { const T = TOPBAR(); w = W; h = H - T; x = 0; y = T / 2; r = 0; z = 20; }   // 위 띠(Back · 카드) 아래에서 시작
      else if (state === 'stack' || state === 'full') {
        h = Math.min(H * .8, W * (phone ? .82 : .5) * RATIO); w = h / RATIO;
        const s = STACK[i]; x = s.x * W / 100; y = s.y * H / 100; r = s.r; z = 10 - i;
        if (peek && state === 'stack') { x += (i - (posters.length - 1) / 2) * -14; r += (i - (posters.length - 1) / 2) * -1.2; }
      } else {
        const n = posters.length, cols = phone ? 2 : n > 6 ? 4 : n > 4 ? 3 : 4, rows = Math.ceil(n / cols), gap = phone ? 14 : Math.max(18, W * .022);
        w = Math.min((W - 2 * (phone ? 18 : W * .05) - (cols - 1) * gap) / cols, (H * (phone ? .4 : rows > 1 ? .4 : .68)) / RATIO); h = w * RATIO;
        const c = i % cols, rw = Math.floor(i / cols);
        x = (c - (cols - 1) / 2) * (w + gap); y = (rw - (rows - 1) / 2) * (h + gap) + (phone ? 0 : H * .02); r = SPREAD_R[i]; z = 10 + i;
        if (hov === i && !pen) { y -= 14; r *= .3; }
        view.bw = cols * w + (cols - 1) * gap; view.bh = rows * h + (rows - 1) * gap;
        view.max = Math.max(1.6, (H * .94) / h);
        x = x * view.z + view.x; y = y * view.z + view.y; w *= view.z; h *= view.z;
      }
      spots[i] = { x, y, w, h, r };
      Object.assign(el.style, { width: w + 'px', height: h + 'px', marginLeft: -w / 2 + 'px', marginTop: -h / 2 + 'px', translate: `${x}px ${y}px`, rotate: r + 'deg', zIndex: z });
    });
    home.dataset.state = state; home.classList.toggle('zin', view.z > 1.001);
  }
  addEventListener('resize', () => { layout(); stories.forEach(s => (s.fs = 0, s.n = -1)); });
  layout();

  /* ---------- 이야기: 한 단어씩 쌓이며 화면을 채우는 양쪽 맞춤 글 ---------- */
  const stories = posters.map(el => {
    const toks = $$('.st-t', el).map(t => ({ el: t, img: t.tagName === 'IMG', w: 0 }));
    return { el, sec: $('.st', el), stage: $('.st-stage', el), text: $('.st-text', el), toks, n: -1, fs: 0, done: false, measured: false };
  });
  // 글자 크기 100px 에서의 폭을 재 둔다 (폭은 크기에 비례)
  function measure(st) {
    st.text.classList.add('measure');
    st.toks.forEach(t => { if (!t.img) { t.el.style.fontSize = '100px'; t.el.style.letterSpacing = ''; t.w = t.el.getBoundingClientRect().width / 100; t.chars = [...t.el.textContent].length; } else t.w = 1.9; });
    st.text.classList.remove('measure'); st.measured = true;
  }
  if (document.fonts) document.fonts.addEventListener('loadingdone', () => stories.forEach(s => { s.measured = false; s.n = -1; }));
  // 크기 fs 에서 줄 나누기 (단어 사이 .28em)
  function lines(st, n, fs, W) {
    const out = []; let line = [], lw = 0;
    for (let i = 0; i < n; i++) {
      const t = st.toks[i], w = t.w * fs, add = line.length ? fs * .28 + w : w;
      if (line.length && lw + add > W) { out.push(line); line = [i]; lw = w; } else { line.push(i); lw += add; }
    }
    if (line.length) out.push(line);
    return out;
  }
  function place(st, n) {
    const W = st.stage.clientWidth * .92, H = st.stage.clientHeight * FILL, pad = st.stage.clientWidth * .04;
    // 가장 큰 크기를 찾는다: 줄 수 × 줄 높이가 화면에 들어오고, 가장 긴 단어가 폭에 들어오게
    let lo = 10, hi = H, ls = null;
    for (let k = 0; k < 18; k++) {
      const fs = (lo + hi) / 2; let ok = true;
      for (let i = 0; i < n; i++) if (st.toks[i].w * fs > W) { ok = false; break; }
      const L = ok ? lines(st, n, fs, W) : null;
      if (ok && L.length * fs * LH <= H) { lo = fs; ls = L; } else hi = fs;
    }
    const fs = lo, L = ls || lines(st, n, fs, W), top = (st.stage.clientHeight - L.length * fs * LH) / 2;
    st.toks.forEach((t, i) => t.el.classList.toggle('on', i < n));
    L.forEach((line, r) => {
      const ws = line.map(i => st.toks[i].w * fs), sum = ws.reduce((a, b) => a + b, 0);
      const y = top + r * fs * LH;
      if (line.length === 1) {   // 한 줄에 혼자면 글자 사이를 벌려 줄을 채운다 (r i d e .)
        const t = st.toks[line[0]], spread = !t.img && t.chars > 1 && L.length > 1;
        const lsp = spread ? (W - sum) / (t.chars - 1) : 0;
        put(t, pad, y, fs, lsp);
        return;
      }
      const g = (W - sum) / (line.length - 1);   // 양쪽 맞춤
      let x = pad;
      line.forEach((i, k) => { put(st.toks[i], x, y, fs, 0); x += ws[k] + g; });
    });
    st.toks.forEach((t, i) => { if (i >= n) put(t, pad, top + L.length * fs * LH, fs, 0, true); });
  }
  function put(t, x, y, fs, lsp, hidden) {
    if (t.img) Object.assign(t.el.style, { width: (t.w * fs) + 'px', height: (fs * .8) + 'px' });
    else { t.el.style.fontSize = fs + 'px'; t.el.style.letterSpacing = lsp ? lsp + 'px' : ''; }
    t.el.style.transform = `translate(${x.toFixed(1)}px,${(y + (t.img ? fs * .1 : 0)).toFixed(1)}px)${hidden ? ' scale(.96)' : ''}`;
  }

  /* ---------- 상태 바꾸기 ---------- */
  const drum = i => window.Site.sound && window.Site.sound.dung(i);   // 카드에서는 낮은 둥 소리만
  const seen = new Set();          // 이야기를 끝까지 본 포스터 → 다 보면 명함
  let cardShown = false, suppress = false;
  function set(s, i = -1) {
    const from = state;
    if (s === 'full') { cur = i; posters[i].scrollTop = 0; const st = stories[i]; st.n = -1; }
    view.z = 1; view.x = view.y = 0; setPen(null);
    posters.forEach((el, k) => el.classList.toggle('full', s === 'full' && k === i));
    state = s; layout();
    drum(s === 'spread' ? 2 : 6);
    toTools.classList.toggle('on', s === 'spread');
    if (s === 'spread' && window.KYStatus) KYStatus.desktopNote('spread', '확대 · 펜 낙서 · 명함은 데스크톱에서 마우스 휠로 써 볼 수 있어요. 모바일에서는 카드를 눌러 이야기를 읽고, 옆으로 밀면 Tools 로 넘어가요.');
    back.classList.toggle('on', s !== 'stack');
    syncTray();
    // 세 이야기를 다 보고 나오면 명함이 뜬다
    if (from === 'full' && s !== 'full' && seen.size >= NP && !cardShown) setTimeout(openCard, reduce ? 0 : 900);
  }
  // 그리거나 끌고 난 뒤의 click 은 삼킨다 (카드가 열리거나 접히지 않게)
  home.addEventListener('click', e => { if (suppress) { suppress = false; e.stopPropagation(); e.preventDefault(); } }, true);
  posters.forEach((el, i) => {
    el.addEventListener('click', e => {
      if (!root.classList.contains('home-on') || e.target.closest('a,button')) return;
      if (state === 'stack') set('spread');
      else if (state === 'spread') {
        e.stopPropagation();
        if (pen) return;
        if (i < NP) set('full', i);
        else if (seen.size >= NP) openCard();
        else { el.classList.remove('nudge'); void el.offsetWidth; el.classList.add('nudge'); }   // 빈 종이: 아직은 들춰 보기만
      }
    });
    el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && state !== 'full') { e.preventDefault(); el.click(); } });
    el.addEventListener('pointerenter', () => { if (state === 'stack') { peek = true; layout(); } else if (state === 'spread' && !pen && !drag) { hov = i; layout(); } });
    el.addEventListener('pointerleave', () => { peek = false; if (hov !== -1 || state === 'stack') { hov = -1; if (state !== 'full' && !drag) layout(); } });
    const up = $('.hp-up', el); if (up) up.addEventListener('click', e => { e.stopPropagation(); el.scrollTo({ top: 0, behavior: reduce ? 'instant' : 'smooth' }); });
  });
  home.addEventListener('click', e => {
    if (e.target !== home || state !== 'spread') return;
    if (view.z > 1.001) zoomTo(1, 0, 0); else set('stack');
  });
  const goBack = () => {
    if (state === 'spread' && view.z > 1.001) return zoomTo(1, 0, 0);
    set(state === 'full' ? 'spread' : 'stack');
  };
  back.addEventListener('click', goBack);
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (root.classList.contains('bc-on')) return closeCard();
    if (pen) return setPen(null);
    if (state !== 'stack') goBack();
  });

  /* ---------- 펼친 카드 가까이 보기: 휠을 올리면 커서 쪽으로 당겨진다 (내리면 멀어진다) ---------- */
  let zt = 0;
  const zoomed = () => state === 'spread' && view.z >= 1 + (view.max - 1) * ZOOM_AT;
  function clampView() {
    if (view.z <= 1.001) { view.z = 1; view.x = view.y = 0; return; }
    const W = innerWidth, H = innerHeight;
    const mx = Math.max(0, (view.bw * view.z - W) / 2 + W * .12), my = Math.max(0, (view.bh * view.z - H) / 2 + H * .1);
    view.x = clamp(view.x, -mx, mx); view.y = clamp(view.y, -my, my);
  }
  function zoomTo(nz, cx, cy, at) {
    nz = clamp(nz, 1, view.max);
    const k = nz / view.z;
    view.x = cx - (cx - view.x) * k; view.y = cy - (cy - view.y) * k; view.z = nz;
    clampView();
    home.classList.add('zooming'); clearTimeout(zt); zt = setTimeout(() => home.classList.remove('zooming'), 500);
    layout(); syncTray(at);
  }
  home.addEventListener('wheel', e => {
    if (state !== 'spread' || !root.classList.contains('home-on') || drag) return;
    e.preventDefault();
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && view.z < 1.001) {
      swX += e.deltaX; setSwipe(clamp(Math.abs(swX) / 260, 0, 1));
      clearTimeout(home._sw); home._sw = setTimeout(() => { swX = 0; setSwipe(0); }, 380);
      if (Math.abs(swX) > 260) goTools();
      return;
    }
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    if (d > 0 && view.z < 1.001 && !root.classList.contains('bc-on')) {   // 다 줌 아웃한 데서 더 줄이면 명함
      zo += d; clearTimeout(home._zo); home._zo = setTimeout(() => { zo = 0; }, 400);
      if (zo > 240) { zo = 0; openCard(); }
      return;
    }
    zo = 0;
    const under = e.target.closest('.hp');
    zoomTo(view.z * Math.exp(-clamp(d, -120, 120) * .0024), e.clientX - innerWidth / 2, e.clientY - innerHeight / 2, under ? +under.dataset.i : undefined);
  }, { passive: false });

  /* ---------- 낙서: 카드 위 좌표 (0–1) 로 남겨서 크기가 바뀌어도 따라간다 ---------- */
  const DPR = Math.min(2, devicePixelRatio || 1);
  const inks = posters.map((el, i) => i < NP ? { cv: $('.hp-ink', el), strokes: [], w: 0, h: 0 } : null);
  function local(el, cx, cy) {   // 화면 좌표 → 돌아간 카드 안의 (u, v)
    const r = el.getBoundingClientRect(), mx = r.left + r.width / 2, my = r.top + r.height / 2;
    const a = -(parseFloat(getComputedStyle(el).rotate) || 0) * Math.PI / 180, dx = cx - mx, dy = cy - my;
    const W = el.offsetWidth, H = el.offsetHeight;
    return [(dx * Math.cos(a) - dy * Math.sin(a) + W / 2) / W, (dx * Math.sin(a) + dy * Math.cos(a) + H / 2) / H];
  }
  function trace(g, pts, w, h) {
    g.beginPath(); g.moveTo(pts[0][0] * w, pts[0][1] * h);
    for (let k = 1; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1];
      g.quadraticCurveTo(a[0] * w, a[1] * h, (a[0] + b[0]) / 2 * w, (a[1] + b[1]) / 2 * h);
    }
    const l = pts[pts.length - 1]; g.lineTo(l[0] * w, l[1] * h);
  }
  // relief = 명함용 높이 지도 (검정 알파 = 높이; 펜마다 솟는 정도가 다르다) · px = 흐림 배율
  function paint(g, s, w, h, relief, px, am = 1) {
    if (s.pts.length < 2) return;
    const lw = s.w * w, col = c => relief ? '#000' : c;
    g.save(); g.lineJoin = 'round'; trace(g, s.pts, w, h);
    if (s.k === 'hl') { g.lineCap = 'butt'; g.lineWidth = lw; g.globalAlpha = (relief ? .55 : .5) * am; g.strokeStyle = col(s.c); g.stroke(); }
    else if (s.k === 'mk') { g.lineCap = 'round'; g.lineWidth = lw; g.globalAlpha = (relief ? 1 : .96) * am; g.strokeStyle = col(s.c); g.stroke(); }
    else {   // glow: 번진 바깥 색 + 밝은 심
      g.lineCap = 'round';
      g.filter = `blur(${(lw * .6 * px).toFixed(1)}px)`; g.lineWidth = lw * 1.8; g.globalAlpha = (relief ? .5 : .85) * am; g.strokeStyle = col(s.c); g.stroke();
      g.filter = `blur(${(lw * .1 * px).toFixed(1)}px)`; g.lineWidth = lw * .42; g.globalAlpha = (relief ? .6 : 1) * am; g.strokeStyle = col(s.c2); g.stroke();
    }
    g.restore();
  }
  function drawInk(i) {
    const ink = inks[i]; if (!ink) return;
    const cv = ink.cv, w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return;
    ink.w = w; ink.h = h;
    const cw = Math.round(w * DPR), ch = Math.round(h * DPR);
    if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
    const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cw, ch); g.setTransform(DPR, 0, 0, DPR, 0, 0);
    ink.strokes.forEach(s => paint(g, s, w, h, false, DPR));
  }

  /* ---------- 끌기 (확대 중 손) · 그리기 (펜) ---------- */
  let drag = null, swX = 0, zo = 0;
  const setSwipe = p => toTools.style.setProperty('--sw', p.toFixed(3));
  home.addEventListener('pointerdown', e => {
    suppress = false;
    if (state !== 'spread' || e.button !== 0 || e.target.closest('button,a')) return;
    const el = e.target.closest('.hp');
    if (pen && el && +el.dataset.i === pen.card) {
      const s = { t: performance.now(), k: pen.k, w: pen.w, c: pen.c, c2: pen.c2, pts: [local(el, e.clientX, e.clientY)] };
      inks[pen.card].strokes.push(s);
      drag = { type: 'draw', s, el, i: pen.card, id: e.pointerId };
      home.setPointerCapture(e.pointerId); e.preventDefault();
      return;
    }
    if (pen && el) { suppress = true; return; }   // 고른 펜은 제 카드에만
    if (view.z > 1.001) drag = { type: 'pan', x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false, id: e.pointerId };
    else if (!pen) drag = { type: 'swipe', x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
  });
  home.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.type === 'draw') {
      const evs = (e.getCoalescedEvents && e.getCoalescedEvents()) || [];
      (evs.length ? evs : [e]).forEach(ev => drag.s.pts.push(local(drag.el, ev.clientX, ev.clientY)));
      drawInk(drag.i);
      return;
    }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (drag.type === 'swipe') {   // 옆으로 넘기면 Tools
      if (!drag.moved) { if (Math.hypot(dx, dy) < 6) return; if (Math.abs(dy) > Math.abs(dx)) { drag = null; return; } drag.moved = true; home.setPointerCapture(e.pointerId); }
      drag.dx = dx; setSwipe(clamp(Math.abs(dx) / 170, 0, 1));
      return;
    }
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) { drag.moved = true; home.setPointerCapture(e.pointerId); home.classList.add('panning'); }
    view.x = drag.vx + dx; view.y = drag.vy + dy; clampView(); layout();
  });
  const endDrag = e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (drag.type === 'draw') {
      const p = drag.s.pts; if (p.length === 1) p.push([p[0][0] + .004, p[0][1] + .001]);   // 콕 찍은 점
      suppress = true; drawInk(drag.i);
    } else if (drag.type === 'swipe') { if (drag.moved) { suppress = true; if (Math.abs(drag.dx || 0) > 150) goTools(); else setSwipe(0); } }
    else if (drag.moved) { suppress = true; home.classList.remove('panning'); focus = -1; syncTray(); }
    drag = null;
  };
  home.addEventListener('pointerup', endDrag); home.addEventListener('pointercancel', endDrag);

  /* ---------- 펜 트레이: 가까이 본 카드의 팔레트 ---------- */
  const trayB = $('.pens-l b', tray), trayS = $('.pens-l span', tray), row = $('.pens-row', tray);
  let trayFor = -1;
  let focus = -1;
  function focusCard() {   // 휠을 굴린 카드 — 그 카드가 화면 밖으로 나갔으면 가운데에 가장 가까운 카드
    const s = spots[focus];
    if (s && Math.abs(s.x) < innerWidth / 2 && Math.abs(s.y) < innerHeight / 2) return focus < NP ? focus : -1;
    let best = -1, bd = Infinity;
    spots.forEach((s, i) => { const d = Math.hypot(s.x, s.y); if (d < bd) { bd = d; best = i; } });
    return best < NP ? best : -1;
  }
  function syncTray(at) {
    if (at !== undefined) focus = at;
    const ok = zoomed() && root.classList.contains('home-on') && !root.classList.contains('bc-on');
    const f = ok ? focusCard() : -1;
    if (f !== trayFor) {
      trayFor = f; setPen(null);
      if (f >= 0) {
        const P = PENS[POSTERS[f].id];
        trayB.textContent = POSTERS[f].label; trayS.textContent = 'Cursor colour';
        tray.dataset.kind = P.kind;
        row.innerHTML = P.colors.map((c, k) => `<button type="button" class="pen" data-k="${k}" style="--c:${c[0]};--c2:${c[2] || c[0]};--d:${k * .07}s" aria-label="${esc(P.name + ' ' + (c[1] || c[0]))}"><i class="pen-tip"></i><i class="pen-body"></i><span class="pen-n mono">${esc(c[1] ? c[1] + ' ' : '')}${esc(c[0].toUpperCase())}</span></button>`).join('');
        if (penFor[f]) setPen(penFor[f]);
      }
    }
    tray.classList.toggle('on', f >= 0);
    toTools.classList.toggle('off', f >= 0);
    tray.setAttribute('aria-hidden', f >= 0 ? 'false' : 'true');
  }
  const dot = c => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='26' height='26'><circle cx='13' cy='13' r='9' fill='${c}' stroke='#fff' stroke-width='2'/><circle cx='13' cy='13' r='10.5' fill='none' stroke='#151212' stroke-opacity='.35' stroke-width='1'/></svg>`)}") 13 13, crosshair`;
  const penFor = {};   // 카드마다 고른 커서 색
  function setPen(p) {
    pen = p; home.classList.toggle('drawing', !!p);
    $$('.pen', tray).forEach(b => b.classList.toggle('sel', !!p && +b.dataset.k === p.idx));
    posters.forEach((el, i) => { el.style.cursor = p && i === p.card ? dot(p.c) : ''; });
    if (p && hov !== -1) { hov = -1; layout(); }
  }
  row.addEventListener('click', e => {
    const b = e.target.closest('.pen'); if (!b || trayFor < 0) return;
    const P = PENS[POSTERS[trayFor].id], k = +b.dataset.k, c = P.colors[k];
    if (pen && pen.idx === k) { penFor[trayFor] = null; return setPen(null); }
    penFor[trayFor] = { card: trayFor, idx: k, k: P.kind, w: P.w, c: c[0], c2: c[2] || c[0] };
    setPen(penFor[trayFor]); drum(3);
  });
  $('.pens-hand', tray).addEventListener('click', () => { if (trayFor >= 0) penFor[trayFor] = null; setPen(null); });
  $('.pens-undo', tray).addEventListener('click', () => { if (trayFor >= 0) { inks[trayFor].strokes.pop(); drawInk(trayFor); } });
  $('.pens-x', tray).addEventListener('click', () => { if (trayFor >= 0) { inks[trayFor].strokes.length = 0; drawInk(trayFor); } });

  /* ---------- 명함: 앞 = 내 정보 + 낙서가 돋을새김 흔적 (+ 뒷면 KY 가 눌려 비친 자국) · 뒤 = 검은 KY
     위의 "명함 받기" 로 연다. 열면 낙서가 그린 순서대로 다시 그려지며 종이에 찍히고, 스크롤하면 앞뒤가 뒤집힌다. ---------- */
  const CARD = 1.55;            // 명함 비율
  const MONO = 'KY';            // 뒷면 글자
  const KAKAO_KEY = '';         // 카카오 developers 의 JavaScript 키. 비어 있으면 기기 공유 시트 → 안 되면 이미지 저장
  const FRONT = {               // 앞면 글 (캔버스에 직접 그린다 — 저장 이미지와 화면이 같도록)
    a: ['Kim Yewon', 'Designer'],
    b: ['Graphic, UI, Web', 'CMF & Material', '2024 — 2026'],
    rows: [['IG. @AEONG_99', 'KIM YEWON 김예원'], null, ['MORPH LAB. — WEB TOOL', 'GRAPHIC, WEB'], ['KELP CMF — MATERIAL', '& CMF DESIGN']],
  };
  const bcCard = $('.bc-card', bc), faceF = $('.bc-front', bc), faceB = $('.bc-back', bc);
  const relF = $('.bc-front .bc-relief', bc), inkF = $('.bc-front .bc-ink', bc), txtF = $('.bc-front .bc-text', bc);
  const relB = $('.bc-back .bc-relief', bc), txtB = $('.bc-back .bc-text', bc);
  const sideEl = $('.bc-side', bc), toastEl = $('.bc-toast', bc), getBtn = $('.bc-get');
  let F = null, B = null, raf = 0, mp = [-.4, -.5], ry = 0, rest = 0, anim = null, dirty = true, lastSide = false, snapT = 0, toastT = 0;
  const lt = [-.6, -.8];

  function alphaOf(src, W, H, r) {
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d'); g.filter = `blur(${r}px)`; g.drawImage(src, 0, 0);
    const d = g.getImageData(0, 0, W, H).data, a = new Float32Array(W * H);
    for (let k = 0; k < a.length; k++) a[k] = d[k * 4 + 3] / 255;
    return a;
  }
  function monoDraw(g, W, H, mirror, fill) {   // 카드를 꽉 채우는 KY
    g.save();
    let fs = H; g.font = `600 ${fs}px "Pretendard Variable", "Pretendard", sans-serif`; g.letterSpacing = `${-fs * .02}px`;
    fs = Math.min(H * 1.08, fs * (W * .84) / g.measureText(MONO).width);
    g.font = `600 ${fs}px "Pretendard Variable", "Pretendard", sans-serif`; g.letterSpacing = `${-fs * .02}px`;
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    if (mirror) { g.translate(W, 0); g.scale(-1, 1); }
    g.fillStyle = fill; g.fillText(MONO, W / 2, H / 2 + fs * .36);
    g.restore();
  }
  // 낙서를 그린 순서대로: upto = 지금까지 그려진 점의 수 (애니메이션)
  const strokeList = () => inks.flatMap((ink, i) => ink ? ink.strokes.map(s => ({ s, i })) : []).sort((a, b) => a.s.t - b.s.t);
  function doodle(g, W, H, list, upto, relief, fade) {
    let used = 0;
    for (const { s, i } of list) {
      const n = Math.min(s.pts.length, Math.ceil(upto - used)); if (n < 1) break;
      const ago = upto - used - s.pts.length;   // 이 선을 다 그린 뒤 지난 점 수
      used += s.pts.length;
      const am = fade ? (ago <= 0 ? 1 : 1 - ago / 50) : 1; if (am <= 0) continue;
      const ph = H * 1.1, pw = ph / RATIO;
      g.save(); g.translate(W * (NP <= 3 ? .2 + .3 * i : (i + .5) / NP), H * .5); g.rotate(SPREAD_R[i] * 1.8 * Math.PI / 180); g.translate(-pw / 2, -ph / 2);
      paint(g, n < s.pts.length ? { ...s, pts: s.pts.slice(0, Math.max(2, n)) } : s, pw, ph, relief, 1, am);
      g.restore();
    }
  }
  function grads(R) {
    const { W, H, h, gx, gy } = R;
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; gx[k] = h[k + 1] - h[k - 1]; gy[k] = h[k + W] - h[k - W]; }
  }
  function relief(W, H) {
    const N = W * H, nz = new Float32Array(N);
    for (let k = 0; k < N; k++) nz[k] = (Math.random() - .5) * 7;
    return { W, H, h: new Float32Array(N), gx: new Float32Array(N), gy: new Float32Array(N), nz };
  }
  function buildFront(upto) {
    const { W, H, hm, list, ky } = F, g = hm.getContext('2d');
    g.clearRect(0, 0, W, H); doodle(g, W, H, list, upto, true, false);
    const a1 = alphaOf(hm, W, H, 1.5), a2 = alphaOf(hm, W, H, 7);
    for (let k = 0; k < W * H; k++) F.h[k] = a1[k] * .6 + a2[k] * .4 - ky[k] * .42;
    grads(F);
  }
  function drawInkOverlay(upto) {   // 지금 그려지는 선은 펜 색으로 보였다가 종이 결로 가라앉는다
    const g = inkF.getContext('2d'); g.clearRect(0, 0, inkF.width, inkF.height);
    if (upto != null) doodle(g, inkF.width, inkF.height, F.list, upto, false, true);
  }
  function shade(R, cv, lx, ly) {
    const { W, H, h, gx, gy, nz } = R, ctx = cv.getContext('2d');
    if (!R.img) R.img = ctx.createImageData(W, H);
    const d = R.img.data, K = 520;
    for (let k = 0, n = W * H; k < n; k++) {
      let v = 233 - (gx[k] * lx + gy[k] * ly) * K - h[k] * 9 + nz[k];
      v = v < 0 ? 0 : v > 255 ? 255 : v;
      const j = k * 4; d[j] = v; d[j + 1] = v; d[j + 2] = v - 3; d[j + 3] = 255;
    }
    ctx.putImageData(R.img, 0, 0);
  }
  function textCanvas(cv, face) {
    const w = face.clientWidth, h = face.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    const g = cv.getContext('2d'); g.scale(d, d); return [g, w, h];
  }
  function drawFrontText() {
    const [g, w, h] = textCanvas(txtF, faceF), u = w / 100;
    g.fillStyle = '#141414'; g.textBaseline = 'top';
    const fs = 4.6 * u; g.font = `500 ${fs}px "Pretendard Variable", "Pretendard", sans-serif`; g.letterSpacing = `${-fs * .012}px`;
    FRONT.a.forEach((t, k) => g.fillText(t, 5 * u, 6 * u + k * fs * 1.06));
    FRONT.b.forEach((t, k) => g.fillText(t, 50 * u, 6 * u + k * fs * 1.06));
    const ms = 2.15 * u; g.font = `500 ${ms}px "Pretendard Variable", "Pretendard", sans-serif`; g.letterSpacing = `${ms * .03}px`;
    let y = h - 21 * u;
    FRONT.rows.forEach(r => { if (r) { g.fillText(r[0], 5 * u, y); g.fillText(r[1], 60 * u, y); } y += ms * 1.25; });
  }
  let grain = null;
  function drawBackText() {   // 검은 잉크 KY — 거친 입자가 있는 활판 인쇄 느낌
    const [g, w, h] = textCanvas(txtB, faceB);
    if (!grain) {
      grain = document.createElement('canvas'); grain.width = grain.height = 220;
      const gg = grain.getContext('2d'), im = gg.createImageData(220, 220);
      for (let k = 0; k < 220 * 220; k++) { const r = Math.random(), v = r < .035 ? 70 + Math.random() * 60 : 10 + Math.random() * 30; im.data.set([v, v, v, 255], k * 4); }
      gg.putImageData(im, 0, 0);
    }
    monoDraw(g, w, h, false, g.createPattern(grain, 'repeat'));
  }
  function setup() {
    const cw = faceF.clientWidth, W = Math.round(Math.min(cw, 1100)), H = Math.round(W / CARD);
    const mask = m => { const c = document.createElement('canvas'); c.width = W; c.height = H; monoDraw(c.getContext('2d'), W, H, m, '#000'); return c; };
    F = relief(W, H); F.hm = document.createElement('canvas'); F.hm.width = W; F.hm.height = H;
    F.ky = alphaOf(mask(true), W, H, 1.8);   // 뒷면 글자가 눌려 앞면에 비친 자국 (거울상)
    F.list = strokeList(); F.total = F.list.reduce((a, o) => a + o.s.pts.length, 0);
    B = relief(W, H); const ink = alphaOf(mask(false), W, H, 1.2);
    for (let k = 0; k < W * H; k++) B.h[k] = -ink[k] * .55;   // 잉크가 찍히며 살짝 눌린 자리
    grads(B);
    [relF, relB, inkF].forEach(c => { c.width = W; c.height = H; });
    F.img = B.img = null;
    drawFrontText(); drawBackText();
    buildFront(0); shade(F, relF, lt[0], lt[1]); shade(B, relB, -lt[0], lt[1]);
  }
  const isBack = () => ((Math.round(rest / 180) % 2) + 2) % 2 === 1;
  function syncSide() {
    const b = isBack(); if (b !== lastSide) { lastSide = b; dirty = true; }
    sideEl.dataset.side = b ? 'back' : 'front';
  }
  function flipBy(n) { rest += n * 180; ry = rest; syncSide(); if (n) drum(3); }
  function finishAnim() { if (anim) { anim = null; buildFront(F.total); drawInkOverlay(null); dirty = true; } }
  function loop(t) {
    if (!root.classList.contains('bc-on')) { raf = 0; return; }
    raf = requestAnimationFrame(loop);
    let tx = mp[0] - .3, ty = mp[1] - .4; const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
    const was = lt[0] + lt[1];
    lt[0] += (tx - lt[0]) * .12; lt[1] += (ty - lt[1]) * .12;
    let built = false;
    if (anim) {
      const e = t - anim.t0 - anim.delay, q = clamp(e / anim.dur, 0, 1), upto = q * F.total;
      if (e > 0 && upto !== anim.last) { anim.last = upto; buildFront(upto); built = true; }
      if (e > 0) drawInkOverlay(upto + Math.max(0, e - anim.dur) / 12);
      if (e > anim.dur + 800) finishAnim();
    }
    if (built || dirty || Math.abs(was - lt[0] - lt[1]) > .002) {
      if (isBack()) shade(B, relB, -lt[0], lt[1]); else shade(F, relF, lt[0], lt[1]);
      dirty = false;
    }
    bcCard.style.transform = `rotateX(${(reduce ? 0 : -mp[1] * 4).toFixed(2)}deg) rotateY(${(ry + (reduce ? 0 : mp[0] * 6)).toFixed(2)}deg)`;
  }
  bc.addEventListener('pointermove', e => { mp = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; });
  // 스크롤: 카드가 휠을 따라 돌다가, 멈추면 가까운 면으로 붙는다 (조금만 돌려도 넘어가게)
  bc.addEventListener('wheel', e => {
    if (!root.classList.contains('bc-on')) return;
    e.preventDefault();
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    ry += clamp(d, -100, 100) * .9; bc.classList.add('turning');
    clearTimeout(snapT);
    snapT = setTimeout(() => {
      bc.classList.remove('turning');
      const off = ry - rest; let n = Math.round(off / 180);
      if (!n && Math.abs(off) > 35) n = Math.sign(off);
      flipBy(n);
    }, 140);
  }, { passive: false });
  bcCard.addEventListener('click', () => flipBy(1));

  /* 저장 · 보내기: 앞면 위, 뒷면 아래로 검은 바탕에 나란히 놓은 한 장 */
  function cardBlob() {
    finishAnim();
    const cw = 1400, ch = Math.round(cw / CARD), m = 150, gap = 44;
    const c = document.createElement('canvas'); c.width = cw + m * 2; c.height = ch * 2 + gap + m * 2;
    const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
    shade(F, relF, -.6, -.8); shade(B, relB, .6, -.8); dirty = true;
    g.drawImage(relF, m, m, cw, ch); g.drawImage(txtF, m, m, cw, ch);
    g.drawImage(relB, m, m + ch + gap, cw, ch); g.drawImage(txtB, m, m + ch + gap, cw, ch);
    return new Promise(r => c.toBlob(r, 'image/png'));
  }
  const FILE = 'KimYewon-card.png';
  function download(blob) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = FILE;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  function say(t) { toastEl.textContent = t; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 4200); }
  function kakaoSdk() {
    if (window.Kakao) return Promise.resolve(window.Kakao);
    return new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js'; s.crossOrigin = 'anonymous';
      s.onload = () => ok(window.Kakao); s.onerror = no; document.head.appendChild(s);
    });
  }
  async function shareKakao() {
    const blob = await cardBlob(), file = new File([blob], FILE, { type: 'image/png' });
    const page = location.href.split('#')[0];
    if (KAKAO_KEY && /^https?:$/.test(location.protocol)) {   // 카카오톡 공유 (키 · 등록된 도메인 필요)
      try {
        const K = await kakaoSdk(); if (!K.isInitialized()) K.init(KAKAO_KEY);
        const up = await K.Share.uploadImage({ file: [file] });
        K.Share.sendDefault({ objectType: 'feed',
          content: { title: '김예원 — Designer', description: 'Graphic · UI · Web · CMF', imageUrl: up.infos.original.url, link: { webUrl: page, mobileWebUrl: page } },
          buttons: [{ title: '포트폴리오 보기', link: { webUrl: page, mobileWebUrl: page } }] });
        return;
      } catch (err) { console.warn('kakao share', err); }
    }
    if (navigator.canShare && navigator.canShare({ files: [file] })) {   // 휴대폰: 공유 시트에서 카카오톡 선택
      try { await navigator.share({ files: [file], title: '김예원 명함', text: '김예원 — Designer · Instagram @aeong_99' }); return; }
      catch (err) { if (err.name === 'AbortError') return; }
    }
    download(blob); say('명함 이미지를 저장했어요 — 카카오톡 채팅방에 끌어다 놓으면 보낼 수 있어요');
  }
  $('.bc-save', bc).addEventListener('click', async () => { download(await cardBlob()); say('명함을 이미지로 저장했어요'); });
  $('.bc-kakao', bc).addEventListener('click', shareKakao);

  async function openCard() {
    if (root.classList.contains('bc-on')) return;
    cardShown = true; setPen(null);
    root.classList.add('bc-on'); bc.setAttribute('aria-hidden', 'false'); syncTray();
    rest = ry = 0; syncSide(); anim = null;
    window.Site.sound && window.Site.sound.word(0, {}, true);
    try { await Promise.all(['500 40px "Pretendard Variable"', '600 40px "Pretendard Variable"'].map(f => document.fonts.load(f))); } catch (err) { /* 기본 글꼴로 */ }
    await new Promise(r => requestAnimationFrame(r));
    setup();
    bc.classList.toggle('empty', !F.total);
    // 낙서가 그려진 순서대로 다시 그려지며 찍힌다 (점이 많을수록 조금 길게)
    if (F.total) anim = { t0: performance.now(), delay: reduce ? 0 : 900, dur: reduce ? 1 : clamp(F.total * 14, 1400, 5200), last: -1 };
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function closeCard() { finishAnim(); root.classList.remove('bc-on'); bc.setAttribute('aria-hidden', 'true'); syncTray(); }
  bc.addEventListener('click', e => { if (e.target === bc || e.target.closest('.bc-x')) closeCard(); });
  getBtn.addEventListener('click', openCard);

  /* ---------- 매 프레임: 낙서 캔버스 크기 맞추기 · 꽉 찬 포스터의 스크롤 → 쌓인 단어 수 ---------- */
  (function frame() {
    requestAnimationFrame(frame);
    if (root.classList.contains('home-on')) inks.forEach((ink, i) => { if (ink && ink.strokes.length && (ink.cv.clientWidth !== ink.w || ink.cv.clientHeight !== ink.h)) drawInk(i); });
    if (state !== 'full') return;
    const st = stories[cur], el = st.el, H = innerHeight, N = st.toks.length;
    st.sec.style.height = `${(N * STEP + 1.8) * H + H}px`;
    if (!st.measured) measure(st);
    const p = (el.scrollTop - st.sec.offsetTop + H * .35) / (H * STEP);
    const n = clamp(Math.floor(p) + 1, 0, N);
    const done = p > N + 1.5;   // 다 쌓이고 조금 더 내리면 사진이 배경이 된다
    if (n !== st.n) {
      if (n > st.n && st.n >= 0) drum(n);
      st.n = n; if (n > 0) place(st, n);
    }
    if (done !== st.done) { st.done = done; st.stage.classList.toggle('done', done); if (done) seen.add(cur); }
    st.stage.classList.toggle('started', n > 0);
  })();
  window.__home = { openCard, closeCard, cardBlob, zoomTo, set, view, inks, seen, setPen, syncTray, local };
  /* ---------- 오프닝 뒤에 나타나기 ---------- */
  const on = () => root.classList.add('home-on');
  if (root.classList.contains('entered') || !root.classList.contains('intro')) on();
  else addEventListener('site:enter', () => setTimeout(on, reduce ? 0 : 1150), { once: true });
})();
