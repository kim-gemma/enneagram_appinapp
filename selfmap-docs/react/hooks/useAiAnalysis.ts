// ============================================================
// useAiAnalysis.ts — AI 해설 요청 + 폴링 (AI 응답이 느릴 때 대응)
// ============================================================
import { useState, useCallback } from 'react';
import { requestAiAnalysis } from '../api/selfMapApi';
import type { AiAnalysisResult } from '../types/selfMap.types';

type AnalysisTarget = 'result' | 'report';

export const useAiAnalysis = () => {
  const [analysis, setAnalysis] = useState<AiAnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);

  /**
   * AI 해설 요청
   * @param type 'result' | 'report'
   * @param id resultId 또는 reportId
   */
  const requestAnalysis = useCallback(
    async (type: AnalysisTarget, id: number) => {
      setIsLoading(true);
      setError(null);
      setAnalysis(null);
      try {
        // Spring Boot가 OpenAI 호출 → JSON 응답 반환
        // 응답이 느릴 경우 30초 타임아웃 대응
        const result = await requestAiAnalysis(type, id);
        setAnalysis(result);
      } catch (e: any) {
        setError(e || 'AI 분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  /**
   * 스트리밍 방식 AI 해설 (SSE 또는 chunked response 활용 시)
   * Spring Boot에서 text/event-stream 응답을 줄 경우 사용
   */
  const requestAnalysisStreaming = useCallback(
    async (type: AnalysisTarget, id: number) => {
      setIsLoading(true);
      setIsStreaming(true);
      setError(null);

      const token = localStorage.getItem('accessToken');
      const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:8080';
      const endpoint =
        type === 'result'
          ? `${baseUrl}/api/self-map/results/${id}/ai-analysis/stream`
          : `${baseUrl}/api/self-map/reports/${id}/ai-analysis/stream`;

      const eventSource = new EventSource(`${endpoint}?token=${token}`);
      let buffer = '';

      eventSource.onmessage = (event) => {
        buffer += event.data;
        try {
          const parsed: AiAnalysisResult = JSON.parse(buffer);
          setAnalysis(parsed);
          buffer = '';
        } catch {
          // JSON 아직 완성 안됨 → 계속 쌓기
        }
      };

      eventSource.onerror = () => {
        eventSource.close();
        setIsLoading(false);
        setIsStreaming(false);
        if (!analysis) setError('스트리밍 연결 오류가 발생했습니다.');
      };

      eventSource.addEventListener('done', () => {
        eventSource.close();
        setIsLoading(false);
        setIsStreaming(false);
      });
    },
    [analysis]
  );

  return {
    analysis,
    isLoading,
    isStreaming,
    error,
    requestAnalysis,
    requestAnalysisStreaming,
  };
};
