// ============================================================
// IntegratedReportPage.tsx — 종합 리포트 화면
// ============================================================
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createIntegratedReport, fetchIntegratedReport } from '../api/selfMapApi';
import { useSelfMapStore } from '../store/selfMapStore';
import { TEST_META } from '../constants/testCodes';
import type { IntegratedReport } from '../types/selfMap.types';

const MOCK_USER_ID = 1;

const IntegratedReportPage: React.FC = () => {
  const { reportId } = useParams<{ reportId?: string }>();
  const navigate = useNavigate();
  const { completedTestCodes } = useSelfMapStore();
  const [report, setReport] = useState<IntegratedReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);

  // 기존 리포트 조회
  useEffect(() => {
    if (!reportId) return;
    setLoading(true);
    fetchIntegratedReport(Number(reportId))
      .then(setReport)
      .finally(() => setLoading(false));
  }, [reportId]);

  // 신규 리포트 생성
  const handleCreate = async () => {
    setCreating(true);
    try {
      const { reportId: newId } = await createIntegratedReport(MOCK_USER_ID);
      const newReport = await fetchIntegratedReport(newId);
      setReport(newReport);
      navigate(`/self-map/reports/${newId}`, { replace: true });
    } finally {
      setCreating(false);
    }
  };

  // 리포트 없는 경우 (생성 화면)
  if (!report && !loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 px-4">
        <div className="w-full max-w-lg text-center">
          <div className="mb-6 text-7xl">📊</div>
          <h1 className="mb-4 text-3xl font-black text-white">종합 리포트</h1>
          <p className="mb-8 text-slate-400">
            완료한 {completedTestCodes.length}개의 진단을 종합해
            <br />
            당신만의 심리 프로필을 생성합니다
          </p>

          {/* 완료 진단 목록 */}
          <div className="mb-8 space-y-2">
            {completedTestCodes.map((code) => {
              const meta = TEST_META[code];
              return (
                <div key={code} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3">
                  <span>{meta?.iconEmoji}</span>
                  <span className="text-white">{meta?.testName}</span>
                  <span className="ml-auto text-green-400">✓</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={handleCreate}
            disabled={creating || completedTestCodes.length < 2}
            className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 py-4 text-lg font-bold text-white hover:opacity-90 disabled:opacity-40"
          >
            {creating ? '생성 중...' : '🚀 종합 리포트 생성하기'}
          </button>
          {completedTestCodes.length < 2 && (
            <p className="mt-3 text-sm text-slate-500">
              최소 2개 이상의 진단을 완료해야 합니다
            </p>
          )}
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900">
        <div className="text-5xl animate-spin">📊</div>
      </div>
    );
  }

  if (!report) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/10 to-slate-900 pb-20">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-purple-900/50 to-indigo-900/50 px-4 py-12 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-purple-400">
          통합 심리 프로필
        </p>
        <h1 className="mb-4 text-3xl font-black text-white">나의 Self Map</h1>
        <p className="text-slate-400">{report.completedTests.length}개 진단 기반 종합 분석</p>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-8 space-y-6">
        {/* 종합 요약 */}
        <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
          <h2 className="mb-3 font-bold text-white">📝 전체 요약</h2>
          <p className="leading-relaxed text-slate-300">{report.reportSummary}</p>
        </div>

        {/* 공통 특성 */}
        <div className="rounded-2xl bg-white/5 p-6">
          <h2 className="mb-3 font-bold text-white">🔁 반복되는 핵심 성향</h2>
          <div className="flex flex-wrap gap-2">
            {report.commonTraits.map((t, i) => (
              <span key={i} className="rounded-full bg-purple-500/20 px-3 py-1 text-sm text-purple-300">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* 관계 & 커리어 인사이트 */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-rose-900/20 p-5 border border-rose-500/20">
            <h3 className="mb-2 font-bold text-rose-300">💞 관계 인사이트</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{report.relationshipInsight}</p>
          </div>
          <div className="rounded-2xl bg-blue-900/20 p-5 border border-blue-500/20">
            <h3 className="mb-2 font-bold text-blue-300">🚀 커리어 인사이트</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{report.careerInsight}</p>
          </div>
        </div>

        {/* 성장 로드맵 */}
        <div className="rounded-2xl bg-emerald-900/20 p-5 border border-emerald-500/20">
          <h3 className="mb-2 font-bold text-emerald-300">🌱 성장 로드맵</h3>
          <p className="text-slate-300 leading-relaxed">{report.growthRoadmap}</p>
        </div>

        {/* AI 분석 버튼 */}
        <button
          onClick={() => navigate(`/self-map/reports/${report.reportId}/ai`)}
          className="w-full rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 py-4 text-lg font-bold text-white hover:opacity-90"
        >
          🤖 AI 종합 분석 보기
        </button>
      </div>
    </div>
  );
};

export default IntegratedReportPage;
