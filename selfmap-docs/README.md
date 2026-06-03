# Self Map: 나를 해석하는 6가지 지도
> 다중 심리 진단 기반 RPG 캐릭터 결과 제공 + AI 개인화 해설 플랫폼

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-6DB33F?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://typescriptlang.org)
[![MySQL](https://img.shields.io/badge/MySQL-8.x-4479A1?logo=mysql)](https://mysql.com)

---

## 프로젝트 소개

Self Map은 기존 메인 서비스 안에 **앱인앱(App-in-App)** 형태로 탑재되는 **다중 심리 진단 플랫폼**입니다.

단순히 "당신은 5번입니다"로 끝나지 않습니다.
사용자의 응답 데이터를 기반으로 점수를 계산하고, **RPG 캐릭터 카드**로 결과를 시각화하며, **AI가 개인화 해설**까지 제공합니다.

```
진단 선택 → 질문 응답 → 점수 계산 → RPG 캐릭터 결과 → AI 개인화 해설 → 종합 리포트
```

---

## 핵심 기능

| 기능 | 설명 |
|------|------|
| 🎮 **RPG 캐릭터 결과** | "지식의 마법사", "전설의 전사" 등 유형별 캐릭터 생성 |
| 📊 **6가지 심리 진단** | 에니어그램, 빅파이브, 애착유형, EQ, VIA 강점, 커리어 |
| 🤖 **AI 개인화 해설** | GPT-4o 기반 개인 맞춤 분석 (관계/일/성장 방향) |
| 🗺️ **종합 리포트** | 여러 진단 결과를 교차 분석한 통합 심리 프로필 |
| 🔌 **앱인앱 구조** | 기존 서비스 Header/Auth 유지, `/self-map` 경로 진입 |
| ⚡ **확장 가능한 구조** | 새 진단 추가 시 Strategy 구현체만 추가 |

---

## 기술 스택

### Frontend
| 기술 | 용도 |
|------|------|
| React 18 + TypeScript | 앱인앱 UI 전체 |
| React Router 6 | 중첩 라우팅 (`/self-map/*`) |
| Zustand | 전역 상태 (세션, 완료 목록) |
| Recharts | 능력치 레이더 차트 |
| Tailwind CSS | 반응형 스타일링 |
| Axios | API 통신 |

### Backend
| 기술 | 용도 |
|------|------|
| Spring Boot 3.x | REST API 핵심 서버 |
| Spring Data JPA | ORM (MySQL 연동) |
| Strategy Pattern | 진단별 점수 계산 분리 |
| OpenAI API | GPT-4o 개인화 해설 |
| MySQL 8.x | 관계형 데이터 저장 |

### 선택 구성 (BFF)
| 기술 | 용도 |
|------|------|
| Node.js + Express | AI API Key 완전 보호, 여러 API 조합 |

---

## 서비스 흐름

```
1. 사용자가 /self-map 진입
2. 6개 진단 카드 중 원하는 진단 선택
3. 진단 소개 화면 → 시작 버튼 클릭
   → POST /sessions (세션 생성)
4. 질문 진행 (18문항, 자동 이동)
5. 마지막 문항에서 "결과 보기" 클릭
   → POST /sessions/{id}/answers (일괄 저장)
   → POST /sessions/{id}/result (점수 계산)
6. 로딩 화면 → 결과 화면
   → GET /results/{id} (RPG 캐릭터 카드)
7. "AI 깊게 분석하기" 버튼 클릭
   → POST /results/{id}/ai-analysis (OpenAI 호출)
8. 2개 이상 완료 시 → 종합 리포트 생성 가능
   → POST /users/{id}/integrated-report
   → GET /reports/{id}
```

---

## 아키텍처

```
React SPA (/self-map/*)
  │
  ├── SelfMapRouter (앱인앱 내부 라우팅)
  ├── Zustand Store (전역 세션/답변 상태)
  └── selfMapApi.ts (Axios, Auth 헤더 자동 주입)
          │
          ▼ HTTP
Spring Boot :8080
  │
  ├── SelfMapTestController (REST API)
  ├── ScoringStrategyFactory
  │    ├── EnneagramScoringStrategy
  │    ├── BigFiveScoringStrategy
  │    ├── AttachmentScoringStrategy
  │    ├── EqScoringStrategy
  │    ├── ViaStrengthScoringStrategy
  │    └── CareerScoringStrategy
  │
  ├── AiAnalysisService ──── OpenAI API
  └── JPA Repositories ──── MySQL 8.x
```

---

## ERD 요약

```
users ─────────── test_sessions ──────────── test_answers
                       │                          │
test_categories ── test_questions ── test_question_options
                       │
              test_sessions ─────── test_results ─── test_result_dimensions
                                         │
                                  ai_analysis_logs
                                  integrated_reports
```

**10개 핵심 테이블:**
- `users` — 사용자
- `test_categories` — 6개 진단 정의
- `test_questions` — 66개 질문 (dimension_code, weight, reverse_scored)
- `test_question_options` — 질문별 선택지
- `test_sessions` — 진단 세션
- `test_answers` — 사용자 응답
- `test_results` — 계산된 결과 (RPG 캐릭터 정보 포함)
- `test_result_dimensions` — 차원별 점수 (0~100)
- `integrated_reports` — 종합 리포트
- `ai_analysis_logs` — AI 해설 로그 및 토큰 추적

---

## API 명세 요약

| Method | Path | 설명 |
|--------|------|------|
| GET | `/api/self-map/tests` | 진단 목록 조회 |
| GET | `/api/self-map/tests/{code}/questions` | 질문 목록 |
| POST | `/api/self-map/tests/{code}/sessions` | 세션 생성 |
| POST | `/api/self-map/sessions/{id}/answers` | 답변 일괄 제출 |
| POST | `/api/self-map/sessions/{id}/result` | 점수 계산 |
| GET | `/api/self-map/results/{id}` | 결과 조회 |
| POST | `/api/self-map/results/{id}/ai-analysis` | AI 해설 요청 |
| POST | `/api/self-map/users/{id}/integrated-report` | 종합 리포트 생성 |
| GET | `/api/self-map/reports/{id}` | 리포트 조회 |
| GET | `/api/enneagram/questions` | 에니어그램 단독 API |

---

## 점수 계산 구조 (Strategy Pattern)

```
POST /sessions/{id}/result
  → TestResultService.calculateAndSave()
    → ScoringStrategyFactory.getStrategy("ENNEAGRAM")
      → EnneagramScoringStrategy.calculate(questions, answers)
        1. aggregateDimensionScores() — 역채점 + 가중치 적용
        2. 내림차순 정렬 → mainTypeCode 선정
        3. 동점 처리 (낮은 번호 유형 우선)
        4. 0~100 정규화
        5. 능력치 7가지 계산 (유형별 매핑 테이블)
        6. 캐릭터 이름 생성
      → ScoringResult 반환
    → TestResult 엔티티 저장
    → TestResultDimension 차원별 저장
    → TestSession 완료 처리
```

**새 진단 추가 시:** `ScoringStrategy` 구현 + `@Component` 추가만으로 자동 등록

---

## AI 해석 구조

```
POST /results/{id}/ai-analysis
  → AiAnalysisService.analyzeResult()
    1. TestResult + Dimensions 조회
    2. 프롬프트 생성 (유형, 차원점수, 욕구/두려움)
    3. OpenAI gpt-4o 호출 (response_format: json_object)
    4. JSON 파싱 → AiAnalysisResponse DTO
    5. AiAnalysisLog 저장 (토큰 추적)
    6. TestResult.hasAiAnalysis = true 업데이트

AI 응답 구조:
{
  "summary": "핵심 성격 요약",
  "strengths": ["강점1", "강점2", "강점3"],
  "cautions": ["주의점1", "주의점2"],
  "relationshipPattern": "관계 패턴",
  "workStyle": "일하는 방식",
  "growthGuide": "성장 가이드"
}
```

---

## 트러블슈팅 예상 포인트

### 1. 동점 처리 (에니어그램)
**문제:** 여러 유형이 같은 점수일 때 mainType 결정 불명확
**해결:** 낮은 유형 번호 우선 정책 + 향후 추가 질문으로 해소

### 2. 역채점 문항 처리 (빅파이브)
**문제:** `reverse_scored=1` 문항 점수 계산 누락
**해결:** `ScoringStrategy.aggregateDimensionScores()` 에서 `(maxScale + 1) - score` 적용

### 3. AI 응답 JSON 파싱 실패
**문제:** GPT가 JSON 이외 텍스트 반환
**해결:** `response_format: {type: "json_object"}` 파라미터 + 파싱 실패 시 기본 응답 폴백

### 4. 앱인앱 인증 토큰 전달
**문제:** 기존 서비스 토큰을 Self Map API에도 전달해야 함
**해결:** `selfMapApi.ts` 인터셉터에서 `localStorage.getItem('accessToken')` 자동 주입

### 5. 세션 중복 완료
**문제:** 이미 완료된 세션에 재요청 시 중복 결과 생성
**해결:** `calculateAndSave()`에서 COMPLETED 상태 체크 → 기존 resultId 반환

### 6. Zustand 상태 초기화
**문제:** 새 진단 시작 시 이전 세션 상태 잔재
**해결:** `startSession()` 에서 `answers: [], currentIndex: 0` 초기화

---

## 향후 개선 사항

| 우선순위 | 기능 | 설명 |
|---------|------|------|
| 🔴 High | 결과 이미지 생성 | Canvas API로 캐릭터 카드 PNG 다운로드 |
| 🔴 High | 카카오/인스타 공유 | Open Graph 메타 태그 + 공유 URL |
| 🟡 Medium | 진단 히스토리 | 과거 결과와 현재 결과 비교 |
| 🟡 Medium | Node.js BFF 도입 | AI API Key 완전 보호 + 응답 캐싱 |
| 🟡 Medium | 스트리밍 AI 응답 | SSE 기반 실시간 타이핑 효과 |
| 🟢 Low | 친구 비교 기능 | 두 사람의 유형 궁합 분석 |
| 🟢 Low | 관리자 대시보드 | 진단 유형별 통계, 인기 유형 분석 |
| 🟢 Low | 다국어 지원 | 영어/일어 진단 문항 추가 |

---

## 로컬 실행 방법

### 백엔드
```bash
# 1. MySQL 실행 및 DB 생성
mysql -u root -p -e "CREATE DATABASE selfmap_db CHARACTER SET utf8mb4;"

# 2. 스키마 및 Seed 데이터 실행
mysql -u root -p selfmap_db < docs/db/schema.sql
mysql -u root -p selfmap_db < docs/db/seed.sql

# 3. 환경변수 설정
export OPENAI_API_KEY="sk-..."
export DB_PASSWORD="your_password"

# 4. Spring Boot 실행
./mvnw spring-boot:run
# → http://localhost:8080
```

### 프론트엔드
```bash
cd frontend
npm install
npm install zustand recharts axios react-router-dom
echo "REACT_APP_API_URL=http://localhost:8080" > .env.local
npm start
# → http://localhost:3000/self-map
```

---

## 라이선스
포트폴리오 목적으로 제작된 프로젝트입니다. 심리검사 문항은 기존 검사를 복사하지 않고 자체 제작했습니다.

---

*Self Map — 나를 해석하는 6가지 지도*
