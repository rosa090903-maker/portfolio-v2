/* ═════════ 작업 페이지 내용 (여기서 고친다) ═════════
   발표 자료(PPT)는 그림으로 넣지 않고, 글자를 읽어(OCR) 다듬어서 글로 넣었다.
   PAGES[작업] = 위에서부터 차례로
     { g: 갈래 이름 {ko,en}, d: 갈래 설명 {ko,en}, items: [사진 경로 (assets/ 아래, .jpg 생략 가능)] }   ← 큰 사진 + 아래 작은 사진 줄
     { t: { ko: { k: 작은 라벨, h: 제목, p: [문단], li: [[소제목, 설명]] }, en: {...} } }                  ← 글
   CAP['사진 경로'] = { ko, en }: 작은 사진에 커서를 대면 옆 칸에 나오는 설명. 비어 있으면 갈래 설명(d)이 나온다. */
const S = n => 'kelp-studio/s' + n;   // 세컨드스튜디오 촬영 원본
const K = n => 'kelp-photo/k' + n, FR = n => 'fanning/r/r' + n, FA = n => 'fanning/' + n;
const PAGES = {
  'kelp-cmf': [
    { t: {
      ko: { k: '01 빛의 시각화', h: '빛과 식물을 연결하는 인터랙티브 장치', p: ['글리세린으로 염색한 다시마는 빛의 노출량에 따라 색이 변한다. 그래서 식물이 받는 빛의 상태를 눈으로 보여 주는 매개체가 된다.', '식물이 받는 일조량을 감각적으로 알 수 있어, 단순한 보호 커버를 넘어 빛과 식물을 잇는 장치로 작동한다.'], li: [['빛', '노출'], ['엽록소 파괴', '반응'], ['색 변화', '결과']] },
      en: { k: '01 Visualising light', h: 'An interactive device linking light and plant', p: ['Glycerin dyed kelp changes colour with how much light it gets, so it shows the light a plant is living in.', 'You can feel how much sun the plant receives, which turns a simple cover into something that connects light and plant.'], li: [['Light', 'exposure'], ['Chlorophyll breaks down', 'reaction'], ['Colour shifts', 'result']] } } },
    { g: { ko: '화분 커버', en: 'Plant cover' }, d: { ko: '빛을 받은 만큼 색이 변하는 글리세린 다시마 화분 커버.', en: 'A glycerin kelp pot cover that changes colour with the light it receives.' },
      items: [K('06'), K('05'), K('07'), K('08'), K('09'), K('22'), K('23')] },
    { t: {
      ko: { k: '02 변화의 표면화', h: '와인 컨디션을 드러내는 환경 기반 보호 패키징', p: ['글리세린으로 가죽화한 다시마는 불필요한 빛을 막아 와인을 안정적으로 보관하게 돕고, 온도와 습도가 바뀌면 그 반응이 표면에 드러난다.', '환경에 민감한 소재의 반응으로 보관 상태를 보이게 만들어, 사용자가 와인의 컨디션을 눈과 손으로 바로 알아챈다.'], li: [['온도, 습도, 조도', '환경'], ['빛 차단, 반응 표면화', '소재'], ['안정적인 보관', '결과']] },
      en: { k: '02 Change on the surface', h: 'Protective packaging that shows the wine\'s condition', p: ['Leatherised kelp blocks unwanted light to keep the wine stable, and reacts visibly when temperature and humidity change.', 'Because the material responds to its surroundings, the storage condition becomes something you can see and touch.'], li: [['Temperature, humidity, light', 'environment'], ['Blocks light, shows reaction', 'material'], ['Stable storage', 'result']] } } },
    { g: { ko: '와인 패키징', en: 'Wine packaging' }, d: { ko: '보관 환경이 표면에 드러나는 가죽화 다시마 와인 패키징.', en: 'Leatherised kelp wine packaging whose surface shows how it is stored.' },
      items: [K('11'), K('12'), K('10'), K('13')] },
    { t: {
      ko: { k: '03 Kelp light cover', h: '소재의 결을 가장 자연스럽게 드러내는 텍스타일형 조명 갓', li: [
        ['레이어 (Acetone)', '투명한 소재의 겹침과 투과에 주목했다. 빛이 레이어 사이를 지나며 서로 다른 깊이와 분위기를 만든다. 접착제 없이 아세톤으로 붙여, 쉽게 떼고 다시 쌓으며 형태를 바꿀 수 있다.'],
        ['형태적 변형 (Glycerin)', '가공성과 유연성이 높아 구부림, 꼬임, 재봉 같은 다양한 가공을 받아들인다. 박음질과 매듭으로 입체감과 유연함을 살렸다.'],
        ['재봉 (Leatherization)', '가죽 같은 표면감에 주목해, 재료를 구조적으로 다시 읽고 직물의 물성을 강조하는 재봉 기법을 썼다. 해감한 다시마와 말린 다시마를 각각 가죽화한 두 버전으로 만들었다.']] },
      en: { k: '03 Kelp light cover', h: 'A textile lampshade that shows the grain of the material', li: [
        ['Layers (Acetone)', 'Light passes through overlapping clear sheets and builds different depths and moods. Joined with acetone instead of glue, the layers can be taken apart and restacked.'],
        ['Transformation (Glycerin)', 'Flexible and easy to work, it takes bending, twisting and sewing. Stitches and knots give it volume and softness.'],
        ['Sewing (Leatherization)', 'Its leather-like surface invited sewing techniques that treat kelp as fabric. Made in two versions: cleaned kelp and dried kelp, each leatherised.']] } } },

    { t: { bg: 'kelp-studio/s1136',
      ko: { k: '04 Trend', h: '기후위기가 다시 정의한 디자인, 그리고 해조류', p: ['완벽함 대신 흔적과 회복을 중시하며, 감축과 적응, 순환을 택하는 방향(Anthropocene). 수리한 흔적을 드러내는 미학, 재료의 두 번째 생애를 보여 주는 정직함, 분해와 교체가 쉬운 형태 언어.', '해조류는 블루카본을 축으로 기후 대응, 해양 바이오, 패키징, CMF 등 디자인 전반에서 핵심 재료로 자리 잡고 있다. 알지네이트는 의료와 화장품에, 알긴산과 카라기난은 먹을 수 있는 필름과 포장에, 원재료의 흔적을 살린 텍스처는 전시와 공간 디자인까지 쓰임이 넓어지고 있다.'] },
      en: { k: '04 Trend', h: 'Design redefined by the climate crisis, and seaweed', p: ['Valuing traces and repair over perfection, and choosing reduction, adaptation and circulation (the Anthropocene). Aesthetics that show repair, honesty about a material\'s second life, forms that are easy to take apart and replace.', 'With blue carbon at its core, seaweed is becoming a key material in climate response, marine bio, packaging and CMF. Alginate in medical and cosmetic products, alginate and carrageenan in edible films and packaging, and upcycled textures that keep the trace of the raw material in exhibitions and spaces.'] } } },
    { g: { ko: '리서치', en: 'Research' }, d: { ko: '손으로 만지고, 불리고, 말리며 다시마의 성질을 살폈다.', en: 'Touching, soaking and drying kelp to learn how it behaves.' },
      items: ['1128', '1133', '1136', '1141', '1146', '1104', '1109', '1115'].map(S) },
    { t: { bg: 'kelp-studio/s1104',
      ko: { k: '05 Desk research', h: '색, 강도, 질감을 만드는 다시마 속 성분', li: [
        ['색', '올리브색을 내는 푸코잔틴은 열이나 강한 햇빛에 분해되어, 가려져 있던 클로로필의 초록이 드러난다. 건조 중에는 폴리페놀이 산소, 효소와 만나 산화되며 짙은 갈색으로 변한다.'],
        ['강도', '세포벽의 주성분 알긴산. 마른 다시마는 조직이 빽빽해 빛이 통하지 않고 딱딱하게 부서지지만, 물을 머금으면 젤을 이뤄 빛이 통하고 질기고 유연해진다.'],
        ['질감', '평소 드러나지 않는 만니톨은 수화되면 결정으로 표면에 올라와, 가장자리가 불규칙하고 거칠며 불투명하게 변한다.'],
        ['부피', '알긴산 사슬은 물에 닿으면 사이로 물이 들어가 부풀고(팽윤), 물이 빠지면 다시 빽빽하게 수축한다.']] },
      en: { k: '05 Desk research', h: 'What inside kelp makes its colour, strength and texture', li: [
        ['Colour', 'Fucoxanthin gives the olive tone; heat or strong sun breaks it down and reveals the green chlorophyll underneath. While drying, polyphenols oxidise with oxygen and enzymes into a deep brown.'],
        ['Strength', 'Alginate makes up the cell wall. Dried kelp is dense, opaque and brittle; soaked, it forms a gel that lets light through and turns tough and flexible.'],
        ['Texture', 'Mannitol stays hidden until hydrated, then crystallises on the surface, making the edges irregular, rough and opaque.'],
        ['Volume', 'Alginate chains swell as water enters between them, and shrink tight again as it leaves.']] } } },
    { t: { bg: 'kelp-studio/s0661',
      ko: { k: '06 Working direction', h: '형질의 극대화', p: ['다시마의 서로 반대되는 색감, 강도와 유연성, 두께, 질감을 각각 끝까지 밀어붙여 보는 실험.'], li: [
        ['아세톤', '유기화합물과 물에서 성분을 분리한다. 수축하는, 초록.'], ['글리세린', '가소제로 재료가 굳거나 부서지지 않게 한다. 유연한, 질긴.'],
        ['민물', '알긴산을 녹여 미끌미끌하고 끈적한 점성을 만든다. 매끄러운.'], ['건조', '비정형으로 수축시키고 단단하게 만든다. 거친, 딱딱한, 갈색.'],
        ['베이킹소다와 식초', '산과 염기가 만나 생긴 거품을 알긴산이 가둬 부풀린다. 팽창하는, 잘 부서지는.']] },
      en: { k: '06 Working direction', h: 'Maximising each property', p: ['Pushing kelp\'s opposite qualities to their limits: colour, strength against flexibility, thickness and texture.'], li: [
        ['Acetone', 'Separates compounds from water. Shrinking, green.'], ['Glycerin', 'A plasticiser that keeps the material from hardening or breaking. Flexible, tough.'],
        ['Fresh water', 'Dissolves alginate into a slippery, sticky gel. Smooth.'], ['Drying', 'Shrinks it irregularly and hardens it. Rough, hard, brown.'],
        ['Baking soda and vinegar', 'Alginate traps the bubbles from acid meeting base and puffs up. Expanding, crumbly.']] } } },

    { g: { ko: '실험 01 종이화', en: 'Test 01 Paperization' }, d: { ko: '끓여 간 다시마를 천 위에 얇게 펴 말린 종이.', en: 'Boiled, ground kelp spread thin on cloth and dried into paper.' },
      items: ['0729', '0733', '0736', '0759', '0798', '0802', '0806', '0917', '0935'].map(S) },
    { t: { bg: 'kelp-studio/s0802',
      ko: { k: '07 Work process 01', h: 'Kelp paperization', p: ['반투명함은 지키면서, 종이처럼 접히고 찢어지고 글씨를 쓸 수 있는 물성을 만드는 실험.'], li: [
        ['재료', '불린 다시마, 천, 물'], ['과정', '섬유질이 풀리도록 끓이고, 입자감이 남을 만큼 갈아, 천 위에 얇고 고르게 펴 말린다.'],
        ['유의할 점', '입자가 너무 고우면 잘 찢어지고, 수분이 많으면 점성 때문에 천에 붙어 떼어 내기 어렵다.'],
        ['결과', '매끄럽지만 약간 거칠고, 손끝에 섬유질이 느껴진다. 마른 식물 섬유의 부드러움과 바스락거림이 함께 있다.']] },
      en: { k: '07 Work process 01', h: 'Kelp paperization', p: ['Keeping the translucency while making a material that folds, tears and can be written on like paper.'], li: [
        ['Ingredients', 'Soaked kelp, cloth, water'], ['Process', 'Boil until the fibres loosen, grind leaving some grain, spread thin and even on cloth and dry.'],
        ['Watch out', 'Too fine and it tears easily; too wet and it sticks to the cloth.'],
        ['Result', 'Smooth yet slightly rough with fibres you can feel; soft and crisp like dried plant fibre.']] } } },

    { g: { ko: '실험 02 알지네이트 캐스팅', en: 'Test 02 Alginate casting' }, d: { ko: '곱게 간 다시마를 틀에 부어 말린 고무 같은 막.', en: 'Finely ground kelp cast in a mould into a rubbery film.' },
      items: ['1095', '1098', '1101', '1055', '1059', '1062', '1068', '1079'].map(S) },
    { t: { bg: 'kelp-studio/s1068',
      ko: { k: '07 Work process 02', h: 'Alginate casting', p: ['매끈한 고무 질감을 극대화하고, 캐스팅으로 모양을 자유롭게 바꿀 수 있는 물성을 만드는 실험.'], li: [
        ['재료', '불린 다시마, 벽이 있는 틀, 글리세린, 물'], ['과정', '끓이고, 덩어리가 느껴지지 않게 소금기 없는 물과 함께 갈아, 글리세린과 섞어 틀에 고르게 펴 말린다.'],
        ['유의할 점', '틀 바닥에 무늬가 있으면 그대로 결과물에 남는다.'],
        ['결과', '매끄럽고 유연하며 탄성이 있다. 당기면 부드럽게 늘어나고, 니트릴 장갑처럼 차갑고 매끈한 표면에 약한 점착성이 남는다.']] },
      en: { k: '07 Work process 02', h: 'Alginate casting', p: ['Maximising the smooth rubbery feel and casting it into freely shaped forms.'], li: [
        ['Ingredients', 'Soaked kelp, a walled mould, glycerin, water'], ['Process', 'Boil, grind smooth with unsalted water, mix with glycerin, spread evenly in the mould and dry.'],
        ['Watch out', 'Any pattern on the mould shows up in the result.'],
        ['Result', 'Smooth, flexible and elastic. It stretches softly and feels like a nitrile glove, cool and sleek with a slight tack.']] } } },

    { g: { ko: '실험 03 글리세린 시트', en: 'Test 03 Glycerin sheeting' }, d: { ko: '묶은 곳만 색이 빠진 글리세린 다시마 시트.', en: 'Glycerin kelp sheets where the tied parts lost their colour.' },
      items: ['0498', '0520', '0536', '0544', '0563', '0639', '0661', '0668', '0675', '0686', '0700', '0714', '0720'].map(S) },
    { t: { bg: 'kelp-studio/s0536',
      ko: { k: '07 Work process 03', h: 'Kelp sheeting, glycerin', p: ['고무 질감을 살리면서, 가열과 건조 때 생기는 색 변화를 과장해 독특한 표면을 만드는 실험.'], li: [
        ['재료', '불린 다시마, 글리세린, 고무줄, 아크릴 판, 물'], ['과정', '글리세린 물에 불리고, 물기를 빼 두 아크릴 판 사이에 펴서, 그늘에서 반쯤 말린 뒤 색을 빼고 싶은 곳을 끈으로 묶어 햇빛에서 다시 말린다.'],
        ['유의할 점', '물기가 많이 남으면 마르는 동안 곰팡이가 필 수 있다.'],
        ['결과', '얇지만 유연하고 촉촉하다. 가죽처럼 탄력 있고, 수분을 머금은 듯한 매끈함과 자연 소재의 질감이 함께 있다.']] },
      en: { k: '07 Work process 03', h: 'Kelp sheeting, glycerin', p: ['Keeping the rubbery feel while exaggerating the colour change from heating and drying.'], li: [
        ['Ingredients', 'Soaked kelp, glycerin, rubber bands, acrylic sheets, water'], ['Process', 'Soak in glycerin water, press between two acrylic sheets, half dry in the shade, tie the parts to bleach and dry again in the sun.'],
        ['Watch out', 'Too much water left in can grow mould while drying.'],
        ['Result', 'Thin but supple and moist, springy like leather, sleek with an organic texture.']] } } },

    { g: { ko: '실험 04 아세톤 시트', en: 'Test 04 Acetone sheeting' }, d: { ko: '투명하고 가볍게, 구겨도 돌아오는 필름.', en: 'A clear, light film that recovers when crumpled.' },
      items: ['0853', '0860', '0869', '0871', '0880', '0887', '0895', '0903', '0922'].map(S) },
    { t: { bg: 'kelp-studio/s0880',
      ko: { k: '07 Work process 04', h: 'Kelp sheeting, acetone', p: ['반투명함을 투명함으로 바꾸고, 질긴 성질은 지키면서 아주 가볍게, 구겨도 쉽게 돌아오는 물성을 만드는 실험.'], li: [
        ['재료', '불린 다시마, 실리콘 판, 물, 아세톤'], ['과정', '염분을 뺀 다시마를 아세톤에 잠기게 담가 하루 두고, 물에 헹궈 햇빛 드는 곳에서 말린다.'],
        ['유의할 점', '염분을 빼지 않으면 소금 결정이 맺히고 주름이 심해진다.'],
        ['결과', '얇고 단단하며 바스락거린다. 구기면 얇은 필름처럼 사각거리고, 가볍고 투명하다.']] },
      en: { k: '07 Work process 04', h: 'Kelp sheeting, acetone', p: ['Turning translucent into transparent: still tough, very light, and quick to recover when crumpled.'], li: [
        ['Ingredients', 'Soaked kelp, silicone sheet, water, acetone'], ['Process', 'Submerge desalted kelp in acetone for a day, rinse, and dry in the sun.'],
        ['Watch out', 'Without desalting, salt crystals form and it wrinkles heavily.'],
        ['Result', 'Thin, firm and crisp; it rustles like film when crumpled, light and clear.']] } } },

    { g: { ko: '실험 05 발포 고체화', en: 'Test 05 Foamed solid' }, d: { ko: '거품을 가둬 굳힌 단단하고 불투명한 덩어리.', en: 'A hard, opaque lump set around trapped bubbles.' },
      items: ['0989', '0992', '0999', '1005', '1011', '1018', '1027', '1045', '1051'].map(S) },
    { t: { bg: 'kelp-studio/s1027',
      ko: { k: '07 Work process 05', h: 'Foamed kelp solidification', p: ['발포와 경화로 단단함을 극대화하고, 폼 구조로 반투명함을 불투명함으로 바꾸는 실험. 다시마 가루, 물, 식초, 베이킹소다의 비율을 바꿔 일곱 가지로 시험했다.'], li: [
        ['재료', '다시마 가루, 식초, 베이킹소다, 물, 아크릴 판'], ['과정', '다시마 가루와 베이킹소다에 물을 섞어 반죽하고, 식초로 염기성을 낮춰 거품을 낸 뒤 바람 잘 통하는 곳에서 굳힌다.'],
        ['유의할 점', '식초와 베이킹소다가 다시마보다 많아지면 구멍 많은 표면이 된다.'],
        ['결과', '거칠고 건조하며 광택이 전혀 없다. 표면은 매트하게 갈라지고, 섞은 비율에 따라 속의 밀도가 다르다.']] },
      en: { k: '07 Work process 05', h: 'Foamed kelp solidification', p: ['Foaming and curing to maximise hardness and turn translucency into opacity. Seven ratios of kelp powder, water, vinegar and baking soda were tested.'], li: [
        ['Ingredients', 'Kelp powder, vinegar, baking soda, water, acrylic sheet'], ['Process', 'Knead kelp powder and baking soda with water, add vinegar to foam it, and let it set somewhere airy.'],
        ['Watch out', 'If vinegar and soda outweigh the kelp, the surface turns porous.'],
        ['Result', 'Rough, dry and completely matte, cracked on the surface, denser or lighter inside depending on the mix.']] } } },

    { g: { ko: '실험 06 틀 고체화', en: 'Test 06 Molded solid' }, d: { ko: '틀에 걸어 말려 가장 어두운 색으로 굳힌 다시마.', en: 'Kelp dried over a frame into its darkest, hardest form.' },
      items: ['0947', '0951', '0958', '0963', '0941', '0972', '0979', '0984'].map(S) },
    { t: { bg: 'kelp-studio/s0972',
      ko: { k: '07 Work process 06', h: 'Molded kelp solidification', p: ['다시마 고유의 질감을 견고한 물성으로 바꾸고, 원물이 가진 가장 어두운 색을 끌어내는 실험.'], li: [
        ['재료', '말린 다시마, 고정 틀, 물'], ['과정', '염분을 빼지 않고 뜨거운 물에 데쳐 불리고, 틀에 느슨하게 고정해 반쯤 말린 뒤 틀에서 빼 완전히 말린다.'],
        ['유의할 점', '틀에 너무 꽉 붙이면 다시마가 수축하며 틀이 빠지지 않는다.'],
        ['결과', '물기를 머금은 채 모양을 지킨 다시마가 마르며 매끄럽고 단단하게 굳는다. 가장자리는 조금 유연하고 가운데는 얇고 단단하다. 촉촉함이 사라진, 광택 있는 표면.']] },
      en: { k: '07 Work process 06', h: 'Molded kelp solidification', p: ['Turning kelp\'s own texture into something solid, and drawing out its darkest colour.'], li: [
        ['Ingredients', 'Dried kelp, a frame, water'], ['Process', 'Blanch in hot water without desalting, fix loosely on a frame, half dry, then remove and dry completely.'],
        ['Watch out', 'Fixed too tightly, the shrinking kelp locks onto the frame.'],
        ['Result', 'Kelp that kept its shape while wet dries smooth and hard: slightly flexible at the edges, thin and firm in the middle, glossy with the moisture gone.']] } } },

    { g: { ko: '젤리', en: 'Jelly' }, d: { ko: '젤리와 실리콘 사이, 눌러도 천천히 돌아오는 탄성.', en: 'Between jelly and silicone, slowly springing back when pressed.' },
      items: ['1150', '1153', '1161', '1166', '1169', '1171', '0836', '0923', '0845'].map(S) },
    { t: { bg: 'kelp-studio/s1169',
      ko: { k: '08 Archiving', h: '마른 다시마에서 젤리까지, 일곱 가지 물성', p: ['마른 다시마, 종이, 캐스팅 필름, 글리세린 시트, 아세톤 시트, 고체, 젤리. 같은 재료에서 나온 일곱 가지 결을 색, 광택, 투명도, 재료로 기록했다.', 'Kelp jelly는 알긴산 용액과 물풀로 만들었다. 표면은 매끄럽고 촉촉하며, 손으로 얇게 늘릴 수 있지만 한계가 있다.'] },
      en: { k: '08 Archiving', h: 'From dried kelp to jelly, seven materials', p: ['Dried kelp, paper, cast film, glycerin sheet, acetone sheet, solid and jelly. Seven textures from one material, recorded by colour, gloss, transparency and ingredients.', 'Kelp jelly is made from alginate solution and glue: smooth and moist, it stretches thin by hand, up to a point.'] } } },

  ],

  'morph-lab': [
    { t: {
      ko: { k: 'morph lab.', h: '환경 변수로 이미지의 변화를 실험하는 인터랙티브 그래픽 툴', p: ['기온, 습도, 산소, 빛 같은 환경 변수를 바꾸면, 사진이 얼고 자라고 부식되며 눈앞에서 다른 모습이 된다.', 'morph. 형태가 서서히 변하다, 다른 모습으로 변형되다.'] },
      en: { k: 'morph lab.', h: 'An interactive graphic tool for experimenting with image change through environmental variables', p: ['Adjust temperature, humidity, oxygen and light, and a photo freezes, grows and corrodes into something else before your eyes.', 'morph: to change shape slowly, to turn into another form.'] } } },
    { t: {
      ko: { k: 'Origin', h: '취향은 강한 대비와 생명성, 그런데 그 이름은 몰랐다', p: ['이 툴의 출발점은 내 시각적 취향이었다. 나는 강한 대비와 살아 움직이는 듯한 생명성이 느껴지는 비주얼에 끌렸다. 그런데 그래픽 툴로 이런 이미지를 만들려고 하면, 원하는 효과의 이름을 몰라 찾아 적용하기 어려웠다.', "나는 정확한 명칭보다 무언가에 빗대어 말하는 걸 즐긴다. 사실은 이름을 잘 기억하지 못하는 단점을 메우려고 비유를 자주 쓴다. 그래서 디자인을 할 때도 그래픽 이펙트의 이름 대신 \"왜, 그런 거 있잖아. 안개가 낀 것처럼 포슬포슬하게 만들어 주는 효과\" 같은 식으로 말하곤 한다.", '그래서 효과를 설명할 때면 늘 자연현상에 빗대어 말했다. 이 경험이 자연현상의 언어로 그래픽 효과를 탐색하는 툴을 떠올린 계기가 되었다.'] },
      en: { k: 'Origin', h: 'My taste was strong contrast and a sense of life, but I did not know its names', p: ['This tool began with my visual taste. I was drawn to visuals with strong contrast and a sense of being alive. But when I tried to make such images with graphic tools, I did not know the names of the effects I wanted, so they were hard to find and apply.', "I prefer describing things through comparison rather than exact names. Honestly, it makes up for how badly I remember names. So when I design, instead of naming a graphic effect I say things like \"you know, the one that makes it soft and powdery, like fog.\"", 'So I always described effects through natural phenomena. That habit became the reason I imagined a tool for exploring graphic effects in the language of nature.'] } } },
    { g: { ko: '취향과 레퍼런스', en: 'Taste and references' }, d: { ko: '부식, 결정, 거품, 균사. 끌렸던 이미지와 모아 둔 레퍼런스.', en: 'Corrosion, crystals, bubbles, mycelium: images I was drawn to and references I gathered.' },
      items: ['morph/mood', 'morph/big12', 'morph/big13', 'morph/big14'] },
    { t: {
      ko: { k: 'Concept', h: '사진과 글자를 시료로, 환경을 바꾸며 관찰하는 실험실', p: ['자연현상으로 효과를 떠올리다 보니, 그래픽을 다루는 공간도 실험실처럼 생각하게 되었다. 사진과 타이포를 하나의 시료로 보고, 환경 변수와 효과를 바꾸며 그 변화를 관찰한다.', '여기에 머릿속에 떠올린 두 효과를 자연스럽게 섞어 보고 싶다는 생각을 더해 Lab Mode를 구상했다. 개인적인 취향과 작업 경험에서 출발해, 실험하면서 그래픽을 발전시켜 나가는 도구를 기획했다.'], li: [['Sample', '사진을 끌어다 놓으면 배경이 지워지고, 실험대 위의 시료가 된다.'], ['Conditions', '기온, 습도, 산소, 빛. 실제 현상의 조건에 맞으면 그 모드가 켜진다.'], ['Observe', '같은 다이얼이 밀도와 크기까지 바꾸며, 변화가 실시간으로 자란다.']] },
      en: { k: 'Concept', h: 'A lab where photos and type are samples, observed as the environment changes', p: ['Thinking of effects through natural phenomena, I began to see the space for handling graphics as a lab too. Photos and type become samples, and you change environmental variables and effects to observe how they transform.', 'Wanting to blend two effects I had in mind, I added Lab Mode. Starting from my own taste and working habits, I planned a tool that grows graphics through experiment.'], li: [['Sample', 'Drop a photo in and its background is removed: a sample on the bench.'], ['Conditions', 'Temperature, humidity, oxygen and light. When they match a real phenomenon, that mode switches on.'], ['Observe', 'The same dials change density and size, and the change grows in real time.']] } } },
    { g: { ko: '시료 고르기', en: 'Choose a sample' }, d: { ko: '시료를 고르고, 조건을 바꾸며 지켜본다.', en: 'Pick a sample, change the conditions, and watch.' },
      items: ['morph/concept', 'morph-normal', 'morph/a8'] },
    { t: {
      ko: { k: 'Seven modes', h: 'Life를 끄면 물질이 변하고, 켜면 생명이 자란다', p: ['모드는 일곱 가지다. Life를 끄면 성에, 부식, 버블, 사막화 같은 물질의 변화가, 켜면 미생물, 점균, 이끼 같은 생물의 성장이 나타난다.', '기온, 습도, 산소, 빛이 실제 현상의 조건에 맞으면 그 모드가 켜지고, 같은 다이얼이 밀도와 크기까지 바꾼다.'] },
      en: { k: 'Seven modes', h: 'Life off, matter changes. Life on, things grow', p: ['There are seven modes. With Life off, matter changes: frost, corrosion, bubbles, desert. With Life on, living things grow: microbes, slime mould, moss.', 'When temperature, humidity, oxygen and light match a real phenomenon, that mode switches on, and the same dials change its density and size.'] } } },
    {"m":[{"h":{"en":"Life off","ko":"무생물, 물질의 변화","d":"Matter changing"},"items":[{"img":"frost","ko":{"n":"성에","v":"사진이 파랗고 흰 점으로 얼어붙는다. 습도를 올리면 녹아 흐르고, 커서로 녹일 수 있다.","c":[["기온","0°C 이하"]]},"en":{"n":"Frost","v":"The photo freezes into blue and white dots. Raise the humidity and it melts; the cursor melts it too.","c":[["Temp","below 0°C"]]}},{"img":"corrode","ko":{"n":"부식","v":"녹과 녹청 점이 표면을 갉아 들어간다. 습도는 밀도를, 산소는 얼룩 크기를 바꾼다.","c":[["기온","15 ~ 45°C"],["습도","60% 이상"],["산소","15% 이상"]]},"en":{"n":"Corrosion","v":"Rust and verdigris eat into the surface. Humidity sets the density, oxygen the size of the stains.","c":[["Temp","15 to 45°C"],["Humidity","over 60%"],["O₂","over 15%"]]}},{"img":"bubble","ko":{"n":"버블","v":"끓는 물처럼 기포가 맺히고 터진다. 산소는 개수와 크기를, 습도는 수명을 바꾼다.","c":[["기온","45°C 이상"],["습도","70% 이상"],["산소","15% 이상"]]},"en":{"n":"Bubbles","v":"Bubbles form and burst like boiling water. Oxygen sets how many and how big, humidity how long they last.","c":[["Temp","over 45°C"],["Humidity","over 70%"],["O₂","over 15%"]]}},{"img":"desert","ko":{"n":"사막화","v":"거친 모래가 되어 흘러내려 쌓인다. 습도는 알갱이를 바꾸고, 50°C가 넘으면 가장자리가 탄다.","c":[["기온","30°C 이상"],["습도","25% 이하"]]},"en":{"n":"Desert","v":"It turns into coarse sand and slides down. Humidity changes the grain; over 50°C the edges burn.","c":[["Temp","over 30°C"],["Humidity","under 25%"]]}}]},{"h":{"en":"Life on","ko":"생물, 생명의 성장","d":"Life growing"},"items":[{"img":"microbe","ko":{"n":"미생물","v":"점과 선의 군집이 피사체를 채운다. 산소는 점 크기를 바꾸고, 58°C부터 죽어 간다.","c":[["기온","28 ~ 45°C"],["습도","55% 이상"]]},"en":{"n":"Microbes","v":"Colonies of dots and lines fill the subject. Oxygen sets the dot size; from 58°C they die.","c":[["Temp","28 to 45°C"],["Humidity","over 55%"]]}},{"img":"slime","ko":{"n":"점균","v":"노란 맥이 가지 치며 뻗어 나간다. Growth Rate가 속도를 바꾸고, 커서를 따라온다.","c":[["기온","18 ~ 28°C"],["습도","70% 이상"],["산소","15% 이상"],["빛","100 lx 이하"]]},"en":{"n":"Slime","v":"Yellow veins branch out. Growth Rate sets the speed, and they follow the cursor.","c":[["Temp","18 to 28°C"],["Humidity","over 70%"],["O₂","over 15%"],["Light","under 100 lx"]]}},{"img":"moss","ko":{"n":"이끼","v":"별 모양 싹이 방석처럼 덮는다. 습도는 밀도를, 산소는 알갱이를 바꾼다.","c":[["기온","13 ~ 28°C"],["습도","80% 이상"],["빛","500 lx 이상"]]},"en":{"n":"Moss","v":"Star-shaped sprouts cover it like a cushion. Humidity sets the density, oxygen the grain.","c":[["Temp","13 to 28°C"],["Humidity","over 80%"],["Light","over 500 lx"]]}}]}]},
    { t: {
      ko: { k: 'Lab mode', h: '조건과 상관없이, 머릿속의 두 효과를 섞는다', p: ['Lab 모드를 켜면 실제 조건의 제약이 풀린다. 위의 모드들을 자유롭게 섞을 수 있고, 성에가 낀 이끼나 부식되는 거품처럼 자연에서는 만날 수 없는 장면도 만들 수 있다.', '머릿속에서 떠올린 두 효과를 자연스럽게 섞어 보고 싶다는 생각에서 시작한 모드다.'], li: [['Mix', '켜 둔 모드들을 한 화면에서 겹치고, 섞는 비율을 바꾼다.'], ['Type', '사진 대신 글자를 시료로 올려 실험한다.'], ['Prism', '같은 장면의 색을 바꿔 가며 실험한다.']] },
      en: { k: 'Lab mode', h: 'Regardless of conditions, blend the two effects in your head', p: ['Turning on Lab mode lifts the limits of real conditions. Modes mix freely, so you can make scenes nature never allows, like frosted moss or corroding bubbles.', 'It began from wanting to blend two effects I had imagined.'], li: [['Mix', 'Layer the modes you have switched on and change how they blend.'], ['Type', 'Put type on the bench instead of a photo.'], ['Prism', 'Shift the colours of the same scene and experiment.']] } } },
    { g: { ko: 'Lab mode', en: 'Lab mode' }, d: { ko: 'Lab mode를 끄면 조건에 맞는 현상만, 켜면 모드를 섞고 글자와 색을 실험한다.', en: 'Off, only phenomena that fit the conditions; on, modes mix and type and colour become experiments.' },
      items: ['morph/off', 'morph/on', 'morph-lab'] },
    { t: {
      ko: { k: 'Archive and Notebook', h: '결과의 기록과 방법의 기록', p: ['마음에 드는 장면은 Space 키로 보관한다. 배양 접시 포스터로 만들어져 그때의 온도, 습도, 산소와 진행률이 실험 기록처럼 남고, 모인 포스터는 도감 같은 책자로 넘겨 보거나 Edit로 다시 불러와 이어서 실험할 수 있다.', '아카이브가 결과의 기록이라면, N 키로 여는 실험노트는 방법의 기록이다. 어떤 조건에서 어떤 모드가 켜지는지, 지금 무엇을 바꾸면 되는지, 숨은 조작까지 다이얼에 맞춰 실시간으로 보여 준다.'] },
      en: { k: 'Archive and Notebook', h: 'A record of results, and a record of methods', p: ['Press Space to keep a scene you like. It becomes a petri dish poster that records the temperature, humidity, oxygen and progress like a lab log; the posters gather into a field guide you can leaf through, or reopen with Edit to keep experimenting.', 'If the archive records results, the notebook, opened with N, records methods: which mode turns on under which conditions, what to change right now, even hidden controls, updated live with the dials.'] } } },
    { g: { ko: '아카이브와 실험노트', en: 'Archive and notebook' }, d: { ko: '배양 접시 포스터가 모인 도감, 그리고 다이얼에 맞춰 바뀌는 실험노트.', en: 'A field guide of petri dish posters, and a notebook that follows the dials.' },
      items: ['morph/a7', 'morph/a10'] },
    { t: {
      ko: { k: 'Process', h: '글자가 점으로 모이던 V1에서, 실험실이라는 하나의 톤으로', p: ['처음에는 글자가 점으로 모이는 V1에서 시작했다. V2에서는 글자 대신 사진을 얼리는 데서 출발했고, 모드가 늘어날수록 조작부도 다이얼에서 카드형 대시보드로 바뀌었다.', '그 뒤 Lab mode의 색, 모드 픽토그램, 표본 카드, 실험노트를 더하면서 점점 실험실이라는 하나의 톤으로 모았다.'] },
      en: { k: 'Process', h: 'From V1, where letters gathered into dots, to the single tone of a lab', p: ['It started as V1, where letters gathered into dots. V2 began by freezing photos instead of letters, and as modes multiplied the controls moved from dials to a card dashboard.', 'Then Lab mode colours, mode pictograms, specimen cards and the notebook pulled everything into one tone: a laboratory.'] } } },
    { g: { ko: '버전', en: 'Versions' }, d: { ko: 'V1 흩어진 점이 글자로, V2 사진에서 결빙과 미생물까지, 그리고 지금의 일반 모드와 Lab 모드.', en: 'V1 scattered dots into letters, V2 from photo to frost and microbes, and today\'s normal and Lab modes.' },
      items: ['morph/v1', 'morph-v1', 'morph/v2', 'morph-v2', 'morph/v3'] },
    { t: {
      ko: { k: 'Making with AI', h: '레퍼런스를 보여 주고, 말로 설명하고, 화면을 보며 다시 요청한다', p: ['제작은 AI와 대화하며 진행했다. 원하는 느낌의 레퍼런스 이미지와 영상을 Claude에게 보여 주고 말로 설명하면, AI가 코드를 만들고, 나는 화면을 보며 확인하고 다시 요청했다.', '조건표를 뽑아 빈 구간에 새 모드를 넣었고, 기능을 만들 때는 시안부터 보고 골랐다. 끝으로 처음 쓰는 사람의 입장과 과학적 사실을 검토받아 안내와 조건을 다시 다듬었다.'], li: [['레퍼런스', '원하는 느낌의 이미지와 영상 찾기'], ['프롬프트', 'Claude, ChatGPT로 1차 작성'], ['확인', '화면을 보고 프롬프트 다시 고치기'], ['구현', '웹으로 옮기고, 수정하고, 확인하고, 다시 수정']] },
      en: { k: 'Making with AI', h: 'Show references, explain in words, look at the screen, ask again', p: ['I made it in conversation with AI. I showed Claude reference images and videos with the feel I wanted and described them in words; the AI wrote code, and I checked the screen and asked again.', 'I charted the conditions and filled the empty ranges with new modes, and chose each feature from drafts first. Finally I had it reviewed from a first-time user\'s view and for scientific fact, and refined the guidance and conditions.'], li: [['References', 'Find images and videos with the right feel'], ['Prompt', 'First draft with Claude and ChatGPT'], ['Check', 'Look at the screen and rewrite the prompt'], ['Build', 'Bring it to the web: fix, check, fix again']] } } },
    { g: { ko: '레퍼런스에서 화면으로', en: 'From reference to screen' }, d: { ko: '레퍼런스가 대시보드, 아카이브, Lab 모드, 실험노트, Type 카드가 되기까지.', en: 'How references became the dashboard, archive, Lab mode, notebook and Type cards.' },
      items: ['morph/proc'] },
    { t: { ko: {"k":"From tool to lab","h":"원하는 결과를 얻는 도구에서, 예상하지 못한 결과를 발견하는 실험실로","p":["도구를 구체화하다 보니, 모니터 앞에서 커서 하나만 움직여도 이펙트가 다양하게 변하는 모습 자체가 흥미로웠다. 그래서 이 도구를 하나의 실험실처럼 만들고 싶어졌다.","자연에서는 온도, 습도, 산소 같은 환경 요소가 함께 작용하며 여러 현상이 생긴다. 이 요소들을 그래픽 툴 안에서 직접 조절한다면, 같은 이미지도 어떤 환경에 놓이느냐에 따라 전혀 다른 모습으로 변하고, 그 변화의 과정 자체가 하나의 그래픽이 될 수 있다고 생각했다.","원하는 그래픽을 만드는 것만큼, 무엇이 나올지 모르는 상태에서 조건을 바꾸며 변화를 지켜보는 과정이 중요해졌다. 그렇게 morph lab. 은 자연 현상을 그래픽으로 옮기는 도구에서, 자연 현상의 원리로 그래픽을 실험하고 발견하는 디지털 실험실이 되었다."]}, en: {"k":"From tool to lab","h":"From a tool for the result I wanted to a lab for results I never expected","p":["As the tool took shape, I found it fascinating that moving a single cursor could change an effect in so many ways. I wanted it to become a kind of laboratory.","In nature, temperature, humidity and oxygen act together to create phenomena. If you could control them inside a graphic tool, the same image would turn into something completely different depending on its environment, and the process of change itself could become a graphic.","Watching change while adjusting conditions, not knowing what would appear, became as important as making the graphic I had in mind. So morph lab. grew from a tool that translates nature into graphics into a digital lab for experimenting and discovering through nature's principles."]} } },
    { t: { ko: {"k":"Maker and Player","h":"만드는 사람이면서, 직접 써 보는 사람으로","p":["예전에는 디자이너의 역할이 무언가를 창의적이고 보기 좋게 만드는 데 있다고 생각했다. 그런데 AI 를 직접 써 보니, 보기 좋게 만드는 일은 아직 부족한 나보다 AI 가 더 빠르고 완성도 높게 해냈다. 앞으로 디자이너는 어떤 존재여야 하는지, 나는 무엇을 배워야 하는지 막막해졌다.","이번에는 보기 좋게 만들려고 애쓰지 않았다. 오히려 방대한 지식을 가진 AI 와 달리 허점도 많고 모르는 것도 많은 나의 인간성을 무기로 삼았다. \"나라면 여기서 무엇을 기대할까?\", \"어떤 결과가 나와야 다시 쓰고 싶을까?\" 스스로에게 물으며, 이 도구를 쓸 사람인 나에게 집중했다.","디자인은 무언가를 만드는 것뿐 아니라, 그것을 쓰고 경험하는 과정에 직접 참여하는 일이라는 걸 알게 되었다. 앞으로는 Maker 에 머물지 않고, 내가 만든 것을 직접 쓰는 Player 로서도 디자인에 참여하고 싶다. 그 과정에서 느낀 흥미와 즐거움, 불편함과 궁금증으로 다른 사람의 경험까지 고민하는 디자이너가 되고 싶다."]}, en: {"k":"Maker and Player","h":"Someone who makes, and also someone who plays","p":["I used to think a designer's job was to make things creative and good looking. Then, using AI myself, I saw it make good-looking things faster and more polished than I, still learning, could. I felt lost about what designers should be and what I should learn.","This time I did not strain to make it look good. Instead I used my humanity as a strength: full of gaps and things I don't know, unlike an AI with vast knowledge. I kept asking myself \"What would I expect here?\" and \"What result would make me want to use this again?\", and focused on me, the person who would use the tool.","I learned that design is not only making something but taking part in using and experiencing it. From now on I want to be not only a Maker but a Player who uses what I make, and a designer who thinks about other people's experience through the curiosity, joy, discomfort and questions I find along the way."]} } },
  ],

  'portfolio-v2': [
    { t: {
      ko: { k: 'This site', h: '보는 사람은 어떻게 작업에 몰입하게 될까', p: ['이 포트폴리오는 작업을 차례로 늘어놓는 대신, 보는 사람이 어떤 방식으로 작업 안에 들어오게 될지, 몰입하는 방식을 고민하며 만들었다.', '다 보여 주면 훑고 지나가지만, 일부만 또렷하면 들여다보게 된다. 그래서 첫 화면은 흐리고 거친 사진 위에 네모 창 하나만 또렷하다. 커서를 움직이면 창이 따라와 사진의 다른 곳을 보여 주고, 창을 누르면 화면 가득 커지며 그 작업 안으로 들어간다.'] },
      en: { k: 'This site', h: 'How does someone become immersed in the work?', p: ['Instead of lining the work up in order, I built this portfolio around one question: how a visitor comes into the work, the ways people become immersed.', 'Show everything and people skim; keep only part of it sharp and they lean in. So the first screen is a blurred, grainy photo with a single clear window. The window follows the cursor to show other parts of the photo, and clicking it grows it to fill the screen and takes you inside the project.'] } } },
    { g: { ko: '화면', en: 'Screens' }, d: { ko: '', en: '' },
      items: ['site-now-1', 'site-now-2', 'site-now-3', 'site-now-4', 'site-now-5'] },
    { t: {
      ko: { k: 'Ways in', h: '들여다보고, 붙잡고, 머물다 가는 방식', li: [
        ['네모 창', '흐린 사진 위 또렷한 창 하나. 다 보여 주지 않아서 더 보고 싶어진다.'],
        ['도망가는 단어', '창 둘레의 단어는 커서를 피해 도망간다. 끝까지 따라가 위에 머물면 잡히고, 같은 단어로 이어진 다른 작업이 열린다.'],
        ['감상 한 줄', '모든 작업을 모은 카드에 커서를 대면 사진이 빠지고, 그 작업에 대한 내 감상 한 줄이 남는다.'],
        ['작업 안에서', '첫 사진은 그 자리에 머물고 글만 위로 올라온다. 작은 사진에 커서를 대면 커지며 옆에 설명이 따라오고, 쓴 툴에 커서를 대면 같은 툴로 만든 다른 작업으로 이어진다.'],
        ['나가는 길', '나가기를 누르면 명함이 나온다. 오래 본 작업에 맞춰 직종과 색, 키워드가 바뀌어, 사람마다 다른 명함을 받아 간다.']] },
      en: { k: 'Ways in', h: 'Ways to look closer, catch hold, and stay a while', li: [
        ['A window', 'One clear window over a blurred photo. Because it does not show everything, you want to see more.'],
        ['Words that run', 'The words around the window run from the cursor. Follow one and rest on it, and it is caught, opening other work linked by the same word.'],
        ['One line', 'Hover a card on the works screen and the photo slips away, leaving one line of how I felt about that project.'],
        ['Inside a project', 'The first photo stays still while only the text rises. Hover a small photo and it grows with its note beside it; hover a tool and it leads to other work made with the same tool.'],
        ['On the way out', 'Press Exit and a business card appears. Its title, colour and keywords follow what you looked at longest, so everyone leaves with a different card.']] } } },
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
      ko: {"k":"Every Direction, Every Possibility","logo":1,"h":"2056 우주 올림픽, 패닝","p":["위아래의 구분이 없는 무중력 경기장에서는 목표를 향해 가는 길이 한 방향만 있지 않다. 방향을 바꿀 때마다 새로운 가능성이 열린다. 우주에서 처음 열리는 올림픽의 모토이자, 35개 종목 가운데 하나인 패닝이 시작되는 곳.","패닝(Fanning)은 \"부채질하다\"라는 뜻의 fan 에서 온 이름이다. 이름처럼 팬으로 바람을 일으켜, 공을 경기장 한가운데의 하우스로 보낸다."]},
      en: {"k":"Every Direction, Every Possibility","logo":1,"h":"2056 Space Olympics, Fanning","p":["In a zero gravity arena with no up or down, there is more than one way toward the goal. Every change of direction opens a new possibility. It is the motto of the first Olympics held in space, and where Fanning, one of its 35 events, begins.","Fanning takes its name from the verb fan. As the name says, players fan up wind to send a ball into the House at the centre of the arena."]} } },
    { q: { ko: "장면", en: "Scenes" }, items: [FA('action1'), FA('action2'), FA('opening')] },
    { t: {
      ko: {"k":"History","h":"국제우주정거장의 쉬는 시간에서 시작된 경기","p":["우주비행사들은 쉬는 시간에 종이를 구겨 작은 공을 만들고, 입으로 불거나 손과 판으로 부채질해 목표 지점까지 보내며 놀았다. 놀이하는 인간, 호모 루덴스의 모습은 우주에서도 이어졌다.","놀이가 되풀이되며 규칙이 생겼고, 종이공과 손부채는 조금씩 경기용 도구가 되었다. 그리고 2056년, 올림픽이 처음 지구 밖에서 열리며 패닝은 정식 종목이 되었다."]},
      en: {"k":"History","h":"A game that began in the ISS break room","p":["On their breaks, astronauts crumpled paper into small balls and sent them to a target by blowing or fanning with their hands and boards. Homo ludens, the playing human, carried on in space.","Repeated play grew rules, and the paper ball and hand fan slowly became sports equipment. In 2056, when the Olympics left Earth for the first time, Fanning became an official event."]} } },
    { g: { ko: "픽토그램", en: "Pictograms" }, d: { ko: '', en: '' }, items: [FA('sk-picto'), FA('sk-pose'), FA('sk-orb')] },
    { t: {
      ko: {"k":"Arena · IOA","h":"관중에게도 위아래가 없는 경기장","p":["IOA(International Olympic Arena)는 우주 올림픽을 위해 우주정거장 옆 궤도에 지은 첫 경기장이다."],"li":[["House","가운데 투명한 구 안에 목표 지점인 하우스가 있다."],["Start zone · Fanning zone","하우스를 사이에 두고 파랑 팀과 빨강 팀의 스타트존과 패닝존이 마주 본다."],["관중석","천천히 회전하는 관중석. 관중은 해먹 같은 구조에 몸을 걸친 채 경기를 본다."],["코치 · 심판","코치는 경기 구간 밖에서 헤드셋으로 바람의 방향과 전략을 전하고, 심판은 센서가 잰 오브의 거리로 점수와 반칙을 판정한다."]]},
      en: {"k":"Arena · IOA","h":"An arena with no up or down, even for the crowd","p":["IOA, the International Olympic Arena, is the first arena built for the space Olympics, in orbit beside the space station."],"li":[["House","The target, the House, sits inside a clear sphere at the centre."],["Start zone · Fanning zone","Blue and red teams face each other across the House, each with a start zone and a fanning zone."],["Stands","Slowly rotating stands. Spectators drape themselves over hammock-like structures to watch."],["Coach · Referee","Coaches call wind direction and strategy by headset from outside the field; referees judge points and fouls from the Orb distances measured by sensors."]]} } },
    { g: { ko: "IOA", en: "IOA" }, d: { ko: '', en: '' }, items: [FA('sk-arena')] },
    { t: {
      ko: {"k":"Rule","h":"오브는 손이 아닌 바람으로만 움직인다","li":[["3 vs 3","팀마다 스타트존에서 오브를 던지는 리드 한 명, 패닝존에서 팬으로 바람을 만드는 스티어러 두 명."],["동시에 던진다","컬링과 달리 두 팀의 리드가 같은 순간 오브를 던진다. 어느 오브가 먼저 하우스에 닿느냐가 첫 승부다."],["바람으로만","던진 오브는 만질 수 없다. 스티어러는 자기 패닝존 안에서 자기 팀 오브만 바람으로 조절한다. 컬링의 스위핑을 바람이 대신한다."],["도착 점수","하우스 중심에 먼저 도착한 팀이 1점."],["하우스 점수","팀당 오브 네 개를 모두 보내면 한 엔드가 끝난다. 중심에 가장 가까운 오브를 가진 팀만, 상대의 가장 가까운 오브보다 안쪽에 있는 오브 수만큼 점수를 얻는다."],["승리","도착 점수와 하우스 점수를 더해 높은 팀이 이긴다."]]},
      en: {"k":"Rule","h":"The Orb moves only by wind, never by hand","li":[["3 vs 3","Each team has one lead who throws from the start zone and two steerers who make wind in the fanning zone."],["Throw together","Unlike curling, both leads throw at the same moment. Whose Orb reaches the House first is the first contest."],["Wind only","A thrown Orb cannot be touched. Steerers move only their own Orb, only inside their own zone. Wind replaces curling's sweeping."],["Arrival point","The first team to reach the centre of the House scores 1."],["House points","An end is over when each team has sent four Orbs. Only the team with the closest Orb scores, one point for each Orb closer than the opponent's best."],["Win","Arrival and House points are added; the higher total wins."]]} } },
    { g: { ko: "경기 흐름", en: "How a game moves" }, d: { ko: '', en: '' }, items: [FA('sk-play'), FA('sk-rule2')] },
    { q: { ko: "오브", en: "Orb" }, items: ['03', '14', '16', '07', '09', '10', '01', '02', '08'].map(FR), ls: [["낮","Day"],["낮","Day"],["낮","Day"],["밤","Night"],["밤","Night"],["밤","Night"],["흔들림","In motion"],["흔들림","In motion"],["흔들림","In motion"]] },
    { t: {
      ko: {"k":"Orb","h":"농구공보다 크고, A4 두 장만큼 가벼운 공","p":["지름 30 cm, 무게 10 g. 이렇게 가벼울 수 있는 건 신소재 덕분이다."],"li":[["Rib frame 1.1 g","큰 원 여섯 개가 엇갈려 공 모양을 만든다. 속이 거의 공기인 니켈 마이크로래티스라 굵어도 가볍고, 눌렸다가 다시 펴져 부딪혀도 망가지지 않는다."],["Silicone tip","리브가 만나는 마디를 감싸 충격과 찢어짐을 막는다."],["LED","니켈에 전기가 통해 리브 자체가 LED 배선이 된다."],["Colours","빨강과 파랑은 각 팀, 노랑은 반칙이 나온 오브. 관중은 색만 보고도 무슨 일이 생겼는지 안다."]]},
      en: {"k":"Orb","h":"Bigger than a basketball, as light as two sheets of A4","p":["Ø 30 cm, 10 g. New materials make it this light."],"li":[["Rib frame 1.1 g","Six large rings cross to make a sphere. Nickel microlattice is almost all air, so thick ribs stay light, and it springs back after impact."],["Silicone tip","Covers the joints where ribs meet, against shocks and tearing."],["LED","Nickel conducts electricity, so the ribs themselves wire the LEDs."],["Colours","Red and blue for the teams, yellow for a foul. The crowd reads what happened from colour alone."]]} } },
    { g: { ko: "팬", en: "Fan" }, d: { ko: "길이 1,340 mm, 티타늄과 카본.", en: "1,340 mm, titanium and carbon." }, items: [FA('fan-white'), FA('fan-dark'), ...['18', '20', '27', '29', '44', '45', '47'].map(FR)] },
    { t: {
      ko: {"k":"Fan","h":"보이지 않는 바람을 만드는 도구","p":["길이 1,340 mm, 성인 키의 4분의 3쯤. 긴 몸체로 넓은 범위의 바람을 만든다. 몸체는 티타늄과 카본."],"li":[["Blade","날개에 구멍을 뚫어 휘두를 때의 공기 저항은 줄이고 바람의 흐름은 조절한다."],["Body","길지만 가볍게 휘두를 수 있고, 빠르게 움직여도 형태를 유지한다."],["Shoulder pad","오래 휘둘러야 하는 경기라, 어깨에 받쳐 부채질한다. 쿠션이 압력을 나눈다."],["Foot plate","디딜 곳이 적은 무중력에서 팀원을 밀어 보내거나 받쳐 주고, 벽을 차고 나아갈 때 쓴다."]]},
      en: {"k":"Fan","h":"The tool that makes invisible wind","p":["1,340 mm, about three quarters of an adult's height. Its long body makes a wide sweep of wind. Titanium and carbon."],"li":[["Blade","Perforations cut air resistance while swinging and shape the flow of wind."],["Body","Long yet light to swing, and holds its shape through fast moves."],["Shoulder pad","Players fan for a long time, so they brace it on the shoulder; a cushion spreads the pressure."],["Foot plate","With little to push against in zero gravity, it sends a teammate forward, catches one drifting back, or kicks off a wall."]]} } },
    { g: { ko: "팬 디테일", en: "Fan detail" }, d: { ko: "타공 날개, 어깨 패드, 팀 색 링.", en: "Perforated blade, shoulder pad, team colour ring." }, items: [FA('blade'), FA('grip-blue'), FA('grip-red'), ...['21', '23', '24', '30'].map(FR)] },
    { q: { ko: "바람", en: "Wind" }, items: ['33', '34', '35', '36', '37', '38', '39'].map(FR) },
    { t: {
      ko: {"k":"Future","h":"모두가 모든 방향을 가진 미래","p":["위도 아래도 없는 곳에서 공은 떨어지지 않는다. 그저 우리가 보낸 바람을 따라 조용히 나아갈 뿐이다. 패닝은 보이지 않는 바람을 읽는 경기다.","우리가 그린 2056년은 중력이 정한 위아래가 사라진 곳에서 누구나 모든 방향을 가질 수 있는 미래, 모두가 모든 가능성을 가진 미래다."]},
      en: {"k":"Future","h":"A future where everyone has every direction","p":["Where there is no up or down, the ball never falls. It simply drifts on along the wind we send. Fanning is a game of reading the invisible wind.","The 2056 we imagined is a future where, with gravity's up and down gone, anyone can have every direction: a future where everyone has every possibility."]} } },
  ],

  'ongi': [
    { t: {
      ko: {"k":"Ongijongi","h":"구전동화 속 기쁨의 경험을 가구로 재해석하다","p":["우리가 정의한 기쁨은 나와 상대가 서로의 존재를 알아차리는 관계 안에서 생기고, 마주하고 어울리는 과정에서 전해지는 감정이다.","옹기종기는 크고 작은 것들이 정답게 모여 있는 모양. 옛이야기 속 함께하는 장면을 가구로 옮겨, 사람들이 직접 이야기 속 인물이 되고 서로의 존재와 움직임에 반응하며 저마다의 기쁨을 발견하도록 했다."]},
      en: {"k":"Ongijongi","h":"Reinterpreting the joy in folk tales as furniture","p":["We define joy as a feeling that arises in a relationship where you and another notice each other, passed on as you face each other and play together.","Ongijongi means big and small things gathered close. We turned scenes of togetherness from old tales into furniture, so people become the characters and find their own joy by responding to each other's presence and movement."]} } },
    { t: {
      ko: {"k":"Motif","h":"누구나 아는 이야기, 누구나 떠올리는 장면","p":["아이와 어른 모두에게 친숙하고 세대를 넘어 공감할 수 있는 구전동화에서 출발했다. 「콩쥐팥쥐」, 「흥부와 놀부」, 「견우와 직녀」에는 이야기를 떠올리면 가장 먼저 기억나는 장면이 있다.","두꺼비가 콩쥐를 돕는 장면, 흥부 부부가 함께 박을 타는 장면, 견우와 직녀가 오작교 위에서 서로에게 다가가는 장면. 결말을 알아도 그 장면에 다시 빠져드는 건, 인물들이 겪는 과정과 관계의 변화를 함께 겪었기 때문이다. 기쁨은 결말에만 있지 않고, 돕고 함께 움직이고 다가가는 과정에도 있다."]},
      en: {"k":"Motif","h":"Stories everyone knows, scenes everyone remembers","p":["We started from folk tales that children and adults both know, across generations. Kongjwi and Patjwi, Heungbu and Nolbu, and Gyeonu and Jiknyeo each have one scene you remember first.","The toad helping Kongjwi, Heungbu's family sawing the gourd together, the lovers walking toward each other on the magpie bridge. We sink back into these scenes even knowing the ending because we lived through the process and the changing relationships with the characters. Joy is not only in the ending; it is in helping, moving together and drawing closer."]} } },
    { t: {
      ko: {"k":"Principles","h":"이야기를 듣는 경험에서, 몸으로 느끼는 경험으로","li":[["결과보다 과정","보상이나 성취보다, 거기에 이르기까지 인물들이 겪는 행동과 감정의 변화에 주목한다."],["상대가 있어야 달라지는 경험","혼자 완결되는 가구가 아니라, 상대가 함께할 때 새로운 감정과 관계가 생기도록 한다."],["몸으로 겪는 이야기","이야기를 듣거나 바라보는 데 그치지 않고, 이야기 속 인물의 자리에서 직접 움직이며 장면을 완성한다."]]},
      en: {"k":"Principles","h":"From hearing a story to feeling it with the body","li":[["Process over result","We focus on the actions and feelings the characters go through, more than the reward at the end."],["Changed by the other","Not furniture complete on its own: new feelings and relationships appear only when someone joins."],["A story you live","Not just listening or watching, but moving in a character's place to complete the scene."]]} } },
    { g: { ko: "시리즈", en: "Series" }, d: { ko: '', en: '' }, items: ['ongi2/o36', 'ongi2/end', 'ongi-run'] },
    { t: {
      ko: {"k":"Series 01 · 콩쥐팥쥐","h":"옹기종기, 서로의 존재로 생기는 기쁨","p":["두꺼비가 제 몸으로 밑 빠진 독의 구멍을 막아 콩쥐를 돕는 장면. 독에 물을 채우는 결과보다, 콩쥐와 두꺼비가 서로 다른 자리에서 다른 기쁨을 느낀다는 점에 주목했다. 콩쥐는 혼자가 아니라는 안도감을, 두꺼비는 자신이 도움이 된다는 기쁨을.","크기가 다른 세 독 가운데 가장 큰 독에 아이가 들어갈 틈이 있다. 어른은 독에 기대어 앉고, 아이는 두꺼비처럼 그 안을 채운다. 아이가 틈으로 얼굴을 내밀면 어른은 아이를 발견하며 기뻐하고, 아이는 그 반응을 기대하며 다시 숨는다."]},
      en: {"k":"Series 01 · Kongjwi and Patjwi","h":"OngiJongi: joy from each other's presence","p":["The scene where a toad plugs the hole in a bottomless jar with its own body to help Kongjwi. Rather than the full jar, we focused on how the two feel different joys from different places: Kongjwi, relief at not being alone; the toad, the joy of being a help.","Of three jars of different sizes, the largest has a gap a child can climb into. The adult leans against it; the child fills it like the toad. When the child peeks out, the adult delights in finding them, and the child hides again, waiting for that delight."]} } },
    { g: { ko: "옹기종기", en: "OngiJongi" }, d: { ko: "숨고 찾는 독 의자.", en: "A jar seat for hide and seek." }, items: ['ongi2/o33', 'ongi2/o34', 'ongi2/o37'] },
    { g: { ko: "옹기종기 스케치", en: "OngiJongi sketches" }, d: { ko: '', en: '' }, items: ['ongi-sk/o1a', 'ongi-sk/o1b', 'ongi-sk/o1c'] },
    { t: {
      ko: {"k":"Series 02 · 흥부와 놀부","h":"주렁주렁, 함께 움직이며 맞추는 리듬","p":["흥부 부부가 마주 앉아 박자를 맞추며 박을 타는 장면. 박 속 금은보화라는 결과보다, 설렘을 안고 함께 호흡을 맞추던 과정의 기쁨을 보았다.","둘로 갈라진 박은 각각 한 아이의 자리가 된다. 두 아이가 마주 앉아 몸을 기울이면 박이 흔들리고, 서로의 움직임에 반응하며 리듬을 맞춘다. 슬근슬근 톱질하듯, 빙글빙글 돌며 하나의 놀이를 함께 만든다."]},
      en: {"k":"Series 02 · Heungbu and Nolbu","h":"JurungJurung: a rhythm found by moving together","p":["The scene where Heungbu and his wife sit face to face, sawing the gourd in time. Rather than the treasure inside, we saw the joy of matching breath with excitement along the way.","The gourd split in two becomes two seats. When the children lean, it rocks, and they answer each other's movement to find a rhythm, sawing back and forth and spinning round into one game."]} } },
    { g: { ko: "주렁주렁", en: "JurungJurung" }, d: { ko: "둘이 함께 타는 박 흔들의자.", en: "A gourd rocker for two." }, items: ['ongi2/o30', 'ongi2/o31'] },
    { g: { ko: "주렁주렁 스케치", en: "JurungJurung sketches" }, d: { ko: '', en: '' }, items: ['ongi-sk/o2a', 'ongi-sk/o2b', 'ongi-sk/o2c'] },
    { t: {
      ko: {"k":"Series 03 · 견우와 직녀","h":"오순도순, 가까워지는 시간의 설렘","p":["오작교를 건너 서로에게 다가가는 장면. 1년에 단 하루 만나는 견우와 직녀에게 기쁨은 만나는 순간에만 있지 않다. 한 걸음씩 다가가는 시간도 기쁨이다.","굴러가는 원기둥으로 이어진 낮고 넓은 벤치. 양 끝에 앉은 두 아이가 몸을 움직이면 원기둥이 굴러 한 칸씩 가까워지고, 가운데에서 만나 나란히 앉는다."]},
      en: {"k":"Series 03 · Gyeonu and Jiknyeo","h":"OsunDosun: the flutter of drawing closer","p":["The scene of crossing the magpie bridge toward each other. For lovers who meet one day a year, joy is not only in the meeting; every step closer is joy too.","A low, wide bench of rolling cylinders. As two children at either end move, the cylinders roll and bring them one step closer, until they meet and sit side by side in the middle."]} } },
    { g: { ko: "오순도순", en: "OsunDosun" }, d: { ko: "가까워지는 원기둥 벤치.", en: "A rolling cylinder bench that brings you closer." }, items: ['ongi2/o27', 'ongi2/o28'] },
    { g: { ko: "오순도순 스케치", en: "OsunDosun sketches" }, d: { ko: '', en: '' }, items: ['ongi-sk/o3a', 'ongi-sk/o3b', 'ongi-sk/o3c'] },
    { t: {
      ko: {"k":"Joy","h":"함께 하나의 장면을 만들며, 저마다의 기쁨을","p":["세 가구는 존재, 움직임, 다가감이라는 서로 다른 방식으로 관계를 만든다. 이야기로만 느꼈던 인물들의 관계와 감정을, 두 사람이 직접 몸으로 참여하며 겪도록 바꾸었다.","같은 장면이라도 각자의 자리와 역할, 상대와의 관계에 따라 기쁨의 이유와 모양은 달라진다. 정해진 기쁨을 건네기보다, 함께하는 과정 속에서 각자 자신만의 기쁨을 발견하길 바란다."]},
      en: {"k":"Joy","h":"Making one scene together, each finding their own joy","p":["The three pieces build relationships in different ways: presence, movement and approach. What we once felt only through stories, two people now live through their bodies.","Even in the same scene, the reason and shape of joy change with your place, your role and the other person. Rather than hand over a fixed joy, we hope each person finds their own in the process of being together."]} } },
  ],

  /* 길벗: 학술대회 논문 (학술대회_심사결과반영.pdf) 과 발표 자료 (학술대회 ppt.pdf, Slide 16_9) 에서 옮긴 글. 사진은 글자 없이 잘라 assets/gilbeot 에 */
  'gilbeot': [
    { t: {
      ko: { k: 'Universal Design', h: '시각장애인의 자율적 버스 이용을 위한 통합 안내 시스템', p: ['길벗은 길과 벗을 합친 말이다. 함께 길을 가는 친구처럼, 시각장애인이 혼자서도 버스를 탈 수 있도록 정류장, 단말기, 카드 케이스, 앱을 하나의 서비스로 이었다.', '사용자가 버스를 찾는 구조에서, 버스가 사용자를 먼저 알아보는 구조로 바꾸는 것이 목표였다.'] },
      en: { k: 'Universal Design', h: 'An integrated bus guidance system for people with visual impairments', p: ['Gilbeot joins the Korean words for road, gil, and friend, beot. Like a friend on the road, it links the bus stop, a terminal, a card case and an app into one service, so people with visual impairments can take the bus on their own.', 'If users can\'t find the bus, let the bus find them.'] } } },
    { g: { ko: '동행 정류장', en: 'The stop' }, d: { ko: '당신의 버스가 멈추는 곳.', en: 'Where your bus stops.' }, items: ['gilbeot/stop-render', 'gilbeot/display', 'gilbeot/term-render'] },
    { t: {
      ko: { k: 'Background', h: '시각 정보에 기대는 버스, 그 밖에 놓인 사람들', p: ['2023 교통약자 이동편의 실태조사에서 시각장애인의 버스 이용률은 13.9%, 15.7%로 다른 장애 유형보다 낮았다. 반면 시각장애인의 92.8%가 모바일 기기를 가지고 있다. 혼자 움직이려는 의지와 기술은 이미 있지만, 지금의 버스는 그 수요에 답하지 못한다.', '정류장 위치 찾기, 노선 확인, 도착 확인, 타고 내릴 때 정하기까지 이동의 모든 단계가 눈으로 보는 정보에 기대고 있다.'] },
      en: { k: 'Background', h: 'A bus system built on sight, and the people left outside it', p: ['In Korea\'s 2023 survey on mobility for transport-disadvantaged people, bus use among people with visual impairments was 13.9% and 15.7%, lower than any other disability type. Yet 92.8% of them own a mobile device. The will and the tools to travel alone are already there; today\'s buses don\'t answer them.', 'Finding the stop, checking the route, knowing the bus has arrived, deciding when to get on and off: every step relies on visual information.'] } } },
    { q: { ko: '문제', en: 'Problems' }, items: ['gilbeot/prob-buses', 'gilbeot/prob-reader', 'gilbeot/prob-lowvision', 'gilbeot/prob-map'],
      ls: [['여러 대가 한 번에 오면 어느 버스를 타야 할지 몰라요', 'When several buses arrive at once, I can\'t tell which one to board'], ['버스마다 카드 단말기 위치가 제각각이에요', 'Each bus has its card reader in a different spot'], ['저시력인 사람들은 눈에 띄지 않아 도움을 못 받아요', 'Those of us with low vision often go unnoticed and unassisted'], ['지도 앱은 너무 보는 것에 기대요', 'Map apps rely too much on visuals']] },
    { t: {
      ko: { k: 'Research', h: '직접 겪어 보고, 묻고, 따라가 보았다', li: [['몰입형 조사', '마커를 덧바른 선글라스와 간이 케인으로 전맹과 저시력의 시야를 만들어 직접 버스를 이용했다. 방향 인식의 혼란과 정류장 안내의 끊김을 먼저 찾았다.'], ['설문조사', '시각장애인 26명이 응답했다. 버스 번호 확인의 어려움이 96.2%, 음성이나 전자 안내의 부재가 46.2%였고, 어려울 때는 주변 사람에게 도움을 청한다는 답이 65.4%였다.'], ['심층 인터뷰', '시각장애인 3명과 버스 기사 1명을 만났다. 기사는 혼잡과 배차 간격 때문에 도울 여유가 없다고 했다.'], ['동행관찰', '두 시각장애인의 실제 버스 이용을 함께 걸으며 기록하고, AEIOU와 POEMS로 나누어 보았다. 정차 위치의 불일치, 단말기와 좌석 위치의 비표준화, 점자 같은 비시각 정보의 불명확함이 드러났다.'], ['퍼소나 · 여정 지도', '익숙한 길은 혼자 가려는 사용자를 중심에 두었다. 감정 곡선은 버스를 알아보고 타는 순간에 가장 크게 떨어졌다.']] },
      en: { k: 'Research', h: 'We lived it, asked, and walked along', li: [['Immersive research', 'With sunglasses layered in marker and a makeshift cane, we recreated total blindness and low vision and rode the bus ourselves, finding confused orientation and broken guidance at the stop.'], ['Survey', '26 people with visual impairments answered. 96.2% struggle to read bus numbers, 46.2% point to missing audio or electronic guidance, and 65.4% ask people nearby when stuck.'], ['In-depth interviews', 'Three people with visual impairments and one bus driver. The driver said crowding and tight schedules leave little room to help.'], ['Shadowing', 'We followed two users on real bus trips and analysed them with AEIOU and POEMS: inconsistent stopping points, non-standard reader and seat positions, and unclear non-visual cues such as braille.'], ['Persona · journey map', 'Centred on a user who wants to travel familiar routes alone. The emotion curve drops lowest at the moment of finding and boarding the bus.']] } } },
    { t: {
      ko: { k: 'Concept', h: '공간, 제품, 앱 세 가지가 하나의 흐름으로', p: ['문제를 탑승 의사 전달, 정보 인지, 탑승과 하차 행동, 감각 피드백 네 갈래로 나누고, 탑승 의사 전달과 다중 감각 안내를 중심에 두었다.'], li: [['동행 전광판', '정류장 위 버스 기사용 전광판. 사용자가 카드를 태그하면 기다리는 버스 번호와 승차, 하차가 뜬다.'], ['동행 태그', '정류장의 손잡이형 단말기. 타기 전에 카드를 태그해 요금을 미리 승인하고, 버스에서는 단말기를 찾지 않고 바로 앉는다.'], ['동행 패스', '휴대폰에 붙였다 뗄 수 있는 카드 케이스. 원할 때만 시각장애인임을 알리고, 옆 버튼을 누르면 단말기에서 정류장 위치 음성이 나온다.'], ['동행 길찾기', '지도 대신 텍스트 목록으로 길을 알려 주는 앱. 고대비 색과 20px 이상의 큰 글자, 거리와 방향의 말, 상황별 진동으로 안내한다.']] },
      en: { k: 'Concept', h: 'Space, product and app in one flow', p: ['We sorted the problems into four: signalling the intent to board, perceiving information, boarding and alighting, and sensory feedback. Signalling intent and multisensory guidance became the core.'], li: [['Driver Display', 'An LED board above the stop. When a user tags their card, it shows the bus number and whether they are boarding or getting off.'], ['Smart Stop Terminal', 'A handle-shaped terminal at the stop. Tag the card before boarding and the fare is approved in advance, so there is no reader to search for on the bus.'], ['ID Card Case', 'A MagSafe card case that discreetly signals the need for help only when wanted. Its side button makes the terminal call out the stop\'s location.'], ['Navigation App', 'Route guidance as a text list instead of a map, with high contrast, text of 20px and up, spoken distances and directions, and vibration patterns.']] } } },
    { g: { ko: '스케치 · 프로토타입', en: 'Sketches · prototypes' }, d: { ko: '', en: '' }, items: ['gilbeot/sk-1', 'gilbeot/sk-3', 'gilbeot/sk-2', 'gilbeot/sk-4', 'gilbeot/mid-1', 'gilbeot/mid-2'] },
    { g: { ko: '동행 패스', en: 'ID Card Case' }, d: { ko: '', en: '' }, items: ['gilbeot/case-front', 'gilbeot/case-side', 'gilbeot/case-phone', 'gilbeot/case-wear'] },
    { g: { ko: '동행 태그', en: 'Smart Stop Terminal' }, d: { ko: '', en: '' }, items: ['gilbeot/term-render', 'gilbeot/term-1', 'gilbeot/term-2'] },
    { g: { ko: '동행 길찾기', en: 'Navigation App' }, d: { ko: '', en: '' }, items: ['gilbeot/app-flat'] },
    { t: {
      ko: { k: 'Test', h: '눈을 가리고, 두 번 걸어 보았다', p: ['실내에 정류장을 만들고, 시야를 가리는 선글라스와 케인을 쓴 참여자가 서비스를 쓸 때와 안 쓸 때를 모두 겪어 보게 했다. 1차는 6명, 2차는 7명. 전광판 글자는 달리는 버스에서 읽히는 크기를 시험해 가로 약 10cm, 세로 17cm로 정했다.'], li: [['손이 모자라다', '앱, 카드 케이스, 케인을 한꺼번에 쓰기 어려워 케이스를 맥세이프형으로 바꾸고 목걸이로도 쓰게 했다.'], ['단말기를 잡고 앉는다', '의자 손잡이 대신 단말기를 잡아서, 단말기를 짧게 줄이고 태그 위치를 뒤로 옮겼다.'], ['안내가 모호하다', '정류장 음성 안내를 더 구체적으로 고치고, 앱의 화살표 디자인과 진동 안내 설정을 더했다.']] },
      en: { k: 'Test', h: 'Blindfolded, we walked it twice', p: ['We built a stop indoors. Participants in vision-blocking glasses with a cane went through it both with and without the service: six in the first round, seven in the second. Testing what can be read from a moving bus set the display digits at about 10 cm by 17 cm.'], li: [['Not enough hands', 'App, case and cane at once was too much, so the case became MagSafe and can hang on a lanyard.'], ['Grabbing the terminal', 'People held the terminal instead of the seat handle, so it was shortened and the tag spot moved back.'], ['Unclear guidance', 'The stop\'s voice guidance was made more specific, and the app got clearer arrows and a vibration setting.']] } } },
    { q: { ko: '사용성 테스트', en: 'Usability testing' }, items: ['gilbeot/ut-set', 'gilbeot/ut-team-2', 'gilbeot/ut-2', 'gilbeot/ut-3', 'gilbeot/ut-4', 'gilbeot/ut-5', 'gilbeot/ut-team-1'] },
    { t: {
      ko: { k: 'Gilbeot', h: '앱을 여는 순간부터 버스에서 내릴 때까지', p: ['네 요소가 이어져, 사용자는 미리 짐작할 수 있는 여정을 얻고 기사는 승객을 먼저 알아보고 대응할 수 있다.', '시각장애인 당사자와의 검증과 실제 버스 환경에서의 긴 검증은 아직 남아 있다.'] },
      en: { k: 'Gilbeot', h: 'From opening the app to stepping off the bus', p: ['Linked together, the four parts give users a journey they can predict, and let drivers notice a passenger before the bus arrives.', 'Testing with people with visual impairments themselves, and over time on real buses, is still ahead.'] } } },
  ],

  'imago': [
    { t: {
      ko: { k: 'INDUSTRIAL DESIGN EXHIBITION', h: 'IMAGO', p: ['그들은 아직 완성되지 않은 채, 이전의 모습과 앞으로 되어갈 모습 사이 어딘가에 머물러 있는 것처럼 보일지도 모른다.', '하지만 보이지 않는 곳에서는 이미 변화가 시작되었다. 겨울이 찾아오면, 그들은 이전의 모습을 벗어나 새로운 날개와 아직 가보지 못한 곳을 향한 가능성을 품고 나오게 될 것이다.'] },
      en: { k: 'INDUSTRIAL DESIGN EXHIBITION', h: 'IMAGO', p: ['They may still appear unfinished, hidden somewhere between what they were and what they are about to become.', 'But transformation has already begun beneath the surface. When winter arrives, they will step out of their old form, carrying new wings and the possibility of somewhere they have never been before.'] } } },
    { g: { ko: '포스터', en: 'Poster' }, d: { ko: '', en: '' }, items: ['imago/poster', 'imago/poster-black'] },
    { g: { ko: 'Ver 1', en: 'Ver 1' }, d: { ko: '', en: '' }, items: ['video/imago-ver1.mp4'] },
    { g: { ko: '색상 베리에이션', en: 'Colour variations' }, d: { ko: '', en: '' }, items: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11'].map(n => 'imago/feed-' + n) },   // 원본: 학생회\\피드 2p 바리 (9분할_빨 · 9분할_파 는 절대 쓰지 않는다)
  ],
};

