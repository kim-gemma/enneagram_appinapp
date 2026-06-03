// ============================================================
// selfMap.types.ts — 전체 타입 정의
// ============================================================

// ───────────── 진단 목록 ─────────────
export type TestCode =
  | 'ENNEAGRAM'
  | 'BIG_FIVE'
  | 'ATTACHMENT'
  | 'EQ'
  | 'VIA_STRENGTH'
  | 'CAREER';

export interface TestCategory {
  testCode: TestCode;
  testName: string;
  description: string;
  questionCount: number;
  estimatedMinutes: number;
  iconEmoji: string;
  colorTheme: string; // Tailwind color class e.g. 'from-purple-500 to-indigo-600'
  tags: string[];
  isCompleted?: boolean; // 사용자가 완료했는지 여부
  resultId?: number;
}

// ───────────── 질문 & 답변 ─────────────
export interface TestQuestionOption {
  optionId: number;
  optionText: string;
  score: number; // 해당 선택지 선택 시 부여 점수
  orderIndex: number;
}

export interface TestQuestion {
  questionId: number;
  questionText: string;
  dimensionCode: string; // e.g. 'TYPE_1', 'OPENNESS', 'SECURE'
  weight: number;
  reverseScored: boolean;
  orderIndex: number;
  options: TestQuestionOption[];
  inputType: 'LIKERT_5' | 'LIKERT_7' | 'CHOICE'; // UI 렌더링 타입
}

export interface AnswerSubmit {
  questionId: number;
  selectedOptionId: number;
  score: number;
}

// ───────────── 세션 ─────────────
export interface TestSession {
  sessionId: number;
  testCode: TestCode;
  userId: number;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';
  startedAt: string;
}

// ───────────── 결과 ─────────────
export interface DimensionScore {
  dimensionCode: string;
  dimensionName: string;
  rawScore: number;
  normalizedScore: number; // 0~100
}

export interface StatAbility {
  label: string;   // e.g. '지능', '공감'
  score: number;   // 0~100
  emoji: string;
}

export interface TestResult {
  resultId: number;
  testCode: TestCode;
  testName: string;
  userId: number;
  sessionId: number;

  // RPG 캐릭터 정보
  characterName: string;   // e.g. '고요한 관찰자형 마법사'
  characterClass: string;  // e.g. '지식의 마법사'
  characterEmoji: string;

  // 유형 결과
  mainType: string;        // e.g. '5번 탐구가'
  mainTypeCode: string;    // e.g. 'TYPE_5'
  subTypes: string[];      // e.g. ['4번 예술가', '9번 중재자']

  // 핵심 분석
  coreDesire: string;
  coreFear: string;
  strengths: string[];
  weaknesses: string[];
  stressPattern: string;
  relationshipPattern: string;
  workStyle: string;
  growthDirection: string;

  // 능력치 (레이더 차트용)
  statAbilities: StatAbility[];
  dimensionScores: DimensionScore[];

  // 텍스트 해설 (DB 템플릿)
  templateSummary: string;

  createdAt: string;
  hasAiAnalysis: boolean;
}

// ───────────── AI 해설 ─────────────
export interface AiAnalysisResult {
  analysisId: number;
  resultId?: number;
  reportId?: number;
  summary: string;
  strengths: string[];
  cautions: string[];
  relationshipPattern: string;
  workStyle: string;
  growthGuide: string;
  additionalInsights?: string;
  createdAt: string;
}

// ───────────── 종합 리포트 ─────────────
export interface IntegratedReport {
  reportId: number;
  userId: number;
  completedTests: TestCode[];
  reportSummary: string;
  commonTraits: string[];
  overallStrengths: string[];
  overallCautions: string[];
  personalityProfile: string;
  relationshipInsight: string;
  careerInsight: string;
  growthRoadmap: string;
  resultSnapshots: TestResult[];
  hasAiAnalysis: boolean;
  createdAt: string;
}

// ───────────── 페이지 State ─────────────
export interface SelfMapSessionState {
  testCode: TestCode | null;
  sessionId: number | null;
  questions: TestQuestion[];
  currentIndex: number;
  answers: AnswerSubmit[];
  isLoading: boolean;
  isSubmitting: boolean;
  resultId: number | null;
}
