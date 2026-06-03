// ============================================================
// TestIntroPage.tsx — 진단 소개 화면
// ============================================================
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { TEST_META } from '../constants/testCodes';
import { useTestSession } from '../hooks/useTestSession';

const MOCK_USER_ID = 1; // 실제 앱에서는 useAuth() 로 교체

const TestIntroPage: React.FC = () => {
  const { testCode } = useParams<{ testCode: string }>();
  const navigate = useNavigate();
  const { initSession, isLoading } = useTestSession();

  const code = testCode?.toUpperCase() as string;
  const meta = TEST_META[code];

  if (!meta) {
    navigate('/self-map');
    return null;
  }

  const handleStart = () => {
    initSession(meta.testCode, MOCK_USER_ID);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* 뒤로가기 */}
      <div className="px-4 py-4">
        <button
          onClick={() => navigate('/self-map')}
          className="text-slate-400 hover:text-white"
        >
          ← 돌아가기
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg text-center">
          {/* 아이콘 */}
          <div className="mb-6 text-7xl">{meta.iconEmoji}</div>

          {/* 제목 */}
          <h1 className="mb-3 text-3xl font-black text-white">{meta.testName}</h1>
          <p className="mb-8 text-lg leading-relaxed text-slate-400">{meta.description}</p>

          {/* 정보 카드 */}
          <div className="mb-8 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-2xl font-bold text-white">{meta.questionCount}</p>
              <p className="mt-1 text-xs text-slate-400">질문 수</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-2xl font-bold text-white">~{meta.estimatedMinutes}분</p>
              <p className="mt-1 text-xs text-slate-400">예상 시간</p>
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              <p className="text-2xl font-bold text-white">무료</p>
              <p className="mt-1 text-xs text-slate-400">이용 요금</p>
            </div>
          </div>

          {/* 진행 안내 */}
          <div className="mb-8 rounded-2xl bg-white/5 p-5 text-left">
            <h3 className="mb-3 font-bold text-white">💡 진행 안내</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>• 직관적으로 느껴지는 답변을 선택하세요</li>
              <li>• 너무 오래 생각하지 말고 첫 번째 느낌을 믿으세요</li>
              <li>• 중간에 나가면 처음부터 다시 시작해야 합니다</li>
              <li>• 솔직하게 답할수록 정확한 결과가 나옵니다</li>
            </ul>
          </div>

          {/* 시작 버튼 */}
          <button
            onClick={handleStart}
            disabled={isLoading}
            className={`
              w-full rounded-2xl py-4 text-xl font-bold text-white transition-all
              bg-gradient-to-r ${meta.colorTheme}
              hover:opacity-90 hover:shadow-xl active:scale-95
              disabled:opacity-50
            `}
          >
            {isLoading ? '세션 생성 중...' : `${meta.iconEmoji} 진단 시작하기`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestIntroPage;
