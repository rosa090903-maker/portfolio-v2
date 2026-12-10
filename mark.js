/* 오른쪽 위 로고 (assets/mark.png): 어느 페이지에서든 누르면 이 사이트를 잡지 책으로 (book.html). 작업 페이지에서는 그 작업 쪽이 펼쳐진다. */
(() => {
  const css = document.createElement('style');
  css.textContent = `
.ky-mark{position:fixed;right:clamp(16px,3.4vw,52px);top:clamp(16px,3.4vh,34px);z-index:950;display:block;width:44px;height:20px;color:#fff;filter:drop-shadow(0 0 1px rgba(0,0,0,.75)) drop-shadow(0 0 6px rgba(0,0,0,.35));cursor:pointer;transition:opacity .4s,translate .6s cubic-bezier(.2,.8,.2,1)}
.ky-mark i{display:block;width:100%;height:100%;background:url(assets/mark.png) center/contain no-repeat}
.ky-mark:hover{opacity:.7;translate:-3px 0}
.ky-mark:focus-visible{outline:1px solid #fff;outline-offset:4px}
@media (max-width:760px){.ky-mark{width:36px;height:17px}}`;
  document.head.appendChild(css);
  const a = document.createElement('a');
  const pj = /project\.html/.test(location.pathname) && new URLSearchParams(location.search).get('p');
  a.className = 'ky-mark'; a.href = 'book.html' + (pj ? '?w=' + encodeURIComponent(pj) : ''); a.setAttribute('aria-label', 'Read as a magazine book'); a.title = document.documentElement.lang === 'en' ? 'Read as a book' : '책으로 보기';
  a.innerHTML = '<i aria-hidden="true"></i>';
  document.body.appendChild(a);
})();
