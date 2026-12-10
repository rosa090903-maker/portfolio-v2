/* 나가기: 누르면 명함이 나온다. 명함은 이 사람이 오래 본 작업에 맞춰 바뀐다 (meta.js 의 KYSeen.rank)
   1등 작업 → 직종 · 색 · 사진 / 상위 세 작업 → 키워드 · 툴 */
(() => {
  if (!window.KYMeta) return;
  const M = KYMeta, L = () => (window.KYLang ? KYLang.get() : 'ko');
  const F = '"Pretendard Variable",Pretendard,sans-serif', SER = '"Nanum Myeongjo",serif';
  const css = document.createElement('style');
  css.textContent = `
.ky-exit{position:fixed;right:calc(clamp(16px,3.4vw,52px) + 158px);top:calc(clamp(16px,3.4vh,34px) - 3px);z-index:600;padding:4px 0;border:0;background:none;color:#fff;mix-blend-mode:difference;font:200 12px/1 ${F};letter-spacing:.02em;cursor:pointer;opacity:.75;transition:opacity .3s}
.ky-exit:hover{opacity:1}
.ky-exit svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;transition:translate .4s cubic-bezier(.2,.8,.2,1)}
.ky-exit:hover svg{translate:2px 0}
html:not([data-lang="en"]) .ky-exit{letter-spacing:-.04em}
.ky-bc{position:fixed;inset:0;z-index:900;display:grid;place-items:center;align-content:center;gap:28px;padding:24px;background:rgba(8,8,8,.72);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s .6s;color:#fff;font-family:${F}}
.ky-bc.on{opacity:1;visibility:visible;transition:opacity .6s ease}
.kbc{position:relative;width:min(620px,90vw);aspect-ratio:9/5;display:grid;grid-template-columns:38% 1fr;overflow:hidden;background:var(--b);color:var(--k);box-shadow:0 40px 90px -40px rgba(0,0,0,.8);
  transform:perspective(1400px) rotateX(14deg) translateY(30px);opacity:0;transition:transform 1.1s cubic-bezier(.2,.8,.2,1) .1s,opacity .8s ease .1s}
.ky-bc.on .kbc{transform:none;opacity:1}
.kbc-im{position:relative;overflow:hidden}
.kbc-im img{width:100%;height:100%;object-fit:cover;display:block}
.kbc-tx{position:relative;display:grid;grid-template-rows:auto 1fr auto;padding:clamp(14px,2.6vw,26px)}
.kbc-top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;font:200 clamp(9px,.9vw,12px)/1.3 ${F}}
.kbc-mk{width:clamp(36px,4vw,52px);aspect-ratio:991/230;background:currentColor;-webkit-mask:url(assets/mark.png) center/contain no-repeat;mask:url(assets/mark.png) center/contain no-repeat}
.kbc-w{align-self:center;justify-self:end;max-width:80%;margin:0;text-align:right;font:300 clamp(10px,1vw,13px)/1.6 ${SER};word-break:keep-all;opacity:.85}
html[data-lang="en"] .kbc-w{font-family:${F};font-weight:200}
.kbc-t{display:block;margin-top:.5em;font:200 clamp(9px,.85vw,11px)/1.5 ${F};letter-spacing:0}
.kbc-bot{display:flex;justify-content:space-between;align-items:flex-end;gap:10px}
.kbc-name{margin:0;font:200 clamp(20px,2.8vw,34px)/.95 ${F};letter-spacing:-.06em}
.kbc-name small{display:block;margin-top:.45em;font:200 clamp(9px,.85vw,11px)/1 ${F};letter-spacing:0}
.kbc-me{display:grid;gap:4px;text-align:right;font:200 clamp(8px,.8vw,11px)/1.2 ${F}}
.kbc-me a{color:inherit;text-decoration:none}
.kbc-me a:hover{opacity:.6}
.kbc-why{max-width:min(620px,90vw);margin:0;text-align:center;font:200 13px/1.7 ${F};color:rgba(255,255,255,.8);word-break:keep-all}
html:not([data-lang="en"]) .kbc-why{font-family:${SER};font-weight:400;letter-spacing:-.05em}
.kbc-act{display:flex;gap:28px;justify-content:center}
.kbc-act button,.kbc-act a{padding:4px 0;border:0;background:none;color:#fff;font:200 13px/1 ${F};text-decoration:none;cursor:pointer;opacity:.6;transition:opacity .3s}
.kbc-act button:hover,.kbc-act a:hover{opacity:1}
html:not([data-lang="en"]) .kbc-name{font-weight:700;letter-spacing:-.05em}
html:not([data-lang="en"]) .kbc-name small,html:not([data-lang="en"]) .kbc-top,html:not([data-lang="en"]) .kbc-act button,html:not([data-lang="en"]) .kbc-act a{letter-spacing:-.04em}
@media (max-width:760px){.ky-exit{right:calc(clamp(16px,3.4vw,52px) + 136px)}.kbc{grid-template-columns:1fr;grid-template-rows:42% 1fr;aspect-ratio:5/7;width:min(340px,84vw)}.kbc-w{max-width:100%}}`;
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
    const b = w0 ? w0.bg : '#141414', k = w0 ? w0.ink : '#f2f2f0', img = w0 ? w0.img : 'assets/morph/on.jpg';
    const names = top.map(id => M.works[id].name);
    const why = !top.length
      ? (l === 'en' ? 'You have not opened a project yet, so this is my plain card. Look around, and it will change with what you see.' : '아직 열어 본 작업이 없어서 기본 명함이에요. 작업을 둘러보면, 본 작업에 맞춰 명함이 바뀌어요.')
      : (l === 'en' ? `A card made from what you looked at longest: ${names.join(', ')}.` : `오래 본 작업 ${names.join(', ')}을 바탕으로 만든 명함이에요.`);
    const kw = l === 'en' ? words.join(', ') : words.join(', ');
    wrap.innerHTML = `<div class="kbc" style="--b:${b};--k:${k}"><div class="kbc-im"><img src="${img}" alt=""></div><div class="kbc-tx">
      <div class="kbc-top"><span>${job}</span><i class="kbc-mk" aria-hidden="true"></i></div>
      <p class="kbc-w">${kw}${tools.length ? `<span class="kbc-t">${tools.join(', ')}</span>` : ''}</p>
      <div class="kbc-bot"><p class="kbc-name">${M.me.name}<small>${M.me.school[l]}</small></p>
      <span class="kbc-me"><a href="https://www.instagram.com/${M.me.insta}/" target="_blank" rel="noopener">@${M.me.insta}</a><a href="mailto:${M.me.mail}">${M.me.mail}</a></span></div></div></div>
      <p class="kbc-why">${why}</p>
      <div class="kbc-act"><button type="button" class="kbc-x">${l === 'en' ? 'Keep looking' : '다시 둘러보기'}</button><a href="https://www.instagram.com/${M.me.insta}/" target="_blank" rel="noopener">Instagram</a><a href="mailto:${M.me.mail}">Email</a></div>`;
    wrap.querySelector('.kbc-x').addEventListener('click', close);
  }
  const close = () => wrap.classList.remove('on');
  btn.addEventListener('click', e => { e.stopPropagation(); if (window.KYSeenFlush) KYSeenFlush(); draw(); requestAnimationFrame(() => wrap.classList.add('on')); });
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  ['wheel', 'touchmove'].forEach(t => wrap.addEventListener(t, e => e.stopPropagation(), { passive: true }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });
})();
