// ============================================================
// AiAnalysisBox.tsx — AI 분석 항목 박스
// ============================================================
import React from 'react';

interface AiAnalysisBoxProps {
  title: string;
  items: string[];
  colorClass: string;
}

export const AiAnalysisBox: React.FC<AiAnalysisBoxProps> = ({
  title,
  items,
  colorClass,
}) => {
  return (
    <div className={`rounded-2xl bg-gradient-to-br p-4 backdrop-blur-sm border ${colorClass}`}>
      <h3 className="mb-3 text-sm font-bold text-white">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
            <span className="mt-0.5 flex-shrink-0 text-xs">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
