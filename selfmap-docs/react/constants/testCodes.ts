// ============================================================
// testCodes.ts — 진단 코드 및 메타 상수
// ============================================================
import { TestCategory } from '../types/selfMap.types';

export const TEST_CODES = {
  ENNEAGRAM: 'ENNEAGRAM',
  BIG_FIVE: 'BIG_FIVE',
  ATTACHMENT: 'ATTACHMENT',
  EQ: 'EQ',
  VIA_STRENGTH: 'VIA_STRENGTH',
  CAREER: 'CAREER',
} as const;

// 정적 UI 메타 (API에서 받아오기 전 기본 표시용)
export const TEST_META: Record<string, Omit<TestCategory, 'isCompleted' | 'resultId'>> = {
  ENNEAGRAM: {
    testCode: 'ENNEAGRAM',
    testName: '에니어그램',
    description: '9가지 성격 유형으로 핵심 욕망과 두려움을 탐구합니다',
    questionCount: 18,
    estimatedMinutes: 10,
    iconEmoji: '🔮',
    colorTheme: 'from-purple-500 to-indigo-600',
    tags: ['성격', '욕망', '두려움', 'RPG캐릭터'],
  },
  BIG_FIVE: {
    testCode: 'BIG_FIVE',
    testName: '빅파이브 OCEAN',
    description: '개방성·성실성·외향성·친화성·신경성 5가지 지표 분석',
    questionCount: 10,
    estimatedMinutes: 5,
    iconEmoji: '🌊',
    colorTheme: 'from-blue-500 to-cyan-500',
    tags: ['성격', 'OCEAN', '자기이해'],
  },
  ATTACHMENT: {
    testCode: 'ATTACHMENT',
    testName: '애착유형 검사',
    description: '연애와 인간관계에서 나타나는 애착 패턴을 분석합니다',
    questionCount: 8,
    estimatedMinutes: 4,
    iconEmoji: '💞',
    colorTheme: 'from-rose-500 to-pink-500',
    tags: ['관계', '연애', '애착'],
  },
  EQ: {
    testCode: 'EQ',
    testName: '감정지능 EQ',
    description: '감정 인식·표현·조절·공감 능력을 4가지 지표로 분석합니다',
    questionCount: 8,
    estimatedMinutes: 4,
    iconEmoji: '🧠',
    colorTheme: 'from-amber-500 to-orange-500',
    tags: ['감정', '공감', 'EQ'],
  },
  VIA_STRENGTH: {
    testCode: 'VIA_STRENGTH',
    testName: 'VIA 강점 검사',
    description: '나만의 핵심 강점 TOP 5를 발견합니다',
    questionCount: 12,
    estimatedMinutes: 6,
    iconEmoji: '⚡',
    colorTheme: 'from-yellow-500 to-lime-500',
    tags: ['강점', '재능', '성장'],
  },
  CAREER: {
    testCode: 'CAREER',
    testName: '커리어 성향 검사',
    description: '일하는 방식과 추천 직무·협업 스타일을 분석합니다',
    questionCount: 10,
    estimatedMinutes: 5,
    iconEmoji: '🚀',
    colorTheme: 'from-emerald-500 to-teal-600',
    tags: ['커리어', '직무', '리더십'],
  },
};

// 에니어그램 유형 레이블
export const ENNEAGRAM_TYPES: Record<string, { name: string; emoji: string; job: string }> = {
  TYPE_1: { name: '1번 개혁가', emoji: '⚖️', job: '정의의 기사' },
  TYPE_2: { name: '2번 조력가', emoji: '🤝', job: '빛의 치유사' },
  TYPE_3: { name: '3번 성취가', emoji: '🏆', job: '전설의 전사' },
  TYPE_4: { name: '4번 예술가', emoji: '🎨', job: '영혼의 시인' },
  TYPE_5: { name: '5번 탐구가', emoji: '🔬', job: '지식의 마법사' },
  TYPE_6: { name: '6번 충성가', emoji: '🛡️', job: '수호의 파수꾼' },
  TYPE_7: { name: '7번 낙천가', emoji: '🌈', job: '자유의 탐험가' },
  TYPE_8: { name: '8번 도전자', emoji: '⚔️', job: '불굴의 투사' },
  TYPE_9: { name: '9번 중재자', emoji: '☮️', job: '평화의 현자' },
};
