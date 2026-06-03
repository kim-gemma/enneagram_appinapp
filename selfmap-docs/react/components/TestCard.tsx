// ============================================================
// TestCard.tsx — 진단 선택 카드
// ============================================================
import React from 'react';
import type { TestCategory } from '../types/selfMap.types';

interface TestCardProps {
  test: TestCategory;
  onClick: () => void;
}

export const TestCard: React.FC<TestCardProps> = ({ test, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        group relative overflow-hidden rounded-2xl p-5 text-left transition-all
        hover:-translate-y-1 hover:shadow-2xl active:scale-95
        ${test.isCompleted
          ? 'ring-2 ring-green-500 bg-white/5'
          : 'bg-white/5 hover:bg-white/10'
        }
      `}
    >
      {/* 완료 배지 */}
      {test.isCompleted && (
        <div className="absolute right-3 top-3 rounded-full bg-green-500 px-2 py-0.5 text-xs font-bold text-white">
          ✓ 완료
        </div>
      )}

      {/* 배경 그라디언트 */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${test.colorTheme} opacity-0 transition-opacity group-hover:opacity-10`}
      />

      {/* 아이콘 */}
      <div className="mb-3 text-4xl">{test.iconEmoji}</div>

      {/* 제목 */}
      <h3 className="mb-1 text-lg font-bold text-white">{test.testName}</h3>

      {/* 설명 */}
      <p className="mb-4 text-sm leading-relaxed text-slate-400">{test.description}</p>

      {/* 메타 정보 */}
      <div className="flex items-center gap-3 text-xs text-slate-500">
        <span>📋 {test.questionCount}문항</span>
        <span>⏱️ 약 {test.estimatedMinutes}분</span>
      </div>

      {/* 태그 */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {test.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white/10 px-2 py-0.5 text-xs text-slate-400"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* 시작/재시작 화살표 */}
      <div className="absolute bottom-4 right-4 text-slate-600 transition-all group-hover:translate-x-1 group-hover:text-white">
        {test.isCompleted ? '↻' : '→'}
      </div>
    </button>
  );
};
