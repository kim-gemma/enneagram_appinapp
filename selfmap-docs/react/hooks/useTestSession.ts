// ============================================================
// useTestSession.ts — 세션 생성 + 질문 진행 + 답변 제출 + 결과 계산
// ============================================================
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  createSession,
  fetchQuestions,
  submitAnswers,
  calculateResult,
} from '../api/selfMapApi';
import { useSelfMapStore } from '../store/selfMapStore';
import type { AnswerSubmit, TestCode } from '../types/selfMap.types';

export const useTestSession = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    activeTestCode,
    sessionId,
    questions,
    currentIndex,
    answers,
    startSession,
    addAnswer,
    moveNext,
    movePrev,
    resetSession,
    markTestCompleted,
  } = useSelfMapStore();

  // ── 세션 시작 (IntroPage → QuestionPage 전환 시 호출)
  const initSession = useCallback(
    async (testCode: TestCode, userId: number) => {
      setIsLoading(true);
      setError(null);
      try {
        const [session, questionList] = await Promise.all([
          createSession(testCode, userId),
          fetchQuestions(testCode),
        ]);
        startSession(testCode, session.sessionId, questionList);
        navigate(`/self-map/${testCode.toLowerCase()}/questions`);
      } catch (e: any) {
        setError(e || '세션 시작 중 오류가 발생했습니다.');
      } finally {
        setIsLoading(false);
      }
    },
    [navigate, startSession]
  );

  // ── 현재 질문
  const currentQuestion = questions[currentIndex] ?? null;
  const totalQuestions = questions.length;
  const progress = totalQuestions > 0 ? Math.round(((currentIndex) / totalQuestions) * 100) : 0;

  // ── 현재 질문에 대한 기존 답변 (뒤로가기 시 선택 복원용)
  const currentAnswer = currentQuestion
    ? answers.find((a) => a.questionId === currentQuestion.questionId)
    : undefined;

  // ── 답변 선택 → 자동 다음 질문 이동
  const selectAnswer = useCallback(
    (optionId: number, score: number) => {
      if (!currentQuestion) return;
      addAnswer({
        questionId: currentQuestion.questionId,
        selectedOptionId: optionId,
        score,
      });
      // 마지막 질문이 아니면 자동 이동
      if (currentIndex < totalQuestions - 1) {
        setTimeout(() => moveNext(), 300); // 선택 피드백 후 이동
      }
    },
    [currentQuestion, currentIndex, totalQuestions, addAnswer, moveNext]
  );

  // ── 마지막 질문에서 "결과 보기" 버튼 클릭
  const finishTest = useCallback(async () => {
    if (!sessionId || !activeTestCode) return;
    setIsLoading(true);
    setError(null);
    try {
      // 1. 답변 제출
      await submitAnswers(sessionId, answers);
      // 2. 결과 계산 요청
      const { resultId } = await calculateResult(sessionId);
      // 3. 완료 표시
      markTestCompleted(activeTestCode);
      resetSession();
      // 4. 로딩 → 결과 페이지 이동 (로딩 페이지 경유)
      navigate(`/self-map/loading?resultId=${resultId}`);
    } catch (e: any) {
      setError(e || '결과 계산 중 오류가 발생했습니다.');
      setIsLoading(false);
    }
  }, [sessionId, activeTestCode, answers, navigate, markTestCompleted, resetSession]);

  return {
    // State
    currentQuestion,
    currentAnswer,
    currentIndex,
    totalQuestions,
    progress,
    answers,
    isLoading,
    error,
    // Actions
    initSession,
    selectAnswer,
    moveNext,
    movePrev,
    finishTest,
    isLastQuestion: currentIndex === totalQuestions - 1,
    isFirstQuestion: currentIndex === 0,
    isAllAnswered: answers.length === totalQuestions,
  };
};
