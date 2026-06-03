# 단계별 구현 가이드 (바이브코딩용)

---

## Phase 1: 기반 설계 (1~2일)

### 1단계: 공통 DB 설계
**목표:** MySQL 스키마 생성 및 초기 설정

**구현 파일:**
- `schema.sql` — DDL 실행
- `application.yml` — DB 연결 설정

**실행 순서:**
```bash
# MySQL 8.x 설치 및 DB 생성
mysql -u root -p
CREATE DATABASE selfmap_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE selfmap_db;
SOURCE schema.sql;
```

**완료 기준:**
- `SHOW TABLES;` 로 10개 테이블 확인
- `DESC test_questions;` 로 컬럼 확인

**테스트:**
```sql
SHOW TABLES;
SELECT * FROM test_categories;
```

---

### 2단계: Seed 데이터 삽입
**목표:** 6개 진단 카테고리 + 전체 66문항 + 선택지 삽입

**실행:**
```bash
SOURCE seed.sql;
CALL insert_likert5_options();
UPDATE test_categories tc SET question_count = (SELECT COUNT(*) FROM test_questions WHERE test_code = tc.test_code);
```

**완료 기준:**
```sql
SELECT test_code, COUNT(*) FROM test_questions GROUP BY test_code;
-- ENNEAGRAM: 18, BIG_FIVE: 10, ATTACHMENT: 8, EQ: 8, VIA_STRENGTH: 12, CAREER: 10
SELECT COUNT(*) FROM test_question_options; -- 330개 (66문항 × 5선택지)
```

---

## Phase 2: Spring Boot 백엔드 (3~5일)

### 3단계: Spring Boot 공통 API 구현

**목표:** 진단 목록/질문 조회, 세션 생성, 답변 저장 API

**구현 파일:**
```
src/main/java/com/example/selfmap/
  entity/ (7개 엔티티)
  repository/ (7개 Repository)
  dto/request/ (AnswerBatchRequest, AnswerSubmitRequest)
  dto/response/ (TestCategoryResponse, TestQuestionResponse, SessionCreateResponse)
  service/ (TestCategoryService, TestSessionService)
  controller/ (SelfMapTestController)
  config/ (WebConfig - CORS 설정, JacksonConfig)
```

**완료 기준:**
```bash
# 로컬 실행
./mvnw spring-boot:run

# API 테스트
curl http://localhost:8080/api/self-map/tests
curl http://localhost:8080/api/self-map/tests/ENNEAGRAM/questions
curl -X POST http://localhost:8080/api/self-map/tests/ENNEAGRAM/sessions \
  -H "Content-Type: application/json" \
  -d '{"userId": 1}'
```

---

### 4단계: 점수 계산 Strategy 구현

**목표:** 6개 진단 전략 + 팩토리 + 결과 저장 API

**구현 파일:**
```
strategy/
  ScoringStrategy.java
  EnneagramScoringStrategy.java
  BigFiveScoringStrategy.java
  AttachmentScoringStrategy.java
  EqScoringStrategy.java
  ViaStrengthScoringStrategy.java
  CareerScoringStrategy.java
  ScoringStrategyFactory.java
service/TestResultService.java
```

**단위 테스트:**
```java
@SpringBootTest
class EnneagramScoringStrategyTest {
    @Autowired EnneagramScoringStrategy strategy;

    @Test
    void calculate_withAllType5Answers_shouldReturnType5() {
        // 모든 TYPE_5 질문에 5점 답변 시 → mainTypeCode = TYPE_5
        ...
    }
}
```

**완료 기준:**
```bash
# 세션 답변 제출 → 결과 계산
curl -X POST http://localhost:8080/api/self-map/sessions/1/answers \
  -d '{"answers": [{"questionId":1,"selectedOptionId":1,"score":4}, ...]}'

curl -X POST http://localhost:8080/api/self-map/sessions/1/result
# → {"resultId": 1}

curl http://localhost:8080/api/self-map/results/1
# → 캐릭터명, 유형, 점수 확인
```

---

## Phase 3: React 프론트엔드 (4~6일)

### 5단계: 진단 홈 화면

**목표:** `/self-map` 라우트 + 6개 카드 UI

**구현 파일:**
```
src/apps/selfMap/
  pages/SelfMapHomePage.tsx
  components/TestCard.tsx
  constants/testCodes.ts
  types/selfMap.types.ts
  api/selfMapApi.ts
  store/selfMapStore.ts
  router/SelfMapRouter.tsx
```

**의존성 설치:**
```bash
npm install zustand recharts axios react-router-dom
npm install -D @types/node tailwindcss
```

**완료 기준:**
- `/self-map` 접속 시 6개 카드 표시
- 카드 클릭 시 `/self-map/enneagram/intro` 이동

---

### 6단계: 질문 진행 UI

**목표:** 세션 생성 → 질문 표시 → 답변 선택

**구현 파일:**
```
pages/TestIntroPage.tsx
pages/TestQuestionPage.tsx
components/QuestionCard.tsx
components/AnswerOption.tsx
components/ProgressBar.tsx
hooks/useTestSession.ts
```

