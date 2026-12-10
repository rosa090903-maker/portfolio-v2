/* 나가기: 누르면 명함 한 장이 나온다. 명함은 이 사람이 오래 본 작업에 맞춰 바뀐다 (meta.js 의 KYSeen.rank)
   사진은 쓰지 않고 색만 쓴다 (meta.js 의 pal: 작업 대표 사진에서 뽑은 주요 색)
   명함 한 장 = 관심 있게 본 작업(최대 세 개)의 색을 섞은 바탕 + 직종 · 키워드 · 툴 · 이름 · 연락처 */
(() => {
  if (!window.KYMeta) return;
  const M = KYMeta, L = () => (window.KYLang ? KYLang.get() : 'ko');
  const F = '"Pretendard Variable",Pretendard,sans-serif', SER = F;   // 한국어도 고딕 (매거진 느낌)
  const css = document.createElement('style');
  css.textContent = `
.ky-exit{position:fixed;right:calc(clamp(16px,3.4vw,52px) + 134px);top:calc(clamp(16px,3.4vh,34px) - 3px);z-index:600;padding:4px 0;border:0;background:none;color:#fff;filter:drop-shadow(0 0 1px rgba(0,0,0,.75)) drop-shadow(0 0 6px rgba(0,0,0,.35));font:200 12px/1 ${F};letter-spacing:.02em;cursor:pointer;opacity:.85;transition:opacity .3s}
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
.kbc{container-type:inline-size}
/* 명함 두 장: 검은 앞면 + 흰 뒷면 */
.kbc-one{gap:clamp(10px,1.6vh,16px)!important;width:min(500px,42vw);container-type:inline-size}
.kbc.kc-a,.kbc.kc-b{container-type:normal;width:100%}
@media (max-width:760px){.kbc-one{width:min(420px,88vw)}}
.kbc.kc-a,.kbc.kc-b{aspect-ratio:2.16/1;box-shadow:0 30px 60px -36px rgba(0,0,0,.8)}
.kbc.kc-b{transition-delay:.12s}
.kc-a{background:#1c1c1c!important;display:flex;align-items:center;justify-content:center;gap:3.5cqw}
.kc-mk{width:15cqw;aspect-ratio:1175/543;background:url(assets/mark.png) center/contain no-repeat}
.kc-sg{width:52cqw;aspect-ratio:1412/368;background:url(assets/sign.png) center/contain no-repeat}
.kc-b{background:#ecebe8!important;color:#161616;display:grid;grid-template-columns:1fr auto;grid-template-rows:auto 1fr auto;padding:7cqw 7.5cqw 6.5cqw}
.kc-n{grid-column:1;grid-row:1;font:700 5.6cqw/1 ${F};letter-spacing:-.01em}
.kc-tr,.kc-job,.kc-ct{margin:0;font:700 2.15cqw/1.25 ${F};letter-spacing:.01em;text-align:right}
.kc-tr{grid-column:2;grid-row:1}
.kc-job{grid-column:2;grid-row:2;align-self:center}
.kc-ct{grid-column:1/-1;grid-row:3;justify-self:end;display:grid;grid-template-columns:auto auto;column-gap:16cqw}
.kc-ct dt{text-align:left}.kc-ct dd{margin:0;text-align:right}
html:not([data-lang="en"]) .kc-n{letter-spacing:-.04em}html:not([data-lang="en"]) .kc-tr,html:not([data-lang="en"]) .kc-job{letter-spacing:-.02em}
.kc-ct a{color:inherit;text-decoration:none}.kc-ct a:hover{opacity:.55}
.kbc-sg{display:block;width:36cqw;aspect-ratio:1412/368;margin:0 0 -.2em -.4em;background:url(assets/sign.png) left bottom/contain no-repeat}
.kbc.ink-d .kbc-sg{filter:brightness(0);opacity:.92}
.kbc.ink-d .kbc-mk{filter:brightness(0);opacity:.92}
.kbc-mk{width:clamp(26px,2.8vw,36px);aspect-ratio:1175/543;background:url(assets/mark.png) center/contain no-repeat}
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
.kbc-info{width:min(500px,42vw);display:grid;gap:clamp(18px,3vh,30px);margin-top:clamp(8px,1.6vh,16px);color:#f2f2f0}
.kbc-bar{display:flex;justify-content:space-between;align-items:flex-start;gap:20px}
.kbc-why{margin:0;text-align:left;font:200 12px/1.6 ${F};color:rgba(255,255,255,.7);word-break:keep-all}
.kbc-ic{display:flex;gap:14px;flex:none}
.kbc-ic button{width:22px;height:22px;padding:0;border:0;background:none;color:#fff;cursor:pointer;opacity:.75;transition:opacity .3s,translate .3s}
.kbc-ic button:hover{opacity:1;translate:0 -2px}
.kbc-ic svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.3}
.kbc-ct{display:grid;grid-template-columns:auto 1fr;column-gap:clamp(16px,3vw,40px);row-gap:.5em;margin:0;padding-top:clamp(14px,2.4vh,22px);border-top:1px solid rgba(255,255,255,.22)}
.kbc-ct>div{display:contents}
.kbc-ct dt{font:200 11px/1.9 ${F};color:rgba(255,255,255,.5);letter-spacing:.02em}
.kbc-ct dd{margin:0;font:200 clamp(18px,1.7vw,26px)/1.15 ${F};letter-spacing:-.04em}
.kbc-ct a{color:inherit;text-decoration:none;transition:opacity .3s}.kbc-ct a:hover{opacity:.55}
.kbc-x{justify-self:start;padding:0;border:0;background:none;color:rgba(255,255,255,.6);font:200 12px/1 ${F};cursor:pointer;transition:color .3s}.kbc-x:hover{color:#fff}
.kbc-qrbox{display:none;justify-self:center;width:min(280px,64vw);aspect-ratio:1}
.kbc-qrbox svg{display:block;width:100%;height:100%}
.ky-bc.qr .kbc{display:none}.ky-bc.qr .kbc-qrbox{display:block}
html:not([data-lang="en"]) .kbc-why,html:not([data-lang="en"]) .kbc-x{letter-spacing:-.03em}
.kbc-act{display:flex;gap:28px;justify-content:center}
.kbc-qr{position:absolute;inset:0;z-index:2;display:grid;grid-template-columns:auto 1fr;align-items:end;gap:clamp(14px,2.2vw,26px);padding:clamp(14px,2.2vw,26px);background:#f4f3ef;color:#111;opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s .5s}
.kbc.qr .kbc-qr{opacity:1;visibility:visible;transition:opacity .5s ease}
.kbc-qr-c{height:100%;aspect-ratio:1;display:block;align-self:stretch}
.kbc-qr-t{display:grid;gap:.6em}
.kbc-qr-t b{font:700 clamp(20px,2.6vw,34px)/.95 ${F};letter-spacing:-.06em}
.kbc-qr-t span{font:200 clamp(9px,.85vw,11px)/1.3 ${F}}
.kbc-act button,.kbc-act a{padding:4px 0;border:0;background:none;color:#fff;font:200 13px/1 ${F};text-decoration:none;cursor:pointer;opacity:.6;transition:opacity .3s}
.kbc-act button:hover,.kbc-act a:hover{opacity:1}
html:not([data-lang="en"]) .kbc-name{letter-spacing:-.07em}
html:not([data-lang="en"]) .kbc-name small,html:not([data-lang="en"]) .kbc-top,html:not([data-lang="en"]) .kbc-act button,html:not([data-lang="en"]) .kbc-act a{letter-spacing:-.04em}
@media (max-width:760px){.ky-exit{right:calc(clamp(16px,3.4vw,52px) + 114px)}.ky-bc{gap:22px}.kbc-two{flex-direction:column;align-items:center}.kbc,.kbc-info{width:min(420px,88vw)}.kbc-w{max-width:85%}.kbc-act{flex-wrap:wrap;gap:18px 24px}}`;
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
      : (l === 'en' ? `The role on this card follows the work you looked at most: ${names.join(', ')}.` : `명함의 직종은 오래 본 작업 ${names.join(', ')}에 맞춰 적혀요.`);
    const arena = M.me.arena, jobEn = l === 'en' ? (w0 ? w0.job.en : 'Designer').toUpperCase() : (w0 ? w0.job.ko : '디자이너'), cName = l === 'en' ? M.me.name : '김예원', cSchool = l === 'en' ? ['KOOKMIN UNIV.', 'INDUSTRIAL DESIGN'] : ['국민대학교', '공업디자인학과'];
    wrap.innerHTML = `<div class="kbc-two">
      <div class="kbc-one"><div class="kbc kc-a"><i class="kc-mk" aria-hidden="true"></i><i class="kc-sg" role="img" aria-label="${M.me.name}"></i></div>
        <div class="kbc kc-b"><b class="kc-n">${cName}</b><p class="kc-tr">${cSchool.join('<br>')}</p><p class="kc-job">${jobEn}</p>
          <dl class="kc-ct"><dt>w:</dt><dd><a href="${SITE}" target="_blank" rel="noopener">${SITE.replace(/^https?:\/\//, '')}</a></dd><dt>m:</dt><dd><a href="mailto:${M.me.mail}">${M.me.mail}</a></dd><dt>ig:</dt><dd><a href="https://www.instagram.com/${M.me.insta}/" target="_blank" rel="noopener">@${M.me.insta}</a></dd>${arena ? `<dt>a:</dt><dd><a href="${arena}" target="_blank" rel="noopener">are.na/yewon-kim</a></dd>` : ''}</dl></div>
        <div class="kbc-qrbox" aria-hidden="true"></div>
        <div class="kbc-info">
          <div class="kbc-bar"><p class="kbc-why">${why}</p><span class="kbc-ic"><button type="button" class="kbc-dl" aria-label="${l === 'en' ? 'Save' : '저장'}" title="${l === 'en' ? 'Save' : '저장'}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9.5"/><path d="M6 8.8 10 12.8l4-4"/><path d="M3.5 13.5v3h13v-3"/></svg></button><button type="button" class="kbc-q" aria-label="QR" title="QR"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="5.2" height="5.2"/><rect x="11.8" y="3" width="5.2" height="5.2"/><rect x="3" y="11.8" width="5.2" height="5.2"/><path d="M11.8 11.8h2.2v2.2h-2.2zM14.8 14.8H17V17h-2.2zM11.8 15.6v1.4M17 11.8v1.4"/></svg></button></span></div>
          <dl class="kbc-ct">
            <div><dt>Instagram</dt><dd><a href="https://www.instagram.com/${M.me.insta}/" target="_blank" rel="noopener">@${M.me.insta}</a></dd></div>
            <div><dt>Email</dt><dd><a href="mailto:${M.me.mail}">${M.me.mail}</a></dd></div>
            ${arena ? `<div><dt>Are.na</dt><dd><a href="${arena}" target="_blank" rel="noopener">yewon-kim</a></dd></div>` : ''}
          </dl>
          <button type="button" class="kbc-x">${l === 'en' ? 'Keep looking' : '다시 둘러보기'}</button>
        </div></div></div>`;
    wrap.querySelector('.kbc-x').addEventListener('click', close);
    last = { cols, at, ink, job, words, l, arena, jobEn, cName, cSchool };
    wrap.classList.remove('qr');
    const qb = wrap.querySelector('.kbc-q');
    qb.addEventListener('click', () => withQR(() => {
      const on = !wrap.classList.contains('qr');
      if (on) wrap.querySelector('.kbc-qrbox').innerHTML = qrSvg();
      wrap.classList.toggle('qr', on);
      qb.innerHTML = on ? '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="5" width="15" height="10"/><path d="M5.5 12h5"/></svg>' : '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="5.2" height="5.2"/><rect x="11.8" y="3" width="5.2" height="5.2"/><rect x="3" y="11.8" width="5.2" height="5.2"/><path d="M11.8 11.8h2.2v2.2h-2.2zM14.8 14.8H17V17h-2.2zM11.8 15.6v1.4M17 11.8v1.4"/></svg>';
      const t = on ? (l === 'en' ? 'Card' : '명함') : 'QR'; qb.title = t; qb.setAttribute('aria-label', t);
    }));
    wrap.querySelector('.kbc-dl').addEventListener('click', () => (wrap.classList.contains('qr') ? withQR(() => saveQR()) : save()));
  }

  /* ── 명함 저장 · QR ── */
  let last = null;
  const SITE = /^https?:/.test(location.protocol) ? location.origin : 'https://kimyewonworks.com';
  const vcard = () => ['BEGIN:VCARD', 'VERSION:3.0', 'N:Kim;Yewon;;;', 'FN:KIM YEWON', 'ORG:Kookmin Univ.',
    'EMAIL:' + M.me.mail, 'URL:' + SITE, 'URL;type=Instagram:https://www.instagram.com/' + M.me.insta + '/', ...(M.me.arena ? ['URL;type=Are.na:' + M.me.arena] : []), 'END:VCARD'].join('\r\n');
  function withQR(fn) {
    if (window.qrcode) return fn();
    const s = document.createElement('script'); s.src = 'assets/vendor/qrcode.js'; s.onload = fn; document.head.appendChild(s);
  }
  function qrMake() { const q = qrcode(0, 'M'); q.addData(vcard()); q.make(); return q; }
  function qrSvg() {
    const q = qrMake(), n = q.getModuleCount(); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return `<svg class="kbc-qr-c" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
  }
  function saveQR() {
    const q = qrMake(), n = q.getModuleCount(), m = Math.floor(1000 / (n + 8)), W = m * (n + 8), c = document.createElement('canvas'); c.width = c.height = W;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, W, W); g.fillStyle = '#111';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) g.fillRect((x + 4) * m, (y + 4) * m, m, m);
    c.toBlob(b => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'KIM-YEWON-QR.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
  }
  const loadImg = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  async function save() {
    if (!last) return;
    if (!window.KY_IMG) await new Promise(res => { const s = document.createElement('script'); s.src = 'assets/brand-img.js'; s.onload = s.onerror = res; document.head.appendChild(s); });
    const IM = window.KY_IMG || {}, mk = await loadImg(IM.mark || 'assets/mark.png'), sg = await loadImg(IM.sign || 'assets/sign.png');
    const F2 = '"Pretendard Variable", Pretendard, sans-serif';
    try { await document.fonts.load('700 40px ' + F2); } catch (err) {}
    const W = 1800, CW = 1400, CH = Math.round(CW / 2.16), GAP = 60, H = CH * 2 + GAP + 520, X = (W - CW) / 2, Y = 260;
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), u = CW / 100;
    g.fillStyle = '#c6c6c4'; g.fillRect(0, 0, W, H);
    g.save(); g.shadowColor = 'rgba(0,0,0,.25)'; g.shadowBlur = 50; g.shadowOffsetY = 24;
    g.fillStyle = '#1c1c1c'; g.fillRect(X, Y, CW, CH); g.fillStyle = '#ecebe8'; g.fillRect(X, Y + CH + GAP, CW, CH); g.restore();
    /* 앞면: 로고 + 서명 */
    const mw = 15 * u, mh = mw * 543 / 1175, sw = 52 * u, sh = sw * 368 / 1412, gap = 3.5 * u, tot = mw + gap + sw, x0 = X + (CW - tot) / 2, cy = Y + CH / 2;
    try { if (mk) g.drawImage(mk, x0, cy - mh / 2, mw, mh); if (sg) g.drawImage(sg, x0 + mw + gap, cy - sh / 2, sw, sh); } catch (err) {}
    /* 뒷면: 정보 */
    const bx = X + 7.5 * u, by = Y + CH + GAP + 7 * u, rx = X + CW - 7.5 * u, bb = Y + CH * 2 + GAP - 6.5 * u;
    g.fillStyle = '#161616'; g.textBaseline = 'top';
    g.font = `700 ${5.6 * u}px ${F2}`; g.textAlign = 'left'; g.fillText(last.cName, bx, by);
    const sm = 2.15 * u, lh = sm * 1.25; g.font = `700 ${sm}px ${F2}`; g.textAlign = 'right';
    g.fillText(last.cSchool[0], rx, by); g.fillText(last.cSchool[1], rx, by + lh);
    g.textBaseline = 'middle'; g.fillText(last.jobEn, rx, Y + CH + GAP + CH / 2);
    const rows = [['w:', SITE.replace(/^https?:\/\//, '')], ['m:', M.me.mail], ['ig:', '@' + M.me.insta], ...(last.arena ? [['a:', 'are.na/yewon-kim']] : [])];
    g.textBaseline = 'alphabetic'; const vw = Math.max(...rows.map(rw => g.measureText(rw[1]).width)), dx = rx - vw - 16 * u;
    rows.forEach((rw, k) => { const y = bb - (rows.length - 1 - k) * lh; g.textAlign = 'left'; g.fillText(rw[0], dx, y); g.textAlign = 'right'; g.fillText(rw[1], rx, y); });
    const blob = await new Promise(res => { try { c.toBlob(res); } catch (err) { res(null); } });
    if (!blob) return;
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'KIM-YEWON-card.png';
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }
  const close = () => wrap.classList.remove('on');
  btn.addEventListener('click', e => { e.stopPropagation(); if (window.KYSeenFlush) KYSeenFlush(); draw(); requestAnimationFrame(() => wrap.classList.add('on')); });
  wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
  ['wheel', 'touchmove'].forEach(t => wrap.addEventListener(t, e => e.stopPropagation(), { passive: true }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && wrap.classList.contains('on')) close(); });
})();
