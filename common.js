/* 두 페이지(index, project)가 같이 쓰는 것: 부드러운 스크롤 · 글자 굴리기 · 글자 해독 · 나타나기 · 한글 표시 */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(pointer: coarse)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  /* 부드러운 스크롤 (터치 화면은 제 스크롤 그대로) */
  let lenis = null;
  if (!reduce && !touch && window.Lenis) {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  const scrollToEl = (t, dur = 1.6) => {
    if (lenis) lenis.scrollTo(t, { duration: dur });
    else scrollTo({ top: typeof t === 'number' ? t : t.getBoundingClientRect().top + scrollY, behavior: reduce ? 'instant' : 'smooth' });
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); scrollToEl(t);
  }));

  /* 한글이 주인 요소에 .kr (Pretendard, 자간 -2%) */
  const H = /[ᄀ-ᇿ㄰-㆏가-힣]/g, L = /[A-Za-z]/g;
  document.body.querySelectorAll('*').forEach(el => {
    if (/^(SCRIPT|STYLE|svg)$/.test(el.tagName) || el.closest('svg') || el.closest('.hun')) return;
    let t = ''; for (const n of el.childNodes) if (n.nodeType === 3) t += n.nodeValue;
    const h = (t.match(H) || []).length;
    if (!(h && h >= (t.match(L) || []).length)) return;
    el.classList.add('kr');
    if (getComputedStyle(el).fontWeight === '400') el.classList.add('kr4');
  });

  /* 글자 굴리기: 라벨이 위로 빠지고 같은 글자가 아래에서 따라 올라온다 */
  $$('.pill, .hd nav a').forEach(a => {
    const tn = [...a.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim());
    if (!tn) return;
    const label = tn.nodeValue.trim(), r = document.createElement('span');
    r.className = 'roll';
    r.innerHTML = `<span>${label}</span><span aria-hidden="true">${label}</span>`;
    a.replaceChild(r, tn);
  });
  $$('.pill.ld-go').forEach(a => { const g = document.createElement('span'); g.className = 'pg'; g.setAttribute('aria-hidden', 'true'); a.prepend(g); });
  $$('.pill:not(.ld-go)').forEach(a => {   // 터치: 누르는 동안 테두리가 빛난다
    let t = 0;
    a.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') return; clearTimeout(t); a.classList.add('lit'); });
    const off = () => { clearTimeout(t); t = setTimeout(() => a.classList.remove('lit'), 700); };
    a.addEventListener('pointerup', off); a.addEventListener('pointercancel', off);
  });

  /* mono 글자: 왼쪽부터 무작위 글자가 제 글자로 풀린다 */
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+<>_';
  const orig = new WeakMap();
  function scramble(el, dur = 900) {
    if (reduce) return;
    const nodes = [];
    const walk = n => n.nodeType === 3 ? nodes.push(n) : n.childNodes.forEach(walk);
    walk(el);
    nodes.forEach(n => { if (!orig.has(n)) orig.set(n, n.nodeValue); });
    const total = nodes.reduce((a, n) => a + orig.get(n).length, 0) || 1, t0 = performance.now();
    (function tick(now) {
      const t = clamp((now - t0) / dur, 0, 1);
      let idx = 0;
      nodes.forEach(n => {
        const src = orig.get(n); let out = '';
        for (let i = 0; i < src.length; i++, idx++) {
          const ch = src[i];
          out += (ch === ' ' || ch === '\n' || idx / total < t * 1.25 - .25) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        }
        n.nodeValue = out;
      });
      if (t < 1) requestAnimationFrame(tick); else nodes.forEach(n => { n.nodeValue = orig.get(n); });
    })(t0);
  }
  const scrIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { scramble(e.target, 1100); scrIO.unobserve(e.target); } }),
    { rootMargin: '0px 0px -10% 0px' });
  $$('.solid .mono, .ft .mono').forEach(el => scrIO.observe(el));

  /* 화면에 들어오면 .in */
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }),
    { rootMargin: '0px 0px -12% 0px' });
  $$('[data-rv], .split, .ft, .pc').forEach(el => rv.observe(el));

  /* 프로젝트 카드: hover 하면 정보가 한 글자씩 */
  $$('.pc').forEach((pc, i) => {
    const im = $('.im', pc), meta = $('.mono', pc).textContent.split('/').map(t => t.trim());
    const rows = [['Prjct', '/' + String(i + 1).padStart(2, '0')], ['Title', $('h3', pc).textContent],
      ['Type', meta.join(' · ')], ['Year', pc.dataset.year || '—']];
    const ov = document.createElement('div'); ov.className = 'ov'; ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = rows.map(([k, v]) => `<div><b>${k}</b><span>${v}</span></div>`).join('');
    $$('b, span', ov).forEach(el => { el.innerHTML = [...el.textContent].map(c => `<s>${c === ' ' ? '&nbsp;' : c}</s>`).join(''); });
    const chars = $$('s', ov);
    im.appendChild(ov);
    pc.addEventListener('pointerenter', () => { if (reduce) return; chars.forEach(s => s.style.setProperty('--d', (Math.random() * 420 | 0) + 'ms')); pc.classList.add('hov'); });
    pc.addEventListener('pointerleave', () => pc.classList.remove('hov'));
  });

  /* 이메일 복사 */
  const cp = $('#copy');
  if (cp) cp.addEventListener('click', async () => {
    if (!cp.dataset.mail) return;
    try { await navigator.clipboard.writeText(cp.dataset.mail); } catch (e) { location.href = 'mailto:' + cp.dataset.mail; return; }
    cp.classList.add('ok'); setTimeout(() => cp.classList.remove('ok'), 1600);
  });

  window.Site = { reduce, touch, $, $$, clamp, sstep, lenis, scrollToEl, scramble };
})();
