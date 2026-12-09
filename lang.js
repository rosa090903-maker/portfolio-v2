/* 한국어 / English: 처음 화면에서 고른 말을 모든 페이지가 같이 쓴다 (localStorage kyw-lang) */
(() => {
  const K = 'kyw-lang', root = document.documentElement;
  let l = null; try { l = localStorage.getItem(K); } catch (e) {}
  const apply = () => { const v = l || 'ko'; root.lang = v; root.dataset.lang = v; };
  window.KYLang = {
    get: () => l || 'ko',
    set(v) {
      l = v === 'en' ? 'en' : 'ko'; try { localStorage.setItem(K, l); } catch (e) {}
      apply(); dispatchEvent(new CustomEvent('langchange', { detail: l }));
    },
    t: o => (o && typeof o === 'object' ? o[l || 'ko'] ?? o.ko : o),   // { ko, en } 중 고른 말
  };
  apply();
})();