**완료 기준:**
- IntroPage에서 "시작" 버튼 → Spring Boot `/sessions` 호출 성공
- 질문 표시 → 답변 선택 → 자동 다음 이동
- 진행률 바 정확히 표시
- 마지막 질문에서 "결과 보기" 버튼 표시

---

### 7단계: 답변 저장 기능

**목표:** 모든 답변 수집 → 일괄 제출 → 결과 계산 요청

**구현 파일:**
```
hooks/useTestSession.ts (finishTest 구현)
pages/TestLoadingPage.tsx
```

**완료 기준:**
- 답변 제출 → 로딩 화면 → 결과 페이지 이동
- 네트워크 오류 시 에러 메시지 표시
- 새로고침 해도 완료 진단 목록 유지 (Zustand persist)

---

### 8단계: 결과 화면 구현

**목표:** RPG 캐릭터 카드 + 능력치 차트 + 상세 해설

**구현 파일:**
```
pages/TestResultPage.tsx
components/ResultCharacterCard.tsx
components/StatRadarChart.tsx
components/ResultSummary.tsx
```

**완료 기준:**
- 캐릭터명, 직업명, 이모지 표시
- 메인/보조 유형 표시
- 레이더 차트 7개 능력치 표시
- 강점/약점/패턴 섹션 표시

---

## Phase 4: AI & 리포트 (2~3일)

### 9단계: AI 해석 기능

**목표:** "AI 깊게 분석" 버튼 → Spring Boot → OpenAI → 결과 표시

**구현 파일 (백엔드):**
```
service/AiAnalysisService.java
controller/SelfMapTestController.java (AI 엔드포인트)
```

**환경 변수:**
```yaml
# application.yml
openai:
  api:
    key: ${OPENAI_API_KEY}
    model: gpt-4o
```

**구현 파일 (프론트):**
```
pages/AiAnalysisPage.tsx
components/AiAnalysisBox.tsx
hooks/useAiAnalysis.ts
```

**완료 기준:**
- 결과 페이지에서 "AI 분석" 버튼 클릭
- 로딩 중 애니메이션 표시
- AI 응답 JSON 파싱 후 각 섹션 표시
- 오류 시 재시도 버튼 제공

---

### 10단계: 종합 리포트

**목표:** 2개 이상 진단 완료 후 종합 리포트 생성

**구현 파일:**
```
service/IntegratedReportService.java
pages/IntegratedReportPage.tsx
components/IntegratedReportCard.tsx
```

**완료 기준:**
- 홈에서 "종합 리포트 생성" 버튼 표시 (2개 이상 완료 시)
- 종합 분석 내용 표시
- AI 종합 분석 버튼 작동

---

## Phase 5: 마무리 (1~2일)

### 11단계: 앱인앱 라우팅 정리

**구현:**
```tsx
// 기존 메인 App.tsx에 추가
<Route path="/self-map/*" element={<SelfMapRouter />} />
<Route path="/enneagram" element={<Navigate to="/self-map/enneagram/intro" replace />} />
```

**완료 기준:**
- `/self-map`, `/self-map/enneagram/intro`, `/enneagram` 모두 정상 접근
- 뒤로가기 동작 자연스러움
- 기존 서비스 Header/Nav 유지

---

### 12단계: 포트폴리오 README 작성

```bash
# 프로젝트 루트
touch README.md
# + ERD 다이어그램 이미지 추가
# + 스크린샷 추가
# + GIF 데모 추가
```

---

## 완료 체크리스트

### 백엔드
- [ ] 10개 테이블 DDL 실행
- [ ] 66개 문항 Seed 삽입
- [ ] GET /api/self-map/tests 응답
- [ ] GET /api/self-map/tests/{code}/questions 응답
- [ ] POST /api/self-map/tests/{code}/sessions 세션 생성
- [ ] POST /api/self-map/sessions/{id}/answers 답변 저장
- [ ] POST /api/self-map/sessions/{id}/result 점수 계산
- [ ] GET /api/self-map/results/{id} 결과 조회
- [ ] POST /api/self-map/results/{id}/ai-analysis AI 해설
- [ ] POST /api/self-map/users/{id}/integrated-report 종합 리포트
- [ ] 6개 ScoringStrategy 단위 테스트

### 프론트엔드
- [ ] /self-map 홈 화면 (6개 카드)
- [ ] /self-map/{code}/intro 소개 화면
- [ ] /self-map/{code}/questions 질문 화면
- [ ] /self-map/loading 로딩 화면
- [ ] /self-map/results/{id} 결과 화면
- [ ] /self-map/results/{id}/ai AI 해설 화면
- [ ] /self-map/reports/{id} 종합 리포트
- [ ] /enneagram 리다이렉트 동작
- [ ] Zustand 완료 진단 목록 유지
- [ ] 레이더 차트 표시

### 공통
- [ ] CORS 설정
- [ ] 에러 핸들링
- [ ] 로딩 상태 처리
- [ ] 모바일 반응형
