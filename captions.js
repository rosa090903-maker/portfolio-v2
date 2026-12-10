/* ═════════ 사진 설명 쓰는 곳 ═════════
   작업 페이지에서 작은 사진에 커서를 대면, 옆 칸에 여기 쓴 설명이 나온다.
   ko: '' 의 따옴표 안에 한국어, en: '' 의 따옴표 안에 영어를 쓰면 된다.
   비워 두면 그 묶음의 기본 설명이 나온다.
   설명 안에 ' (작은따옴표) 를 쓰려면 \' 로 쓴다.
   저장한 뒤 사이트를 새로고침하면 바로 보인다. */
const CAP = {

  /* ───────── KELP CMF ───────── */

  // 화분 커버
  'kelp-photo/k06': { ko: '', en: '' },   // 1번
  'kelp-photo/k05': { ko: '', en: '' },   // 2번
  'kelp-photo/k07': { ko: '', en: '' },   // 3번
  'kelp-photo/k08': { ko: '', en: '' },   // 4번
  'kelp-photo/k09': { ko: '', en: '' },   // 5번
  'kelp-photo/k22': { ko: '', en: '' },   // 6번
  'kelp-photo/k23': { ko: '', en: '' },   // 7번

  // 와인 패키징
  'kelp-photo/k11': { ko: '', en: '' },   // 1번
  'kelp-photo/k12': { ko: '', en: '' },   // 2번
  'kelp-photo/k10': { ko: '', en: '' },   // 3번
  'kelp-photo/k13': { ko: '', en: '' },   // 4번

  // 리서치
  'kelp-studio/s1128': { ko: '', en: '' },   // 1번
  'kelp-studio/s1133': { ko: '', en: '' },   // 2번
  'kelp-studio/s1136': { ko: '', en: '' },   // 3번
  'kelp-studio/s1141': { ko: '', en: '' },   // 4번
  'kelp-studio/s1146': { ko: '', en: '' },   // 5번
  'kelp-studio/s1104': { ko: '', en: '' },   // 6번
  'kelp-studio/s1109': { ko: '', en: '' },   // 7번
  'kelp-studio/s1115': { ko: '', en: '' },   // 8번

  // 실험 01 종이화
  'kelp-studio/s0729': { ko: '', en: '' },   // 1번
  'kelp-studio/s0733': { ko: '', en: '' },   // 2번
  'kelp-studio/s0736': { ko: '', en: '' },   // 3번
  'kelp-studio/s0759': { ko: '', en: '' },   // 4번
  'kelp-studio/s0798': { ko: '', en: '' },   // 5번
  'kelp-studio/s0802': { ko: '', en: '' },   // 6번
  'kelp-studio/s0806': { ko: '', en: '' },   // 7번
  'kelp-studio/s0917': { ko: '', en: '' },   // 8번
  'kelp-studio/s0935': { ko: '', en: '' },   // 9번

  // 실험 02 알지네이트 캐스팅
  'kelp-studio/s1095': { ko: '', en: '' },   // 1번
  'kelp-studio/s1098': { ko: '', en: '' },   // 2번
  'kelp-studio/s1101': { ko: '', en: '' },   // 3번
  'kelp-studio/s1055': { ko: '', en: '' },   // 4번
  'kelp-studio/s1059': { ko: '', en: '' },   // 5번
  'kelp-studio/s1062': { ko: '', en: '' },   // 6번
  'kelp-studio/s1068': { ko: '', en: '' },   // 7번
  'kelp-studio/s1079': { ko: '', en: '' },   // 8번

  // 실험 03 글리세린 시트
  'kelp-studio/s0498': { ko: '', en: '' },   // 1번
  'kelp-studio/s0520': { ko: '', en: '' },   // 2번
  'kelp-studio/s0536': { ko: '', en: '' },   // 3번
  'kelp-studio/s0544': { ko: '', en: '' },   // 4번
  'kelp-studio/s0563': { ko: '', en: '' },   // 5번
  'kelp-studio/s0639': { ko: '', en: '' },   // 6번
  'kelp-studio/s0661': { ko: '', en: '' },   // 7번
  'kelp-studio/s0668': { ko: '', en: '' },   // 8번
  'kelp-studio/s0675': { ko: '', en: '' },   // 9번
  'kelp-studio/s0686': { ko: '', en: '' },   // 10번
  'kelp-studio/s0700': { ko: '', en: '' },   // 11번
  'kelp-studio/s0714': { ko: '', en: '' },   // 12번
  'kelp-studio/s0720': { ko: '', en: '' },   // 13번

  // 실험 04 아세톤 시트
  'kelp-studio/s0853': { ko: '', en: '' },   // 1번
  'kelp-studio/s0860': { ko: '', en: '' },   // 2번
  'kelp-studio/s0869': { ko: '', en: '' },   // 3번
  'kelp-studio/s0871': { ko: '', en: '' },   // 4번
  'kelp-studio/s0880': { ko: '', en: '' },   // 5번
  'kelp-studio/s0887': { ko: '', en: '' },   // 6번
  'kelp-studio/s0895': { ko: '', en: '' },   // 7번
  'kelp-studio/s0903': { ko: '', en: '' },   // 8번
  'kelp-studio/s0922': { ko: '', en: '' },   // 9번

  // 실험 05 발포 고체화
  'kelp-studio/s0989': { ko: '', en: '' },   // 1번
  'kelp-studio/s0992': { ko: '', en: '' },   // 2번
  'kelp-studio/s0999': { ko: '', en: '' },   // 3번
  'kelp-studio/s1005': { ko: '', en: '' },   // 4번
  'kelp-studio/s1011': { ko: '', en: '' },   // 5번
  'kelp-studio/s1018': { ko: '', en: '' },   // 6번
  'kelp-studio/s1027': { ko: '', en: '' },   // 7번
  'kelp-studio/s1045': { ko: '', en: '' },   // 8번
  'kelp-studio/s1051': { ko: '', en: '' },   // 9번

  // 실험 06 틀 고체화
  'kelp-studio/s0947': { ko: '', en: '' },   // 1번
  'kelp-studio/s0951': { ko: '', en: '' },   // 2번
  'kelp-studio/s0958': { ko: '', en: '' },   // 3번
  'kelp-studio/s0963': { ko: '', en: '' },   // 4번
  'kelp-studio/s0941': { ko: '', en: '' },   // 5번
  'kelp-studio/s0972': { ko: '', en: '' },   // 6번
  'kelp-studio/s0979': { ko: '', en: '' },   // 7번
  'kelp-studio/s0984': { ko: '', en: '' },   // 8번

  // 젤리
  'kelp-studio/s1150': { ko: '', en: '' },   // 1번
  'kelp-studio/s1153': { ko: '', en: '' },   // 2번
  'kelp-studio/s1161': { ko: '', en: '' },   // 3번
  'kelp-studio/s1166': { ko: '', en: '' },   // 4번
  'kelp-studio/s1169': { ko: '', en: '' },   // 5번
  'kelp-studio/s1171': { ko: '', en: '' },   // 6번
  'kelp-studio/s0836': { ko: '', en: '' },   // 7번
  'kelp-studio/s0923': { ko: '', en: '' },   // 8번
  'kelp-studio/s0845': { ko: '', en: '' },   // 9번

  /* ───────── morph lab. ───────── */

  // 취향과 레퍼런스
  'morph/mood': { ko: '', en: '' },   // 1번
  'morph/big12': { ko: '', en: '' },   // 2번
  'morph/big13': { ko: '', en: '' },   // 3번
  'morph/big14': { ko: '', en: '' },   // 4번

  // 시료 고르기
  'morph/concept': { ko: '', en: '' },   // 1번
  'morph-normal': { ko: '', en: '' },   // 2번
  'morph/a8': { ko: '', en: '' },   // 3번

  // Lab mode
  'morph/off': { ko: '', en: '' },   // 1번
  'morph/on': { ko: '', en: '' },   // 2번
  'morph-lab': { ko: '', en: '' },   // 3번

  // 아카이브와 실험노트
  'morph/a7': { ko: '', en: '' },   // 1번
  'morph/a10': { ko: '', en: '' },   // 2번

  // 버전
  'morph/v1': { ko: '', en: '' },   // 1번
  'morph-v1': { ko: '', en: '' },   // 2번
  'morph/v2': { ko: '', en: '' },   // 3번
  'morph-v2': { ko: '', en: '' },   // 4번
  'morph/v3': { ko: '', en: '' },   // 5번

  // 레퍼런스에서 화면으로
  'morph/proc': { ko: '', en: '' },   // 1번

  /* ───────── This site ───────── */

  // 화면
  'site-now-1': { ko: '', en: '' },   // 1번
  'site-now-2': { ko: '', en: '' },   // 2번
  'site-now-3': { ko: '', en: '' },   // 3번
  'site-now-4': { ko: '', en: '' },   // 4번
  'site-now-5': { ko: '', en: '' },   // 5번

  /* ───────── FANNING ───────── */


  // 픽토그램
  'fanning/sk-picto': { ko: '', en: '' },   // 1번
  'fanning/sk-pose': { ko: '', en: '' },   // 2번
  'fanning/sk-orb': { ko: '', en: '' },   // 3번

  // IOA
  'fanning/sk-arena': { ko: '', en: '' },   // 1번

  // 경기 흐름
  'fanning/sk-play': { ko: '', en: '' },   // 1번
  'fanning/sk-rule2': { ko: '', en: '' },   // 2번

  // 팬
  'fanning/fan-white': { ko: '', en: '' },   // 1번
  'fanning/fan-dark': { ko: '', en: '' },   // 2번
  'fanning/r/r18': { ko: '', en: '' },   // 3번
  'fanning/r/r20': { ko: '', en: '' },   // 4번
  'fanning/r/r27': { ko: '', en: '' },   // 5번
  'fanning/r/r29': { ko: '', en: '' },   // 6번
  'fanning/r/r44': { ko: '', en: '' },   // 7번
  'fanning/r/r45': { ko: '', en: '' },   // 8번
  'fanning/r/r47': { ko: '', en: '' },   // 9번

  // 팬 디테일
  'fanning/blade': { ko: '', en: '' },   // 1번
  'fanning/grip-blue': { ko: '', en: '' },   // 2번
  'fanning/grip-red': { ko: '', en: '' },   // 3번
  'fanning/r/r21': { ko: '', en: '' },   // 4번
  'fanning/r/r23': { ko: '', en: '' },   // 5번
  'fanning/r/r24': { ko: '', en: '' },   // 6번
  'fanning/r/r30': { ko: '', en: '' },   // 7번

  /* ───────── Ongijongi ───────── */

  // 시리즈
  'ongi2/o36': { ko: '', en: '' },   // 1번
  'ongi2/end': { ko: '', en: '' },   // 2번
  'ongi-run': { ko: '', en: '' },   // 3번

  // 옹기종기
  'ongi2/o33': { ko: '', en: '' },   // 1번
  'ongi2/o34': { ko: '', en: '' },   // 2번
  'ongi2/o37': { ko: '', en: '' },   // 3번

  // 옹기종기 스케치
  'ongi-sk/o1a': { ko: '', en: '' },   // 1번
  'ongi-sk/o1b': { ko: '', en: '' },   // 2번
  'ongi-sk/o1c': { ko: '', en: '' },   // 3번

  // 주렁주렁
  'ongi2/o30': { ko: '', en: '' },   // 1번
  'ongi2/o31': { ko: '', en: '' },   // 2번

  // 주렁주렁 스케치
  'ongi-sk/o2a': { ko: '', en: '' },   // 1번
  'ongi-sk/o2b': { ko: '', en: '' },   // 2번
  'ongi-sk/o2c': { ko: '', en: '' },   // 3번

  // 오순도순
  'ongi2/o27': { ko: '', en: '' },   // 1번
  'ongi2/o28': { ko: '', en: '' },   // 2번

  // 오순도순 스케치
  'ongi-sk/o3a': { ko: '', en: '' },   // 1번
  'ongi-sk/o3b': { ko: '', en: '' },   // 2번
  'ongi-sk/o3c': { ko: '', en: '' },   // 3번

  /* ───────── IMAGO ───────── */

  // 포스터
  'imago/poster': { ko: '', en: '' },   // 1번
  'imago/poster-black': { ko: '', en: '' },   // 2번

  // 색상 베리에이션
  'imago/feed-01': { ko: '', en: '' },   // 1번
  'imago/feed-02': { ko: '', en: '' },   // 2번
  'imago/feed-03': { ko: '', en: '' },   // 3번
  'imago/feed-04': { ko: '', en: '' },   // 4번
  'imago/feed-05': { ko: '', en: '' },   // 5번
  'imago/feed-06': { ko: '', en: '' },   // 6번
  'imago/feed-07': { ko: '', en: '' },   // 7번
  'imago/feed-08': { ko: '', en: '' },   // 8번
  'imago/feed-09': { ko: '', en: '' },   // 9번
};
