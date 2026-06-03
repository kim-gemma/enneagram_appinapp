// ─────────────────────────────────────────────
// 진단 카테고리
// ─────────────────────────────────────────────
export const TEST_LIST = [
  {
    id: 'enneagram',
    name: '에니어그램',
    emoji: '🔮',
    desc: '9가지 성격 유형으로\n핵심 욕망과 두려움 탐구',
    questions: 18,
    minutes: 10,
    color: '#C084FC',
    bg: '#F5EEFF',
    tag: '#성격 #욕망 #RPG캐릭터',
  },
  {
    id: 'bigfive',
    name: '빅파이브 OCEAN',
    emoji: '🌊',
    desc: '개방성·성실성·외향성·친화성·신경성\n5가지 지표 분석',
    questions: 10,
    minutes: 5,
    color: '#60A5FA',
    bg: '#EFF6FF',
    tag: '#OCEAN #자기이해',
  },
  {
    id: 'attachment',
    name: '애착유형',
    emoji: '💞',
    desc: '연애와 인간관계에서\n나타나는 애착 패턴 분석',
    questions: 8,
    minutes: 4,
    color: '#FF8FAB',
    bg: '#FFF0F4',
    tag: '#관계 #연애 #애착',
  },
  {
    id: 'eq',
    name: '감정지능 EQ',
    emoji: '🧠',
    desc: '감정 인식·표현·조절·공감\n4가지 지표로 분석',
    questions: 8,
    minutes: 4,
    color: '#FB923C',
    bg: '#FFF7ED',
    tag: '#감정 #공감 #EQ',
  },
  {
    id: 'via',
    name: 'VIA 강점',
    emoji: '⚡',
    desc: '나만의 핵심 강점\nTOP 5 발견',
    questions: 12,
    minutes: 6,
    color: '#FBBF24',
    bg: '#FFFBEB',
    tag: '#강점 #재능 #성장',
  },
  {
    id: 'career',
    name: '커리어 성향',
    emoji: '🚀',
    desc: '일하는 방식과\n추천 직무·협업 스타일',
    questions: 10,
    minutes: 5,
    color: '#34D399',
    bg: '#ECFDF5',
    tag: '#커리어 #직무 #리더십',
  },
]

// ─────────────────────────────────────────────
// 에니어그램 질문 (18개)
// ─────────────────────────────────────────────
export const ENNEAGRAM_QUESTIONS = [
  { id: 1,  type: 1, text: '나는 옳고 그름의 기준이 분명하고, 원칙을 지키는 것이 매우 중요하다.' },
  { id: 2,  type: 2, text: '나는 다른 사람이 무엇을 필요로 하는지 금방 알아채고 도와주고 싶어진다.' },
  { id: 3,  type: 3, text: '나는 목표를 세우고 달성할 때 가장 에너지가 넘친다.' },
  { id: 4,  type: 4, text: '나는 평범하지 않고 나만의 독특한 감성과 정체성이 있다고 느낀다.' },
  { id: 5,  type: 5, text: '나는 무언가를 깊이 이해하고 싶어서 혼자 조용히 공부하거나 연구하는 시간이 좋다.' },
  { id: 6,  type: 6, text: '나는 믿을 수 있는 사람과 안정적인 환경이 있을 때 비로소 편안함을 느낀다.' },
  { id: 7,  type: 7, text: '나는 새로운 경험과 가능성을 탐색하는 것을 좋아하며 지루함을 잘 못 참는다.' },
  { id: 8,  type: 8, text: '나는 직접적이고 강하게 자신의 의견을 표현하는 것을 두려워하지 않는다.' },
  { id: 9,  type: 9, text: '나는 갈등 상황을 불편하게 느끼며, 조화로운 분위기를 만들기 위해 노력한다.' },
  { id: 10, type: 1, text: '내 주변이 정돈되지 않거나 일이 제대로 되지 않으면 마음이 불편하다.' },
  { id: 11, type: 2, text: '나는 사람들에게 필요한 존재가 되는 것에서 큰 보람을 느낀다.' },
  { id: 12, type: 3, text: '다른 사람에게 성공적이고 유능한 사람으로 보이는 것이 나에게 중요하다.' },
  { id: 13, type: 4, text: '나는 감정의 깊이와 풍부함을 다른 사람보다 더 강하게 느끼는 편이다.' },
  { id: 14, type: 5, text: '사람들과 오래 어울리면 에너지가 소진된다고 느끼며, 혼자만의 시간이 꼭 필요하다.' },
  { id: 15, type: 6, text: '예상치 못한 변화나 불확실한 상황에서 걱정과 불안이 높아지는 편이다.' },
  { id: 16, type: 7, text: '부정적인 감정이나 고통스러운 상황에서 빠르게 긍정적인 것으로 관심을 돌리는 편이다.' },
  { id: 17, type: 8, text: '부당하거나 약자를 억압하는 상황에서는 강하게 맞서야 한다고 생각한다.' },
  { id: 18, type: 9, text: '다른 사람의 의견과 내 의견이 다를 때, 충돌을 피하기 위해 내 생각을 말하지 않는 경우가 있다.' },
]

