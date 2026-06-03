// ============================================================
// TestResultPage.tsx — 개별 진단 결과 화면
// ============================================================
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchResult } from '../api/selfMapApi';
import { useSelfMapStore } from '../store/selfMapStore';
import { ResultCharacterCard } from '../components/ResultCharacterCard';
import { StatRadarChart } from '../components/StatRadarChart';
import { ResultSummary } from '../components/ResultSummary';
import type { TestResult } from '../types/selfMap.types';

const TestResultPage: React.FC = () => {
  const { resultId } = useParams<{ resultId: string }>();
  const navigate = useNavigate();
  const { resultCache, cacheResult } = useSelfMapStore();
  const [result, setResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!resultId) return;
    const id = Number(resultId);
    if (resultCache[id]) {
      setResult(resultCache[id]);
      setLoading(false);
      return;
    }
    fetchResult(id)
      .then((r) => {
        setResult(r);
        cacheResult(r);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [resultId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="mb-4 text-5xl animate-spin">⚙️</div>
          <p className="text-slate-400">결과를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <p className="text-slate-400">결과를 찾을 수 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 pb-20">
      {/* RPG 캐릭터 카드 (최상단 핵심) */}
      <ResultCharacterCard result={result} />

      {/* 능력치 레이더 차트 */}
      <div className="mx-auto max-w-2xl px-4 py-8">
        <h2 className="mb-4 text-xl font-bold text-white">📊 능력치 분석</h2>
        <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm">
          <StatRadarChart stats={result.statAbilities} />
        </div>
      </div>

      {/* 상세 해설 (강점/약점/패턴) */}
      <div className="mx-auto max-w-2xl px-4">
        <ResultSummary result={result} />
      </div>

      {/* 하단 액션 버튼 */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/90 px-4 py-4 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl gap-3">
          <button
            onClick={() => navigate(`/self-map/results/${resultId}/ai`)}
            className="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3 font-bold text-white hover:from-purple-500"
          >
            🤖 AI가 더 깊게 분석하기
          </button>
          <button
            onClick={() => navigate('/self-map')}
            className="rounded-xl bg-white/10 px-4 py-3 font-semibold text-white hover:bg-white/20"
          >
            홈
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestResultPage;
