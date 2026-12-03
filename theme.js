/* 첫 화면에서 고른 테마를 다른 페이지(tools · project)에도 그대로 — <head> 에서 바로 불러 깜빡임 없이 */
(() => {
  const DARK = { pulse: 1, halftone: 1, aura: 1 };
  let t = 'light'; try { t = localStorage.getItem('kyw-theme') || 'light'; } catch (e) {}
  const r = document.documentElement;
  r.dataset.theme = t;
  if (DARK[t]) r.dataset.dark = ''; else delete r.dataset.dark;
})();
