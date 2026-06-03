# AI 프롬프트 템플릿

---

## 개별 진단 AI 프롬프트 (Spring Boot AiAnalysisService)

```java
// 실제 Spring Boot에서 사용하는 프롬프트 빌더 메서드
private String buildIndividualPrompt(TestResult result) {
    String dimensionList = result.getDimensions().stream()
        .map(d -> String.format("  - %s: %.0f점", d.getDimensionName(), d.getNormalizedScore()))
        .collect(Collectors.joining("\n"));

    return """
        당신은 심리학 전문가이자 공감 능력이 뛰어난 상담사입니다.
        아래 심리 진단 결과를 분석하고, 사용자가 자신을 더 깊이 이해할 수 있도록
        따뜻하고 통찰력 있는 개인화 해석을 제공해주세요.

        ## 진단 정보
        - 진단 유형: %s
        - 메인 유형: %s (%s)
        - 보조 유형: %s
        - 핵심 욕구: %s
        - 핵심 두려움: %s

        ## 차원별 점수 (0~100점)
        %s

        ## 작성 가이드
        - 2인칭("당신은")으로 작성하세요
        - 판단하지 말고 이해와 공감의 어조로 작성하세요
        - 각 항목은 구체적이고 실용적인 내용을 포함하세요
        - 강점은 진짜 강점으로, 주의점은 성장 가능성으로 표현하세요

        ## 응답 형식 (JSON만 반환, 다른 텍스트 없음)
        {
          "summary": "핵심 성격 요약 (2~3문장, 공감적 어조)",
          "strengths": ["구체적 강점1", "구체적 강점2", "구체적 강점3"],
          "cautions": ["성장을 위한 주의점1", "주의점2"],
          "relationshipPattern": "연애와 인간관계 패턴 설명 (2~3문장)",
          "workStyle": "일하는 방식과 협업 스타일 설명 (2~3문장)",
          "growthGuide": "구체적이고 실천 가능한 성장 제안 (2~3문장)"
        }
        """.formatted(
            result.getTestCode(),
            result.getMainType(), result.getMainTypeCode(),
            result.getSubTypes(),
            result.getCoreDesire(),
            result.getCoreFear(),
            dimensionList
        );
}
```

---

## 종합 리포트 AI 프롬프트

```java
private String buildIntegratedReportPrompt(IntegratedReport report, List<TestResult> results) {
    String resultSummaries = results.stream()
        .map(r -> String.format("""
            ### %s
            - 메인 유형: %s
            - 주요 차원 점수:
            %s
            """,
            r.getTestCode(),
            r.getMainType(),
            r.getDimensions().stream()
                .limit(3)
                .map(d -> String.format("  - %s: %.0f점", d.getDimensionName(), d.getNormalizedScore()))
                .collect(Collectors.joining("\n"))
        ))
        .collect(Collectors.joining("\n"));

    return """
        당신은 심리학과 커리어 코칭을 겸비한 전문 분석가입니다.
        사용자가 완료한 %d개의 심리 진단 결과를 종합하여
        일관된 성향 패턴을 찾고, 개인화된 종합 리포트를 작성해주세요.

        ## 완료한 진단 결과

        %s

        ## 작성 지침
        - 여러 진단에서 공통으로 나타나는 성향 패턴을 찾아주세요
        - 단순 진단 설명이 아닌, 여러 데이터를 교차 분석한 통찰을 제공하세요
        - 성장 로드맵은 단계별 구체적 행동 제안으로 작성하세요
        - 커리어 인사이트는 실제 직무/역할과 연결해주세요

        ## 응답 형식 (JSON만 반환)
        {
          "summary": "전체적인 심리 프로필 요약 (3~4문장)",
          "strengths": ["종합적 강점1", "종합적 강점2", "종합적 강점3"],
          "cautions": ["주의점1", "주의점2"],
          "relationshipPattern": "관계와 연애에서 나타나는 패턴 (2~3문장)",
          "workStyle": "일하는 방식과 커리어 성향 (2~3문장)",
          "growthGuide": "단계별 성장 로드맵 (구체적 3단계)",
          "additionalInsights": "여러 진단 교차 분석에서 발견한 특별한 통찰 (2문장)"
        }
        """.formatted(results.size(), resultSummaries);
}
```

