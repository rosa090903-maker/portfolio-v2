/* 오프닝: 흐릿한 그레인 사진 위에 네모 창 하나, 창 안만 또렷하게 보인다.
   첫 장: 화면 정가운데 이름과 portfolio, 화면 아래에 딱 붙은 넓은 네모 (KELP CMF).
   스크롤하면 이름은 위로 밀려 올라가고 네모는 KELP CMF 자리로 올라온다. 그다음부터는 장마다 네모의 자리와 크기가 바뀐다.
   커서를 움직이면 네모가 따라와 사진의 다른 곳을 더 볼 수 있다. 네모를 누르면 네모가 화면 가득 커지며 그 작업의 페이지로.
   마지막 작업 다음은 글자 없이 작업 사진만 모은 화면. 사진을 누르면 그 사진이 커지며 작업 페이지로. */
(() => {
  /* ═════════ 값 (여기만 고치면 된다) ═════════
     img: 대표 사진 (video 가 있으면 사진은 흐린 배경으로만) · f: 사진에서 네모 가운데에 올 점 (0~1) · z: 확대
     box: 네모 (화면 비율) x, y = 가운데 · w, h = 크기 · fix: 네모를 사진 쪽으로 옮기지 않음
     job: 이 작업에서의 내 직종 (화면 아래) · words: 네모 둘레의 작은 단어들 · bg: 작업 페이지 배경색
     (이 웹사이트용 단어: 'ui design', 'web design', 'portfolio') */
  const CMF_BOX = { x: .5, y: .48, w: .32, h: .36, fix: true };
  const WORKS = [
    { id: 'kelp-cmf', name: 'KELP CMF', job: 'cmf designer', bg: '#f6f6f4', img: 'assets/kelp-photo/k06.jpg', f: [.62, .62], z: 1,
      imgs: [{ img: 'assets/kelp-photo/k06.jpg', f: [.62, .62] }, { img: 'assets/kelp-photo/k23.jpg' }, { img: 'assets/kelp-photo/k11.jpg' }, { img: 'assets/kelp-photo/k01.jpg' }, { img: 'assets/kelp-photo/k13.jpg' }],
      box: CMF_BOX, words: ['interaction', 'color', 'material', 'form', 'experiment', 'product design', 'team project', 'director'] },
    { id: 'morph-lab', name: 'morph lab.', job: 'graphic designer', bg: '#0b0b0b', img: 'assets/video/morph-experiment.jpg', video: 'assets/video/morph-experiment.mp4', f: [.5, .5], z: 1,
      box: { x: .5, y: .43, w: .94, h: .6 }, words: ['website', 'graphic site', 'experimental', 'scientific', 'ui design', 'graphic design', 'solo project'] },
    { id: 'imago', name: 'IMAGO', job: 'graphic designer', bg: '#eef2f6', img: 'assets/imago/poster.jpg', f: [.5, .5], z: 1,
      imgs: [{ img: 'assets/imago/poster.jpg' }, { img: 'assets/video/imago-ver1.jpg', video: 'assets/video/imago-ver1.mp4' }, { img: 'assets/imago/poster-black.jpg' }],   // 포스터 다음에 Ver 1 영상
      box: { x: .5, y: .42, w: .22, h: .36 }, words: ['instagram', 'exhibition', 'poster', 'molting', 'director'] },
    { id: 'fanning', name: 'FANNING', job: 'product designer', bg: '#05070b', img: 'assets/fanning/opening.jpg', f: [.52, .47], z: 1,
      imgs: [{ img: 'assets/fanning/opening.jpg' }, { img: 'assets/fanning/action1.jpg' }, { img: 'assets/fanning/r/r07.jpg' }, { img: 'assets/fanning/action2.jpg' }, { img: 'assets/fanning/r/r04.jpg' }, { img: 'assets/fanning/r/r09.jpg' }, { img: 'assets/fanning/r/r17.jpg' }],
      box: { x: .55, y: .42, w: .44, h: .4 }, words: ['olympics', 'space design', 'product design', 'future', '2056', 'team project'] },
    { id: 'ongi', name: 'Ongijongi', job: 'product designer', bg: '#f4ecdc', img: 'assets/ongi-run.jpg', f: [.5, .6], z: 1,
      imgs: [{ img: 'assets/ongi-run.jpg' }, { img: 'assets/ongi2/o33.jpg' }, { img: 'assets/ongi2/o30.jpg' }, { img: 'assets/ongi2/o27.jpg' }, { img: 'assets/ongi2/o36.jpg' }],
      box: { x: .5, y: .44, w: .5, h: .4 }, words: ['joy', 'furniture design', 'product design', 'classic', 'reinterpretation', 'team project'] },
    { id: 'gilbeot', name: 'Gilbeot', job: 'service designer', bg: '#eef1f3', img: 'assets/gilbeot/stop-render.jpg', f: [.5, .5], z: 1,
      imgs: [{ img: 'assets/gilbeot/stop-render.jpg' }, { img: 'assets/gilbeot/case-phone.jpg' }, { img: 'assets/gilbeot/ut-team-2.jpg' }, { img: 'assets/gilbeot/term-render.jpg' }, { img: 'assets/gilbeot/case-wear.jpg' }],
      box: { x: .5, y: .43, w: .3, h: .52 }, words: ['universal design', 'service design', 'accessibility', 'bus', 'user research', 'team project'] },
  ];
  // 마지막 화면: 글자 없이 사진만 (누르면 그 작업으로)
  const GALLERY = [
    { id: 'kelp-cmf', img: 'assets/kelp-photo/k06.jpg', pos: '62% 55%' },
    { id: 'morph-lab', img: 'assets/video/morph-experiment.jpg', video: 'assets/video/morph-experiment.mp4' },
    { id: 'imago', img: 'assets/imago/poster.jpg', pos: '50% 40%' },
    { id: 'fanning', img: 'assets/fanning/orb-blue.jpg' },
    { id: 'ongi', img: 'assets/ongi-run.jpg', pos: '50% 62%' },
    { id: 'gilbeot', img: 'assets/gilbeot/stop-render.jpg', pos: '50% 45%' },
    { id: 'portfolio-v2', img: 'assets/site-now-1.jpg' },
  ];
  const TITLE = { 'portfolio-v2': 'This site' }; WORKS.forEach(w => { TITLE[w.id] = w.name; });
  const SITE = { id: 'portfolio-v2', name: 'This site', job: 'web designer', words: ['ui design', 'web design', 'portfolio'] };
  /* 한국어 / English (lang.js) · 단어와 직종은 영어가 열쇠, 화면에는 고른 말로 */
  const L = () => (window.KYLang ? KYLang.get() : 'ko');
  const KO = {
    interaction: '인터랙션', color: '색', material: '소재', form: '형태', experiment: '실험', 'product design': '제품 디자인', 'solo project': '개인 작업',
    website: '웹사이트', 'graphic site': '그래픽 사이트', experimental: '실험적인', scientific: '과학적인', 'ui design': 'UI 디자인', 'graphic design': '그래픽 디자인', 'team project': '팀 작업',
    instagram: '인스타그램', exhibition: '전시', poster: '포스터', molting: '탈피', director: '디렉터',
    olympics: '올림픽', 'space design': '우주 디자인', future: '미래', '2056': '2056',
    joy: '기쁨', 'furniture design': '가구 디자인', classic: '고전', reinterpretation: '재해석', 'web design': '웹 디자인', portfolio: '포트폴리오',
    'universal design': '유니버설 디자인', 'service design': '서비스 디자인', accessibility: '접근성', bus: '버스', 'user research': '사용자 조사', 'service designer': '서비스 디자이너', Gilbeot: '길벗',
    'cmf designer': 'CMF 디자이너', 'graphic designer': '그래픽 디자이너', 'product designer': '제품 디자이너', 'web designer': '웹 디자이너', 'This site': '이 사이트',
  };
  const T = s => (L() === 'ko' && KO[s]) || s;
  const projNo = n => (L() === 'ko' ? '프로젝트 ' : 'Project ') + String(n).padStart(2, '0') + '.';
  /* 카드에 커서를 대면 나오는 한 줄 감상 (직접 고쳐 쓰기) */
  const FEEL = {
    'kelp-cmf': { ko: '말린 다시마가 빛을 받아 색이 바뀌는 걸 보고, 소재도 살아 있다는 걸 알았다', en: 'Watching dried kelp change colour in the light, I learned a material can be alive' },
    'morph-lab': { ko: '얼고 자라고 부식되는 순간을 화면 안에서 직접 일으켜 보는 게 즐거웠다', en: 'Making things freeze, grow and corrode on screen felt like a small experiment every time' },
    imago: { ko: '아직 완성되지 않은 채, 변화가 이미 시작된 순간을 그리고 싶었다', en: 'I wanted to show the moment change has begun, before anything is finished' },
    fanning: { ko: '위도 아래도 없는 곳의 스포츠를 상상하는 일은 생각보다 훨씬 자유로웠다', en: 'Imagining a sport with no up or down was freer than I expected' },
    ongi: { ko: '아이들이 함께 웃는 장면을 떠올리며 만들어서, 만드는 내내 즐거웠다', en: 'We kept picturing children laughing together, so making it was a joy' },
    'portfolio-v2': { ko: '내 작업들을 한곳에 모아 보니, 내가 무엇을 좋아하는지 보였다', en: 'Gathering my work in one place showed me what I love' },
  };
  const INSTA = 'aeong_99', MAIL = 'rosa090903@gmail.com', INSTA_URL = `https://www.instagram.com/${INSTA}/`;
  const tile = g => {
    const w = WORKS.find(x => x.id === g.id) || SITE, n = WORKS.indexOf(w) + 1, no = projNo(n || WORKS.length + 1);
    const med = g.video
      ? `<video src="${g.video}" poster="${g.img}" muted loop playsinline preload="none" style="object-position:${g.pos || '50% 50%'}"></video>`
      : `<img src="${g.img}" alt="" loading="lazy" style="object-position:${g.pos || '50% 50%'}">`;
    const f = FEEL[g.id] ? FEEL[g.id][L()] : '';
    return `<div class="tr-tile" role="link" tabindex="0" data-id="${g.id}" aria-label="${T(w.name)}">${med}<span class="tl"><span class="tl-top"><i>${no}</i><i>↘</i></span>${f ? `<span class="tl-q">“ ${f} ”</span>` : ''}<b class="tl-name">${T(w.name)}</b><span class="tl-job">${T(w.job)}</span></span></div>`;
  };
  const BG = { 'portfolio-v2': '#ececec' }; WORKS.forEach(w => { BG[w.id] = w.bg; });
  const NAME = 'KIM YEWON.', SUB = 'Portfolio';
  const INFO = { ko: `국민대학교 공업디자인학과<i></i><a href="${INSTA_URL}" target="_blank" rel="noopener">인스타그램 @${INSTA}</a>`, en: `kookmin univ. industrial design<i></i><a href="${INSTA_URL}" target="_blank" rel="noopener">instagram @${INSTA}</a>` };
  const INTRO = { ...WORKS[0], id: 'intro', imgs: [WORKS[0].imgs[0], { img: 'assets/gilbeot/stop-render.jpg' }, { img: 'assets/fanning/opening.jpg' }, { img: 'assets/ongi-run.jpg' }, { img: 'assets/video/morph-experiment.jpg' }, { img: 'assets/gilbeot/case-phone.jpg' }, { img: 'assets/fanning/action1.jpg' }, { img: 'assets/ongi2/o33.jpg' }, { img: 'assets/kelp-photo/k23.jpg' }], imgBox: CMF_BOX, box: { x: .5, w: .56, h: .15, fix: true, glue: true } };   // 첫 장: 같은 사진, 네모는 화면 아래에 딱 붙게
  const FOLLOW = .32;   // 네모가 커서를 따라가는 빠르기 (0~1)

  const root = document.documentElement, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const F = '"Pretendard Variable","Pretendard",sans-serif';
  const noise = fq => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${fq}' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
  const css = document.createElement('style');
  css.textContent = `
.tear{position:fixed;inset:0;z-index:300;overflow:hidden;background:#2a2a2a;color:#fff;font-family:${F};text-align:center}
.tr-s{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility 0s .9s}
.tr-s.on{opacity:1;visibility:visible;transition:opacity .9s ease}
.tr-s.same,.tear.init .tr-s,.tear.init .tr-top,.tear.init .tr-bot,.tear.init .tr-t,.tear.init .tr-w,.tear.init .tr-n{transition:none!important}
.tr-s img,.tr-s video{position:absolute;left:0;top:0;max-width:none;object-fit:cover;user-select:none;-webkit-user-drag:none}
.tr-bg{filter:blur(22px) saturate(.7) brightness(.6);scale:1.04;will-change:transform}   /* 원본 사진을 흐리게 (한 번 그려 두고 다시 계산하지 않도록 레이어로) */
.tr-g{position:absolute;inset:0;pointer-events:none}
.tr-bg,.tr-in img{transition:opacity 1.1s ease}
.tr-s.swap .tr-bg,.tr-s.swap .tr-in img{opacity:0}
.tr-s:not(.on) .tr-g{display:none}
.tr-g.hard{background:${noise('.85')};opacity:.9;mix-blend-mode:overlay}
.tr-g.soft{background:${noise('.95')};opacity:.22;mix-blend-mode:overlay;z-index:2}
.tr-in{position:absolute;inset:0}
.tr-box{position:absolute;left:0;top:0;border:1px solid rgba(255,255,255,.85);cursor:pointer;background:none;padding:0}
.tr-box:focus-visible{outline:1px solid #fff;outline-offset:4px}
.tr-n{position:absolute;left:0;top:0;margin:0;font:200 clamp(12px,.95vw,15px)/1 ${F};letter-spacing:-.02em;white-space:nowrap;pointer-events:none;text-shadow:0 0 12px rgba(0,0,0,.25)}
.tr-w{position:absolute;margin:0;font:200 clamp(11px,.85vw,14px)/1 ${F};letter-spacing:.02em;white-space:nowrap;text-shadow:0 0 12px rgba(0,0,0,.25);pointer-events:none}
.tr-t{position:absolute;left:0;top:0;margin:0;white-space:nowrap;text-shadow:0 0 18px rgba(0,0,0,.25);pointer-events:none}
.tr-t b{display:block;font:200 clamp(24px,2.6vw,42px)/1 ${F};letter-spacing:-.09em;text-align:left}
.tr-top,.tr-bot{position:absolute;left:50%;translate:-50% 0;margin:0;pointer-events:none;z-index:3;transition:opacity .7s ease}
.tr-top{width:max-content;top:clamp(22px,4vh,40px);transition:transform 1s cubic-bezier(.65,0,.25,1),opacity .7s ease}
.tear.at-intro .tr-top{transform:translateY(var(--name-y,45vh))}
.tr-top b{display:block;font:300 clamp(15px,1.25vw,20px)/1 ${F};letter-spacing:-.015em;text-shadow:0 0 24px rgba(0,0,0,.18)}
.tr-top{position:absolute}.tr-top-mk{position:absolute;left:50%;bottom:100%;translate:-50% 0;width:clamp(32px,2.6vw,42px);aspect-ratio:1175/543;margin:0 0 .9em;background:url(assets/mark.png) center/contain no-repeat;filter:drop-shadow(0 0 10px rgba(0,0,0,.2))}
/* 첫 화면: 서명을 크게 깔고, 이름과 설명글이 그 위에 겹친다 (겹친 곳은 글자색이 뒤집힌다) */
/* 첫 화면: 레퍼런스처럼 — 작은 크레딧 / 서명 위로 벌어진 큰 단어 / 양쪽 맞춘 문단 / 배지 */
.tr-hero{position:absolute;left:50%;top:47%;z-index:3;width:min(72vw,1060px);translate:-50% -50%;display:grid;justify-items:center;pointer-events:none;color:#f4f3ef;opacity:0;transition:opacity .7s ease}
.tear.at-intro .tr-hero{opacity:1;transition:opacity .9s ease .1s}
.tear.at-intro .tr-top{opacity:0;pointer-events:none}
.tr-cr{position:absolute;left:var(--cr-x,20vw);top:var(--cr-y,78vh);width:var(--cr-w,60vw);z-index:3;margin:0;display:flex;justify-content:space-between;gap:1.5em;pointer-events:none;color:#f4f3ef;font:100 clamp(8px,.62vw,10px)/1.4 ${F};font-weight:60;letter-spacing:.07em;text-transform:uppercase;opacity:0;transition:opacity .7s ease}
.tear.at-intro .tr-cr{opacity:1;transition:opacity .9s ease .3s}
.tr-cr>div{display:grid;align-content:start}
.tr-cr dt{opacity:.62}.tr-cr dd{margin:0}
.tr-cr,.tr-st2{display:none!important}
/* 서명 아래 문장: 레퍼런스처럼 서명 폭만큼 넓게, 가운데 정렬 */
.tr-hero .tr-par{display:block;width:100%;margin:clamp(10px,1.8vh,20px) 0 0;font:100 clamp(8px,.66vw,11px)/1.5 ${F};font-weight:45;letter-spacing:.07em;text-transform:uppercase;text-align:center!important;text-align-last:center!important;opacity:.9;-webkit-font-smoothing:antialiased}
html[data-lang="ko"] .tr-hero .tr-par{letter-spacing:-.01em}
@media (max-width:760px){.tr-hero .tr-par{font-size:9px;padding:0 2%}}
/* 서명 위 문장: 레퍼런스의 크레딧처럼 줄마다 들여쓰기가 계단처럼 엇갈린다 */
.tr-st2{justify-self:start;margin:0 0 clamp(26px,6vh,72px) 19%;font:100 clamp(8px,.66vw,11px)/1.5 ${F};font-weight:45;letter-spacing:.07em;text-transform:uppercase;opacity:.86;-webkit-font-smoothing:antialiased}
.tr-st2 span{display:block;padding-left:calc(var(--in) * 1em);white-space:nowrap}
html[data-lang="ko"] .tr-st2{letter-spacing:-.01em}
@media (max-width:760px){.tr-st2{margin-left:4%;font-size:9px}.tr-st2 span{padding-left:calc(var(--in) * .6em)}}
.tr-sg{position:relative;width:100%}
.tr-sign{display:block;width:100%;aspect-ratio:1412/368;background:url(assets/sign.png) center/contain no-repeat;opacity:.94;clip-path:inset(0 100% 0 0);transition:clip-path 0s .7s}
.tear.at-intro .tr-sign{clip-path:inset(0 0 0 0);transition:clip-path 1.8s cubic-bezier(.6,0,.25,1) .25s}
.tr-hw{position:absolute;left:0;right:0;top:30%;margin:0;display:flex;justify-content:space-between;padding:0 7% 0 9%;font:300 clamp(15px,1.75vw,28px)/1 ${F};letter-spacing:.02em;mix-blend-mode:difference;color:#fff}
.tr-par{width:min(41%,440px);margin:clamp(14px,2.4vh,24px) 0 0;font:100 clamp(8px,.62vw,10px)/1.35 ${F};font-weight:60;letter-spacing:.06em;text-align:justify;text-align-last:left}
.tr-badge{display:grid;justify-items:center;gap:.7em;margin:clamp(28px,6vh,64px) 0 0;font:100 clamp(8px,.62vw,10px)/1 ${F};font-weight:60;letter-spacing:.08em}
.tr-badge i{width:clamp(22px,1.8vw,30px);aspect-ratio:1175/543;background:url(assets/mark.png) center/contain no-repeat}
@media (max-width:760px){.tr-hero{width:92vw;top:45%}.tr-cr{display:grid;grid-template-columns:1fr 1fr;row-gap:.8em}.tr-cr>div:nth-child(even){text-align:right}.tr-hw{font-size:clamp(11px,3.4vw,15px);top:24%}.tr-par{text-align-last:auto}}
.tr-back{position:absolute;left:clamp(16px,3.4vw,52px);top:calc(clamp(16px,3.4vh,34px) - 4px);z-index:8;padding:6px 0;border:0;background:none;color:#fff;cursor:pointer;font:300 15px/1 ${F};letter-spacing:-.01em;filter:drop-shadow(0 0 1px rgba(0,0,0,.8)) drop-shadow(0 0 8px rgba(0,0,0,.35));transition:opacity .5s,translate .4s}
.tr-back:hover{translate:-4px 0}
html[data-lang="ko"] .tr-cr,html[data-lang="ko"] .tr-par,html[data-lang="ko"] .tr-badge{letter-spacing:-.01em}
html[data-lang="ko"] .tr-hw{letter-spacing:-.04em}
html[data-lang="ko"] .tr-par{text-align-last:center}
.tr-feed .tr-tile:nth-child(-n+4) .tl{padding-top:clamp(56px,7vh,72px)}
@media (max-width:760px){.tr-feed .tr-tile:nth-child(4) .tl{padding-top:clamp(16px,2.4vw,34px)}}
.tear.at-intro .tr-back{opacity:0;pointer-events:none}
.tr-top-mk{transition:opacity .5s ease}.tear .tr-top-mk{opacity:0}
.tr-top span{display:block;margin-top:.6em;font:200 clamp(9px,.7vw,11px)/1.4 ${F};letter-spacing:.05em;text-indent:.05em;white-space:nowrap}
.tr-bot{bottom:clamp(20px,4vh,40px);font:200 clamp(11px,.95vw,14px)/1.5 ${F};letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.tr-bot b{display:block;font:300 clamp(15px,1.4vw,21px)/1.2 ${F};letter-spacing:.04em}
.tear.at-intro .tr-bot,.tear.at-intro .tr-s.on .tr-t,.tear.at-intro .tr-s.on .tr-w,.tear.at-intro .tr-s.on .tr-n{opacity:0}
.tr-t,.tr-n{transition:opacity .7s ease}
.tr-rec{position:absolute;right:clamp(18px,3.4vw,52px);bottom:clamp(20px,4vh,40px);z-index:3;display:flex;flex-direction:column;align-items:flex-end;gap:5px;padding:0;border:0;background:none;color:#fff;font-family:${F};text-align:right;cursor:pointer;opacity:0;pointer-events:none;translate:0 8px;transition:opacity .6s ease,translate .6s ease;text-shadow:0 0 14px rgba(0,0,0,.3)}
.tr-lk{position:absolute;inset:0;z-index:3;pointer-events:none}
/* 단어에 커서를 대면: 이어진 작업들이 작은 네모 창으로 열린다 (선 없이) */
.tr-lk button{position:absolute;display:block;padding:0;border:0;background:none;color:#fff;font-family:${F};text-align:left;cursor:pointer;opacity:0;transform-origin:var(--ox,0) 50%;scale:.82;transition:opacity .45s ease var(--d,0s),scale .6s cubic-bezier(.2,.8,.2,1) var(--d,0s)}
.tr-lk.on button{opacity:1;scale:1;pointer-events:auto}
.tr-lk .lk-box{display:block;width:var(--bw,150px);height:var(--bh,100px);overflow:hidden;border:1px solid rgba(255,255,255,.85);clip-path:inset(50% 50% 50% 50%);transition:clip-path .7s cubic-bezier(.7,0,.2,1) var(--d,0s)}
.tr-lk.on .lk-box{clip-path:inset(0 0 0 0)}
.tr-lk img{width:100%;height:100%;object-fit:cover;display:block;transition:scale .8s cubic-bezier(.2,.8,.2,1)}
.tr-lk button:hover img{scale:1.08}
.tr-lk b{display:block;margin-top:8px;font:200 14px/1 ${F};letter-spacing:-.04em;text-shadow:0 0 12px rgba(0,0,0,.35)}
/* 한국어 / English: 첫 장에서 고르고, 그다음엔 오른쪽 위에서 바꾼다 */
.tr-lang{position:absolute;left:50%;top:calc(50% + clamp(46px,7vh,80px));translate:-50% 0;z-index:5;display:flex;gap:clamp(26px,3vw,48px);opacity:0;pointer-events:none;transition:opacity .7s ease}
.tear.gate .tr-lang{opacity:1;pointer-events:auto}
.tr-lang button,.tr-lg button{padding:4px 0;border:0;background:none;color:#fff;font:200 clamp(14px,1.15vw,18px)/1 ${F};letter-spacing:.02em;cursor:pointer;opacity:.55;transition:opacity .4s;text-shadow:0 0 16px rgba(0,0,0,.3)}
.tr-lang button:hover,.tr-lang button:focus-visible,.tr-lg button.on,.tr-lg button:hover{opacity:1}
.tr-lang button:focus-visible{outline:none}
.tr-lg{position:absolute;right:calc(clamp(16px,3.4vw,52px) + 62px);top:calc(clamp(16px,3.4vh,34px) + 1px);z-index:6;display:flex;gap:14px;transition:opacity .6s}
.tr-lg button{font-size:12px}
.tear.gate .tr-lg{opacity:0;pointer-events:none}
.tr-top{pointer-events:auto;cursor:pointer}
.tr-top b{transition:opacity .3s}.tr-top:hover b{opacity:.7}
.tr-bot a{color:inherit;text-decoration:none;pointer-events:auto}
.tr-bot i{display:inline-block;width:2.2em}
html[data-lang="ko"] .tr-w,html[data-lang="ko"] .tr-n{letter-spacing:-.06em}
html[data-lang="ko"] .tr-bot,html[data-lang="ko"] .tr-bot b{letter-spacing:-.03em}
html[data-lang="ko"] .tl-name{font-size:clamp(19px,2.2vw,34px);white-space:nowrap}
html[data-lang="ko"] .tl-q{letter-spacing:-.07em}
html[data-lang="ko"] .tl-job,html[data-lang="ko"] .tl-top,html[data-lang="ko"] .tr-works,html[data-lang="ko"] .tr-rec b{letter-spacing:-.06em}
html[data-lang="ko"] .tl-name{letter-spacing:-.09em}
.tear.at-intro .tr-lk,.tear.at-gal .tr-lk{display:none}
@media (max-width:760px){.tr-lk .lk-box{width:var(--bw);height:var(--bh)}}
.tr-w.caught{text-shadow:0 0 14px rgba(255,255,255,.55)}
@media (max-width:760px){.tr-gal{padding-top:76px!important}}
.tr-rec.on{opacity:1;pointer-events:auto;translate:0 0}
.tr-rec small{font:200 11px/1 ${F};letter-spacing:.02em;opacity:.75}
.tr-rec b{font:200 clamp(18px,1.6vw,26px)/1 ${F};letter-spacing:-.05em}
.tr-rec span{font:200 11px/1 ${F};opacity:.75}
.tear.at-intro .tr-rec,.tear.at-gal .tr-rec{opacity:0;pointer-events:none}
@media (max-width:760px){.tr-rec{display:none}}
.tr-w{transition:opacity .7s ease,translate .7s cubic-bezier(.2,.8,.2,1)}
.tear.at-gal .tr-top,.tear.at-gal .tr-bot{opacity:0}
.tr-gal{position:absolute;inset:0;z-index:4;overflow-y:auto;overscroll-behavior:contain;background:#121212;opacity:0;visibility:hidden;transition:opacity .9s ease,visibility 0s .9s;
  display:flex;flex-direction:column;align-items:center;justify-content:center;padding:clamp(18px,4vh,40px) 0}
.tear.at-gal .tr-gal{opacity:1;visibility:visible;transition:opacity .9s ease}
.tr-fw{width:min(90vw,calc(88vh * .8 + 24px));display:grid;grid-template-columns:1fr 1fr;row-gap:clamp(12px,2.2vh,22px)}
.tr-fw>p{margin:0;font:200 clamp(16px,1.7vw,26px)/1 ${F};letter-spacing:-.03em;color:#8d929b;text-align:left}
.tr-fw>p.r{text-align:right}
.tr-feed{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.tr-tile{position:relative;aspect-ratio:4/5;overflow:hidden;border:0;padding:0;background:#000;cursor:pointer;color:#fff;text-align:left;font-family:${F}}
.tr-tile img,.tr-tile video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .9s cubic-bezier(.6,0,.2,1),opacity .9s ease}
.tr-tile:hover img,.tr-tile:hover video,.tr-tile:focus-visible img,.tr-tile:focus-visible video{transform:translateX(-28%);opacity:0}
.tr-tile::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.55),rgba(0,0,0,0) 58%),linear-gradient(to bottom,rgba(0,0,0,.25),rgba(0,0,0,0) 22%);transition:opacity .9s ease,transform .9s cubic-bezier(.6,0,.2,1)}
.tr-tile:hover::after,.tr-tile:focus-visible::after{opacity:0;transform:translateX(-28%)}
.tr-tile .tl{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;padding:7% 8%;pointer-events:none;text-shadow:0 1px 18px rgba(0,0,0,.35);transition:color .6s ease,text-shadow .6s}
.tr-tile:hover .tl,.tr-tile:focus-visible .tl{text-shadow:none}
.tl-top{display:flex;justify-content:space-between;font:200 clamp(9px,.7vw,11px)/1 ${F};letter-spacing:-.01em}
.tl-top i{font-style:normal}
.tl-q{position:absolute;left:9%;right:9%;top:50%;translate:0 -50%;font:200 clamp(14px,1.2vw,19px)/1.55 ${F};letter-spacing:-.02em;text-align:center;word-break:keep-all;opacity:0;transition:opacity .7s ease .15s}
.tr-tile:hover .tl-q,.tr-tile:focus-visible .tl-q{opacity:1}
.tl-name,.tl-job{transition:opacity .5s ease}
.tr-tile:hover .tl-name,.tr-tile:hover .tl-job,.tr-tile:focus-visible .tl-name,.tr-tile:focus-visible .tl-job{opacity:0}
.tl-name{margin-top:auto;font:200 clamp(22px,2.6vw,40px)/.95 ${F};letter-spacing:-.06em;text-transform:uppercase}
.tl-job{margin-top:.7em;font:200 clamp(10px,.8vw,13px)/1.3 ${F};letter-spacing:-.01em}
/* 연락처: 작업 페이지 글과 같은 배치 (작은 라벨 줄 + 큰 글씨) */
.tr-ct{grid-column:1/-1;display:flex;flex-direction:column;align-items:flex-start;gap:.15em;margin-top:clamp(18px,5vh,56px);text-align:left}
.tr-ct-top{align-self:stretch;display:flex;justify-content:space-between;margin:0 0 clamp(10px,2.4vh,24px);font:200 12px/1.3 ${F};color:#8d929b}
.tr-ct-b{color:#f2f2f0;text-decoration:none;font:200 clamp(24px,3.4vw,52px)/1.08 ${F};letter-spacing:-.06em;transition:opacity .3s}
.tr-ct-b:hover{opacity:.55}
html[data-lang="ko"] .tr-ct-top{letter-spacing:-.05em}
html[data-lang="ko"] .tl-name{font-size:clamp(19px,2.2vw,34px);white-space:nowrap}
html[data-lang="ko"] .tl-q{font-family:"Nanum Myeongjo",serif;font-weight:400;letter-spacing:-.075em}
.tl-me{display:flex;justify-content:space-between;gap:8px;margin-top:1.3em;font:200 clamp(8px,.66vw,11px)/1 ${F};letter-spacing:0;white-space:nowrap}
.tl-me a{color:inherit;text-decoration:none;pointer-events:auto;transition:opacity .3s}
.tl-me a:hover{opacity:.6}
.tr-fw>p a{color:inherit;text-decoration:none}
.tr-tile:focus-visible{outline:none}
.tr-x{position:fixed;z-index:400;overflow:hidden;transition:left .8s cubic-bezier(.7,0,.2,1),top .8s cubic-bezier(.7,0,.2,1),width .8s cubic-bezier(.7,0,.2,1),height .8s cubic-bezier(.7,0,.2,1)}
.tr-x img,.tr-x video{width:100%;height:100%;object-fit:cover;display:block}
.tr-x i{position:absolute;inset:0;opacity:0;transition:opacity .45s ease}
.tr-x.done i{opacity:1}
html.tear-on .snd-chip{opacity:0;pointer-events:none}
@media (max-width:760px){.tr-lg{right:calc(clamp(16px,3.4vw,52px) + 50px)}.tr-bot{white-space:normal;width:88vw}.tr-gal{justify-content:flex-start}.tr-feed{grid-template-columns:1fr 1fr}.tr-fw{width:92vw}}
/* 카드 화면: 카드가 화면 가득 + 매거진 배치 */
.tr-gal{display:block!important;padding:0!important}
.tr-fw{width:100%!important;display:block}
.tr-feed{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);gap:0;height:100vh;height:100svh}
.tr-tile{aspect-ratio:auto;height:100%;min-height:0}.tr-feed .tr-tile:first-child{grid-row:span 2}
.tr-tile .tl{padding:clamp(16px,2.4vw,34px)}
.tl-name{font-size:clamp(30px,4vw,72px)!important;line-height:.9}
.tl-job{align-self:flex-start;margin-top:.9em;padding:.18em .42em .22em;background:#fff;color:#111;text-shadow:none;font-size:clamp(11px,.9vw,14px)}
.tr-ct{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:1.6vw;align-items:start;margin:0;padding:clamp(80px,16vh,180px) clamp(16px,3.4vw,52px) clamp(80px,16vh,170px);color:#f2f2f0}
.tr-ct-mk{grid-column:1/3;grid-row:1;width:clamp(36px,3.6vw,60px);aspect-ratio:1175/543;margin-top:.6em;background:url(assets/mark.png) center/contain no-repeat}
.tr-ct-q{grid-column:3/-1;grid-row:1;margin:0;font:200 clamp(56px,9vw,170px)/.9 ${F};letter-spacing:-.06em}
.tr-ct-h{grid-column:3/11;grid-row:2;margin:clamp(18px,3vh,36px) 0 0;font:400 clamp(20px,2vw,34px)/1.34 ${F};letter-spacing:-.025em}
.tr-ct-h span{background:#f2f2f0;color:#121212;padding:.02em .22em .06em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.tr-ct-p{grid-column:3/9;grid-row:3;margin-top:clamp(56px,12vh,150px);font:400 clamp(15px,1.22vw,20px)/1.55 ${F};letter-spacing:-.01em}
.tr-ct-p p{margin:0 0 1em}
.tr-school{color:#8d929b}
.tr-home{margin-top:clamp(40px,8vh,90px);padding:0;border:0;background:none;color:#f2f2f0;cursor:pointer;font:200 clamp(15px,1.2vw,19px)/1 ${F};letter-spacing:-.02em;transition:opacity .3s}.tr-home:hover{opacity:.55}
.tr-book{display:block;width:34px;height:34px;text-decoration:none}.tr-book-ic{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}.tr-book+.tr-home{margin-top:18px}
.tr-ct-l{display:flex;flex-wrap:wrap;gap:.2em 1.6em}
.tr-ct-b{font:inherit!important;letter-spacing:inherit!important;color:#f2f2f0}
html[data-lang="ko"] .tr-ct-p{letter-spacing:-.03em}
@media (max-width:760px){.tr-feed{grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr)}.tl-name{font-size:clamp(22px,7vw,34px)!important}.tr-ct-mk{grid-column:1/-1;margin:0 0 18px}.tr-ct-q{grid-column:1/-1;grid-row:2;font-size:clamp(44px,13vw,64px)}.tr-ct-h{grid-column:1/-1;grid-row:3}.tr-ct-p{grid-column:1/-1;grid-row:4;margin-top:9vh}}
`;
  document.head.appendChild(css);

  /* ---------- 만들기 (첫 장 + 작업들 + 사진 화면) ---------- */
  const SL = [INTRO, ...WORKS], GAL = SL.length;
  SL.forEach(w => { w.fixF = w.video ? true : !!(w.imgs ? w.imgs[0].f : true); });
  const media = (w, i) => w.video
    ? `<video src="${w.video}" poster="${w.img}" muted loop playsinline autoplay preload="${i < 3 ? 'auto' : 'metadata'}" aria-label="${w.name || ''}"></video>`
    : `<img src="${w.img}" alt="${w.name || ''}" ${i > 2 ? 'loading="lazy"' : ''}>`;
  const el = document.createElement('section'); el.className = 'tear init';   // 처음 열 때는 서서히 나타나지 않고 바로 또렷하게 el.setAttribute('aria-label', 'Kim Yewon portfolio');
  el.innerHTML = SL.map((w, i) => `
    <div class="tr-s" data-i="${i}">
      <img class="tr-bg" src="${w.img}" alt="" ${i > 2 ? 'loading="lazy"' : ''}>
      <div class="tr-g hard"></div>
      <div class="tr-in">${media(w, i)}</div>
      <button class="tr-box" type="button" aria-label="${w.name} 자세히 보기"></button>
      ${i ? `<p class="tr-n">${projNo(i)}</p>
      ${w.words.map(t => `<p class="tr-w" data-k="${t}">${T(t)}</p>`).join('')}
      <p class="tr-t"><b>${w.name}</b></p>` : ''}
    </div>`).join('') + `
    <div class="tr-g soft"></div>
    <div class="tr-hero">
      <p class="tr-st2"></p>
      <div class="tr-sg"><i class="tr-sign" aria-hidden="true"></i><p class="tr-hw"><span>KIM</span><span>YEWON.</span><span>PORTFOLIO</span></p></div>
      <p class="tr-par">AN ONGOING EXPLORATION OF FORM, FUNCTION AND FEELING. SELECTED PROJECTS EXPLORING THE RELATIONSHIP BETWEEN PEOPLE AND DESIGN.</p>
      <p class="tr-badge"><i aria-hidden="true"></i><span>2024 — 2026</span></p>
    </div>
    <button class="tr-back" type="button"></button>
    <dl class="tr-cr">
      <div><dt>Designed by</dt><dd>KIM YEWON</dd></div>
      <div><dt>Kookmin University</dt><dd>Industrial Design</dd></div>
      <div><dt>Selected projects</dt><dd>KELP CMF, morph lab., IMAGO, FANNING, Ongijongi, Gilbeot</dd></div>
      <div><dt>Instagram</dt><dd>@${INSTA}</dd></div>
    </dl>
    <h1 class="tr-top" role="link" tabindex="0" aria-label="KIM YEWON, works"><i class="tr-top-mk" aria-hidden="true"></i><b>${NAME}</b><span>${SUB}</span></h1>
    <div class="tr-lg" role="group" aria-label="Language"><button type="button" data-l="ko">KO</button><button type="button" data-l="en">EN</button></div>
    <button class="tr-rec" type="button"></button>
    <div class="tr-lk"></div>
    <p class="tr-bot"><b class="tr-job"></b><span class="tr-info"></span></p>
    <div class="tr-gal" data-lenis-prevent><div class="tr-fw"><div class="tr-feed"></div><div class="tr-ct"><i class="tr-ct-mk" aria-hidden="true"></i><p class="tr-ct-q">${NAME}</p><p class="tr-ct-h"><span>${SUB}</span></p><div class="tr-ct-p"><p class="tr-school"></p><p class="tr-ct-l"><a class="tr-ct-b" href="${INSTA_URL}" target="_blank" rel="noopener">@${INSTA}</a><a class="tr-ct-b" href="mailto:${MAIL}">${MAIL}</a><a class="tr-ct-b" href="https://www.are.na/yewon-kim-qtztbwpksaq" target="_blank" rel="noopener">Are.na</a></p><a class="tr-home tr-book" href="book.html"><svg class="tr-book-ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 8.5C13 6.6 8.6 6 4 6.4v17.2c4.6-.4 9 .2 12 2.1 3-1.9 7.4-2.5 12-2.1V6.4C23.4 6 19 6.6 16 8.5Z"/><path d="M16 8.5v17.2"/></svg></a><button type="button" class="tr-home"></button></div></div></div></div>`;
  document.body.appendChild(el);
  root.classList.add('tear-on');
  const rec = el.querySelector('.tr-rec'), lk = el.querySelector('.tr-lk'), slides = [...el.querySelectorAll('.tr-s')], job = el.querySelector('.tr-job'), top = el.querySelector('.tr-top'), gal = el.querySelector('.tr-gal'), feed = el.querySelector('.tr-feed');
  /* 고른 말로 글자 바꾸기 */
  function applyLang() {
    const l = L();
    slides.forEach((s, i) => {
      if (!i) return;
      s.querySelector('.tr-n').textContent = projNo(i);
      s.querySelectorAll('.tr-w').forEach(p => { p.textContent = T(p.dataset.k); });
    });
    el.querySelector('.tr-info').innerHTML = INFO[l];
    const HERO = {
      ko: { cr: [['디자인', '김예원'], ['국민대학교', '공업디자인학과'], ['작업', 'KELP CMF, morph lab., IMAGO, FANNING, 옹기종기, 길벗'], ['인스타그램', '@' + INSTA]],
        hw: ['김', '예원.', '포트폴리오'], par: '형태와 기능, 그리고 감정을 향한 계속되는 탐구. 사람과 디자인 사이의 관계를 탐구한 작업들.',
        st: ['형태와 기능,', '그리고 감정을 향한', '계속되는 탐구.', '사람과 디자인', '사이의 관계를 탐구한', '작업들.'] },
      en: { cr: [['Designed by', 'KIM YEWON'], ['Kookmin University', 'Industrial Design'], ['Selected projects', 'KELP CMF, morph lab., IMAGO, FANNING, Ongijongi, Gilbeot'], ['Instagram', '@' + INSTA]],
        hw: ['KIM', 'YEWON.', 'PORTFOLIO'], par: 'AN ONGOING EXPLORATION OF FORM, FUNCTION AND FEELING. SELECTED PROJECTS EXPLORING THE RELATIONSHIP BETWEEN PEOPLE AND DESIGN.',
        st: ['An ongoing exploration', 'of form, function', 'and feeling.', 'Selected projects exploring', 'the relationship', 'between people and design.'] },
    }[l];
    el.querySelector('.tr-cr').innerHTML = `<p class="tr-cr-p">${HERO.par}</p>`;   // 사진 네모 바로 위: 이름 밑에 있던 문장 (디자인 · 학교 · 작업 · 인스타그램 줄은 뺐다)
    el.querySelector('.tr-hw').innerHTML = HERO.hw.map(w => `<span>${w}</span>`).join('');
    el.querySelector('.tr-par').textContent = HERO.par;
    const IN = [0, 11, 5, 14, 8, 12];
    el.querySelector('.tr-st2').innerHTML = HERO.st.map((t, k) => `<span style="--in:${IN[k] || 0}">${t}</span>`).join('');
    el.querySelector('.tr-back').textContent = l === 'ko' ? '← 뒤로' : '← Back';
    el.querySelector('.tr-home').textContent = l === 'ko' ? '처음으로 ↑' : 'Back to start ↑';
    el.querySelector('.tr-book').setAttribute('aria-label', l === 'ko' ? '책으로 보기' : 'Read as a book'); el.querySelector('.tr-book').title = l === 'ko' ? '책으로 보기' : 'Read as a book';
    el.querySelector('.tr-school').textContent = l === 'ko' ? '국민대학교 공업디자인학과' : 'Kookmin Univ. Industrial Design';
    feed.innerHTML = GALLERY.map(tile).join('');
    if (cur === GAL) feed.querySelectorAll('img').forEach(g => g.loading = 'eager');
    if (cur && cur < GAL) job.textContent = T(SL[cur].job);
    el.querySelectorAll('.tr-lg button').forEach(b => b.classList.toggle('on', b.dataset.l === l));
    if (lay.length) placeAll();
  }
  const pickLang = v => { if (window.KYLang) KYLang.set(v); else applyLang(); el.classList.remove('gate'); };
  el.querySelectorAll('.tr-lang button, .tr-lg button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); pickLang(b.dataset.l); }));
  addEventListener('langchange', applyLang);
  /* 이름(로고)을 누르면 바로 카드 화면으로 */
  const toCards = () => { if (going || cur === GAL) return; lock = 0; show(GAL); };
  top.addEventListener('click', toCards);
  top.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); toCards(); } });

  /* ---------- 알고리즘 5 · 네모가 사진에서 가장 또렷한 곳을 스스로 찾는다 ----------
     사진을 작게 줄여 밝기의 변화량(소벨 엣지) 지도를 만들고, 네모 크기의 창을 사진 위로 미끄러뜨리며
     엣지가 가장 많이 모인 자리(= 형태 · 질감 · 글자가 몰린 곳)를 고른다. 가장자리보다 가운데를 조금 더 좋아한다. */
  const EN = {};
  function energy(img) {
    const src = img.currentSrc || img.src; if (src in EN) return EN[src];
    try {
      const gw = 72, gh = Math.max(8, Math.round(gw * img.naturalHeight / img.naturalWidth));
      const c = document.createElement('canvas'); c.width = gw; c.height = gh;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, gw, gh);
      const d = g.getImageData(0, 0, gw, gh).data, L = new Float32Array(gw * gh);
      for (let i = 0; i < gw * gh; i++) L[i] = .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2];
      const S = new Float64Array((gw + 1) * (gh + 1));   // 적분 영상: 어떤 창이든 합을 한 번에
      for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
        let e = 0;
        if (x > 0 && y > 0 && x < gw - 1 && y < gh - 1) {
          const p = (xx, yy) => L[yy * gw + xx];
          const sx = p(x + 1, y - 1) + 2 * p(x + 1, y) + p(x + 1, y + 1) - p(x - 1, y - 1) - 2 * p(x - 1, y) - p(x - 1, y + 1);
          const sy = p(x - 1, y + 1) + 2 * p(x, y + 1) + p(x + 1, y + 1) - p(x - 1, y - 1) - 2 * p(x, y - 1) - p(x + 1, y - 1);
          e = Math.hypot(sx, sy);
        }
        S[(y + 1) * (gw + 1) + x + 1] = e + S[y * (gw + 1) + x + 1] + S[(y + 1) * (gw + 1) + x] - S[y * (gw + 1) + x];
      }
      return EN[src] = { gw, gh, S };
    } catch (e) { return EN[src] = null; }   // 다른 곳의 사진이라 읽을 수 없으면 가운데
  }
  function bestFocus(E, fw, fh) {
    const { gw, gh, S } = E, ww = Math.max(2, Math.min(gw, Math.round(fw * gw))), wh = Math.max(2, Math.min(gh, Math.round(fh * gh)));
    let best = -1, bx = (gw - ww) / 2, by = (gh - wh) / 2;
    for (let y = 0; y <= gh - wh; y++) for (let x = 0; x <= gw - ww; x++) {
      const sum = S[(y + wh) * (gw + 1) + x + ww] - S[y * (gw + 1) + x + ww] - S[(y + wh) * (gw + 1) + x] + S[y * (gw + 1) + x];
      const cx = (x + ww / 2) / gw - .5, cy = (y + wh / 2) / gh - .5, v = sum * (1 - .7 * Math.hypot(cx, cy));
      if (v > best) { best = v; bx = x; by = y; }
    }
    return [(bx + ww / 2) / gw, (by + wh / 2) / gh];
  }

  /* ---------- 자리 잡기: 사진은 화면을 덮고, 네모는 사진의 f 점에 ---------- */
  const lay = [];
  const nat = m => m.tagName === 'VIDEO' ? [m.videoWidth, m.videoHeight] : [m.naturalWidth, m.naturalHeight];
  const phoneBox = b => innerWidth < 760 ? { ...b, x: .5, w: Math.min(.88, b.w * 2.2), h: Math.min(.5, b.h) } : b;
  function place(i) {
    const s = slides[i], w = SL[i], W = innerWidth, H = innerHeight;
    const b = phoneBox(w.box), ib = phoneBox(w.imgBox || w.box);
    const bw = b.w * W, bh = b.h * H; let cx = b.x * W, cy = b.glue ? H - bh / 2 : b.y * H;
    const ms = s.querySelectorAll('img,video'), [nw, nh] = nat(ms[0]);
    if (nw) {
      const k = Math.max(W / nw, H / nh) * w.z, iw = nw * k, ih = nh * k, ix = ib.x * W, iy = ib.y * H;   // imgBox: 다른 장과 사진 자리를 맞출 때
      if (!w.fixF && ms[0].tagName === 'IMG') { const E = energy(ms[0]); w.f = E ? bestFocus(E, bw / iw, bh / ih) : [.5, .5]; }   // 알고리즘 5
      const L = Math.min(0, Math.max(W - iw, ix - w.f[0] * iw)), T = Math.min(0, Math.max(H - ih, iy - w.f[1] * ih));
      ms.forEach(g => Object.assign(g.style, { width: `${iw}px`, height: `${ih}px`, left: `${L}px`, top: `${T}px` }));
      if (!b.fix) { cx = L + w.f[0] * iw; cy = T + w.f[1] * ih; }   // 사진이 더 밀리지 않으면 네모가 f 점으로
    }
    const old = lay[i], l = lay[i] = { bw, bh, fx: !!b.fix, glue: !!b.glue, cx: b.glue ? cx : clampX(cx, bw), cy: b.glue ? cy : clampY(cy, bh, b.fix) };
    ['x', 'y', 'w', 'h'].forEach(k => { l[k] = old && old[k] != null && !old.big ? old[k] : { x: l.cx, y: l.cy, w: bw, h: bh }[k]; });
    if (i) {   // 단어: 처음 네모 자리 둘레에 왼쪽 · 오른쪽 번갈아 (자리가 없으면 네모 안쪽 가장자리)
      const bx = l.cx - bw / 2, by = l.cy - bh / 2, g = Math.max(36, W * .06);
      const ws = [...s.querySelectorAll('.tr-w')], rows = Math.ceil(ws.length / 2), room = Math.min(bx, W - bx - bw) > 150;
      ws.forEach((p, k) => {
        const r = k >> 1, right = k % 2 === 1, wob = ((r * 37 + k * 11) % 10) / 10;
        const y = by + bh * ((r + .5) / rows) + (wob - .5) * bh * .12, pw = p.offsetWidth || 90;
        const x = room ? (right ? bx + bw + g * (.5 + wob * 1.4) : bx - pw - g * (.5 + wob * 1.4)) : (right ? bx + bw - pw - 18 : bx + 18);
        const L2 = Math.min(W - pw - 16, Math.max(16, x)), T2 = Math.min(H * .86, Math.max(H * .12, y)); p._b = [L2, T2, pw, p.offsetHeight || 14];
        Object.assign(p.style, { left: `${L2}px`, top: `${T2}px` });
      });
    } else {   // 첫 장의 이름: 화면 정가운데
      top.style.setProperty('--name-y', `${H / 2 - top.offsetHeight / 2 - top.offsetTop}px`);
    }
    frame(i);
  }
  function clampX(x, bw) { const W = innerWidth; return Math.min(W * .97 - bw / 2, Math.max(W * .03 + bw / 2, x)); }
  function clampY(y, bh, fx) { const H = innerHeight; return Math.min(H * (fx ? .84 : .74) - bh / 2, Math.max(H * .125 + bh / 2, y)); }
  function frame(i) {
    const s = slides[i], l = lay[i]; if (!l) return;
    const W = innerWidth, H = innerHeight, bx = l.x - l.w / 2, by = l.y - l.h / 2;
    s.querySelector('.tr-in').style.clipPath = `inset(${by}px ${W - bx - l.w}px ${H - by - l.h}px ${bx}px)`;
    Object.assign(s.querySelector('.tr-box').style, { width: `${l.w}px`, height: `${l.h}px`, transform: `translate(${bx}px,${by}px)` });
    const tt = s.querySelector('.tr-t'), nn = s.querySelector('.tr-n');
    if (tt) tt.style.transform = `translate(${bx}px,${Math.min(H * (l.fx ? .86 : .78), by + l.h + Math.max(14, H * .022))}px)`;
    if (nn) nn.style.transform = `translate(${bx}px,${by - 10}px) translateY(-100%)`;   // 네모 왼쪽 위
    if (i === 0) {   // 첫 화면 크레딧: 아래 네모와 같은 폭, 네모 바로 위
      const cr = el.querySelector('.tr-cr');
      cr.style.setProperty('--cr-x', `${bx}px`); cr.style.setProperty('--cr-w', `${l.w}px`);
      cr.style.setProperty('--cr-y', `${by - cr.offsetHeight - Math.max(12, H * .018)}px`);
    }
  }
  const placeAll = () => slides.forEach((_, i) => place(i));
  slides.forEach((s, i) => {
    const m = s.querySelector('.tr-in img, .tr-in video');
    m.addEventListener(m.tagName === 'VIDEO' ? 'loadedmetadata' : 'load', () => place(i));
    s.querySelector('.tr-bg').addEventListener('load', () => place(i));
  });

  /* ---------- 커서를 따라가는 네모 · 자리를 옮길 때 부드럽게 ---------- */
  let mx = null, my = null, shownAt = 0;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX; my = e.clientY; repel(); } }, { passive: true });
  document.addEventListener('pointerleave', () => { mx = my = null; repel(); });
  /* ---------- 알고리즘 2 · 단어 그래프 추천 ----------
     작업마다 단어가 있고, 단어끼리는 같은 갈래(GROUP)로 이어져 있다. 커서가 스친 단어들을 모아
     같은 단어(3점) · 같은 갈래 단어(1점)를 가장 많이 가진 다른 작업을 "see also"로 띄운다. */
  const GROUP = {
    make: ['product design', 'furniture design', 'space design', 'form', 'material'],
    lab: ['experiment', 'experimental', 'scientific', 'interaction', 'color'],
    graphic: ['graphic design', 'graphic site', 'poster', 'instagram', 'ui design', 'website', 'exhibition'],
    people: ['team project', 'solo project', 'director', 'joy'],
    time: ['future', '2056', 'classic', 'reinterpretation', 'molting', 'olympics'],
  };
  const grp = {}; Object.entries(GROUP).forEach(([g, ws]) => ws.forEach(x => { grp[x] = g; }));
  const seen = new Set(); let recFor = -1;
  function touch(word) {
    if (seen.has(word)) return; seen.add(word);
    const me = SL[cur]; let best = null;
    WORKS.forEach(o => {
      if (o.id === me.id) return;
      let sc = 0, why = null;
      seen.forEach(a => o.words.forEach(b => { const v = a === b ? 3 : grp[a] && grp[a] === grp[b] ? 1 : 0; if (v) { sc += v; if (!why || v === 3) why = a === b ? a : `${a} ~ ${b}`; } }));
      if (sc && (!best || sc > best.sc)) best = { o, sc, why };
    });
    if (!best) return;
    recFor = SL.indexOf(best.o);
    rec.innerHTML = `<small>see also</small><b>${best.o.name}</b>`;
    rec.classList.add('on');
  }
  /* 단어에 커서를 대면: 그 단어와 이어진 다른 작업들이 선으로 이어져 펼쳐진다 (같은 단어 3점 · 같은 갈래 1점) */
  const links = word => WORKS.filter(o => o.id !== SL[cur].id).map(o => {
    let sc = 0, hit = '';
    o.words.forEach(b => { sc += b === word ? 3 : grp[word] && grp[word] === grp[b] ? 1 : 0; });
    hit = o.words.includes(word) ? word : o.words.find(b => grp[word] && grp[b] === grp[word]) || '';
    return { o, sc, hit };
  }).filter(x => x.sc).sort((a, b) => b.sc - a.sc).slice(0, 3);
  let lkWord = null, lkHide = 0;
  function openLinks(p) {
    const word = p.dataset.k; if (lkWord === word) { clearTimeout(lkHide); return; }
    const ls = links(word); if (!ls.length) return;
    lkWord = word; clearTimeout(lkHide);
    // 단어 옆으로 작은 네모들이 나란히 (화면 가운데 쪽으로), 칸이 모자라면 아래로 접힌다
    const rr = p.getBoundingClientRect(), b = [rr.left, rr.top, rr.width, rr.height], W = innerWidth, H = innerHeight, cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2, right = cx < W / 2;
    const bw = Math.round(Math.min(170, Math.max(110, W * .1))), bh = Math.round(bw * .7), gap = 14, step = bw + gap, n = ls.length;
    const x0 = right ? b[0] + b[2] + 28 : b[0] - 28 - step * n + gap;
    const fits = right ? x0 + step * n < W - 16 : x0 > 16;
    const pos = ls.map((_, k) => fits
      ? [x0 + k * step, Math.min(H - bh - 40, Math.max(70, cy - bh / 2))]
      : [right ? Math.min(W - bw - 16, b[0] + b[2] + 28) : Math.max(16, b[0] - 28 - bw), Math.min(H - (bh + 32) * (n - k) - 10, Math.max(70, cy - (bh + 32) * n / 2 + k * (bh + 32)))]);
    lk.classList.remove('on');
    lk.innerHTML = ls.map((x, k) => `<button type="button" data-i="${SL.indexOf(x.o)}" style="left:${pos[k][0]}px;top:${pos[k][1]}px;--bw:${bw}px;--bh:${bh}px;--ox:${right ? '0' : '100%'};--d:${k * .09}s"><span class="lk-box"><img src="${(x.o.imgs ? x.o.imgs[0].img : x.o.img)}" alt=""></span><b>${x.o.name}</b></button>`).join('');
    requestAnimationFrame(() => lk.classList.add('on'));
  }
  function closeLinks() { clearTimeout(lkHide); lkHide = setTimeout(() => { lk.classList.remove('on'); lkWord = null; }, 900); }
  // 커서 둘레의 단어들은 비켜난다
  let caught = null;   // 잡힌 단어
  const onWord = (p, pad) => { const r = p.getBoundingClientRect(); return mx >= r.left - pad && mx <= r.right + pad && my >= r.top - pad && my <= r.bottom + pad; };
  function catchWord(p) {
    caught = p; p.classList.add('caught'); if (window.KYSnd) KYSnd.word([...p.parentNode.children].indexOf(p));
    const t = getComputedStyle(p).translate; p.style.transition = 'opacity .7s ease'; p.style.translate = t === 'none' ? '' : t;   // 그 자리에 멈춘다
    touch(p.dataset.k); openLinks(p);
  }
  function release() { if (!caught) return; caught.classList.remove('caught'); caught.style.transition = ''; caught = null; closeLinks(); }
  function repel() {
    if (cur < 1 || cur >= GAL) return;
    if (mx != null && lk.matches(':hover')) { clearTimeout(lkHide); return; }
    if (caught) { if (mx != null && onWord(caught, 34)) return; release(); }
    slides[cur].querySelectorAll('.tr-w').forEach(p => {
      const b = p._b; if (!b) return;
      if (mx != null && onWord(p, 2)) { catchWord(p); return; }
      const dx = b[0] + b[2] / 2 - mx, dy = b[1] + b[3] / 2 - my, d = Math.hypot(dx, dy) || 1, R = 170;
      if (mx == null || d > R) { p.style.translate = ''; return; }
      const k = (1 - d / R) * 60; p.style.translate = `${dx / d * k}px ${dy / d * k}px`;   // 도망간다
    });
  }
  // 손가락으로 단어를 누르면 (휴대폰)
  function tapWord(x, y) {
    if (cur < 1 || cur >= GAL) return false;
    const p = [...slides[cur].querySelectorAll('.tr-w')].find(q => { const r = q.getBoundingClientRect(); return x >= r.left - 14 && x <= r.right + 14 && y >= r.top - 14 && y <= r.bottom + 14; });
    if (!p) { if (lkWord) { lk.classList.remove('on'); lkWord = null; } return false; }
    lkWord = null; touch(p.dataset.k); openLinks(p); return true;
  }
  function loop(now) {
    if (!caught && mx != null && cur > 0 && cur < GAL) { const p = [...slides[cur].querySelectorAll('.tr-w')].find(q => q._b && onWord(q, 0)); if (p) catchWord(p); }
    const l = lay[cur];
    if (l && cur < GAL) {
      const follow = cur && mx != null && !l.big && now - shownAt > 700;
      const tx = follow ? Math.min(innerWidth, Math.max(0, mx)) : l.cx, ty = follow ? Math.min(innerHeight, Math.max(0, my)) : l.cy;   // 화면 어디로든 따라간다
      const a = reduce ? 1 : l.big ? .16 : now - shownAt < 1100 ? .09 : FOLLOW;   // 장이 바뀐 직후엔 천천히 자리로
      const d = Math.max(Math.abs(tx - l.x), Math.abs(ty - l.y), Math.abs(l.bw - l.w), Math.abs(l.bh - l.h));
      if (d > .3) { l.x += (tx - l.x) * a; l.y += (ty - l.y) * a; l.w += (l.bw - l.w) * a; l.h += (l.bh - l.h) * a; frame(cur); }   // 멈춰 있으면 다시 그리지 않는다
    }
    requestAnimationFrame(loop);
  }

  /* ---------- 넘기기 ---------- */
  let cur = 0, lock = 0, going = false;
  function show(i) {
    const prev = cur; cur = i; shownAt = performance.now();
    if (i > 0 && i < GAL && window.KYSeen) KYSeen.add(SL[i].id, 1500, 0, 0);   // 나가기 명함: 넘겨 본 작업도 조금씩
    // 첫 장 ↔ KELP CMF: 같은 사진이라 바꾸지 않고, 네모만 그 자리에서 옮겨 간다
    const same = (prev === 0 && i === 1) || (prev === 1 && i === 0);
    slides.forEach((s, k) => { s.classList.toggle('same', same); s.classList.toggle('on', k === i); });
    if (same) { const a = lay[prev], b = lay[i]; if (a && b) ['x', 'y', 'w', 'h'].forEach(k => { b[k] = a[k]; }); }
    else if (lay[i]) { const l = lay[i]; l.x = l.cx; l.y = l.cy; l.w = l.bw; l.h = l.bh; frame(i); }
    seen.clear(); rec.classList.remove('on'); lk.classList.remove('on'); lkWord = null; if (caught) { caught.classList.remove('caught'); caught.style.transition = ''; caught = null; }   // 장이 바뀌면 추천을 새로
    el.classList.toggle('at-intro', i === 0);
    el.classList.toggle('at-gal', i === GAL);
    if (i && i < GAL) job.textContent = T(SL[i].job);
    slides.forEach((s, k) => s.querySelectorAll('video').forEach(v => { if (k === i) v.play().catch(() => {}); else v.pause(); }));
    gal.querySelectorAll('video').forEach(v => { if (i === GAL) v.play().catch(() => {}); else v.pause(); });
    const nx = slides[i + 1]; if (nx) nx.querySelectorAll('img').forEach(g => g.loading = 'eager');
    if (i >= GAL - 1) gal.querySelectorAll('img').forEach(g => g.loading = 'eager');
  }
  function step(d) {
    if (going || el.classList.contains('gate')) return;
    const now = performance.now(); if (now < lock) return; lock = now + (reduce ? 250 : 800);
    const n = cur + d;
    if (n < 0 || n > GAL) return;
    if (window.KYSnd) KYSnd.whoosh();
    show(n);
  }

  /* ---------- 열기: 네모가 화면 가득 커지고, 작업 색으로 덮이며 넘어간다 ---------- */
  const OUT = { 'morph-lab': 'https://morphlab.kimyewonworks.com/' };   // 웹사이트로 바로 가는 작업
  const out = id => { if (!OUT[id]) return false; window.open(OUT[id], '_blank', 'noopener'); return true; };
  window.KYOut = out;
  function go(id, delay) {
    going = true;
    setTimeout(() => { location.href = `project.html?p=${id}`; }, delay + 60);   // 색 덮개 없이 사진 그대로 넘어간다
  }
  function openSlide(i) {
    if (going) return;
    if (!i) return el.classList.contains('gate') ? null : step(1);
    const l = lay[i]; if (!l) return;
    l.big = true; l.cx = innerWidth / 2; l.cy = innerHeight / 2; l.bw = innerWidth + 4; l.bh = innerHeight + 4;
    el.classList.add('at-gal-x'); slides[i].querySelectorAll('.tr-w,.tr-t,.tr-n').forEach(p => { p.style.opacity = '0'; });
    top.style.opacity = '0'; el.querySelector('.tr-bot').style.opacity = '0';
    go(SL[i].id, reduce ? 0 : 750);
  }
  function openTile(t) {
    if (going) return;
    const r = t.getBoundingClientRect(), x = document.createElement('div'); x.className = 'tr-x';
    const m = t.querySelector('img,video').cloneNode(true); m.removeAttribute('loading');
    if (m.tagName === 'VIDEO') { m.muted = true; m.autoplay = true; }
    x.appendChild(m);
    Object.assign(x.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    el.appendChild(x); x.getBoundingClientRect();
    Object.assign(x.style, { left: '0px', top: '0px', width: '100vw', height: '100vh' });
    going = true;
    setTimeout(() => { location.href = `project.html?p=${t.dataset.id}`; }, reduce ? 50 : 840);
  }
  slides.forEach((s, i) => s.querySelector('.tr-box').addEventListener('click', () => openSlide(i)));
  rec.addEventListener('click', () => { if (recFor > 0 && !going) show(recFor); });
  lk.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !going) show(+b.dataset.i); });
  lk.addEventListener('pointerleave', closeLinks);
  feed.addEventListener('click', e => { if (e.target.closest('a')) return; const t = e.target.closest('.tr-tile'); if (t) openTile(t); });   // 인스타 · 메일은 그대로 열린다
  feed.addEventListener('keydown', e => { const t = e.target.closest('.tr-tile'); if (t && e.key === 'Enter' && e.target === t) { e.preventDefault(); e.stopPropagation(); openTile(t); } });
  // 작업 페이지에서 뒤로 돌아오면 원래대로
  addEventListener('pageshow', e => {
    if (!e.persisted) return;
    going = false; el.querySelectorAll('.tr-x').forEach(x => x.remove());
    top.style.opacity = ''; el.querySelector('.tr-bot').style.opacity = '';
    slides.forEach(s => s.querySelectorAll('.tr-w,.tr-t,.tr-n').forEach(p => { p.style.opacity = ''; }));
    lay.forEach(l => { if (l) l.big = false; }); placeAll(); show(cur);
  });

  /* ---------- 사진 바꾸기: 5초마다 서서히 (imgs 가 있는 작업) ---------- */
  const pick = {}, hold = {};
  setInterval(() => {
    if (going || cur >= GAL || document.hidden) return;
    const w = SL[cur]; if (!w.imgs) return;
    if (hold[w.id] > 0) { hold[w.id]--; return; }   // 영상은 조금 더 오래 (7초 × 3)
    const n = pick[w.id] = ((pick[w.id] || 0) + 1) % w.imgs.length, e = w.imgs[n]; hold[w.id] = e.video ? 2 : 0;
    slides.forEach((s, i) => {
      if (SL[i].id !== w.id) return;
      s.classList.add('swap');
      setTimeout(() => {
        SL[i].f = e.f || [.5, .5]; SL[i].z = e.z || 1; SL[i].fixF = !!e.f;
        const box = s.querySelector('.tr-in'), cur0 = box.querySelector('img,video');
        let left = 2; const done = () => { if (--left) return; place(i); requestAnimationFrame(() => s.classList.remove('swap')); };
        const bg = s.querySelector('.tr-bg'); bg.onload = done; bg.onerror = done; bg.src = e.img;
        if (e.video) {   // 영상: 네모 안은 영상, 흐린 배경은 영상 첫 장면
          const v = Object.assign(document.createElement('video'), { muted: true, loop: true, autoplay: true, playsInline: true, poster: e.img, src: e.video });
          v.style.cssText = cur0.style.cssText; v.onloadeddata = done; v.onerror = done; cur0.replaceWith(v); v.play().catch(() => {});
        } else if (cur0.tagName === 'VIDEO') {
          const m = new Image(); m.alt = ''; m.style.cssText = cur0.style.cssText; m.onload = done; m.onerror = done; m.src = e.img; cur0.replaceWith(m);
        } else { cur0.onload = done; cur0.onerror = done; cur0.src = e.img; }
      }, reduce ? 0 : 1100);
    });
  }, 7000);
  WORKS.forEach(w => (w.imgs || []).forEach(e => { new Image().src = e.img; }));   // 미리 받아 두기

  /* ---------- 스크롤 · 스와이프 · 키 ---------- */
  let acc = 0;
  el.addEventListener('wheel', e => {
    if (cur === GAL && gal.scrollHeight > gal.clientHeight + 2 && !(gal.scrollTop <= 0 && e.deltaY < 0)) return;   // 사진 화면이 길면 그 안에서 스크롤
    e.preventDefault(); e.stopPropagation();
    acc += e.deltaY; if (Math.abs(acc) > 40) { step(Math.sign(acc)); acc = 0; }
  }, { passive: false });
  let tY = null, tTop = 0;
  el.addEventListener('touchstart', e => { tY = e.touches[0].clientY; tTop = gal.scrollTop; }, { passive: true });
  el.addEventListener('touchmove', e => { if (cur !== GAL) e.preventDefault(); }, { passive: false });
  el.addEventListener('touchend', e => {
    if (tY == null) return; const dy = tY - e.changedTouches[0].clientY; tY = null;
    if (Math.abs(dy) < 10 && !e.target.closest('.tr-lk button, .tr-lg, .ky-mark, .tr-tile')) { if (tapWord(e.changedTouches[0].clientX, e.changedTouches[0].clientY)) { e.preventDefault(); return; } }
    if (cur === GAL && !(tTop <= 0 && dy < 0)) return;
    if (Math.abs(dy) > 40) step(Math.sign(dy));
  });
  addEventListener('keydown', e => {
    const d = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowRight: 1, ArrowUp: -1, PageUp: -1, ArrowLeft: -1 }[e.key];
    if (el.classList.contains('gate')) {   // 처음: 말 고르기 (← → 로 옮기고 Enter)
      const bs = [...el.querySelectorAll('.tr-lang button')], at = bs.indexOf(document.activeElement);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); bs[e.key === 'ArrowLeft' ? 0 : 1].focus(); }
      else if (e.key === 'Enter') { e.preventDefault(); pickLang(at === 1 ? 'en' : at === 0 ? 'ko' : L()); }
      return;
    }
    if (e.target.closest && e.target.closest('.tr-tile, .tr-top')) return;
    if (d && !(e.key === ' ' && e.target.closest && e.target.closest('button'))) { e.preventDefault(); e.stopPropagation(); step(d); }
    else if (e.key === 'Enter' && !(e.target.closest && e.target.closest('button')) && cur < GAL) { e.preventDefault(); openSlide(cur); }
  }, true);
  addEventListener('resize', placeAll);
  applyLang();
  placeAll();
  const qw = new URLSearchParams(location.search).get('w');
  const startAt = qw === 'cards' ? GAL : Math.min(GAL, Math.max(0, +qw || 0));
  window.KYToCards = toCards;   // 오른쪽 위 심볼 (mark.js)
  el.querySelector('.tr-back').addEventListener('click', () => { if (cur > 0) { gal.scrollTop = 0; show(cur - 1); } });
  el.querySelector('.tr-home').addEventListener('click', () => { gal.scrollTop = 0; show(0); });
  show(startAt);   // ?w=3 → 세 번째 작업부터 (?w=6 → 사진 화면)
  requestAnimationFrame(loop);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('init')));
})();
