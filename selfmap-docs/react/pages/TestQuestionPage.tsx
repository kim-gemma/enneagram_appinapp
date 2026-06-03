// ============================================================
// TestQuestionPage.tsx — 질문 진행 화면
// ============================================================
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTestSession } from '../hooks/useTestSession';
import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';
import { AnswerOption } from '../components/AnswerOption';

const TestQuestionPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    currentQuestion,
    currentAnswer,
    currentIndex,
    totalQuestions,
    progress,
    isLastQuestion,
    isFirstQuestion,
    isAllAnswered,
    isLoading,
    error,
    selectAnswer,
    movePrev,
    finishTest,
  } = useTestSession();

  // 세션이 없으면 홈으로
  if (!currentQuestion && !isLoading) {
    navigate('/self-map');
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* 상단 진행 바 */}
      <div className="sticky top-0 z-10 bg-slate-900/90 px-4 py-4 backdrop-blur-sm">
        <div className="mx-auto max-w-2xl">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-400">
            <button
              onClick={() => (isFirstQuestion ? navigate(-1) : movePrev())}
              className="flex items-center gap-1 hover:text-white"
            >
              ← 이전
            </button>
            <span>
              {currentIndex + 1} / {totalQuestions}
            </span>
            <span>{progress}% 완료</span>
          </div>
          <ProgressBar current={currentIndex + 1} total={totalQuestions} />
        </div>
      </div>

      {/* 질문 + 답변 영역 */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl">
          {/* 질문 카드 */}
          {currentQuestion && (
            <>
              <QuestionCard
                questionNumber={currentIndex + 1}
                questionText={currentQuestion.questionText}
              />

              {/* 답변 선택지 */}
              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((option) => (
                  <AnswerOption
                    key={option.optionId}
                    optionText={option.optionText}
                    isSelected={currentAnswer?.selectedOptionId === option.optionId}
                    onClick={() => selectAnswer(option.optionId, option.score)}
                  />
                ))}
              </div>

              {/* 마지막 질문 시 "결과 보기" 버튼 */}
              {isLastQuestion && isAllAnswered && (
                <button
                  onClick={finishTest}
                  disabled={isLoading}
                  className="mt-8 w-full rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 py-4 text-lg font-bold text-white transition hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50"
                >
                  {isLoading ? '결과 계산 중...' : '✨ 결과 보기'}
                </button>
              )}
            </>
          )}

          {/* 에러 메시지 */}
          {error && (
            <div className="mt-4 rounded-xl bg-red-500/20 p-4 text-center text-red-300">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestQuestionPage;
