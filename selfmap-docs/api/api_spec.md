# Self Map API 명세

## Base URL
- 개발: `http://localhost:8080/api`
- 운영: `https://api.example.com/api`

## 공통 응답 구조
```json
{
  "success": true,
  "data": {},
  "message": "성공",
  "timestamp": "2024-01-15T10:30:00"
}
```

---

## 1. 진단 목록 조회

### `GET /api/self-map/tests`

**Query Params:** `userId` (optional)

**Response 200:**
```json
[
  {
    "testCode": "ENNEAGRAM",
    "testName": "에니어그램",
    "description": "9가지 성격 유형으로 핵심 욕망과 두려움을 탐구합니다",
    "questionCount": 18,
    "estimatedMinutes": 10,
    "iconEmoji": "🔮",
    "colorTheme": "from-purple-500 to-indigo-600",
    "tags": ["성격", "욕망", "두려움", "RPG캐릭터"],
    "isCompleted": false,
    "resultId": null
  },
  {
    "testCode": "BIG_FIVE",
    "testName": "빅파이브 OCEAN",
    "isCompleted": true,
    "resultId": 42
  }
]
```

---

## 2. 질문 목록 조회

### `GET /api/self-map/tests/{testCode}/questions`

**Response 200:**
```json
[
  {
    "questionId": 1,
    "questionText": "나는 새로운 것을 배울 때 깊이 파고드는 편이다",
    "dimensionCode": "TYPE_5",
    "weight": 1.0,
    "reverseScored": false,
    "orderIndex": 1,
    "inputType": "LIKERT_5",
    "options": [
      { "optionId": 1, "optionText": "전혀 그렇지 않다", "score": 1, "orderIndex": 1 },
      { "optionId": 2, "optionText": "그렇지 않다",       "score": 2, "orderIndex": 2 },
      { "optionId": 3, "optionText": "보통이다",           "score": 3, "orderIndex": 3 },
      { "optionId": 4, "optionText": "그렇다",             "score": 4, "orderIndex": 4 },
      { "optionId": 5, "optionText": "매우 그렇다",       "score": 5, "orderIndex": 5 }
    ]
  }
]
```

---

## 3. 세션 생성

### `POST /api/self-map/tests/{testCode}/sessions`

**Request:**
```json
{ "userId": 1 }
```

**Response 200:**
```json
{
  "sessionId": 101,
  "testCode": "ENNEAGRAM",
  "userId": 1,
  "status": "IN_PROGRESS",
  "startedAt": "2024-01-15T10:30:00"
}
```

---

## 4. 답변 일괄 제출

### `POST /api/self-map/sessions/{sessionId}/answers`

**Request:**
```json
{
  "answers": [
    { "questionId": 1, "selectedOptionId": 4, "score": 4 },
    { "questionId": 2, "selectedOptionId": 5, "score": 5 },
    { "questionId": 3, "selectedOptionId": 2, "score": 2 }
  ]
}
```

**Response 200:**
```json
{ "submitted": 18 }
```

---

## 5. 점수 계산 & 결과 생성

### `POST /api/self-map/sessions/{sessionId}/result`

**Response 200:**
```json
{ "resultId": 201 }
```

---

## 6. 개별 결과 조회

### `GET /api/self-map/results/{resultId}`

**Response 200:**
```json
{
  "resultId": 201,
  "testCode": "ENNEAGRAM",
  "testName": "에니어그램",
  "userId": 1,
  "sessionId": 101,
  "characterName": "고요한 관찰자형 마법사",
  "characterClass": "지식의 마법사",
  "characterEmoji": "🔬",
  "mainType": "5번 탐구가",
  "mainTypeCode": "TYPE_5",
  "subTypes": ["4번 예술가", "9번 중재자"],
  "coreDesire": "지식과 이해",
  "coreFear": "무능함과 고립",
  "strengths": ["분석력", "독립심", "집중력"],
  "weaknesses": ["감정 표현 어려움", "고립 경향", "실행 지연"],
  "stressPattern": "스트레스 상황에서 더욱 내면으로 움츠러들고 분석에 집착하는 경향이 있습니다.",
  "relationshipPattern": "가까워지고 싶지만 혼자만의 시간이 절대적으로 필요합니다.",
  "workStyle": "독립적으로 깊게 파고드는 업무에서 빛을 발합니다.",
  "growthDirection": "생각을 정리한 뒤 작은 실행으로 옮기는 연습이 필요합니다.",
  "templateSummary": "당신은 조용히 관찰하고 깊게 이해하려는 성향이 강합니다.",
  "statAbilities": [
    { "label": "지능",     "score": 87, "emoji": "🧠" },
    { "label": "공감",     "score": 62, "emoji": "💞" },
    { "label": "추진력",   "score": 45, "emoji": "⚡" },
    { "label": "감정표현", "score": 38, "emoji": "🎭" },
    { "label": "안정감",   "score": 71, "emoji": "🏔️" },
    { "label": "모험성",   "score": 55, "emoji": "🌊" },
    { "label": "자기통제력","score": 79, "emoji": "🎯" }
  ],
  "dimensionScores": [
    { "dimensionCode": "TYPE_5", "dimensionName": "탐구가", "rawScore": 68, "normalizedScore": 87, "rankInTest": 1 },
    { "dimensionCode": "TYPE_4", "dimensionName": "예술가", "rawScore": 54, "normalizedScore": 72, "rankInTest": 2 },
    { "dimensionCode": "TYPE_9", "dimensionName": "중재자", "rawScore": 51, "normalizedScore": 68, "rankInTest": 3 }
  ],
  "hasAiAnalysis": false,
  "createdAt": "2024-01-15T10:35:00"
}
```