/* 누가, 어떻게 함께 만들었는지. 각 작업 첫 글의 맨 끝에 작게 붙는다. */
const BY = {
  'kelp-cmf': { ko: '재료와 생산공정 수업에서 다섯 명이 함께한 작업이다. 나는 총 디렉터로 실험의 방향부터 제품과 사진까지 전체를 이끌었다.', en: 'Made by a team of five in a Materials and Manufacturing class. As creative director, I led the whole project, from the direction of the experiments to the products and photographs.' },
  'morph-lab': { ko: '혼자 기획하고, 디자인하고, 웹으로 만들었다.', en: 'Planned, designed and built for the web on my own.' },
  'fanning': { ko: '세 명이 함께 만들었다. 나는 그래픽 디자인을 맡았고 경기 기획에도 함께했다.', en: 'Made by a team of three. I worked as the graphic designer and took part in planning the game.' },
  'gilbeot': { ko: '네 명이 함께 조사하고 디자인해, 학술대회 논문으로 정리한 작업이다.', en: 'Researched and designed by a team of four, and written up as a conference paper.' },
  'ongi': { ko: '프로덕트디자인 IV 수업에서 세 명이 함께 만든 가구다. 나는 기획과 제품 디자인을 맡았고, 그래픽 디자인도 했다.', en: 'Furniture made by a team of three in Product Design IV. I worked on planning and product design, and did the graphic design too.' },
};
for (const id in BY) { const b = (PAGES[id] || []).find(x => x.t); if (b) { b.t.ko.by = BY[id].ko; b.t.en.by = BY[id].en; } }
