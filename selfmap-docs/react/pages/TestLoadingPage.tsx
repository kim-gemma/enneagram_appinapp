// ============================================================
// TestLoadingPage.tsx — 결과 계산 중 로딩 + 자동 이동
// ============================================================
import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const LOADING_MESSAGES = [
  '답변 패턴을 분석하고 있습니다...',
  '성격 지표를 계산하고 있습니다...',
  '당신의 유형을 찾는 중입니다...',
  'RPG 캐릭터를 생성하고 있습니다...',
  '결과를 저장하고 있습니다...',
];

const TestLoadingPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resultId = searchParams.get('resultId');
  const [messageIndex, setMessageIndex] = useState(0);

  // 로딩 메시지 순환
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) =>
        prev < LOADING_MESSAGES.length - 1 ? prev + 1 : prev
      );
    }, 800);
    return () => clearInterval(interval);
  }, []);

  // resultId가 생기면 결과 페이지로 이동
  useEffect(() => {
    if (resultId) {
      const timer = setTimeout(() => {
        navigate(`/self-map/results/${resultId}`, { replace: true });
      }, LOADING_MESSAGES.length * 800 + 500);
      return () => clearTimeout(timer);
    }
  }, [resultId, navigate]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900/30 to-slate-900">
      {/* 회전 애니메이션 */}
      <div className="mb-10 relative">
        <div className="text-8xl animate-spin" style={{ animationDuration: '3s' }}>
          🔮
        </div>
        <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-2xl animate-pulse" />
      </div>

      {/* 메시지 */}
      <div className="mb-6 text-center">
        <h2 className="mb-3 text-2xl font-bold text-white">분석 중...</h2>
        <p
          key={messageIndex}
          className="animate-fadeIn text-slate-400 transition-all"
        >
          {LOADING_MESSAGES[messageIndex]}
        </p>
      </div>

      {/* 도트 로딩 */}
      <div className="flex gap-2">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-2 w-2 rounded-full bg-purple-500 animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>

      {/* 진행 단계 미리보기 */}
      <div className="mt-12 flex gap-3">
        {LOADING_MESSAGES.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 w-8 rounded-full transition-all duration-500 ${
              i <= messageIndex ? 'bg-purple-500' : 'bg-white/10'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestLoadingPage;
