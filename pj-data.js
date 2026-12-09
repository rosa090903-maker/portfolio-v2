/* ═════════ 작업 페이지 내용 (여기서 고친다) ═════════
   발표 자료(PPT)는 그림으로 넣지 않고, 글자를 읽어(OCR) 다듬어서 글로 넣었다.
   PAGES[작업] = 위에서부터 차례로
     { g: 갈래 이름 {ko,en}, d: 갈래 설명 {ko,en}, items: [사진 경로 (assets/ 아래, .jpg 생략 가능)] }   ← 큰 사진 + 아래 작은 사진 줄
     { t: { ko: { k: 작은 라벨, h: 제목, p: [문단], li: [[소제목, 설명]] }, en: {...} } }                  ← 글
   CAP['사진 경로'] = { ko, en }: 작은 사진에 커서를 대면 옆 칸에 나오는 설명. 비어 있으면 갈래 설명(d)이 나온다. */
const K = n => 'kelp-photo/k' + n, FR = n => 'fanning/r/r' + n, FA = n => 'fanning/' + n;
const PAGES = {
  'kelp-cmf': [
    { g: { ko: '소재', en: 'Material' }, d: { ko: '말리고, 불리고, 염색하고, 펴 본 다시마 시트들.', en: 'Kelp sheets, dried, soaked, dyed and flattened.' },
      items: [K('01'), K('02'), K('03'), K('04'), K('24')] },
    { t: {
      ko: { k: '01 Review', h: '다시마가 가진 세 가지 성질', li: [
        ['변색', '빛에 노출되면 짙은 초록에서 갈색, 옅은 초록, 투명으로 색이 변한다.'],
        ['연질감', '말린 다시마를 불리면 고무와 가죽의 중간 같은 질감이 된다. 탄성과 유연성을 함께 가진다.'],
        ['투과성', '해감한 다시마에 빛을 비추거나 뒤에 물체를 두면 반투명하게 비친다.']] },
      en: { k: '01 Review', h: 'Three properties of kelp', li: [
        ['Colour change', 'Under light it turns from deep green to brown, pale green and finally clear.'],
        ['Softness', 'Soaked dried kelp feels between rubber and leather, elastic and flexible at once.'],
        ['Translucency', 'Lit from behind, cleaned kelp lets light and shapes show through.']] } } },
    { t: {
      ko: { k: '02 Process', h: '같은 다시마, 다른 소재', p: ['처리하는 용매에 따라 다시마는 전혀 다른 소재가 된다. 글리세린으로 염색하고 가죽화하면 부드럽게 늘어지는 직물처럼, 아세톤으로 처리하면 바스락거리는 필름처럼 바뀐다.'], li: [
        ['Glycerin, 변색의 극대화', '다시마의 매끈한 고무 질감을 살리면서, 가열하고 말릴 때 생기는 색 변화를 키워 독특한 색감을 만들었다.'],
        ['Acetone, 투과성의 극대화', '반투명함을 투명함으로 바꾸고, 질긴 성질은 지키면서 무게는 아주 가볍게 했다. 구겨도 쉽게 돌아오는 새로운 물성이다.'],
        ['만드는 방법의 차이', '글리세린으로 가죽화한 다시마는 실과 바늘로 재봉하고, 아세톤 처리한 다시마는 용제가 표면을 녹여 붙이는 방식으로 접합한다.']] },
      en: { k: '02 Process', h: 'Same kelp, different materials', p: ['The solvent decides what kelp becomes. Dyed and leatherised with glycerin it drapes like fabric; treated with acetone it crackles like film.'], li: [
        ['Glycerin, more colour', 'We kept the smooth rubbery feel and pushed the colour shift that happens while heating and drying.'],
        ['Acetone, more light', 'Translucent became transparent: still tough, extremely light, and it springs back when crumpled.'],
        ['Different making', 'Glycerin kelp is sewn with needle and thread; acetone kelp is joined by letting the solvent melt the surfaces together.']] } } },
    { g: { ko: '화분 커버', en: 'Plant cover' }, d: { ko: '빛을 받은 만큼 색이 변하는 글리세린 다시마 화분 커버.', en: 'A glycerin kelp pot cover that changes colour with the light it receives.' },
      items: [K('06'), K('05'), K('07'), K('08'), K('09'), K('22'), K('23'), 'ppt/kelp-16', 'ppt/kelp-14'] },
    { t: {
      ko: { k: '03 빛의 시각화', h: '빛과 식물을 연결하는 인터랙티브 장치', p: ['글리세린으로 염색한 다시마는 빛의 노출량에 따라 색이 변한다. 그래서 식물이 받는 빛의 상태를 눈으로 보여 주는 매개체가 된다.', '식물이 받는 일조량을 감각적으로 알 수 있어, 단순한 보호 커버를 넘어 빛과 식물을 잇는 장치로 작동한다.'], li: [['빛', '노출'], ['엽록소 파괴', '반응'], ['색 변화', '결과']] },
      en: { k: '03 Visualising light', h: 'An interactive device linking light and plant', p: ['Glycerin dyed kelp changes colour with how much light it gets, so it shows the light a plant is living in.', 'You can feel how much sun the plant receives, which turns a simple cover into something that connects light and plant.'], li: [['Light', 'exposure'], ['Chlorophyll breaks down', 'reaction'], ['Colour shifts', 'result']] } } },
    { g: { ko: '와인 패키징', en: 'Wine packaging' }, d: { ko: '보관 환경이 표면에 드러나는 가죽화 다시마 와인 패키징.', en: 'Leatherised kelp wine packaging whose surface shows how it is stored.' },
      items: [K('11'), K('12'), K('10'), K('13'), 'ppt/kelp-21', 'ppt/kelp-23', 'ppt/kelp-24'] },
    { t: {
      ko: { k: '04 변화의 표면화', h: '와인 컨디션을 드러내는 환경 기반 보호 패키징', p: ['글리세린으로 가죽화한 다시마는 불필요한 빛을 막아 와인을 안정적으로 보관하게 돕고, 온도와 습도가 바뀌면 그 반응이 표면에 드러난다.', '환경에 민감한 소재의 반응으로 보관 상태를 보이게 만들어, 사용자가 와인의 컨디션을 눈과 손으로 바로 알아챈다.'], li: [['온도, 습도, 조도', '환경'], ['빛 차단, 반응 표면화', '소재'], ['안정적인 보관', '결과']] },
      en: { k: '04 Change on the surface', h: 'Protective packaging that shows the wine\'s condition', p: ['Leatherised kelp blocks unwanted light to keep the wine stable, and reacts visibly when temperature and humidity change.', 'Because the material responds to its surroundings, the storage condition becomes something you can see and touch.'], li: [['Temperature, humidity, light', 'environment'], ['Blocks light, shows reaction', 'material'], ['Stable storage', 'result']] } } },
    { t: {
      ko: { k: '05 Kelp light cover', h: '소재의 결을 가장 자연스럽게 드러내는 텍스타일형 조명 갓', li: [
        ['레이어 (Acetone)', '투명한 소재의 겹침과 투과에 주목했다. 빛이 레이어 사이를 지나며 서로 다른 깊이와 분위기를 만든다. 접착제 없이 아세톤으로 붙여, 쉽게 떼고 다시 쌓으며 형태를 바꿀 수 있다.'],
        ['형태적 변형 (Glycerin)', '가공성과 유연성이 높아 구부림, 꼬임, 재봉 같은 다양한 가공을 받아들인다. 박음질과 매듭으로 입체감과 유연함을 살렸다.'],
        ['재봉 (Leatherization)', '가죽 같은 표면감에 주목해, 재료를 구조적으로 다시 읽고 직물의 물성을 강조하는 재봉 기법을 썼다. 해감한 다시마와 말린 다시마를 각각 가죽화한 두 버전으로 만들었다.']] },
      en: { k: '05 Kelp light cover', h: 'A textile lampshade that shows the grain of the material', li: [
        ['Layers (Acetone)', 'Light passes through overlapping clear sheets and builds different depths and moods. Joined with acetone instead of glue, the layers can be taken apart and restacked.'],
        ['Transformation (Glycerin)', 'Flexible and easy to work, it takes bending, twisting and sewing. Stitches and knots give it volume and softness.'],
        ['Sewing (Leatherization)', 'Its leather-like surface invited sewing techniques that treat kelp as fabric. Made in two versions: cleaned kelp and dried kelp, each leatherised.']] } } },
  ],

  'morph-lab': [
    { t: {
      ko: { k: '01 Concept', h: '자연의 형태 변화를 시각 언어로 사용한 그래픽 실험실', p: ['부식된 금속, 얼음 결정, 거품, 균사처럼 강한 대비와 생명성을 가진 이미지에 끌렸지만, 그 현상들의 이름과 조건은 잘 몰랐다. 그래서 외우는 대신, 조건을 바꿔 가며 직접 일으켜 보는 실험실을 만들었다.', 'morph. 형태가 서서히 변하다, 다른 모습으로 변형되다.'], li: [['Lab Mode Off', '조건에 맞는 현상만 피어난다.'], ['Lab Mode On', '조건과 상관없이 모드를 섞고, 글자와 색을 실험한다.']] },
      en: { k: '01 Concept', h: 'A graphic lab that uses nature\'s changes of form as visual language', p: ['I was drawn to images with strong contrast and a sense of life, like corroded metal, ice crystals, bubbles and mycelium, but I did not know their names or conditions. So instead of memorising them, I built a lab where you make them happen by changing conditions.', 'morph: to change shape slowly, to turn into another form.'], li: [['Lab Mode Off', 'Only the phenomena that match the conditions appear.'], ['Lab Mode On', 'Mix modes freely and play with type and colour.']] } } },
    { g: { ko: '일곱 가지 모드', en: 'Seven modes' }, d: { ko: '같은 사진이 조건에 따라 얼고, 자라고, 부식된다.', en: 'The same photo freezes, grows or corrodes depending on the conditions.' },
      items: ['frost', 'microbe', 'moss', 'slime', 'bubble', 'desert', 'corrode'] },
    { t: {
      ko: { k: '02 Conditions', h: '생명이 꺼지면 물질이 변하고, 켜지면 생명이 자란다', li: [
        ['성에 Frost', '0°C 이하. 사진이 파랗고 흰 점으로 얼어붙는다.'], ['부식 Corrosion', '15 ~ 45°C, 습도 60% 이상. 녹과 녹청 점이 표면을 갉아 들어간다.'],
        ['버블 Bubbles', '45°C 이상, 습도 70% 이상. 끓는 물처럼 기포가 맺히고 터진다.'], ['사막화 Desert', '30°C 이상, 습도 25% 이하. 거친 모래가 되어 흘러내린다.'],
        ['미생물 Microbes', '28 ~ 45°C, 습도 55% 이상. 점과 선의 군집이 피사체를 채운다.'], ['점균 Slime', '18 ~ 28°C, 빛 100 lx 이하. 노란 맥이 가지 치며 뻗어 나간다.'],
        ['이끼 Moss', '13 ~ 28°C, 빛 500 lx 이상. 별 모양 싹이 방석처럼 덮는다.']] },
      en: { k: '02 Conditions', h: 'Life off, matter changes. Life on, things grow', li: [
        ['Frost', 'Below 0°C. The photo freezes into blue and white dots.'], ['Corrosion', '15 to 45°C, humidity over 60%. Rust and verdigris eat into the surface.'],
        ['Bubbles', 'Over 45°C, humidity over 70%. Bubbles form and burst like boiling water.'], ['Desert', 'Over 30°C, humidity under 25%. It turns into coarse sand and slides down.'],
        ['Microbes', '28 to 45°C, humidity over 55%. Colonies of dots and lines fill the subject.'], ['Slime', '18 to 28°C, light under 100 lx. Yellow veins branch out.'],
        ['Moss', '13 to 28°C, light over 500 lx. Star-shaped sprouts cover it like a cushion.']] } } },
    { g: { ko: '화면', en: 'Screens' }, d: { ko: 'morph lab. 의 화면과 이전 버전들.', en: 'morph lab. screens and earlier versions.' },
      items: ['morph-normal', 'morph-lab', 'morph-v1', 'morph-v2'] },
    { t: {
      ko: { k: '03 Plan', h: '환경 값으로 사진의 상태를 바꾸는 웹 그래픽 툴', li: [
        ['입력', '기온, 습도, 산소(기포, 부식, 사막화), 빛 0.1 ~ 100k lx(화면 밝기와 대비), Vitality(끄면 결빙 쪽, 켜면 생장 쪽).'],
        ['흐름', '고르기: 사진을 끌어다 놓고 하나를 고른다. 분리하기: 배경을 자동으로 지운다. 조절하기: 값을 돌린다. 지켜보기: 조건이 맞는 모드가 피어난다.'],
        ['목표', '값을 돌리는 즉시 화면이 반응하게. 사진 한 장으로 여러 질감을. 마음에 드는 순간은 Space 로 Archive 에 남기게.'],
        ['만든 방법', '레퍼런스 이미지와 영상을 찾고, Claude 와 ChatGPT 로 프롬프트를 쓰고, 화면을 보며 고치기를 되풀이했다. HTML, CSS, JavaScript, Canvas 와 WebGL.']] },
      en: { k: '03 Plan', h: 'A web graphic tool that changes a photo through environment values', li: [
        ['Input', 'Temperature, humidity, oxygen (bubbles, corrosion, desert), light 0.1 to 100k lx (brightness and contrast), Vitality (off for freezing modes, on for growing ones).'],
        ['Flow', 'Pick: drop photos in and choose one. Separate: the background is removed. Adjust: turn the values. Watch: matching modes bloom.'],
        ['Goals', 'The screen reacts the moment you turn a value. Many textures from one photo. Keep the moment you like in the Archive with Space.'],
        ['Making', 'Found reference images and videos, wrote prompts with Claude and ChatGPT, then looked and fixed again and again. HTML, CSS, JavaScript, Canvas and WebGL.']] } } },
  ],

  'portfolio-v2': [
    { g: { ko: '화면', en: 'Screens' }, d: { ko: '이 포트폴리오 사이트의 화면들.', en: 'Screens from this portfolio site.' },
      items: ['site-first', 'site-intro.png', 'site-parade.png', 'site-echo.png', 'site-dusk.png', 'site-posters.png', 'site-melt.png'] },
    { t: {
      ko: { k: 'Self introduction', h: '경험으로 자라고, 감각으로 전하다', li: [['변화', '자연이 형태를 바꾸는 순간. 모든 작업의 주제.'], ['감각', '보고, 듣고, 만지는 것으로 읽는다. 그래서 이 사이트엔 소리와 질감이 있다.'], ['도전, 경험', '해 보지 않은 도구와 소재를 직접 손에 쥐어 본다.']] },
      en: { k: 'Self introduction', h: 'Growing through experience, sharing through the senses', li: [['Change', 'The moment nature changes form. The theme of all my work.'], ['Senses', 'Reading through seeing, hearing and touching, which is why this site has sound and texture.'], ['Trying', 'Picking up tools and materials I have never used.']] } } },
    { t: {
      ko: { k: 'Direction', h: '닮고 싶은 방향의 스튜디오 세 곳', p: ['가고 싶은 회사 대신, 지금 내 작업 방향과 가장 가까운 곳을 기준점으로 삼았다.'], li: [
        ['Immersive Garden', 'WebGL, 3D, 사운드로 몰입형 웹 경험을 만드는 파리의 스튜디오. 인터랙션이 과하지 않고 쉽게 몰입된다.'],
        ['OXMAN', '자연을 공동 클라이언트로 보는 Material Ecology. 자연현상에 집중한 포트폴리오인 만큼, 자라나는 현상을 활용한 인터랙션이 좋았다.'],
        ['Penderecki\'s Garden', '작곡가의 실제 정원을 스캔해 만든 인터랙티브 웹. 이후에도 꾸준히 작업을 더해 갈 수 있는 구조.']] },
      en: { k: 'Direction', h: 'Three studios whose direction I want to follow', p: ['Not the companies I want to join, but the places closest to where my work is heading.'], li: [
        ['Immersive Garden', 'A Paris studio making immersive web experiences with WebGL, 3D and sound. Interaction that never feels too much.'],
        ['OXMAN', 'Material Ecology that treats nature as a co-client. Its interactions built on growing phenomena fit a portfolio about nature.'],
        ['Penderecki\'s Garden', 'An interactive site built from scans of a composer\'s real garden, with room to keep adding work.']] } } },
  ],

  'fanning': [
    { t: {
      ko: { k: '2056 Every direction, every possibility', h: '바람으로 공을 옮기는 무중력 스포츠', p: ['두 팀의 리드가 양쪽에서 던진 공(오브)을 팬으로 바람을 일으켜, 무중력 공간 한가운데의 목표 지점 “하우스”에 놓는 스포츠.', '2056년 IOA(International Olympic Arena) 우주 올림픽의 새 종목. 경기에 쓰는 오브와 팬을 Rhino 로 모델링하고 KeyShot 으로 렌더링했다.'] },
      en: { k: '2056 Every direction, every possibility', h: 'A zero gravity sport where wind moves the ball', p: ['Two teams\' leads throw a ball, the Orb, from either side; fans create wind to place it in the “House”, the target in the middle of a zero gravity arena.', 'A new event for the 2056 IOA (International Olympic Arena) space Olympics. We modelled the Orb and the Fan in Rhino and rendered them in KeyShot.'] } } },
    { g: { ko: '장면', en: 'Scenes' }, d: { ko: '무중력 경기장에서 오브와 팬이 움직이는 장면.', en: 'The Orb and the Fan in motion in the zero gravity arena.' },
      items: [FA('action1'), FA('action2'), FA('opening'), 'video/fanning-orb.mp4'] },
    { t: {
      ko: { k: 'Rule', h: '던지고, 바람으로 조절하고, 하우스에 놓는다', li: [['Start zone', '양 팀 리드가 같은 순간 오브를 던진다.'], ['Fanning zone', '스티어러 A, B 가 자기 패닝존 안에서 팬으로 바람을 보낸다.'], ['House', '하우스 중심에 먼저 닿으면 도착 점수 1점. 팀당 오브 네 개, 컬링처럼 가장 가까운 오브가 점수를 얻는다.']] },
      en: { k: 'Rule', h: 'Throw, steer with wind, place it in the House', li: [['Start zone', 'Both leads throw their Orb at the same moment.'], ['Fanning zone', 'Steerers A and B send wind with their fans inside their own zone.'], ['House', 'First to reach the centre scores 1. Four Orbs per team; like curling, the closest Orb scores.']] } } },
    { g: { ko: '오브', en: 'Orb' }, d: { ko: '지름 300 mm, 무게 10 g. 팀 색으로 빛나는 공.', en: 'Ø 300 mm, 10 g. A ball that glows in its team colour.' },
      items: [FA('orb-red'), FA('orb-white'), FA('orb-yellow'), FA('orb-blue'), ...['03', '04', '13', '14', '16', '09', '10', '05', '06', '07', '08', '01', '02'].map(FR)] },
    { t: {
      ko: { k: 'Orb', h: '농구공보다 크고, A4 두 장만큼 가벼운 공', p: ['지름 300 mm, 무게 10 g. 니켈 마이크로래티스, 금속화 필름, 실리콘, 내장 LED, 물결 패턴.'], li: [['Rib Frame 1.1 g', '초경량 니켈 격자 소재로 오브의 내부 골격을 만든다.'], ['Structure 0.5 g', '같은 형태의 세 구조물을 실리콘 연결부로 결합한다.'], ['Lighting 2.5 g', '리브 안쪽 면과 연결부에 LED 가 있어 팀 색이 보인다.']] },
      en: { k: 'Orb', h: 'Bigger than a basketball, as light as two sheets of A4', p: ['Ø 300 mm, 10 g. Nickel microlattice, metallised film, silicone, integrated LED, ripple pattern.'], li: [['Rib Frame 1.1 g', 'An ultralight nickel lattice forms the inner skeleton.'], ['Structure 0.5 g', 'Three identical parts joined by silicone connectors.'], ['Lighting 2.5 g', 'LEDs inside the ribs and joints show the team colour.']] } } },
    { g: { ko: '오브 디테일', en: 'Orb detail' }, d: { ko: '리브와 연결부, 빛이 나오는 자리.', en: 'Ribs, joints and where the light comes from.' }, items: ['11', '12', '15', '17', '41'].map(FR) },
    { g: { ko: '팬', en: 'Fan' }, d: { ko: '길이 1,340 mm, 무게 380 g. 티타늄과 카본.', en: '1,340 mm, 380 g. Titanium and carbon.' },
      items: [FA('fan-white'), FA('fan-dark'), ...['18', '20', '27', '28', '29', '44', '45', '46', '47', '48'].map(FR)] },
    { t: {
      ko: { k: 'Fan', h: '바람을 조절하는 도구', p: ['길이 1,340 mm, 무게 380 g. 티타늄과 카본, 팀 색 포인트 링, 나선형 리브.'], li: [['Blade', '다공 구조로 공기 저항을 줄인다.'], ['Body', '티타늄과 카본으로 가볍고 견고하다.'], ['Shoulder Pad', '어깨에 받쳐 쓸 때 몸의 부담을 줄인다.'], ['Foot Plate', '팀원을 밀어 주거나 받쳐 주고, 벽을 차고 나아갈 때도 쓴다.']] },
      en: { k: 'Fan', h: 'The tool that shapes the wind', p: ['1,340 mm, 380 g. Titanium and carbon, a team colour point ring, spiral ribs.'], li: [['Blade', 'Perforated ribs cut air resistance.'], ['Body', 'Titanium and carbon, light and strong.'], ['Shoulder Pad', 'Takes the load off your body when braced on the shoulder.'], ['Foot Plate', 'Push or brace a teammate, or kick off the wall.']] } } },
    { g: { ko: '팬 디테일', en: 'Fan detail' }, d: { ko: '타공 날개, 어깨 패드, 팀 색 링.', en: 'Perforated blade, shoulder pad, team colour ring.' },
      items: [FA('blade'), FA('grip-blue'), FA('grip-red'), ...['19', '21', '22', '23', '24', '25', '26', '30'].map(FR)] },
    { g: { ko: '바람', en: 'Wind' }, d: { ko: '팬이 만든 바람의 흐름.', en: 'The flow of wind a fan makes.' }, items: ['32', '33', '34', '35', '36', '37', '38', '39'].map(FR) },
    { t: { ko: { k: '2056', h: '정해진 방향이 없는 공간에서, 모든 방향은 새로운 가능성이 된다' }, en: { k: '2056', h: 'Where no direction is fixed, every direction becomes a new possibility' } } },
  ],

  'ongi': [
    { t: {
      ko: { k: 'PRODUCT DESIGN IV', h: '구전동화 속 기쁨을 가구로 재해석하다', p: ['함께하는 과정에서 생겨나는 감정.', '옹기종기, 크고 작은 것들이 정답게 모여 있는 모양. 두꺼비가 막아 준 독, 함께 타는 박, 서로를 향해 놓인 다리. 그 안에 크고 작은 사람들이 옹기종기 모여 이야기 속 인물이 되고, 서로의 존재와 움직임에 반응하며 저마다의 기쁨을 발견한다.'] },
      en: { k: 'PRODUCT DESIGN IV', h: 'Reinterpreting the joy in folk tales as furniture', p: ['The feelings that come from doing things together.', 'Ongijongi: big and small things gathered close. The jar the toad sealed, the gourd ridden together, the bridge laid toward each other. People of every size gather inside, become the characters, and find their own joy by reacting to each other.'] } } },
    { g: { ko: '시리즈', en: 'Series' }, d: { ko: '콩쥐팥쥐, 흥부와 놀부, 견우와 직녀. 세 편의 이야기, 세 개의 가구.', en: 'Three tales, three pieces of furniture.' },
      items: ['ongi/s1', 'ongi/s2', 'ongi/s3', 'ongi-run'] },
    { t: {
      ko: { k: 'Series 01 콩쥐팥쥐', h: 'OngiJongi 옹기종기', p: ['크기가 다른 독 세 개가 모인 의자. 가장 큰 독에는 아이가 쏙 들어갈 수 있는 공간이 있고, 어른은 기대어 편안하게 앉을 수 있다.', '아이는 독 속에 숨고, 어른은 찾는다. 틈 사이로 얼굴을 내밀면 웃음이 터지고, 놀이는 몇 번이고 다시 이어진다.'] },
      en: { k: 'Series 01 Kongjwi Patjwi', h: 'OngiJongi', p: ['A seat made of three jars of different sizes. A child fits inside the largest, and an adult can lean back and sit.', 'The child hides, the adult seeks. A face peeks through the gap, laughter bursts out, and the game starts again and again.'] } } },
    { g: { ko: '옹기종기', en: 'OngiJongi' }, d: { ko: '숨고 찾는 독 의자.', en: 'A jar seat for hide and seek.' }, items: ['ongi/hide', 'ongi/s1', 'ongi/d1'] },
    { t: {
      ko: { k: 'Series 02 흥부와 놀부', h: 'JurungJurung 주렁주렁', p: ['둘로 갈라진 박, 함께하면 더 즐겁다. 둘로 갈라진 박은 각각 한 아이의 자리가 된다.', '마주 앉은 두 아이는 서로의 움직임에 반응하며, 슬근슬근 박을 타듯 흔들고 빙글빙글 돌며 하나의 놀이를 만든다.'] },
      en: { k: 'Series 02 Heungbu and Nolbu', h: 'JurungJurung', p: ['A gourd split in two is more fun together. Each half becomes one child\'s seat.', 'Facing each other, two children react to each other\'s movement, rocking and spinning into one game.'] } } },
    { g: { ko: '주렁주렁', en: 'JurungJurung' }, d: { ko: '둘이 함께 타는 박 흔들의자.', en: 'A gourd rocker for two.' }, items: ['ongi/rock', 'ongi/seesaw', 'ongi/d2'] },
    { t: {
      ko: { k: 'Series 03 견우와 직녀', h: 'OsunDosun 오순도순', p: ['만남보다, 가까워지는 순간의 설렘.', '양 끝에 앉은 두 아이가 몸을 움직이면, 원기둥이 굴러 가며 한 칸씩 가까워진다. 견우와 직녀가 오작교를 건너듯, 두 아이는 벤치 한가운데에서 만난다.'] },
      en: { k: 'Series 03 Gyeonu and Jiknyeo', h: 'OsunDosun', p: ['Not the meeting, but the flutter of getting closer.', 'When two children at either end move, the cylinders roll and bring them one step closer. Like the lovers crossing the magpie bridge, they meet in the middle of the bench.'] } } },
    { g: { ko: '오순도순', en: 'OsunDosun' }, d: { ko: '가까워지는 원기둥 벤치.', en: 'A rolling cylinder bench that brings you closer.' }, items: ['ongi/bench', 'ongi/s3', 'ongi/d3'] },
  ],

  'imago': [
    { t: {
      ko: { k: '@kmuidofficial', h: '하나의 이미지, 열한 개의 색', p: ['국민대학교 공업디자인학과 전시 INDUSTRIAL DESIGN EXHIBITION IMAGO 의 인스타그램 피드. 하나의 이미지를 거울처럼 펼치고, 노랑, 보라, 라임, 남색, 분홍, 먹색, 초록, 빨강을 입혀 피드가 이어질 때마다 다른 얼굴이 보이게 했다.'] },
      en: { k: '@kmuidofficial', h: 'One image, eleven colours', p: ['The Instagram feed for IMAGO, the Kookmin University Industrial Design exhibition. One image mirrored open and dressed in yellow, violet, lime, navy, pink, ink, green and red, so each post shows a different face.'] } } },
    { g: { ko: '포스터', en: 'Poster' }, d: { ko: 'IMAGO 전시 포스터.', en: 'IMAGO exhibition poster.' }, items: ['imago/poster', 'imago/poster-black'] },
    { g: { ko: '피드', en: 'Feed' }, d: { ko: '같은 구성, 다른 색으로 이어지는 피드.', en: 'The same layout in a new colour, post after post.' }, items: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'].map(n => 'imago/feed-' + n) },
  ],
};
/* 작은 사진마다 직접 쓰는 설명 (예: CAP['kelp-photo/k06'] = { ko: '...', en: '...' }) */
const CAP = {
};
