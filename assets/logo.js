/* 로고: 몰입 · 오감
   - 가운데 물방울(점)과 첫 고리 = 한 점으로 빠져드는 순간 (몰입)
   - 그 둘레로 번지는 물결이 다섯 갈래로 나뉜다 = 오감 (보다 · 듣다 · 맡다 · 맛보다 · 만지다)
   - 바깥 물결은 반 칸씩 엇갈려, 감각이 겹겹이 퍼져 나가는 모양
   좌표는 520 × 520 상자, 가운데 (260, 260). 숫자를 고치면 로고가 바뀐다. */
(() => {
  const C = 260, LOGO = {
    size: 520,
    senses: 5,                       // 갈래 수 (오감)
    dot: 30,                         // 물방울 반지름
    ring: [58, 78],                  // 첫 고리 (안쪽 · 바깥 반지름)
    waves: [                         // 다섯 갈래 물결: 안 · 밖 반지름 · 한 갈래가 차지하는 각도(°) · 돌림(°)
      { r: [106, 132], span: 58, rot: 0 },
      { r: [160, 178], span: 46, rot: 36 },
      { r: [204, 214], span: 30, rot: 0 },
    ],
  };
  const f = n => n.toFixed(1);
  const pt = (r, deg) => { const a = (deg - 90) * Math.PI / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
  const circle = r => `M${C - r},${C}a${r},${r} 0 1,0 ${r * 2},0a${r},${r} 0 1,0 ${-r * 2},0Z`;
  // 둥근 끝을 가진 고리 조각
  function arc(r0, r1, a0, a1) {
    const rc = (r1 - r0) / 2, [ox0, oy0] = pt(r1, a0), [ox1, oy1] = pt(r1, a1), [ix1, iy1] = pt(r0, a1), [ix0, iy0] = pt(r0, a0);
    const big = a1 - a0 > 180 ? 1 : 0;
    return `M${f(ox0)},${f(oy0)}A${r1},${r1} 0 ${big},1 ${f(ox1)},${f(oy1)}A${rc},${rc} 0 0,1 ${f(ix1)},${f(iy1)}` +
      `A${r0},${r0} 0 ${big},0 ${f(ix0)},${f(iy0)}A${rc},${rc} 0 0,1 ${f(ox0)},${f(oy0)}Z`;
  }
  let d = circle(LOGO.dot) + circle(LOGO.ring[1]) + circle(LOGO.ring[0]);
  const step = 360 / LOGO.senses;
  for (const w of LOGO.waves) for (let i = 0; i < LOGO.senses; i++) {
    const mid = i * step + w.rot;
    d += arc(w.r[0], w.r[1], mid - w.span / 2, mid + w.span / 2);
  }
  LOGO.d = d;   // SVG path (fill-rule: evenodd)
  LOGO.svg = (cls = '') => `<svg class="${cls}" viewBox="0 0 ${LOGO.size} ${LOGO.size}" aria-hidden="true"><path fill-rule="evenodd" d="${d}"/></svg>`;
  window.LOGO = LOGO;
})();
