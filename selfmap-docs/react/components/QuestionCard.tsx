// ============================================================
// QuestionCard.tsx — 질문 텍스트 카드
// ============================================================
import React from 'react';

interface QuestionCardProps {
  questionNumber: number;
  questionText: string;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  questionNumber,
  questionText,
}) => {
  return (
    <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-purple-400">
        Question {questionNumber}
      </p>
      <p className="text-xl font-semibold leading-relaxed text-white">
        {questionText}
      </p>
    </div>
  );
};