export const LIKERT_OPTIONS = [
  { score: 1, label: '전혀\n아니다' },
  { score: 2, label: '아니다' },
  { score: 3, label: '보통이다' },
  { score: 4, label: '그렇다' },
  { score: 5, label: '매우\n그렇다' },
]

// ─────────────────────────────────────────────
// 에니어그램 9가지 유형 결과 데이터
// ─────────────────────────────────────────────
export type EnneagramType = 1|2|3|4|5|6|7|8|9

export const ENNEAGRAM_RESULTS: Record<EnneagramType, {
  type: number
  name: string
  rpgClass: string
  animal: string        // 동물 이모지
  animalName: string    // 동물 이름
  animalDesc: string    // "몽상적인 토끼" 스타일
  color: string
  bgGradient: string
  tagColor: string
  tags: string[]
  quote: string
  coreDesire: string
  coreFear: string
  summary: string
  strengths: string[]
  growthPoints: string[]
  bestMatch: { type: number; animal: string; name: string; desc: string }[]
  recommendActivity: string[]
  stats: { label: string; emoji: string; value: number; color: string }[]
  todayMessage: string
}> = {
  1: {
    type: 1, name: '개혁가', rpgClass: '정의의 기사',
    animal: '🦁', animalName: '인간 라이언', animalDesc: '원칙주의 사자',
    color: '#E85D04', bgGradient: 'linear-gradient(135deg, #FFF3E0, #FFE0B2)',
    tagColor: '#E85D04', tags: ['#따뜻한 원칙주의자', '#완벽을 향해', '#정직한 리더'],
    quote: '"더 나은 세상을 만들기 위해\n오늘도 최선을 다해요!"',
    coreDesire: '선하고 올바른 사람이 되는 것',
    coreFear: '잘못되거나 부패한 존재가 되는 것',
    summary: '당신은 높은 기준과 원칙을 가진 개혁가예요. 세상이 더 좋아질 수 있다고 믿고, 그것을 위해 끊임없이 노력하는 사람이에요.',
    strengths: ['강한 책임감과 성실함', '객관적이고 공정한 판단', '도덕적 용기'],
    growthPoints: ['완벽하지 않아도 괜찮아요', '자신에게도 관대함을', '쉬어가는 것도 성장이에요'],
    bestMatch: [
      { type: 7, animal: '🦊', name: '낙천가', desc: '자유로운 여우' },
      { type: 2, animal: '🐰', name: '조력가', desc: '따뜻한 토끼' },
    ],
    recommendActivity: ['정리정돈 루틴 만들기', '자원봉사 활동', '명상으로 내면 돌보기'],
    stats: [
      { label: '원칙력', emoji: '⚖️', value: 95, color: '#E85D04' },
      { label: '성실함', emoji: '✨', value: 90, color: '#FB923C' },
      { label: '책임감', emoji: '🎯', value: 88, color: '#F59E0B' },
      { label: '공감력', emoji: '💞', value: 65, color: '#FF8FAB' },
      { label: '유연성', emoji: '🌊', value: 45, color: '#60A5FA' },
    ],
    todayMessage: '당신의 기준이 세상을 더 좋게 만들고 있어요. 오늘도 수고했어요 💛',
  },
  2: {
    type: 2, name: '조력가', rpgClass: '빛의 치유사',
    animal: '🐰', animalName: '인간 래빗', animalDesc: '따뜻한 토끼',
    color: '#E8648A', bgGradient: 'linear-gradient(135deg, #FFF0F4, #FFD6E0)',
    tagColor: '#E8648A', tags: ['#따뜻한 리더', '#사람을 성장시키는', '#공감 능력자'],
    quote: '"사람들의 가능성을 믿고,\n함께 성장하는 따뜻한 리더!"',
    coreDesire: '사랑받고 필요한 존재가 되는 것',
    coreFear: '사랑받지 못하거나 쓸모없어지는 것',
    summary: '당신은 따뜻한 마음으로 사람들을 이끌고, 서로의 성장을 돕는 진정한 리더예요. 이상과 사람 사이의 다리 역할을 잘 하며, 모두가 더 나은 방향으로 나아가도록 힘을 줘요.',
    strengths: ['사람을 하나로 모으는 힘', '진심으로 신뢰를 얻는 능력', '긍정적인 영향력을 주는 따뜻함'],
    growthPoints: ['때로는 나 자신도 돌아보기', '완벽하지 않아도 괜찮아요!', '모든 책임을 혼자 짊어지지 않기'],
    bestMatch: [
      { type: 4, animal: '🦌', name: '예술가', desc: '열정적인 사슴' },
      { type: 8, animal: '🐻', name: '도전자', desc: '든든한 곰' },
    ],
    recommendActivity: ['봉사 / 멘토링 활동', '팀 프로젝트 리더 역할', '사람들과의 깊은 대화'],
    stats: [
      { label: '공감력', emoji: '💞', value: 95, color: '#FF8FAB' },
      { label: '리더십', emoji: '⭐', value: 80, color: '#FBBF24' },
      { label: '책임감', emoji: '🍃', value: 85, color: '#34D399' },
      { label: '성장지향', emoji: '👥', value: 78, color: '#C084FC' },
      { label: '자기돌봄', emoji: '🌷', value: 50, color: '#F472B6' },
    ],
    todayMessage: '사람들은 당신의 따뜻함 덕분에 더 빛날 수 있어요. 오늘도 잘 하고 있어요 🩷',
  },
  3: {
    type: 3, name: '성취가', rpgClass: '전설의 전사',
    animal: '🦊', animalName: '인간 폭스', animalDesc: '빛나는 여우',
    color: '#D97706', bgGradient: 'linear-gradient(135deg, #FFFBEB, #FEF3C7)',
    tagColor: '#D97706', tags: ['#목표 달성 머신', '#카리스마 넘침', '#승리의 화신'],
    quote: '"목표를 향해 달려가는\n멈출 수 없는 성취가!"',
    coreDesire: '가치 있고 성공한 사람이 되는 것',
    coreFear: '실패하거나 무가치하게 보이는 것',
    summary: '당신은 열정과 추진력으로 목표를 향해 달려가는 성취가예요. 탁월한 실행력과 카리스마로 주변 사람들에게 영감을 주는 존재예요.',
    strengths: ['강한 추진력과 실행력', '효율적인 목표 설정', '사람들에게 영감을 주는 카리스마'],
    growthPoints: ['결과보다 과정의 소중함', '쉬어가는 용기', '있는 그대로의 나를 사랑하기'],
    bestMatch: [
      { type: 9, animal: '🐼', name: '중재자', desc: '평화로운 판다' },
      { type: 6, animal: '🐶', name: '충성가', desc: '믿음직한 강아지' },
    ],
    recommendActivity: ['새로운 프로젝트 도전', '네트워킹 모임', '성공 일기 쓰기'],
    stats: [
      { label: '추진력', emoji: '⚡', value: 95, color: '#D97706' },
      { label: '실행력', emoji: '🎯', value: 92, color: '#F59E0B' },
      { label: '카리스마', emoji: '✨', value: 88, color: '#FBBF24' },
      { label: '공감력', emoji: '💞', value: 55, color: '#FF8FAB' },
      { label: '휴식능력', emoji: '😌', value: 40, color: '#34D399' },
    ],
    todayMessage: '당신의 빛나는 노력이 세상을 바꾸고 있어요! 오늘도 파이팅 🔥',
  },
  4: {
    type: 4, name: '예술가', rpgClass: '영혼의 시인',
    animal: '🦌', animalName: '인간 디어', animalDesc: '열정적인 사슴',
    color: '#7C3AED', bgGradient: 'linear-gradient(135deg, #F5F3FF, #EDE9FE)',
    tagColor: '#7C3AED', tags: ['#독특한 감성', '#깊은 내면', '#창의적 영혼'],
    quote: '"나만의 색깔로 세상을\n아름답게 물들이는 시인!"',
    coreDesire: '자신만의 독특한 정체성을 갖는 것',
    coreFear: '평범하거나 정체성을 잃어버리는 것',
    summary: '당신은 깊은 감수성과 창의성을 가진 예술가예요. 남들이 보지 못하는 아름다움을 발견하고, 독창적인 방식으로 세상을 표현해요.',
    strengths: ['깊은 감수성과 공감 능력', '독창적인 표현력', '진정성 있는 자기표현'],
    growthPoints: ['현재에 집중하기', '비교보다 나만의 여정', '감정을 표현으로 승화시키기'],
    bestMatch: [
      { type: 2, animal: '🐰', name: '조력가', desc: '따뜻한 토끼' },
      { type: 5, animal: '🦉', name: '탐구가', desc: '지혜로운 올빼미' },
    ],
    recommendActivity: ['창작 활동 (그림/글쓰기)', '예술 감상', '감정 일기 쓰기'],
    stats: [
      { label: '창의력', emoji: '🎨', value: 95, color: '#7C3AED' },
      { label: '감수성', emoji: '💜', value: 92, color: '#A78BFA' },
      { label: '표현력', emoji: '✍️', value: 85, color: '#8B5CF6' },
      { label: '추진력', emoji: '⚡', value: 55, color: '#D97706' },
      { label: '안정감', emoji: '🌿', value: 48, color: '#34D399' },
    ],
    todayMessage: '당신의 독특한 감성이 세상을 풍요롭게 해요. 오늘도 빛나고 있어요 💜',
  },
  5: {
    type: 5, name: '탐구가', rpgClass: '지식의 마법사',
    animal: '🦉', animalName: '인간 아울', animalDesc: '지혜로운 올빼미',
    color: '#1D4ED8', bgGradient: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)',
    tagColor: '#1D4ED8', tags: ['#깊은 분석가', '#지식의 탐험가', '#독립적 사상가'],
    quote: '"세상의 모든 비밀을\n파헤치는 지식의 마법사!"',
    coreDesire: '지식과 능력으로 세상을 이해하는 것',
    coreFear: '무능하거나 고립되는 것',
    summary: '당신은 조용히 관찰하고 깊게 이해하려는 탐구가예요. 충분한 지식을 쌓은 후 행동하는 신중함이 있으며, 자신만의 내면 세계를 소중히 여겨요.',
    strengths: ['깊고 체계적인 분석력', '독립적인 사고력', '집중력과 전문성'],
    growthPoints: ['생각을 행동으로 옮기기', '감정 표현 연습하기', '사람들과 지식 나누기'],
    bestMatch: [
      { type: 1, animal: '🦁', name: '개혁가', desc: '원칙주의 사자' },
      { type: 8, animal: '🐻', name: '도전자', desc: '든든한 곰' },
    ],
    recommendActivity: ['독서 / 연구 프로젝트', '전문 강의 듣기', '블로그 / 글쓰기'],
    stats: [
      { label: '분석력', emoji: '🔬', value: 95, color: '#1D4ED8' },
      { label: '지식력', emoji: '📚', value: 92, color: '#3B82F6' },
      { label: '집중력', emoji: '🎯', value: 88, color: '#60A5FA' },
      { label: '사교성', emoji: '👥', value: 45, color: '#C084FC' },
      { label: '표현력', emoji: '💬', value: 50, color: '#FB923C' },
    ],
    todayMessage: '당신의 깊은 통찰이 세상을 더 넓게 보이게 해요. 오늘도 탐구 중! 🦉',
  },
  6: {
    type: 6, name: '충성가', rpgClass: '수호의 파수꾼',
    animal: '🐶', animalName: '인간 도기', animalDesc: '믿음직한 강아지',
    color: '#0369A1', bgGradient: 'linear-gradient(135deg, #F0F9FF, #E0F2FE)',
    tagColor: '#0369A1', tags: ['#믿음직한 파트너', '#든든한 수호자', '#책임감의 아이콘'],
    quote: '"신뢰와 안정으로\n모두를 지켜주는 파수꾼!"',
    coreDesire: '안전하고 지지받는 느낌',
    coreFear: '지원 없이 홀로 남겨지는 것',
    summary: '당신은 신뢰와 책임감을 중시하는 충성가예요. 헌신적으로 관계를 지키고, 주변 사람들에게 든든한 버팀목이 되어줘요.',
    strengths: ['강한 책임감과 헌신', '위기 상황에서의 침착함', '깊은 신뢰 관계 형성'],
    growthPoints: ['자신을 믿는 연습', '불확실함을 받아들이기', '과도한 걱정 내려놓기'],
    bestMatch: [
      { type: 9, animal: '🐼', name: '중재자', desc: '평화로운 판다' },
      { type: 3, animal: '🦊', name: '성취가', desc: '빛나는 여우' },
    ],
    recommendActivity: ['신뢰할 수 있는 모임 참여', '마음챙김 명상', '안전 계획 세우기'],
    stats: [
      { label: '충성심', emoji: '🛡️', value: 95, color: '#0369A1' },
      { label: '책임감', emoji: '✅', value: 90, color: '#0284C7' },
      { label: '신뢰성', emoji: '🤝', value: 88, color: '#38BDF8' },
      { label: '모험심', emoji: '🌊', value: 42, color: '#60A5FA' },
      { label: '자신감', emoji: '💪', value: 58, color: '#D97706' },
    ],
    todayMessage: '당신이 있어서 모두가 안심이에요. 오늘도 믿음직스러워요 🐶',
  },
  7: {
    type: 7, name: '낙천가', rpgClass: '자유의 탐험가',
    animal: '🐬', animalName: '인간 돌피', animalDesc: '자유로운 돌고래',
    color: '#0891B2', bgGradient: 'linear-gradient(135deg, #ECFEFF, #CFFAFE)',
    tagColor: '#0891B2', tags: ['#에너지 폭발', '#즐거움 제조기', '#자유로운 영혼'],
    quote: '"세상의 모든 가능성을\n탐험하는 자유로운 영혼!"',
    coreDesire: '자유롭고 행복하게 사는 것',
    coreFear: '고통받거나 박탈당하는 것',
    summary: '당신은 활기차고 낙관적인 탐험가예요. 새로운 경험을 추구하고, 주변 사람들에게 기쁨과 에너지를 전파하는 사람이에요.',
    strengths: ['넘치는 에너지와 열정', '창의적인 아이디어 발상', '사람들을 즐겁게 하는 능력'],
    growthPoints: ['한 가지에 집중하기', '어려움과 마주하기', '계획 세우는 연습'],
    bestMatch: [
      { type: 1, animal: '🦁', name: '개혁가', desc: '원칙주의 사자' },
      { type: 5, animal: '🦉', name: '탐구가', desc: '지혜로운 올빼미' },
    ],
    recommendActivity: ['여행 / 새로운 취미 도전', '즉흥 파티 기획', '버킷리스트 작성'],
    stats: [
      { label: '열정력', emoji: '🌈', value: 95, color: '#0891B2' },
      { label: '창의력', emoji: '✨', value: 88, color: '#06B6D4' },
      { label: '사교성', emoji: '🎉', value: 92, color: '#22D3EE' },
      { label: '집중력', emoji: '🎯', value: 40, color: '#D97706' },
      { label: '계획성', emoji: '📋', value: 35, color: '#6B7280' },
    ],
    todayMessage: '당신의 밝은 에너지가 주변을 환하게 만들어요! 오늘도 신나게 🌈',
  },
  8: {
    type: 8, name: '도전자', rpgClass: '불굴의 투사',
    animal: '🐻', animalName: '인간 베어', animalDesc: '든든한 곰',
    color: '#9F1239', bgGradient: 'linear-gradient(135deg, #FFF1F2, #FFE4E6)',
    tagColor: '#9F1239', tags: ['#강력한 리더', '#불굴의 의지', '#정의의 수호자'],
    quote: '"강인한 의지로\n세상을 이끄는 불굴의 투사!"',
    coreDesire: '힘과 자율성으로 스스로를 지키는 것',
    coreFear: '통제당하거나 약하게 보이는 것',
    summary: '당신은 강인하고 결단력 있는 도전자예요. 불의에 맞서는 용기와 리더십으로 주변 사람들을 이끌고 보호하는 존재예요.',
    strengths: ['강력한 리더십과 결단력', '불의에 맞서는 용기', '든든한 보호자 기질'],
    growthPoints: ['부드러움도 힘이에요', '취약함을 나누는 용기', '다른 시각 받아들이기'],
    bestMatch: [
      { type: 2, animal: '🐰', name: '조력가', desc: '따뜻한 토끼' },
      { type: 4, animal: '🦌', name: '예술가', desc: '열정적인 사슴' },
    ],
    recommendActivity: ['리더십 역할 맡기', '격투기 / 스포츠', '사회 정의 활동'],
    stats: [
      { label: '의지력', emoji: '⚔️', value: 95, color: '#9F1239' },
      { label: '리더십', emoji: '👑', value: 92, color: '#E11D48' },
      { label: '용기',   emoji: '🔥', value: 90, color: '#F43F5E' },
      { label: '유연성', emoji: '🌊', value: 40, color: '#60A5FA' },
      { label: '섬세함', emoji: '🌸', value: 38, color: '#F472B6' },
    ],
    todayMessage: '당신의 강인함이 약자들에게 용기를 줘요. 오늘도 멋있어요 🐻',
  },
  9: {
    type: 9, name: '중재자', rpgClass: '평화의 현자',
    animal: '🐼', animalName: '인간 판다', animalDesc: '평화로운 판다',
    color: '#15803D', bgGradient: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)',
    tagColor: '#15803D', tags: ['#평화로운 중재자', '#따뜻한 조화', '#모두의 친구'],
    quote: '"모두가 평화롭게\n함께하는 세상을 꿈꿔요!"',
    coreDesire: '내면의 평화와 조화로운 관계',
    coreFear: '갈등과 분리, 연결의 단절',
    summary: '당신은 조화롭고 포용력 있는 중재자예요. 모든 사람의 입장을 이해하고, 갈등을 부드럽게 해결하는 평화의 사도예요.',
    strengths: ['탁월한 중재 능력', '깊은 포용력과 공감', '평화로운 분위기 조성'],
    growthPoints: ['자신의 의견을 표현하기', '우선순위 정하기', '갈등을 피하지 않기'],
    bestMatch: [
      { type: 3, animal: '🦊', name: '성취가', desc: '빛나는 여우' },
      { type: 6, animal: '🐶', name: '충성가', desc: '믿음직한 강아지' },
    ],
    recommendActivity: ['명상 / 요가', '자연 속 산책', '그룹 조화 활동'],
    stats: [
      { label: '조화력', emoji: '☮️', value: 95, color: '#15803D' },
      { label: '공감력', emoji: '💚', value: 92, color: '#16A34A' },
      { label: '포용력', emoji: '🌿', value: 90, color: '#22C55E' },
      { label: '추진력', emoji: '⚡', value: 45, color: '#D97706' },
      { label: '자기표현', emoji: '💬', value: 42, color: '#6B7280' },
    ],
    todayMessage: '당신의 평화로운 에너지가 모두를 편안하게 해요. 고마워요 🌿',
  },
}
