// ============================================================
// selfMapApi.ts — Axios 기반 API 호출 함수 모음
// ============================================================
import axios from 'axios';
import type {
  TestCategory,
  TestQuestion,
  TestSession,
  AnswerSubmit,
  TestResult,
  AiAnalysisResult,
  IntegratedReport,
} from '../types/selfMap.types';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: `${BASE_URL}/api/self-map`,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // 기존 서비스 세션 쿠키 전달
});

// ── 인터셉터: Authorization 헤더 자동 주입 (기존 서비스 토큰 재사용)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401) {
      window.location.href = '/login';
    }
    return Promise.reject(err.response?.data?.message || '서버 오류가 발생했습니다.');
  }
);

// ─────────────────────────────────────────────────────────────
// 진단 목록
// ─────────────────────────────────────────────────────────────
export const fetchTestList = (userId?: number): Promise<TestCategory[]> =>
  api.get('/tests', { params: { userId } });

// ─────────────────────────────────────────────────────────────
// 질문 목록
// ─────────────────────────────────────────────────────────────
export const fetchQuestions = (testCode: string): Promise<TestQuestion[]> =>
  api.get(`/tests/${testCode}/questions`);

// ─────────────────────────────────────────────────────────────
// 세션 생성
// ─────────────────────────────────────────────────────────────
export const createSession = (testCode: string, userId: number): Promise<TestSession> =>
  api.post(`/tests/${testCode}/sessions`, { userId });

// ─────────────────────────────────────────────────────────────
// 답변 일괄 제출
// ─────────────────────────────────────────────────────────────
export const submitAnswers = (
  sessionId: number,
  answers: AnswerSubmit[]
): Promise<{ submitted: number }> =>
  api.post(`/sessions/${sessionId}/answers`, { answers });

// ─────────────────────────────────────────────────────────────
// 점수 계산 & 결과 생성 요청
// ─────────────────────────────────────────────────────────────
export const calculateResult = (sessionId: number): Promise<{ resultId: number }> =>
  api.post(`/sessions/${sessionId}/result`);

// ─────────────────────────────────────────────────────────────
// 개별 결과 조회
// ─────────────────────────────────────────────────────────────
export const fetchResult = (resultId: number): Promise<TestResult> =>
  api.get(`/results/${resultId}`);

// ─────────────────────────────────────────────────────────────
// 사용자 결과 목록 조회
// ─────────────────────────────────────────────────────────────
export const fetchUserResults = (userId: number): Promise<TestResult[]> =>
  api.get(`/users/${userId}/results`);

// ─────────────────────────────────────────────────────────────
// 종합 리포트 생성
// ─────────────────────────────────────────────────────────────
export const createIntegratedReport = (userId: number): Promise<{ reportId: number }> =>
  api.post(`/users/${userId}/integrated-report`);

// ─────────────────────────────────────────────────────────────
// 종합 리포트 조회
// ─────────────────────────────────────────────────────────────
export const fetchIntegratedReport = (reportId: number): Promise<IntegratedReport> =>
  api.get(`/reports/${reportId}`);

// ─────────────────────────────────────────────────────────────
// AI 해설 요청 (개별 결과 또는 종합 리포트)
// ─────────────────────────────────────────────────────────────
export const requestAiAnalysis = (
  type: 'result' | 'report',
  id: number
): Promise<AiAnalysisResult> => {
  if (type === 'result') return api.post(`/results/${id}/ai-analysis`);
  return api.post(`/reports/${id}/ai-analysis`);
};

// ─────────────────────────────────────────────────────────────
// 에니어그램 전용 API (단독 경로)
// ─────────────────────────────────────────────────────────────
const enneagramApi = axios.create({
  baseURL: `${BASE_URL}/api/enneagram`,
  timeout: 30000,
  withCredentials: true,
});

enneagramApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchEnneagramQuestions = (): Promise<TestQuestion[]> =>
  enneagramApi.get('/questions');
