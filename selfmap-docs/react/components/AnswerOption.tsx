// ============================================================
// AnswerOption.tsx — 리커트 척도 / 선택지 버튼
// ============================================================
import React from 'react';

interface AnswerOptionProps {
  optionText: string;
  isSelected: boolean;
  onClick: () => void;
}

// 리커트 5점 척도 기본 레이블 (inputType이 LIKERT_5일 때)
export const LIKERT_5_LABELS = [
  '전혀 그렇지 않다',
  '그렇지 않다',
  '보통이다',
  '그렇다',
  '매우 그렇다',
];

export const AnswerOption: React.FC<AnswerOptionProps> = ({
  optionText,
  isSelected,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        group w-full rounded-xl px-5 py-4 text-left font-medium transition-all
        active:scale-[0.98]
        ${
          isSelected
            ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30 ring-2 ring-purple-400'
            : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white ring-1 ring-white/10'
        }
      `}
    >
      <div className="flex items-center gap-3">
        {/* 라디오 인디케이터 */}
        <div
          className={`
            flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-all
            ${isSelected
              ? 'border-white bg-white'
              : 'border-slate-500 group-hover:border-slate-300'
            }
          `}
        >
          {isSelected && (
            <div className="h-2 w-2 rounded-full bg-purple-600" />
          )}
        </div>
        <span className="leading-snug">{optionText}</span>
      </div>
    </button>
  );
};

// ── 리커트 5점 척도용 슬라이더 UI (대안)
interface LikertSliderProps {
  selectedScore: number | null;
  onChange: (score: number, optionId: number) => void;
  options: { optionId: number; score: number; optionText: string }[];
}

export const LikertSlider: React.FC<LikertSliderProps> = ({
  selectedScore,
  onChange,
  options,
}) => {
  return (
    <div className="py-4">
      {/* 극단 레이블 */}
      <div className="mb-4 flex justify-between text-xs text-slate-500">
        <span>전혀 그렇지 않다</span>
        <span>매우 그렇다</span>
      </div>

      {/* 버튼 그룹 */}
      <div className="flex gap-2">
        {options.map((opt) => (
          <button
            key={opt.optionId}
            onClick={() => onChange(opt.score, opt.optionId)}
            className={`
              flex-1 rounded-xl py-4 text-lg font-bold transition-all active:scale-90
              ${
                selectedScore === opt.score
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30 scale-110'
                  : 'bg-white/5 text-slate-400 hover:bg-white/10'
              }
            `}
          >
            {opt.score}
          </button>
        ))}
      </div>

      {/* 현재 선택 레이블 */}
      {selectedScore !== null && (
        <p className="mt-3 text-center text-sm font-medium text-purple-300">
          {LIKERT_5_LABELS[selectedScore - 1] || ''}
        </p>
      )}
    </div>
  );
};
