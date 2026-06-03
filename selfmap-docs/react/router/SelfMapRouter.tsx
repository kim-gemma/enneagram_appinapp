// ============================================================
// SelfMapRouter.tsx — 앱인앱 내부 라우팅
// ============================================================
// 사용 방법: 기존 메인 앱 라우터에서 아래와 같이 중첩
//
// <Route path="/self-map/*" element={<SelfMapRouter />} />
// <Route path="/enneagram/*" element={<Navigate to="/self-map/enneagram" replace />} />
// ============================================================
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// ── Lazy Loading (코드 스플리팅)
const SelfMapHomePage     = lazy(() => import('../pages/SelfMapHomePage'));
const TestIntroPage       = lazy(() => import('../pages/TestIntroPage'));
const TestQuestionPage    = lazy(() => import('../pages/TestQuestionPage'));
const TestLoadingPage     = lazy(() => import('../pages/TestLoadingPage'));
const TestResultPage      = lazy(() => import('../pages/TestResultPage'));
const AiAnalysisPage      = lazy(() => import('../pages/AiAnalysisPage'));
const IntegratedReportPage = lazy(() => import('../pages/IntegratedReportPage'));

// ── 공통 로딩 스피너
const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-900">
    <div className="text-center">
      <div className="mb-4 text-5xl animate-spin">🌀</div>
      <p className="text-slate-400">페이지 로딩 중...</p>
    </div>
  </div>
);

const SelfMapRouter: React.FC = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* 진단 홈 */}
        <Route index element={<SelfMapHomePage />} />

        {/* 진단 소개 */}
        {/* :testCode = enneagram | big_five | attachment | eq | via_strength | career */}
        <Route path=":testCode/intro" element={<TestIntroPage />} />

        {/* 질문 진행 */}
        <Route path=":testCode/questions" element={<TestQuestionPage />} />

        {/* 결과 로딩 */}
        <Route path="loading" element={<TestLoadingPage />} />

        {/* 개별 결과 */}
        <Route path="results/:resultId" element={<TestResultPage />} />

        {/* AI 해설 (개별 결과) */}
        <Route path="results/:resultId/ai" element={<AiAnalysisPage />} />

        {/* 종합 리포트 생성 */}
        <Route path="reports/create" element={<IntegratedReportPage />} />

        {/* 종합 리포트 조회 */}
        <Route path="reports/:reportId" element={<IntegratedReportPage />} />

        {/* AI 해설 (종합 리포트) */}
        <Route path="reports/:reportId/ai" element={<AiAnalysisPage />} />

        {/* 에니어그램 단독 경로 리다이렉트 */}
        <Route path="enneagram" element={<Navigate to="/self-map/enneagram/intro" replace />} />

        {/* 404 처리 */}
        <Route path="*" element={<Navigate to="/self-map" replace />} />
      </Routes>
    </Suspense>
  );
};

export default SelfMapRouter;

// ============================================================
// 기존 메인 App.tsx 연동 예시
// ============================================================
/*
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import SelfMapRouter from './apps/selfMap/router/SelfMapRouter';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 기존 서비스 라우팅 *\/}
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Self Map 앱인앱 *\/}
        <Route path="/self-map/*" element={<SelfMapRouter />} />

        {/* 에니어그램 단독 진입점 *\/}
        <Route path="/enneagram" element={<Navigate to="/self-map/enneagram/intro" replace />} />
        <Route path="/enneagram/*" element={<Navigate to="/self-map/enneagram/intro" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
*/