---

## 7. AI 해설 요청 (개별)

### `POST /api/self-map/results/{resultId}/ai-analysis`

**Response 200:**
```json
{
  "analysisId": 301,
  "resultId": 201,
  "summary": "당신은 조용히 관찰하고 깊게 이해하려는 성향이 강합니다. 정보를 충분히 수집한 후에야 행동하는 신중함이 있으며, 자신만의 내면 세계를 소중히 여깁니다.",
  "strengths": ["깊은 분석력과 통찰력", "자기성찰 능력", "집중력과 전문성"],
  "cautions": ["생각이 많아 실행이 늦어질 수 있음", "감정 표현을 미루는 경향", "타인과의 에너지 소비를 과부하로 느낄 수 있음"],
  "relationshipPattern": "가까워지고 싶지만 혼자만의 시간이 필요합니다. 깊고 의미 있는 관계를 선호하며, 피상적인 만남은 에너지를 소진시킵니다.",
  "workStyle": "독립적으로 깊게 파고드는 업무에 강합니다. 연구, 분석, 전략 수립 분야에서 탁월한 성과를 냅니다.",
  "growthGuide": "생각을 정리한 뒤 작은 실행으로 옮기는 연습이 필요합니다. '충분히 알았을 때' 보다 '70% 준비됐을 때' 시작하는 훈련을 해보세요.",
  "createdAt": "2024-01-15T10:36:00"
}
```

---

## 8. 종합 리포트 생성

### `POST /api/self-map/users/{userId}/integrated-report`

**Response 200:**
```json
{ "reportId": 401 }
```

---

## 9. 종합 리포트 조회

### `GET /api/self-map/reports/{reportId}`

**Response 200:**
```json
{
  "reportId": 401,
  "userId": 1,
  "completedTests": ["ENNEAGRAM", "BIG_FIVE", "EQ"],
  "reportSummary": "당신은 지식을 탐구하고 깊이 분석하는 성향이 전반적으로 두드러집니다.",
  "commonTraits": ["분석 지향", "독립적", "내향적 에너지"],
  "overallStrengths": ["깊은 전문성", "자기성찰", "감정조절 능력"],
  "overallCautions": ["실행력 부족", "감정 표현 어려움"],
  "personalityProfile": "지식과 통찰을 추구하는 독립적 탐구가",
  "relationshipInsight": "소수의 깊은 관계를 선호하며, 감정 공유보다 지적 교류에서 연결감을 느낍니다.",
  "careerInsight": "연구, 분석, 전략, 기술 분야에서 탁월한 성과를 낼 수 있습니다.",
  "growthRoadmap": "1단계: 하루 10분 감정일기 → 2단계: 주 1회 의견 표현 → 3단계: 소규모 발표 도전",
  "resultSnapshots": [],
  "hasAiAnalysis": false,
  "createdAt": "2024-01-15T11:00:00"
}
```

---

## 에니어그램 단독 API

### `GET /api/enneagram/questions`
→ `GET /api/self-map/tests/ENNEAGRAM/questions` 와 동일

### `POST /api/enneagram/sessions`
**Request:** `{ "userId": 1 }`

### `POST /api/enneagram/sessions/{sessionId}/answers`
→ 공통 API와 동일 형식

### `POST /api/enneagram/sessions/{sessionId}/result`
→ 공통 API와 동일

### `GET /api/enneagram/results/{resultId}`
→ 공통 API와 동일 (ENNEAGRAM 필터링)

### `POST /api/enneagram/results/{resultId}/ai-analysis`
→ 공통 AI 분석 API와 동일

---

## Node.js BFF Express 예시 (선택 구성)

```javascript
// bff/routes/selfmap.js
const express = require('express');
const axios = require('axios');
const router = express.Router();

const SPRING_BASE = process.env.SPRING_API_URL;
const OPENAI_KEY = process.env.OPENAI_API_KEY; // 프론트에 노출 안 됨

// Spring Boot API 프록시
router.get('/tests', async (req, res) => {
  const { data } = await axios.get(`${SPRING_BASE}/api/self-map/tests`, {
    headers: { Authorization: req.headers.authorization },
    params: req.query
  });
  res.json(data);
});

// AI 해설 (API Key 보호)
router.post('/results/:id/ai-analysis', async (req, res) => {
  // 1. Spring에서 결과 조회
  const { data: result } = await axios.get(`${SPRING_BASE}/api/self-map/results/${req.params.id}`);
  
  // 2. OpenAI 직접 호출 (Key 노출 없음)
  const aiResponse = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: 'gpt-4o',
    messages: [{ role: 'user', content: buildPrompt(result) }],
    response_format: { type: 'json_object' }
  }, {
    headers: { Authorization: `Bearer ${OPENAI_KEY}` }
  });
  
  res.json(JSON.parse(aiResponse.data.choices[0].message.content));
});

module.exports = router;
```
