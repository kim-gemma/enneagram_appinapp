// ============================================================
// SelfMapHomePage.tsx — 진단 홈 (6개 카드 목록)
// ============================================================
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchTestList } from '../api/selfMapApi';
import { TestCard } from '../components/TestCard';
import { useSelfMapStore } from '../store/selfMapStore';
import type { TestCategory } from '../types/selfMap.types';

// 임시 userId (실제로는 AuthContext / useAuth hook에서 주입)
const MOCK_USER_ID = 1;

const SelfMapHomePage: React.FC = () => {
  const navigate = useNavigate();
  const { completedTestCodes } = useSelfMapStore();
  const [tests, setTests] = useState<TestCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTestList(MOCK_USER_ID)
      .then(setTests)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const completedCount = completedTestCodes.length;
  const canReport = completedCount >= 2;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* 헤더 섹션 */}
      <div className="relative overflow-hidden px-4 py-16 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-700/20 via-transparent to-transparent" />
        <div className="relative z-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-purple-400">
            App-in-App · Self Diagnosis Platform
          </p>
          <h1 className="mb-4 text-4xl font-black text-white md:text-5xl">
            🗺️ Self Map
          </h1>
          <p className="mx-auto max-w-xl text-lg text-slate-300">
            나를 해석하는 6가지 지도
            <br />
            <span className="text-purple-300">심리 진단 데이터로 만드는 나만의 RPG 캐릭터</span>
          </p>
        </div>
      </div>

      {/* 진행 현황 배너 */}
      {completedCount > 0 && (
        <div className="mx-auto mb-8 max-w-5xl px-4">
          <div className="flex items-center justify-between rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="font-bold text-white">
                  {completedCount}개 진단 완료
                </p>
                <p className="text-sm text-slate-400">
                  {canReport
                    ? '종합 리포트를 생성할 수 있습니다!'
                    : '2개 이상 완료하면 종합 리포트 생성 가능'}
                </p>
              </div>
            </div>
            {canReport && (
              <button
                onClick={() => navigate('/self-map/reports/create')}
                className="rounded-xl bg-purple-600 px-5 py-2 font-bold text-white transition hover:bg-purple-500"
              >
                종합 리포트 생성 →
              </button>
            )}
          </div>
        </div>
      )}

      {/* 진단 카드 그리드 */}
      <div className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="mb-6 text-lg font-semibold text-slate-400">진단 목록</h2>
        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-52 animate-pulse rounded-2xl bg-white/10" />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => (
              <TestCard
                key={test.testCode}
                test={{
                  ...test,
                  isCompleted: completedTestCodes.includes(test.testCode),
                }}
                onClick={() =>
                  navigate(`/self-map/${test.testCode.toLowerCase()}/intro`)
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SelfMapHomePage;
