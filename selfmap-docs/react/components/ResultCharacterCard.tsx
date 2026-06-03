// ============================================================
// ResultCharacterCard.tsx — RPG 캐릭터 결과 카드
// ============================================================
import React from 'react';
import type { TestResult } from '../types/selfMap.types';

interface Props {
  result: TestResult;
}

export const ResultCharacterCard: React.FC<Props> = ({ result }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900/40 to-indigo-900/40">
      {/* 배경 별빛 효과 */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white/30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 px-4 py-12 text-center">
        {/* 캐릭터 이모지 */}
        <div className="mb-4 text-7xl drop-shadow-[0_0_30px_rgba(168,85,247,0.8)]">
          {result.characterEmoji}
        </div>

        {/* 직업명 (RPG 클래스) */}
        <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-purple-400">
          {result.testName} 결과
        </p>
        <div className="mx-auto mb-2 max-w-fit rounded-full bg-purple-600/30 px-4 py-1 text-sm font-bold text-purple-300 ring-1 ring-purple-500/50">
          ✦ {result.characterClass} ✦
        </div>

        {/* 캐릭터명 */}
        <h1 className="mb-4 text-3xl font-black text-white md:text-4xl">
          {result.characterName}
        </h1>

        {/* 메인 유형 */}
        <div className="mx-auto mb-4 max-w-fit rounded-2xl bg-white/10 px-6 py-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            메인 유형
          </p>
          <p className="text-xl font-bold text-white">{result.mainType}</p>
        </div>

        {/* 보조 유형 */}
        {result.subTypes.length > 0 && (
          <div className="mb-6 flex justify-center gap-2">
            {result.subTypes.map((sub, i) => (
              <span
                key={i}
                className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-400 ring-1 ring-white/10"
              >
                보조 {i + 1}: {sub}
              </span>
            ))}
          </div>
        )}

        {/* 핵심 욕구 & 두려움 */}
        <div className="mx-auto mb-6 grid max-w-sm grid-cols-2 gap-3">
          <div className="rounded-xl bg-amber-500/10 p-3 ring-1 ring-amber-500/20">
            <p className="mb-1 text-xs font-semibold text-amber-400">핵심 욕구</p>
            <p className="text-sm font-bold text-white">{result.coreDesire}</p>
          </div>
          <div className="rounded-xl bg-red-500/10 p-3 ring-1 ring-red-500/20">
            <p className="mb-1 text-xs font-semibold text-red-400">핵심 두려움</p>
            <p className="text-sm font-bold text-white">{result.coreFear}</p>
          </div>
        </div>

        {/* 강점 태그 */}
        <div className="flex flex-wrap justify-center gap-2">
          {result.strengths.map((s, i) => (
            <span
              key={i}
              className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 ring-1 ring-emerald-500/30"
            >
              ✓ {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
