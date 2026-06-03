// ============================================================
// EnneagramScoringStrategy.java — 에니어그램 점수 계산
// ============================================================
package com.example.selfmap.strategy;

import com.example.selfmap.dto.request.AnswerSubmitRequest;
import com.example.selfmap.dto.response.ScoringResult;
import com.example.selfmap.entity.TestQuestion;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
public class EnneagramScoringStrategy implements ScoringStrategy {

    // 에니어그램 9개 유형 메타 정보
    private static final Map<String, TypeMeta> TYPE_META = new LinkedHashMap<>();

    static {
        TYPE_META.put("TYPE_1", new TypeMeta("1번 개혁가", "정의의 기사", "⚖️", "완벽함과 정의", "잘못되거나 부패한 것"));
        TYPE_META.put("TYPE_2", new TypeMeta("2번 조력가", "빛의 치유사", "🤝", "사랑받고 필요한 존재", "사랑받지 못하는 것"));
        TYPE_META.put("TYPE_3", new TypeMeta("3번 성취가", "전설의 전사", "🏆", "성공과 인정", "실패와 무가치함"));
        TYPE_META.put("TYPE_4", new TypeMeta("4번 예술가", "영혼의 시인", "🎨", "독특한 정체성", "자신만의 정체성 상실"));
        TYPE_META.put("TYPE_5", new TypeMeta("5번 탐구가", "지식의 마법사", "🔬", "지식과 이해", "무능함과 고립"));
        TYPE_META.put("TYPE_6", new TypeMeta("6번 충성가", "수호의 파수꾼", "🛡️", "안전과 지지", "지원 없이 홀로 남겨짐"));
        TYPE_META.put("TYPE_7", new TypeMeta("7번 낙천가", "자유의 탐험가", "🌈", "자유와 행복", "고통과 박탈"));
        TYPE_META.put("TYPE_8", new TypeMeta("8번 도전자", "불굴의 투사", "⚔️", "힘과 자율성", "통제당하는 것"));
        TYPE_META.put("TYPE_9", new TypeMeta("9번 중재자", "평화의 현자", "☮️", "평화와 조화", "갈등과 분리"));
    }

    // 캐릭터 이름 생성 규칙 (mainType + 성향 조합)
    private static final Map<String, String> CHARACTER_ADJECTIVES = Map.of(
        "TYPE_1", "원칙을 지키는",
        "TYPE_2", "따뜻한 마음의",
        "TYPE_3", "빛나는",
        "TYPE_4", "고요한 감성의",
        "TYPE_5", "고요한 관찰자형",
        "TYPE_6", "신중한",
        "TYPE_7", "자유로운",
        "TYPE_8", "강인한",
        "TYPE_9", "평화로운"
    );

    @Override
    public String getTestCode() {
        return "ENNEAGRAM";
    }

    @Override
    public ScoringResult calculate(List<TestQuestion> questions, List<AnswerSubmitRequest> answers) {
        // 1. 차원별(유형별) 점수 합산 (역채점 없음, 가중치 적용)
        Map<String, Double> dimensionScores = aggregateDimensionScores(questions, answers, 5);

        // 2. 점수 내림차순 정렬
        List<Map.Entry<String, Double>> sorted = dimensionScores.entrySet().stream()
            .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
            .collect(Collectors.toList());

        // 3. mainType 선정 (최고점 유형, 동점이면 낮은 번호 우선)
        String mainTypeCode = resolveMainType(sorted);

        // 4. subType 선정 (2위, 3위)
        List<String> subTypeCodes = sorted.stream()
            .filter(e -> !e.getKey().equals(mainTypeCode))
            .limit(2)
            .map(Map.Entry::getKey)
            .collect(Collectors.toList());

        // 5. 0~100 정규화
        double maxPossible = questions.stream()
            .filter(q -> q.getDimensionCode().equals(mainTypeCode))
            .count() * 5.0 * 1.5; // 최대 weight 1.5 고려

        Map<String, Double> normalized = new LinkedHashMap<>();
        for (Map.Entry<String, Double> entry : dimensionScores.entrySet()) {
            // 각 유형의 문항 수 기반 정규화
            long qCount = questions.stream()
                .filter(q -> q.getDimensionCode().equals(entry.getKey()))
                .count();
            double typeMax = qCount * 5.0;
            normalized.put(entry.getKey(), normalize(entry.getValue(), 0, typeMax));
        }

        // 6. RPG 캐릭터 정보 생성
        TypeMeta mainMeta = TYPE_META.get(mainTypeCode);
        String adjective = CHARACTER_ADJECTIVES.getOrDefault(mainTypeCode, "신비로운");
        String characterName = adjective + " " + mainMeta.getCharacterClass();

        // 7. 능력치 계산 (에니어그램 → 7가지 능력치 매핑)
        Map<String, Double> statAbilities = calculateStatAbilities(mainTypeCode, normalized);

        // 8. ScoringResult 빌드
        return ScoringResult.builder()
            .testCode("ENNEAGRAM")
            .mainTypeCode(mainTypeCode)
            .mainType(mainMeta.getName())
            .subTypes(subTypeCodes.stream().map(c -> TYPE_META.get(c).getName()).collect(Collectors.toList()))
            .dimensionScores(normalized)
            .characterName(characterName)
            .characterClass(mainMeta.getCharacterClass())
            .characterEmoji(mainMeta.getEmoji())
            .coreDesire(mainMeta.getCoreDesire())
            .coreFear(mainMeta.getCoreFear())
            .statAbilities(statAbilities)
            .build();
    }

