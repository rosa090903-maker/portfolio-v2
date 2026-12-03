/* 작동하지 않는 상황에서의 화면 — 모든 페이지 공통 (index · tools · project · 404)
   · 느린 로딩: 위쪽 가는 막대 + "불러오는 중"
   · 오프라인 / 다시 연결됨 · 스크립트 오류 · 사진을 못 불러옴 · 모바일에서 데스크톱 기능 안내
   메시지는 화면 아래 작은 띠(.st-toast)로 뜨고, 다음에 할 수 있는 행동(새로고침 · 처음으로 · 닫기)을 함께 보여 준다. */
(() => {
  const root = document.documentElement;
  const css = `
.st-load{position:fixed;left:0;top:0;height:2px;width:0;z-index:300;background:currentColor;opacity:.6;transition:width 8s cubic-bezier(.1,.7,.2,1),opacity .5s;pointer-events:none}
.st-load.on{width:82%}.st-load.done{width:100%;opacity:0;transition:width .3s,opacity .6s .3s}
.st-load-t{position:fixed;left:50%;top:14px;translate:-50% 0;z-index:300;margin:0;font:500 10.5px/1 "Pretendard Variable",Pretendard,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;opacity:0;transition:opacity .4s;pointer-events:none}
.st-load-t.on{opacity:.6}
.st-toast{position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom));translate:-50% 20px;z-index:310;display:flex;align-items:center;gap:14px;max-width:min(92vw,560px);padding:11px 14px 11px 18px;border-radius:30px;
  font:500 13px/1.45 "Pretendard Variable",Pretendard,system-ui,sans-serif;letter-spacing:-.01em;color:#fff;background:rgba(18,18,22,.9);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
  box-shadow:0 18px 40px -18px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .4s,translate .5s cubic-bezier(.22,1,.36,1);word-break:keep-all}
.st-toast.on{opacity:1;translate:-50% 0;pointer-events:auto}
.st-toast>span:first-child{flex:1 1 auto;min-width:0}
.st-toast .acts{display:flex;gap:6px;flex:none}
@media (max-width:560px){.st-toast{flex-wrap:wrap;width:calc(100vw - 28px);border-radius:18px;gap:10px}.st-toast>span:first-child{flex-basis:calc(100% - 30px)}.st-toast .acts{width:100%;justify-content:flex-end}}
html:has(.pjpens) .st-toast{bottom:calc(84px + env(safe-area-inset-bottom))}
.st-toast button,.st-toast a{font:inherit;font-size:12px;color:inherit;background:rgba(255,255,255,.14);border:0;border-radius:20px;padding:6px 11px;cursor:pointer;text-decoration:none;white-space:nowrap}
.st-toast button:hover,.st-toast a:hover{background:rgba(255,255,255,.26)}
.st-toast .x{background:none;padding:6px 4px;opacity:.7}
img.st-broken{position:relative;min-height:120px;background:repeating-linear-gradient(135deg,rgba(128,128,128,.12) 0 10px,rgba(128,128,128,.04) 10px 20px);outline:1px dashed rgba(128,128,128,.4);outline-offset:-1px;color:rgba(128,128,128,.9);font:500 12px/1.5 "Pretendard Variable",Pretendard,sans-serif;text-align:center}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  let toastEl = null, toastT = 0;
  function toast(msg, acts = [], ms = 6000) {
    if (!document.body) return addEventListener('DOMContentLoaded', () => toast(msg, acts, ms), { once: true });
    if (!toastEl) {
      toastEl = document.createElement('div'); toastEl.className = 'st-toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.innerHTML = `<span>${msg}</span><span class="acts">${acts.map((a, i) => a.href ? `<a href="${a.href}">${a.t}</a>` : `<button type="button" data-i="${i}">${a.t}</button>`).join('')}<button type="button" class="x" aria-label="닫기">✕</button></span>`;
    toastEl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { if (b.classList.contains('x')) return hide(); const a = acts[+b.dataset.i]; hide(); a.fn && a.fn(); }));
    requestAnimationFrame(() => toastEl.classList.add('on'));
    clearTimeout(toastT); if (ms) toastT = setTimeout(hide, ms);
  }
  const hide = () => toastEl && toastEl.classList.remove('on');
  const reload = { t: '새로고침', fn: () => location.reload() };
  const home = { t: '처음으로', href: 'index.html' };

  /* ---------- 느린 로딩: 1.2초가 지나도 다 못 불러왔으면 막대와 글자 ---------- */
  const bar = document.createElement('i'); bar.className = 'st-load';
  const lt = document.createElement('p'); lt.className = 'st-load-t'; lt.textContent = 'Loading — 불러오는 중';
  const slowT = setTimeout(() => {
    if (document.readyState === 'complete') return;
    document.body.append(bar, lt); requestAnimationFrame(() => { bar.classList.add('on'); lt.classList.add('on'); });
  }, 1200);
  const stuckT = setTimeout(() => { if (document.readyState !== 'complete') toast('불러오는 데 시간이 오래 걸려요. 인터넷 연결을 확인해 주세요.', [reload], 0); }, 12000);
  addEventListener('load', () => {
    clearTimeout(slowT); clearTimeout(stuckT);
    bar.classList.add('done'); lt.classList.remove('on'); setTimeout(() => { bar.remove(); lt.remove(); }, 1000);
  });

  /* ---------- 오프라인 ---------- */
  addEventListener('offline', () => toast('인터넷 연결이 끊겼어요. 이미 열린 화면은 계속 볼 수 있어요.', [], 0));
  addEventListener('online', () => toast('다시 연결됐어요.', [reload], 3500));
  if (navigator.onLine === false) addEventListener('DOMContentLoaded', () => toast('오프라인 상태예요. 글꼴 · 효과 일부가 보이지 않을 수 있어요.', [reload], 0), { once: true });

  /* ---------- 스크립트 오류: 한 번만 알리고, 할 수 있는 일을 준다 ---------- */
  let told = false;
  const onErr = () => { if (told) return; told = true; toast('화면 일부가 제대로 작동하지 않았어요.', [reload, home], 0); };
  addEventListener('error', e => {
    const t = e.target;
    if (t && t.tagName === 'IMG') return brokenImg(t);
    if (t && (t.tagName === 'SCRIPT' || t.tagName === 'LINK')) return;   // 외부 라이브러리 · 글꼴은 각자 대체가 있다
    if (e.message && !/ResizeObserver/.test(e.message)) onErr();
  }, true);
  addEventListener('unhandledrejection', e => { const m = String(e.reason && e.reason.message || e.reason || ''); if (!/AbortError|NotAllowedError|play\(\)|decode/i.test(m)) onErr(); });

  /* ---------- 사진을 못 불러왔을 때: 빈 자리에 설명(alt)을 보여 준다 ---------- */
  function brokenImg(img) {
    if (img.classList.contains('st-broken') || img.closest('.ic')) return;   // Tools 아이콘은 글자 아이콘으로 바뀐다
    img.classList.add('st-broken'); img.alt = img.alt ? `사진을 불러오지 못했어요 — ${img.alt}` : '사진을 불러오지 못했어요';
  }

  /* ---------- 모바일: 휠 · 마우스가 필요한 기능 안내 (한 번만) ---------- */
  const touch = matchMedia('(pointer: coarse)').matches;
  function desktopNote(key, msg) {
    if (!touch) return;
    try { if (sessionStorage.getItem('kyw-note-' + key)) return; sessionStorage.setItem('kyw-note-' + key, '1'); } catch (e) {}
    toast(msg, [], 7000);
  }

  window.KYStatus = { toast, hide, desktopNote, touch };
})();
