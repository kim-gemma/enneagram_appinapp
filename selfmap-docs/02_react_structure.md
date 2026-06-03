# React 폴더 구조 및 역할 설명

```
src/
  apps/
    selfMap/
      ├── pages/
      │   ├── SelfMapHomePage.tsx       # 진단 홈: 6개 진단 카드 목록
      │   ├── TestIntroPage.tsx         # 진단 소개: 설명, 예상 시간, 시작 버튼
      │   ├── TestQuestionPage.tsx      # 질문 진행: 질문+선택지+진행률
      │   ├── TestLoadingPage.tsx       # 결과 계산 중 로딩 애니메이션
      │   ├── TestResultPage.tsx        # 개별 결과: RPG 캐릭터 카드
      │   ├── AiAnalysisPage.tsx        # AI 개인화 해설 화면
      │   └── IntegratedReportPage.tsx  # 종합 리포트 (다중 진단 완료 후)
      │
      ├── components/
      │   ├── TestCard.tsx              # 진단 선택 카드 (홈 화면)
      │   ├── QuestionCard.tsx          # 질문 텍스트 + 번호 표시
      │   ├── AnswerOption.tsx          # 리커트 척도 또는 선택지 버튼
      │   ├── ProgressBar.tsx           # 진행률 바 (현재/전체)
      │   ├── ResultCharacterCard.tsx   # RPG 캐릭터 결과 카드 메인
      │   ├── StatRadarChart.tsx        # 능력치 레이더 차트
      │   ├── StatBar.tsx               # 개별 능력치 막대 표시
      │   ├── ResultSummary.tsx         # 강점/약점/패턴 요약 섹션
      │   ├── IntegratedReportCard.tsx  # 종합 리포트 카드
      │   └── AiAnalysisBox.tsx         # AI 해설 텍스트 박스
      │
      ├── hooks/
      │   ├── useTestList.ts            # 진단 목록 조회
      │   ├── useTestQuestions.ts       # 질문 목록 조회
      │   ├── useTestSession.ts         # 세션 생성/답변 제출
      │   ├── useTestResult.ts          # 결과 조회
      │   └── useAiAnalysis.ts          # AI 해설 요청/폴링
      │
      ├── store/
      │   └── selfMapStore.ts           # Zustand 전역 상태 (세션, 답변, 결과)
      │
      ├── api/
      │   └── selfMapApi.ts             # Axios 기반 API 호출 함수
      │
      ├── types/
      │   └── selfMap.types.ts          # 전체 타입 정의
      │
      ├── utils/
      │   ├── scoreUtils.ts             # 프론트 점수 유틸 (표시용)
      │   └── resultMapper.ts           # 결과 코드 → 한글 레이블 매핑
      │
      ├── constants/
      │   ├── testCodes.ts              # 진단 코드 상수 (ENNEAGRAM, BIG_FIVE ...)
      │   └── resultLabels.ts           # 유형 한글명, 직업명, 이모지 등
      │
      └── router/
          └── SelfMapRouter.tsx         # 앱인앱 내부 라우팅
```
