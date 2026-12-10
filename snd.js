/* 소리: 낮고 부드러운 소리만 (가장 높은 음도 330 Hz 아래, 모두 저역 필터를 거친다)
   브라우저는 첫 클릭이나 키 입력 전에는 소리를 막기 때문에, 첫 입력 때 소리를 깨운다.
   오른쪽 위 스피커 아이콘으로 끄고 켠다 (localStorage 'kyw-snd' 에 기억). */
(() => {
  const KEY = 'kyw-snd';
  let ac = null, out = null, muted = false;
  try { muted = localStorage.getItem(KEY) === 'off'; } catch (e) {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function wake() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ac = new AC();
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400; lp.Q.value = .3;   // 날카로운 소리를 깎는다
    out = ac.createGain(); out.gain.value = .9;
    out.connect(lp); lp.connect(ac.destination);
  }
  const ok = () => ac && !muted && ac.state === 'running';

  /* 사인파 한 번: f 에서 f2 로 내려가며 사라진다 */
  function tone(f, { f2 = f, dur = .3, vol = .08, type = 'sine', delay = 0, attack = .008 } = {}) {
    if (!ok()) return;
    const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.min(f, 330), t); o.frequency.exponentialRampToValueAtTime(Math.max(Math.min(f2, 330), 30), t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05);
  }
  /* 바람 소리: 낮게 거른 잡음 */
  function air({ dur = .55, vol = .05, from = 520, to = 160 } = {}) {
    if (!ok()) return;
    const t = ac.currentTime, n = Math.floor(ac.sampleRate * dur), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = buf; f.type = 'lowpass'; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .3); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur);
  }

  const NOTES = [98, 110, 130.8, 146.8, 164.8, 196, 220];   // G2 A2 C3 D3 E3 G3 A3 (낮은 오음음계)
  let lastHover = 0;
  const S = window.KYSnd = {
    wake, ok,
    hover() { const n = performance.now(); if (n - lastHover < 110) return; lastHover = n; tone(150, { f2: 130, dur: .09, vol: .025 }); },
    tap() { tone(196, { f2: 150, dur: .14, vol: .06 }); },
    open() { tone(82, { f2: 52, dur: 1.3, vol: .2 }); tone(164, { f2: 110, dur: .6, vol: .04 }); air({ dur: .7, vol: .035 }); },   // 작업 열기: 둥
    whoosh() { air({ dur: .5, vol: .045 }); },
    word(i = 0) { const f = NOTES[Math.abs(i) % NOTES.length]; tone(f, { f2: f * .985, dur: .7, vol: .07, type: 'triangle' }); },
    card() { [110, 138.6, 164.8].forEach((f, k) => tone(f, { dur: 2.2, vol: .05, delay: k * .09, attack: .06 })); },   // 명함: 낮은 화음
    muted: () => muted,
    setMuted(v) { muted = !!v; try { localStorage.setItem(KEY, muted ? 'off' : 'on'); } catch (e) {} draw(); if (!muted) { wake(); setTimeout(() => S.tap(), 30); } },
  };

  /* 첫 입력 때 깨우기 */
  const first = () => { wake(); ['pointerdown', 'keydown', 'touchstart'].forEach(t => removeEventListener(t, first, true)); };
  ['pointerdown', 'keydown', 'touchstart'].forEach(t => addEventListener(t, first, true));

  /* 어디서나: 링크 · 버튼에 커서를 대면 아주 작게, 누르면 톡, 작업을 열면 둥, 명함은 화음 */
  addEventListener('pointerover', e => {
    if (e.pointerType !== 'mouse') return;
    const el = e.target.closest && e.target.closest('a, button, .vw-th, .tr-card, [role="button"]');
    if (el && !el.contains(e.relatedTarget)) S.hover();
  }, true);
  addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('a, button, .vw-th, [role="button"]'); if (!el) return;
    if (el.classList.contains('ky-snd')) return;
    if (el.classList.contains('ky-exit')) return S.card();
    if (el.matches('a[href*="project.html"]')) return S.open();
    S.tap();
  }, true);

  /* 스피커 아이콘 */
  const css = document.createElement('style');
  css.textContent = `.ky-snd{position:fixed;right:calc(clamp(16px,3.4vw,52px) + 166px);top:calc(clamp(16px,3.4vh,34px) - 3px);z-index:600;padding:4px 0;border:0;background:none;color:#fff;filter:drop-shadow(0 0 1px rgba(0,0,0,.75)) drop-shadow(0 0 6px rgba(0,0,0,.35));cursor:pointer;opacity:.85;transition:opacity .3s}
.ky-snd:hover{opacity:1}
.ky-snd svg{display:block;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.ky-snd .w{transition:opacity .3s}.ky-snd.off .w{opacity:0}.ky-snd .x{opacity:0;transition:opacity .3s}.ky-snd.off .x{opacity:1}
@media (max-width:760px){.ky-snd{right:calc(clamp(16px,3.4vw,52px) + 142px)}}`;
  document.head.appendChild(css);
  const b = document.createElement('button'); b.type = 'button'; b.className = 'ky-snd';
  b.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 7.5h3l4-3.5v12l-4-3.5h-3z"/><path class="w" d="M13.5 7.2c1 .8 1 4.8 0 5.6M15.6 5.4c2.2 1.9 2.2 7.3 0 9.2"/><path class="x" d="M13.5 8l4 4M17.5 8l-4 4"/></svg>';
  function draw() {
    b.classList.toggle('off', muted);
    const en = document.documentElement.dataset.lang === 'en';
    const t = muted ? (en ? 'Sound on' : '소리 켜기') : (en ? 'Sound off' : '소리 끄기');
    b.setAttribute('aria-label', t); b.title = t; b.setAttribute('aria-pressed', String(!muted));
  }
  b.addEventListener('click', e => { e.stopPropagation(); wake(); S.setMuted(!muted); });
  addEventListener('langchange', draw);
  const put = () => { document.body.appendChild(b); draw(); };
  document.body ? put() : addEventListener('DOMContentLoaded', put);
  if (reduce) out && (out.gain.value = .6);
})();
