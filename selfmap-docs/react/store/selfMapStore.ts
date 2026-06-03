// ============================================================
// selfMapStore.ts — Zustand 전역 상태
// ============================================================
// 설치: npm install zustand
// MVP에서는 useTestSession hook의 로컬 state로도 충분.
// 질문 진행 → 결과 → AI 해설 흐름이 복잡해지면 이 스토어를 활성화.
// ============================================================
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { AnswerSubmit, TestCode, TestQuestion, TestResult } from '../types/selfMap.types';

interface SelfMapStore {
  // ── 진행 중인 세션
  activeTestCode: TestCode | null;
  sessionId: number | null;
  questions: TestQuestion[];
  currentIndex: number;
  answers: AnswerSubmit[];

  // ── 완료된 결과 캐시 (뒤로가기 시 재조회 방지)
  resultCache: Record<number, TestResult>; // resultId → TestResult

  // ── 사용자가 완료한 진단 목록
  completedTestCodes: TestCode[];

  // ── Actions
  startSession: (testCode: TestCode, sessionId: number, questions: TestQuestion[]) => void;
  addAnswer: (answer: AnswerSubmit) => void;
  removeLastAnswer: () => void;
  moveNext: () => void;
  movePrev: () => void;
  resetSession: () => void;
  cacheResult: (result: TestResult) => void;
  markTestCompleted: (testCode: TestCode) => void;
  reset: () => void;
}

const initialState = {
  activeTestCode: null,
  sessionId: null,
  questions: [],
  currentIndex: 0,
  answers: [],
  resultCache: {},
  completedTestCodes: [],
};

export const useSelfMapStore = create<SelfMapStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        startSession: (testCode, sessionId, questions) =>
          set({ activeTestCode: testCode, sessionId, questions, currentIndex: 0, answers: [] }),

        addAnswer: (answer) =>
          set((state) => {
            // 같은 질문에 대한 이전 답변이 있으면 교체
            const filtered = state.answers.filter((a) => a.questionId !== answer.questionId);
            return { answers: [...filtered, answer] };
          }),

        removeLastAnswer: () =>
          set((state) => ({ answers: state.answers.slice(0, -1) })),

        moveNext: () =>
          set((state) => ({
            currentIndex: Math.min(state.currentIndex + 1, state.questions.length - 1),
          })),

        movePrev: () =>
          set((state) => ({
            currentIndex: Math.max(state.currentIndex - 1, 0),
          })),

        resetSession: () =>
          set({ activeTestCode: null, sessionId: null, questions: [], currentIndex: 0, answers: [] }),

        cacheResult: (result) =>
          set((state) => ({
            resultCache: { ...state.resultCache, [result.resultId]: result },
          })),

        markTestCompleted: (testCode) =>
          set((state) => ({
            completedTestCodes: state.completedTestCodes.includes(testCode)
              ? state.completedTestCodes
              : [...state.completedTestCodes, testCode],
          })),

        reset: () => set(initialState),
      }),
      {
        name: 'self-map-store',
        // 탭 닫혀도 완료 목록은 유지, 세션 답변은 새로고침 시 초기화
        partialize: (state) => ({ completedTestCodes: state.completedTestCodes }),
      }
    )
  )
);
