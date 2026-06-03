// ============================================================
// AiAnalysisPage.tsx — AI 개인화 해설 화면
// ============================================================
import React, { useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useAiAnalysis } from '../hooks/useAiAnalysis';
import { AiAnalysisBox } from '../components/AiAnalysisBox';

const AiAnalysisPage: React.FC = () => {
  const { resultId, reportId } = useParams<{ resultId?: string; reportId?: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { analysis, isLoading, error, requestAnalysis } = useAiAnalysis();

  const type = reportId ? 'report' : 'result';
  const id = Number(reportId || resultId);

  useEffect(() => {
    if (id) requestAnalysis(type, id);
  }, [id, type]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900/20 to-slate-900 pb-20">
      {/* 헤더 */}
      <div className="sticky top-0 z-10 bg-slate-900/90 px-4 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-slate-400 hover:text-white">
            ←
          </button>
          <h1 className="text-lg font-bold text-white">🤖 AI 개인화 분석</h1>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8">
        {/* 로딩 상태 */}
        {isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-6 text-6xl animate-pulse">🧠</div>
            <h2 className="mb-2 text-xl font-bold text-white">AI가 분석 중입니다</h2>
            <p className="text-slate-400">당신의 응답 패턴을 깊게 해석하고 있어요.</p>
            <p className="mt-2 text-sm text-slate-500">약 15~30초 소요됩니다</p>
            <div className="mt-8 flex gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-2 w-2 rounded-full bg-purple-500 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}

        {/* 에러 상태 */}
        {error && !isLoading && (
          <div className="rounded-2xl bg-red-500/20 p-6 text-center">
            <p className="text-red-300">{error}</p>
            <button
              onClick={() => requestAnalysis(type, id)}
              className="mt-4 rounded-xl bg-red-600 px-6 py-2 text-white hover:bg-red-500"
            >
              다시 시도
            </button>
          </div>
        )}

        {/* AI 분석 결과 */}
        {analysis && !isLoading && (
          <>
            {/* 전체 요약 */}
            <div className="mb-6 rounded-2xl bg-gradient-to-br from-purple-900/40 to-indigo-900/40 p-6 backdrop-blur-sm border border-purple-500/30">
              <div className="mb-3 flex items-center gap-2">
                <span className="text-2xl">💡</span>
                <h2 className="font-bold text-white">AI 종합 해석</h2>
              </div>
              <p className="leading-relaxed text-slate-300">{analysis.summary}</p>
            </div>

            {/* 강점 & 주의점 */}
            <div className="mb-4 grid grid-cols-2 gap-4">
              <AiAnalysisBox
                title="✨ 핵심 강점"
                items={analysis.strengths}
                colorClass="from-emerald-900/40 to-teal-900/40 border-emerald-500/30"
              />
              <AiAnalysisBox
                title="⚠️ 주의할 점"
                items={analysis.cautions}
                colorClass="from-amber-900/40 to-orange-900/40 border-amber-500/30"
              />
            </div>

            {/* 관계 패턴 */}
            <div className="mb-4 rounded-2xl bg-white/5 p-5 border border-white/10">
              <h3 className="mb-2 font-bold text-rose-300">💞 관계 패턴</h3>
              <p className="text-slate-300 leading-relaxed">{analysis.relationshipPattern}</p>
            </div>

            {/* 일하는 방식 */}
            <div className="mb-4 rounded-2xl bg-white/5 p-5 border border-white/10">
              <h3 className="mb-2 font-bold text-blue-300">💼 일하는 방식</h3>
              <p className="text-slate-300 leading-relaxed">{analysis.workStyle}</p>
            </div>

            {/* 성장 방향 */}
            <div className="mb-8 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 p-5 border border-indigo-500/30">
              <h3 className="mb-2 font-bold text-indigo-300">🌱 성장 방향</h3>
              <p className="text-slate-300 leading-relaxed">{analysis.growthGuide}</p>
            </div>

            {/* 저장 & 공유 버튼 */}
            <div className="flex gap-3">
              <button className="flex-1 rounded-xl bg-purple-600 py-3 font-bold text-white hover:bg-purple-500">
                결과 저장
              </button>
              <button className="rounded-xl bg-white/10 px-5 py-3 text-white hover:bg-white/20">
                공유
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AiAnalysisPage;
