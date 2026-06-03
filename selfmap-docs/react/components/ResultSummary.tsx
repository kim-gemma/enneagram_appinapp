// ============================================================
// ResultSummary.tsx — 결과 상세 해설 섹션
// ============================================================
import React from 'react';
import type { TestResult } from '../types/selfMap.types';

interface Props {
  result: TestResult;
}

const Section: React.FC<{ title: string; content: string; emoji: string; colorClass: string }> = ({
  title, content, emoji, colorClass,
}) => (
  <div className={`mb-4 rounded-2xl p-5 ${colorClass}`}>
    <h3 className="mb-2 flex items-center gap-2 font-bold text-white">
      <span>{emoji}</span> {title}
    </h3>
    <p className="leading-relaxed text-slate-300">{content}</p>
  </div>
);

const Tags: React.FC<{ title: string; items: string[]; emoji: string; tagClass: string }> = ({
  title, items, emoji, tagClass,
}) => (
  <div className="mb-4">
    <h3 className="mb-3 flex items-center gap-2 font-bold text-white">
      <span>{emoji}</span> {title}
    </h3>
    <div className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <span key={i} className={`rounded-full px-3 py-1 text-sm font-medium ${tagClass}`}>
          {item}
        </span>
      ))}
    </div>
  </div>
);

export const ResultSummary: React.FC<Props> = ({ result }) => {
  return (
    <div>
      {/* 강점 / 약점 */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <Tags
          title="강점"
          items={result.strengths}
          emoji="✨"
          tagClass="bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/30"
        />
        <Tags
          title="약점"
          items={result.weaknesses}
          emoji="⚠️"
          tagClass="bg-red-500/20 text-red-300 ring-1 ring-red-500/30"
        />
      </div>

      {/* 스트레스 패턴 */}
      <Section
        title="스트레스 패턴"
        content={result.stressPattern}
        emoji="⚡"
        colorClass="bg-orange-900/20 border border-orange-500/20"
      />

      {/* 관계 패턴 */}
      <Section
        title="관계 패턴"
        content={result.relationshipPattern}
        emoji="💞"
        colorClass="bg-rose-900/20 border border-rose-500/20"
      />

      {/* 일하는 방식 */}
      <Section
        title="일하는 방식"
        content={result.workStyle}
        emoji="💼"
        colorClass="bg-blue-900/20 border border-blue-500/20"
      />

      {/* 성장 방향 */}
      <Section
        title="성장 방향"
        content={result.growthDirection}
        emoji="🌱"
        colorClass="bg-emerald-900/20 border border-emerald-500/20"
      />

      {/* 기본 요약 (DB 템플릿) */}
      <div className="rounded-2xl bg-white/5 p-5 text-center">
        <p className="text-sm italic leading-relaxed text-slate-400">
          "{result.templateSummary}"
        </p>
      </div>
    </div>
  );
};
