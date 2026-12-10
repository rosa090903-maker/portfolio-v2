/* 표지: 사이트를 열면 먼저 나오는 포스터. 스크롤(또는 스와이프, 클릭)하면 위로 걷히고 지금의 첫 화면이 나온다.
   한 번 걷으면 같은 창에서는 다시 나오지 않는다 (sessionStorage kyw-cover). 로고·글은 그림 파일과 글자로만 (마스크 쓰지 않음). */
(() => {
  let seen = false; try { seen = sessionStorage.getItem('kyw-cover') === '1'; } catch (e) {}
  if (seen || /[?&]w=/.test(location.search)) return;
  const L = () => (window.KYLang ? KYLang.get() : 'ko');
  const css = document.createElement('style');
  css.textContent = `
.ky-cv{position:fixed;inset:0;z-index:2000;overflow:hidden;color:#2a2a2a;cursor:pointer;transition:transform 1.1s cubic-bezier(.7,0,.2,1);
  background:radial-gradient(62% 54% at 24% 50%,#f7f7f5 0%,rgba(247,247,245,0) 72%),radial-gradient(46% 78% at 86% 34%,#050505 0%,rgba(5,5,5,0) 74%),#a9a9a7}
.ky-cv::before,.ky-cv::after{content:"";position:absolute;inset:-60px;z-index:2;pointer-events:none;animation:kycvGr .9s steps(6) infinite}
.ky-cv::before{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.15' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");opacity:.55;mix-blend-mode:overlay}
.ky-cv::after{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.55' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");background-size:320px;opacity:.22;mix-blend-mode:soft-light;animation-duration:1.3s}
@keyframes kycvGr{0%{translate:0 0}17%{translate:-22px 14px}33%{translate:18px -26px}50%{translate:-30px -8px}67%{translate:26px 22px}83%{translate:-10px 30px}}
.ky-cv.out{transform:translateY(-100%)}
.ky-cv-mk{position:absolute;left:50%;top:44%;width:min(68vw,112vh);aspect-ratio:1175/543;translate:-50% -50%;background:url(assets/mark.png) center/contain no-repeat;filter:brightness(.84) blur(.3px);opacity:.92;animation:kycvIn 1.6s cubic-bezier(.2,.7,.2,1) both}
@keyframes kycvIn{from{opacity:0;scale:.94}}
.ky-cv p{position:absolute;z-index:3;margin:0;writing-mode:vertical-rl;text-orientation:sideways;rotate:180deg;font:200 clamp(11px,1.05vw,16px)/1.18 "Pretendard Variable",Pretendard,sans-serif;letter-spacing:.01em;text-transform:uppercase;white-space:nowrap}
.ky-cv .c1{left:47%;top:auto;bottom:6vh;font-size:clamp(22px,2.6vw,42px);color:#5c5c5a}
.ky-cv .c2{right:6vw;bottom:6vh;color:#e4e4e2}
.ky-cv .c3{left:3.4vw;bottom:6vh}
.ky-cv-go{position:absolute;z-index:3;left:50%;bottom:3.4vh;translate:-50% 0;font:200 12px/1 "Pretendard Variable",Pretendard,sans-serif;letter-spacing:.14em;color:#3a3a3a;animation:kycvB 2.4s ease-in-out infinite}
@keyframes kycvB{50%{translate:-50% 6px;opacity:.5}}
.ky-cv-bk{position:absolute;z-index:3;left:3.4vw;top:4vh;display:grid;place-items:center;width:40px;height:40px;color:#1c1c1c;transition:opacity .3s,translate .3s}
.ky-cv-bk svg{width:30px;height:30px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}
.ky-cv-bk::after{content:attr(aria-label);position:absolute;left:46px;top:50%;translate:0 -50%;white-space:nowrap;font:300 12px/1 "Pretendard Variable",Pretendard,sans-serif;letter-spacing:-.01em;opacity:0;transition:opacity .3s}
.ky-cv-bk:hover::after{opacity:.8}
.ky-cv-bk:hover{translate:0 -2px}
@media (max-width:760px){.ky-cv-mk{left:50%;top:40%;width:86vw}.ky-cv .c1{left:44%;top:auto;bottom:7vh;font-size:24px}.ky-cv .c2{right:5vw}}
html.ky-cv-on,html.ky-cv-on body{overflow:hidden}`;
  document.head.appendChild(css);
  const el = document.createElement('div');
  el.className = 'ky-cv'; el.setAttribute('role', 'button'); el.tabIndex = 0;
  const fill = () => {
    const ko = L() !== 'en';
    el.innerHTML = `<i class="ky-cv-mk" aria-hidden="true"></i>
      <a class="ky-cv-bk" href="book.html" aria-label="${ko ? '책으로 보기' : 'Read as a book'}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 8.5C13 6.6 8.6 6 4 6.4v17.2c4.6-.4 9 .2 12 2.1 3-1.9 7.4-2.5 12-2.1V6.4C23.4 6 19 6.6 16 8.5Z"/><path d="M16 8.5v17.2"/></svg></a>
      <p class="c1">KIM YEWON<br>PORTFOLIO</p>
      <p class="c2">${ko ? '국민대학교 공업디자인학과' : 'Industrial Design — Kookmin University'}<br>KELP CMF · MORPH LAB. · IMAGO · FANNING · ${ko ? '옹기종기' : 'ONGIJONGI'}<br>—<br>@AEONG_99</p>
      <p class="c3">2024 —— 2026</p>
      <span class="ky-cv-go">SCROLL ↓</span>`;
    el.setAttribute('aria-label', ko ? '표지 — 넘기기' : 'Cover — open');
  };
  fill(); addEventListener('langchange', fill);
  document.documentElement.classList.add('ky-cv-on');
  document.body.appendChild(el);
  let gone = false;
  const open = () => {
    if (gone) return; gone = true;
    try { sessionStorage.setItem('kyw-cover', '1'); } catch (e) {}
    if (window.KYSnd && KYSnd.whoosh) KYSnd.whoosh();
    el.classList.add('out');
    setTimeout(() => { el.remove(); document.documentElement.classList.remove('ky-cv-on'); }, 1150);
  };
  // 표지 위의 스크롤·스와이프·클릭은 아래 화면으로 넘어가지 않게 막는다
  el.addEventListener('wheel', e => { e.preventDefault(); e.stopPropagation(); if (e.deltaY > 6) open(); }, { passive: false });
  let y0 = null;
  el.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; e.stopPropagation(); }, { passive: true });
  el.addEventListener('touchmove', e => { e.preventDefault(); e.stopPropagation(); }, { passive: false });
  el.addEventListener('touchend', e => { e.stopPropagation(); if (y0 != null && y0 - e.changedTouches[0].clientY > 30) open(); y0 = null; });
  el.addEventListener('click', e => { if (e.target.closest('.ky-cv-bk')) return; open(); });
  addEventListener('keydown', e => { if (!gone && /^(ArrowDown|PageDown| |Enter)$/.test(e.key)) { e.preventDefault(); e.stopImmediatePropagation(); open(); } }, true);
})();