    /**
     * 동점 처리: 낮은 번호 유형 우선 (에니어그램 이론상 낮은 번호가 더 기본 성향)
     */
    private String resolveMainType(List<Map.Entry<String, Double>> sorted) {
        if (sorted.isEmpty()) return "TYPE_5";

        double topScore = sorted.get(0).getValue();
        // 동점인 유형들 추출
        List<String> tied = sorted.stream()
            .filter(e -> Math.abs(e.getValue() - topScore) < 0.01)
            .map(Map.Entry::getKey)
            .collect(Collectors.toList());

        if (tied.size() == 1) return tied.get(0);

        // 동점이면 TYPE_1 < TYPE_2 < ... 순서로 낮은 번호 선택
        return tied.stream()
            .min(Comparator.comparingInt(s -> Integer.parseInt(s.replace("TYPE_", ""))))
            .orElse(tied.get(0));
    }

    /**
     * 에니어그램 유형 → 7가지 능력치 매핑 테이블
     * 실제 프로젝트에서는 DB 테이블로 관리 권장
     */
    private Map<String, Double> calculateStatAbilities(String mainTypeCode, Map<String, Double> scores) {
        Map<String, Double> stat = new LinkedHashMap<>();

        // 에니어그램 인접 유형으로 능력치 계산
        // 실제 값은 mainType + 인접 유형 점수 가중 조합
        double t1 = scores.getOrDefault("TYPE_1", 50.0);
        double t2 = scores.getOrDefault("TYPE_2", 50.0);
        double t3 = scores.getOrDefault("TYPE_3", 50.0);
        double t4 = scores.getOrDefault("TYPE_4", 50.0);
        double t5 = scores.getOrDefault("TYPE_5", 50.0);
        double t6 = scores.getOrDefault("TYPE_6", 50.0);
        double t7 = scores.getOrDefault("TYPE_7", 50.0);
        double t8 = scores.getOrDefault("TYPE_8", 50.0);
        double t9 = scores.getOrDefault("TYPE_9", 50.0);

        stat.put("지능", clamp((t5 * 0.4 + t1 * 0.3 + t4 * 0.2 + t6 * 0.1)));
        stat.put("공감", clamp((t2 * 0.4 + t4 * 0.3 + t9 * 0.2 + t6 * 0.1)));
        stat.put("추진력", clamp((t3 * 0.4 + t8 * 0.3 + t1 * 0.2 + t7 * 0.1)));
        stat.put("감정표현", clamp((t4 * 0.4 + t2 * 0.3 + t7 * 0.2 + t3 * 0.1)));
        stat.put("안정감", clamp((t9 * 0.4 + t6 * 0.3 + t1 * 0.2 + t2 * 0.1)));
        stat.put("모험성", clamp((t7 * 0.4 + t8 * 0.3 + t3 * 0.2 + t5 * 0.1)));
        stat.put("자기통제력", clamp((t1 * 0.4 + t6 * 0.3 + t5 * 0.2 + t9 * 0.1)));

        return stat;
    }

    private double clamp(double val) {
        return Math.min(100, Math.max(0, val));
    }

    // ── 내부 유형 메타 DTO
    @lombok.Getter
    @lombok.AllArgsConstructor
    private static class TypeMeta {
        private final String name;
        private final String characterClass;
        private final String emoji;
        private final String coreDesire;
        private final String coreFear;
    }
}
