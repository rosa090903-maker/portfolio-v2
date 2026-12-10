/* 나가기: 누르면 명함 한 장이 나온다. 명함은 이 사람이 오래 본 작업에 맞춰 바뀐다 (meta.js 의 KYSeen.rank)
   사진은 쓰지 않고 색만 쓴다 (meta.js 의 pal: 작업 대표 사진에서 뽑은 주요 색)
   명함 한 장 = 관심 있게 본 작업(최대 세 개)의 색을 섞은 바탕 + 직종 · 키워드 · 툴 · 이름 · 연락처 */
(() => {
  if (!window.KYMeta) return;
  const M = KYMeta, L = () => (window.KYLang ? KYLang.get() : 'ko');
  const F = '"Pretendard Variable",Pretendard,sans-serif', SER = F;   // 한국어도 고딕 (매거진 느낌)
  const css = document.createElement('style');
  css.textContent = `
.ky-exit{position:fixed;right:calc(clamp(16px,3.4vw,52px) + 138px);top:calc(clamp(16px,3.4vh,34px) - 3px);z-index:600;padding:4px 0;border:0;background:none;color:#fff;filter:drop-shadow(0 0 1px rgba(0,0,0,.75)) drop-shadow(0 0 6px rgba(0,0,0,.35));font:200 12px/1 ${F};letter-spacing:.02em;cursor:pointer;opacity:.85;transition:opacity .3s}
.ky-exit:hover{opacity:1}
.ky-exit svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;transition:translate .4s cubic-bezier(.2,.8,.2,1)}
.ky-exit:hover svg{translate:2px 0}
html:not([data-lang="en"]) .ky-exit{letter-spacing:-.04em}
.ky-bc{position:fixed;inset:0;z-index:900;display:grid;place-items:center;align-content:center;gap:28px;padding:24px;overflow:auto;background:rgba(8,8,8,.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s .6s;color:#fff;font-family:${F}}
.ky-bc.on{opacity:1;visibility:visible;transition:opacity .6s ease}
.kbc-two{display:flex;gap:clamp(14px,2vw,28px);align-items:flex-start;justify-content:center;perspective:1600px}
.kbc-one{display:grid;gap:10px;justify-items:start}
.kbc-one>small{font:200 11px/1 ${F};color:rgba(255,255,255,.55);letter-spacing:.02em}
html:not([data-lang="en"]) .kbc-one>small{letter-spacing:-.03em}
.kbc{position:relative;width:min(500px,42vw);aspect-ratio:9/5;overflow:hidden;background:var(--b);color:#fff;box-shadow:0 40px 90px -40px rgba(0,0,0,.85);
  transform:rotateY(-16deg) translateY(30px);opacity:0;transition:transform 1.1s cubic-bezier(.2,.8,.2,1) .1s,opacity .8s ease .1s}
.kbc.back{transform:rotateY(16deg) translateY(30px);transition-delay:.25s}
.ky-bc.on .kbc{transform:none;opacity:1}
.kbc-mix,.kbc-ph{position:absolute;inset:0}
.kbc-mix{background:var(--g)}
.kbc-mix::before{content:"";position:absolute;inset:0;opacity:.22;mix-blend-mode:overlay;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.kbc-ph{display:flex}
.kbc-ph span{position:relative;flex:var(--w) 1 0;background:var(--c)}
.kbc-ph em{position:absolute;left:8px;bottom:8px;font:200 9px/1 ${F};font-style:normal;letter-spacing:.02em;color:var(--t)}
.kbc-tx{position:absolute;inset:0;display:grid;grid-template-rows:auto 1fr auto;padding:clamp(14px,2.2vw,26px);color:var(--k)}
.kbc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;font:200 clamp(9px,.9vw,12px)/1.3 ${F}}
.kbc-mk{width:clamp(36px,4vw,52px);aspect-ratio:991/230;background:currentColor;-webkit-mask:url(assets/mark.png) center/contain no-repeat;mask:url(assets/mark.png) center/contain no-repeat}
.kbc-w{align-self:center;justify-self:end;max-width:72%;margin:0;text-align:right;font:300 clamp(10px,1vw,13px)/1.6 ${SER};word-break:keep-all}
html[data-lang="en"] .kbc-w{font-family:${F};font-weight:200}
/* 첫 화면처럼: 가운데 네모 박스와 그 둘레의 단어 */
.kbc-fr{position:absolute;left:50%;top:50%;width:24%;height:40%;translate:-50% -50%;pointer-events:none}
.kbc-bx{position:absolute;inset:0;border:1px solid var(--k);opacity:.75}
.kbc-fr i{position:absolute;top:var(--t);translate:0 -50%;font:200 clamp(8px,.78vw,11px)/1 ${F};font-style:normal;letter-spacing:0;white-space:nowrap}
.kbc-fr i.l{right:calc(100% + 9px)}.kbc-fr i.r{left:calc(100% + 9px)}
.kbc-t{display:block;margin-top:.5em;font:200 clamp(9px,.85vw,11px)/1.5 ${F};letter-spacing:0}
.kbc-bot{grid-row:3;display:flex;justify-content:space-between;align-items:flex-end;gap:10px}
.kbc-name{margin:0;font:700 clamp(20px,2.6vw,34px)/.95 ${F};letter-spacing:-.06em}
.kbc-name small{display:block;margin-top:.45em;font:200 clamp(9px,.85vw,11px)/1 ${F};letter-spacing:0}
.kbc-me{display:grid;gap:4px;text-align:right;font:200 clamp(8px,.8vw,11px)/1.2 ${F}}
.kbc-me a{color:inherit;text-decoration:none}
.kbc-me a:hover{opacity:.6}
.kbc-cap{position:absolute;right:clamp(12px,1.6vw,20px);top:clamp(12px,1.6vw,18px);color:var(--k)}
.kbc-cap .kbc-mk{width:clamp(28px,3vw,40px)}
.kbc-why{max-width:min(860px,90vw);margin:0;text-align:center;font:200 13px/1.7 ${F};color:rgba(255,255,255,.8);word-break:keep-all}
html:not([data-lang="en"]) .kbc-why{font-weight:300;letter-spacing:-.03em}
.kbc-act{display:flex;gap:28px;justify-content:center}
.kbc-act button,.kbc-act a{padding:4px 0;border:0;background:none;color:#fff;font:200 13px/1 ${F};text-decoration:none;cursor:pointer;opacity:.6;transition:opacity .3s}
.kbc-act button:hover,.kbc-act a:hover{opacity:1}
html:not([data-lang="en"]) .kbc-name{letter-spacing:-.07em}
html:not([data-lang="en"]) .kbc-name small,html:not([data-lang="en"]) .kbc-top,html:not([data-lang="en"]) .kbc-act button,html:not([data-lang="en"]) .kbc-act a{letter-spacing:-.04em}
@media (max-width:760px){.ky-exit{right:calc(clamp(16px,3.4vw,52px) + 118px)}.ky-bc{gap:22px}.kbc-two{flex-direction:column;align-items:center}.kbc{width:min(420px,88vw)}.kbc-w{max-width:85%}.kbc-act{flex-wrap:wrap;gap:18px 24px}}`;
  document.head.appendChild(css);

  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'ky-exit';
  const wrap = document.createElement('div'); wrap.className = 'ky-bc'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true');
  document.body.append(btn, wrap);
  btn.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 3.5H4.5v13H8"/><path d="M8.5 10h8"/><path d="M13.5 6.5 17 10l-3.5 3.5"/></svg>';
  const label = () => { const t = L() === 'en' ? 'Exit' : '나가기'; btn.setAttribute('aria-label', t); btn.title = t; };
  label(); addEventListener('langchange', () => { label(); if (wrap.classList.contains('on')) draw(); });

  function draw() {
    const l = L(), r = KYSeen.rank(), top = r.slice(0, 3).map(x => x.id), w0 = top[0] && M.works[top[0]];
    const job = w0 ? w0.job[l] : (l === 'en' ? 'Designer' : '디자이너');
    const words = [...new Set((top.length ? top : ['kelp-cmf', 'morph-lab', 'fanning']).flatMap(id => M.works[id].words[l].slice(0, top.length === 1 ? 4 : 2)))].slice(0, 6);
    const tools = [...new Set(top.flatMap(id => M.works[id].tools))].slice(0, 5).map(t => M.tools[t]);
    const b = w0 ? w0.bg : '#141414';
    const ids = top.length ? top : ['morph-lab'];
    /* 색: 본 작업들의 주요 색을 섞어 앞면 바탕을 만든다 */
    const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), lum = h => { const [r, g, b] = rgb(h); return (r * .299 + g * .587 + b * .114) / 255; };
    const cols = ids.flatMap((id, k) => (M.works[id].pal || []).slice(0, k ? 3 : 5));
    const at = [['18% 22%', '62%'], ['82% 18%', '58%'], ['70% 85%', '64%'], ['20% 88%', '56%'], ['50% 50%', '48%'], ['92% 60%', '50%'], ['8% 55%', '52%'], ['40% 8%', '46%']];
    const grad = cols.slice(1, 9).map((c, i) => `radial-gradient(${at[i][1]} 70% at ${at[i][0]}, ${c} 0%, ${c}00 100%)`).join(',') + `,${cols[0]}`;
    const p0 = M.works[ids[0]].pal || cols, avg = p0.reduce((s, c) => s + lum(c), 0) / p0.length, ink = avg > .55 ? '#141414' : '#f4f3ef';
    const pal0 = (M.works[ids[0]].pal || []);
    const bands = pal0.map((c, i) => `<span style="--c:${c};--w:${[5, 3, 2.4, 1.8, 1.3][i]};--t:${lum(c) > .55 ? '#1a1a1a' : '#f2f2f2'}"><em>${c.toUpperCase()}</em></span>`).join('');
    const backInk = lum(pal0[pal0.length - 1] || '#000') > .55 ? '#141414' : '#f4f3ef';
    const names = top.map(id => M.works[id].name);
    const why = !top.length
      ? (l === 'en' ? 'You have not opened a project yet, so this is my plain card. Look around, and it will change with what you see.' : '아직 열어 본 작업이 없어서 기본 명함이에요. 작업을 둘러보면, 본 작업에 맞춰 명함이 바뀌어요.')
      : (l === 'en' ? `A card made from the colours of the work you looked at most: ${names.join(', ')}.` : `오래 본 작업 ${names.join(', ')}의 색을 섞어 만든 명함이에요.`);
    const arena = M.me.arena;
    wrap.innerHTML = `<div class="kbc-two">
      <div class="kbc-one"><div class="kbc front" style="--b:${b};--g:${grad};--k:${ink}"><div class="kbc-mix"></div><div class="kbc-tx">
        <div class="kbc-top"><span>${job}</span><i class="kbc-mk" aria-hidden="true"></i></div>
        <div class="kbc-fr" aria-label="${words.join(', ')}"><span class="kbc-bx"></span>${words.map((w, k) => `<i style="--t:${((Math.floor(k / 2) + .5) / Math.ceil(words.length / 2)) * 100}%" class="${k % 2 ? 'r' : 'l'}">${w}</i>`).join('')}</div>
        <div class="kbc-bot"><p class="kbc-name">${M.me.name}<small>${M.me.school[l]}</small></p>
        <span class="kbc-me"><a href="https://www.instagram.com/${M.me.insta}/" target="_blank" rel="noopener">@${M.me.insta}</a><a href="mailto:${M.me.mail}">${M.me.mail}</a>${arena ? `<a href="${arena}" target="_blank" rel="noopener">Are.na</a>` : ''}</span></div></div></div>
        </div></div>
      <p class="kbc-why">${why}</p>
      <div class="kbc-act"><button type="button" class="kbc-x">${l === 'en' ? 'Keep looking' : '다시 둘러보기'}</button><a href="https://www.instagram.com/${M.me.insta}/" target="_blank" rel="noopener">Instagram</a><a href="mailto:${M.me.mail}">Email</a>${arena ? `<a href="${arena}" target="_blank" rel="noopener">Are.na</a>` : ''}</div>`;
    wrap.querySelector('.kbc-x').addEventListener('click', close);
  }
  const close = () => wrap.classList.remove('on');
  btn.addEventListener('click', e => { e.stopPropagation(); if (window.KYSeenFlush) KYSeenFlush(); draw(); requestAnimationFrame(() => wrap.classList.add('on')); });
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  ['wheel', 'touchmove'].forEach(t => wrap.addEventListener(t, e => e.stopPropagation(), { passive: true }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });
})();
