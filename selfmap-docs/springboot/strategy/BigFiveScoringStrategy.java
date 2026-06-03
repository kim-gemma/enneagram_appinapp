// ============================================================
// BigFiveScoringStrategy.java — 빅파이브 OCEAN 점수 계산
// ============================================================
package com.example.selfmap.strategy;

import com.example.selfmap.dto.request.AnswerSubmitRequest;
import com.example.selfmap.dto.response.ScoringResult;
import com.example.selfmap.entity.TestQuestion;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
public class BigFiveScoringStrategy implements ScoringStrategy {

    // OCEAN 5개 차원 메타 (각 2문항 기준)
    private static final Map<String, String> DIMENSION_NAMES = Map.of(
        "OPENNESS",        "개방성",
        "CONSCIENTIOUSNESS", "성실성",
        "EXTRAVERSION",    "외향성",
        "AGREEABLENESS",   "친화성",
        "NEUROTICISM",     "신경성"
    );

    @Override
    public String getTestCode() {
        return "BIG_FIVE";
    }

    @Override
    public ScoringResult calculate(List<TestQuestion> questions, List<AnswerSubmitRequest> answers) {
        // 1. 역채점 포함 차원별 점수 합산 (5점 척도)
        Map<String, Double> raw = aggregateDimensionScores(questions, answers, 5);

        // 2. 각 차원의 이론적 범위 계산 (문항 수 × 5점 = 최대, 문항 수 × 1점 = 최소)
        Map<String, Long> questionCounts = questions.stream()
            .collect(Collectors.groupingBy(TestQuestion::getDimensionCode, Collectors.counting()));

        Map<String, Double> normalized = new LinkedHashMap<>();
        for (Map.Entry<String, Double> entry : raw.entrySet()) {
            long qCount = questionCounts.getOrDefault(entry.getKey(), 1L);
            double min = qCount;   // 최소: 모든 문항 1점
            double max = qCount * 5.0; // 최대: 모든 문항 5점
            normalized.put(entry.getKey(), normalize(entry.getValue(), min, max));
        }

        // 3. 가장 높은 차원을 mainType으로 (OCEAN의 경우 5가지 모두 표시)
        String mainDimCode = normalized.entrySet().stream()
            .max(Map.Entry.comparingByValue())
            .map(Map.Entry::getKey)
            .orElse("OPENNESS");

        String mainDimName = DIMENSION_NAMES.getOrDefault(mainDimCode, mainDimCode);

        // 4. 캐릭터 생성 (상위 2개 지표 조합)
        List<String> topTwo = normalized.entrySet().stream()
            .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
            .limit(2)
            .map(e -> DIMENSION_NAMES.getOrDefault(e.getKey(), e.getKey()))
            .collect(Collectors.toList());

        String characterName = buildCharacterName(normalized);

        // 5. 능력치 = OCEAN 점수 직접 사용 + 2개 추가 파생 지표
        Map<String, Double> statAbilities = new LinkedHashMap<>();
        statAbilities.put("개방성",  normalized.getOrDefault("OPENNESS", 50.0));
        statAbilities.put("성실성",  normalized.getOrDefault("CONSCIENTIOUSNESS", 50.0));
        statAbilities.put("외향성",  normalized.getOrDefault("EXTRAVERSION", 50.0));
        statAbilities.put("친화성",  normalized.getOrDefault("AGREEABLENESS", 50.0));
        statAbilities.put("신경성",  normalized.getOrDefault("NEUROTICISM", 50.0));
        // 파생: 안정성 = 100 - 신경성
        statAbilities.put("감정안정성", 100 - normalized.getOrDefault("NEUROTICISM", 50.0));
        // 파생: 사회성 = (외향성 + 친화성) / 2
        statAbilities.put("사회성",
            (normalized.getOrDefault("EXTRAVERSION", 50.0) + normalized.getOrDefault("AGREEABLENESS", 50.0)) / 2);

        return ScoringResult.builder()
            .testCode("BIG_FIVE")
            .mainTypeCode(mainDimCode)
            .mainType(mainDimName + " 우세형")
            .subTypes(topTwo)
            .dimensionScores(normalized)
            .characterName(characterName)
            .characterClass("성격 탐구자")
            .characterEmoji("🌊")
            .coreDesire("자신을 깊이 이해하는 것")
            .coreFear("자신을 잃어버리는 것")
            .statAbilities(statAbilities)
            .build();
    }

    private String buildCharacterName(Map<String, Double> scores) {
        double o = scores.getOrDefault("OPENNESS", 50.0);
        double e = scores.getOrDefault("EXTRAVERSION", 50.0);
        double n = scores.getOrDefault("NEUROTICISM", 50.0);

        String prefix = e > 60 ? "활발한" : (e < 40 ? "조용한" : "균형 잡힌");
        String core   = o > 60 ? "창의적" : (o < 40 ? "실용적" : "유연한");
        return prefix + " " + core + " 탐구가";
    }
}
