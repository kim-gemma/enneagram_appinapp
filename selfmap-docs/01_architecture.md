# Self Map: 나를 해석하는 6가지 지도
## 전체 서비스 개요 & 아키텍처

---

## 서비스 개요

Self Map은 기존 메인 서비스 내부에 앱인앱(App-in-App) 형태로 탑재되는
다중 심리 진단 플랫폼이다.

- 진입 경로: `/self-map`, `/self-map/enneagram`, `/enneagram`
- 사용자는 6가지 진단 중 원하는 것을 선택해 진행
- 각 진단 완료 후 RPG 캐릭터 카드 형태 결과 제공
- 여러 진단 완료 시 종합 리포트 생성
- AI가 개인화 해설 생성 (OpenAI / Gemini)

---

## 시스템 아키텍처

```
┌─────────────────────────────────────────────────────────────────┐
│                        사용자 브라우저                            │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              기존 메인 서비스 (React SPA)                  │   │
│  │   Header / Auth / Layout / GlobalNav                    │   │
│  │                                                         │   │
│  │  ┌───────────────────────────────────────────────────┐  │   │
│  │  │         Self Map App-in-App (/self-map/*)          │  │   │
│  │  │                                                   │  │   │
│  │  │  SelfMapHomePage → TestIntroPage → QuestionPage   │  │   │
│  │  │  → LoadingPage → ResultPage → AiAnalysisPage      │  │   │
│  │  │  → IntegratedReportPage                           │  │   │
│  │  └───────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│              Node.js BFF (선택) / 직접 통신                        │
│              Express + Proxy + AI Key 보호                       │
│              PORT: 4000                                          │
└─────────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
                    ▼                   ▼
┌─────────────────────┐    ┌─────────────────────────┐
│   Spring Boot API   │    │     OpenAI / Gemini      │
│   PORT: 8080        │    │     (AI 해석 API)         │
│                     │    └─────────────────────────┘
│  - 진단 목록/질문 API │
│  - 세션 관리         │
│  - 점수 계산         │
│  - 결과 저장/조회    │
│  - 리포트 생성       │
└─────────────────────┘
          │
          ▼
┌─────────────────────┐
│    MySQL (DB)        │
│                     │
│  - test_categories  │
│  - test_questions   │
│  - test_sessions    │
│  - test_results     │
│  - integrated_report│
│  - ai_analysis_logs │
└─────────────────────┘
```

---

## MVP 구성 (Node.js BFF 없이)

```
React ──────────────────▶ Spring Boot ──▶ MySQL
                   │
                   └──────────────────▶ OpenAI API
                                  (AI Key는 Spring에서 관리)
```

## 확장 구성 (Node.js BFF 포함)

```
React ──▶ Node.js BFF ──▶ Spring Boot ──▶ MySQL
               │
               └────────────────────────▶ OpenAI API
                                    (AI Key 완전 보호)
```

---

## Node.js BFF 필요성 판단표

| 상황 | Spring Boot만 | Node.js BFF |
|------|:---:|:---:|
| 단순 CRUD API 프록시 | ✅ 충분 | - |
| AI API Key 서버 보호 | ✅ Spring에서도 가능 | ✅ 더 적합 |
| 인증 토큰 전달 | ✅ 충분 | - |
| CORS 회피 | ✅ Spring CORS 설정 | ✅ 프록시 |
| 여러 백엔드 API 조합 | △ 복잡해짐 | ✅ 적합 |
| 프론트 전용 데이터 가공 | △ DTO에서 처리 | ✅ 적합 |
| SSR / BFF 캐싱 | ❌ 불가 | ✅ 가능 |

**결론: MVP에서는 React + Spring Boot + MySQL로 시작. Node.js BFF는 AI 기능 고도화 시 추가.**

---

## 핵심 기술 스택

| 레이어 | 기술 | 버전 |
|--------|------|------|
| Frontend | React + TypeScript | 18.x |
| Routing | React Router | 6.x |
| 상태관리 | React Hooks → Zustand | - |
| HTTP Client | Axios | 1.6.x |
| Styling | Tailwind CSS + shadcn/ui | - |
| Backend | Spring Boot | 3.x |
| ORM | Spring Data JPA | - |
| Database | MySQL | 8.x |
| AI | OpenAI GPT-4o / Gemini Pro | - |
| BFF (Optional) | Node.js + Express | 20.x |
| Build | Vite (FE) / Maven (BE) | - |