---

## AI 응답 예시 JSON

### 에니어그램 5번 탐구가 개별 분석

```json
{
  "summary": "당신은 조용히 관찰하고 깊게 이해하려는 성향이 매우 강합니다. 정보를 충분히 수집한 후에야 행동하는 신중함이 있으며, 자신만의 내면 세계를 소중히 여깁니다. 세상을 이해하는 것 자체가 당신에게 큰 기쁨이자 안정의 원천입니다.",
  "strengths": [
    "깊고 체계적인 분석력",
    "독립적인 사고와 자기주도적 학습 능력",
    "집중력과 전문 영역의 깊이"
  ],
  "cautions": [
    "생각이 많아 실행이 늦어질 수 있어요. '충분히 준비됐을 때'는 생각보다 늦게 옵니다",
    "감정 표현을 미루다 보면 가까운 사람에게 서운함을 줄 수 있습니다"
  ],
  "relationshipPattern": "가까워지고 싶지만 혼자만의 시간이 절대적으로 필요합니다. 깊고 의미 있는 관계를 선호하며, 피상적인 만남은 에너지를 소진시킵니다. 신뢰하는 소수와 깊게 연결될 때 가장 편안함을 느낍니다.",
  "workStyle": "독립적으로 깊게 파고드는 업무에서 빛을 발합니다. 연구, 분석, 전략 수립, 기술 개발 분야에서 탁월한 성과를 냅니다. 명확한 역할과 충분한 사색 시간이 주어질 때 최고의 아웃풋이 나옵니다.",
  "growthGuide": "생각을 정리한 뒤 작은 실행으로 옮기는 연습이 필요합니다. '70% 준비됐을 때 시작한다'는 원칙을 세워보세요. 일주일에 한 번, 생각한 것을 글이나 대화로 표현하는 작은 습관이 큰 변화를 만듭니다."
}
```

### 종합 리포트 (에니어그램 5번 + 빅파이브 높은 개방성 + EQ 낮은 감정표현)

```json
{
  "summary": "세 가지 진단 결과를 종합하면, 당신은 지적 탐구와 내면의 깊이를 가진 독립적 사색가입니다. 감정보다 분석을 선호하지만, 공감 능력 자체는 충분히 갖추고 있습니다. 다만 그 공감을 표현하는 것에 어려움을 느끼는 경향이 공통적으로 나타납니다.",
  "strengths": [
    "깊은 전문성과 지식 흡수 능력",
    "독립적 문제 해결력",
    "감정 조절 능력 (내면의 폭풍은 있지만 겉으로는 안정적)"
  ],
  "cautions": [
    "감정 표현의 어려움이 관계에서 오해를 만들 수 있음",
    "실행 이전 과도한 준비로 기회를 놓칠 수 있음"
  ],
  "relationshipPattern": "깊은 연결을 원하지만 먼저 다가가기 어렵습니다. 상대가 먼저 접근해줄 때 천천히 마음을 열며, 한번 신뢰가 쌓이면 매우 헌신적입니다.",
  "workStyle": "연구·분석·기획 분야에서 탁월합니다. 팀보다는 독립 작업에서 최고 성과를 내며, 발표보다 문서 작성을 선호합니다.",
  "growthGuide": "1단계: 하루 10분 감정일기로 내면 표현 훈련 → 2단계: 주 1회 신뢰하는 사람에게 솔직한 의견 표현 → 3단계: 3개월 후 소규모 발표나 글쓰기 공유 도전",
  "additionalInsights": "당신의 낮은 감정 표현 점수는 '감정이 없는 것'이 아니라 '표현 방법을 모르는 것'에 가깝습니다. 이는 훈련으로 충분히 개선 가능한 영역이며, 당신의 분석력이 오히려 자기 감정을 이해하는 데 강력한 도구가 될 수 있습니다."
}
```
