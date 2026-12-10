/* pal = 대표 사진에서 뽑은 주요 색 다섯 개 (명함은 사진 대신 이 색만 쓴다)
   작업마다 함께 쓰는 정보: 이름 · 직종 · 키워드 · 쓴 툴 · 색 (작업 페이지 아래 툴, 나가기 명함에서 쓴다)
   tools 를 고치면 작업 페이지 아래 툴 목록과, 툴에 커서를 댔을 때 나오는 '같은 툴을 쓴 작업'이 같이 바뀐다. */
window.KYMeta = {
  me: { name: 'KIM YEWON', ko: '김예원', insta: 'aeong_99', mail: 'rosa090903@gmail.com', arena: 'https://www.are.na/yewon-kim-qtztbwpksaq',
    school: { ko: '국민대학교 공업디자인학과', en: 'Kookmin Univ. Industrial Design' } },
  tools: {
    figma: 'Figma', illustrator: 'Illustrator', photoshop: 'Photoshop', lightroom: 'Lightroom', indesign: 'InDesign',
    rhino: 'Rhino', keyshot: 'KeyShot', claude: 'Claude Code', chatgpt: 'ChatGPT', higgsfield: 'Higgsfield',
    web: 'HTML · CSS · JS', webgl: 'Canvas · WebGL', github: 'GitHub',
  },
  works: {
    'kelp-cmf': { pal: ['#22261c','#e6e5e9','#525d36','#cfd0cb','#859254'], name: 'KELP CMF', job: { ko: 'CMF 디자이너', en: 'CMF Designer' }, bg: '#e9ece4', ink: '#161616', img: 'assets/kelp-photo/k06.jpg',
      words: { ko: ['소재', '색', '실험', '빛'], en: ['material', 'colour', 'experiment', 'light'] },
      tools: ['illustrator', 'photoshop', 'lightroom', 'figma'] },
    'morph-lab': { pal: ['#000000','#8e533d','#404593','#354744','#272326'], name: 'morph lab.', job: { ko: '그래픽 디자이너', en: 'Graphic Designer' }, bg: '#0b0b0b', ink: '#ece9e2', img: 'assets/morph/on.jpg',
      words: { ko: ['자연현상', '실험실', '인터랙션', '변화'], en: ['phenomena', 'laboratory', 'interaction', 'change'] },
      tools: ['figma', 'claude', 'chatgpt', 'higgsfield', 'web', 'webgl'] },
    'portfolio-v2': { pal: ['#a3a5a2','#1c1f18','#3f4632','#697054','#8b8f7f'], name: 'This site', job: { ko: '웹 디자이너', en: 'Web Designer' }, bg: '#1b1b1b', ink: '#f2f2f0', img: 'assets/site-now-1.jpg',
      words: { ko: ['몰입', '감각', '웹'], en: ['immersion', 'senses', 'web'] },
      tools: ['claude', 'figma', 'web', 'github'] },
    fanning: { pal: ['#000100','#2d4046','#152023','#5d7881','#060b0b'], name: 'FANNING', job: { ko: '제품 디자이너', en: 'Product Designer' }, bg: '#05070b', ink: '#dfe8f2', img: 'assets/fanning/opening.jpg',
      words: { ko: ['미래', '스포츠', '바람'], en: ['future', 'sport', 'wind'] },
      tools: ['rhino', 'keyshot', 'photoshop', 'figma'] },
    ongi: { pal: ['#ffffff','#cfc0ad','#be9d6f','#e4ddd1','#513e2e'], name: 'Ongijongi', job: { ko: '가구 디자이너', en: 'Furniture Designer' }, bg: '#efe6d6', ink: '#2a2620', img: 'assets/ongi2/o33.jpg',
      words: { ko: ['기쁨', '이야기', '함께'], en: ['joy', 'story', 'together'] },
      tools: ['rhino', 'keyshot', 'photoshop', 'illustrator', 'figma'] },
    gilbeot: { pal: ['#f4dc1e','#e9eef1','#2a2724','#7fb8cf','#3b4a55'], name: 'Gilbeot', job: { ko: '서비스 디자이너', en: 'Service Designer' }, bg: '#eef1f3', ink: '#1d1d1b', img: 'assets/gilbeot/stop-render.jpg',
      words: { ko: ['유니버설', '버스', '동행'], en: ['universal', 'bus', 'companion'] },
      tools: ['figma'] },
    imago: { pal: ['#fdfefe','#ad7978','#8e393b','#e9f0f3','#d0d8de'], name: 'IMAGO', job: { ko: '그래픽 디자이너', en: 'Graphic Designer' }, bg: '#eef2f6', ink: '#8f1119', img: 'assets/imago/poster.jpg',
      words: { ko: ['전시', '포스터', '탈피'], en: ['exhibition', 'poster', 'molting'] },
      tools: ['illustrator', 'photoshop', 'figma'] },
  },
};
/* 본 작업 기록 (나가기 명함용): 작업마다 머문 시간 · 얼마나 내려 봤는지 · 들어온 횟수 */
window.KYSeen = (() => {
  const K = 'kyw-seen';
  const read = () => { try { return JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) { return {}; } };
  const write = o => { try { localStorage.setItem(K, JSON.stringify(o)); } catch (e) {} };
  return {
    all: read,
    add(id, ms = 0, depth = 0, visit = 0) {
      if (!id) return; const o = read(), r = o[id] || { ms: 0, depth: 0, n: 0 };
      r.ms += ms; r.depth = Math.max(r.depth, depth); r.n += visit; o[id] = r; write(o);
    },
    /* 점수 = 머문 초 + 내려 본 정도 × 60 + 들어온 횟수 × 12 */
    rank() {
      const o = read();
      return Object.keys(o).filter(id => window.KYMeta.works[id])
        .map(id => ({ id, s: o[id].ms / 1000 + o[id].depth * 60 + o[id].n * 12 }))
        .filter(x => x.s > 1).sort((a, b) => b.s - a.s);
    },
  };
})();
