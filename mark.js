/* 오른쪽 위 로고 (assets/mark.png): 어느 페이지에서든 누르면 카드 화면으로 */
(() => {
  const css = document.createElement('style');
  css.textContent = `
.ky-mark{position:fixed;right:clamp(16px,3.4vw,52px);top:clamp(16px,3.4vh,34px);z-index:600;display:block;width:48px;height:11px;color:#fff;filter:drop-shadow(0 0 1px rgba(0,0,0,.75)) drop-shadow(0 0 6px rgba(0,0,0,.35));cursor:pointer;transition:opacity .4s,translate .6s cubic-bezier(.2,.8,.2,1)}
.ky-mark i{display:block;width:100%;height:100%;background:currentColor;-webkit-mask:url(assets/mark.png) center/contain no-repeat;mask:url(assets/mark.png) center/contain no-repeat}
.ky-mark:hover{opacity:.7;translate:-3px 0}
.ky-mark:focus-visible{outline:1px solid #fff;outline-offset:4px}
@media (max-width:760px){.ky-mark{width:40px;height:9px}}`;
  document.head.appendChild(css);
  const a = document.createElement('a');
  a.className = 'ky-mark'; a.href = 'index.html?w=cards'; a.setAttribute('aria-label', 'KIM YEWON, all works');
  a.innerHTML = '<i aria-hidden="true"></i>';
  a.addEventListener('click', e => { if (window.KYToCards) { e.preventDefault(); KYToCards(); } });
  document.body.appendChild(a);
})();
