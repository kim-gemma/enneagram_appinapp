// ============================================================
// AttachmentScoringStrategy.java — 애착유형 점수 계산
// ============================================================
package com.example.selfmap.strategy;

import com.example.selfmap.dto.request.AnswerSubmitRequest;
import com.example.selfmap.dto.response.ScoringResult;
import com.example.selfmap.entity.TestQuestion;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.stream.Collectors;

@Component
class AttachmentScoringStrategy implements ScoringStrategy {

    private static final Map<String, String[]> TYPE_INFO = Map.of(
        "SECURE",       new String[]{"안정형", "🌳", "든든한 수호자"},
        "ANXIOUS",      new String[]{"불안형", "🌊", "열정적 탐색자"},
        "AVOIDANT",     new String[]{"회피형", "🏔️", "독립적 자유인"},
        "DISORGANIZED", new String[]{"혼란형", "🌀", "복잡한 내면의 여행자"}
    );

    @Override
    public String getTestCode() { return "ATTACHMENT"; }

    @Override
    public ScoringResult calculate(List<TestQuestion> questions, List<AnswerSubmitRequest> answers) {
        Map<String, Double> raw = aggregateDimensionScores(questions, answers, 5);

        // 정규화
        Map<String, Double> normalized = new LinkedHashMap<>();
        for (Map.Entry<String, Double> e : raw.entrySet()) {
            long count = questions.stream()
                .filter(q -> q.getDimensionCode().equals(e.getKey())).count();
            normalized.put(e.getKey(), normalize(e.getValue(), count, count * 5.0));
        }

        // 최고점 유형 = 대표 애착유형
        String mainCode = normalized.entrySet().stream()
            .max(Map.Entry.comparingByValue())
            .map(Map.Entry::getKey)
            .orElse("SECURE");

        String[] meta = TYPE_INFO.getOrDefault(mainCode, new String[]{"안정형", "🌳", "균형 잡힌 탐색자"});

        // 능력치: 애착 관련 4가지 + 파생 2가지
        Map<String, Double> stats = new LinkedHashMap<>();
        stats.put("친밀감 수용",  normalized.getOrDefault("SECURE", 50.0));
        stats.put("감정 표현",    100 - normalized.getOrDefault("AVOIDANT", 50.0));
        stats.put("독립성",       normalized.getOrDefault("AVOIDANT", 50.0));
        stats.put("관계 안정성",  normalized.getOrDefault("SECURE", 50.0));
        stats.put("공감 능력",    (normalized.getOrDefault("ANXIOUS", 50.0) + normalized.getOrDefault("SECURE", 50.0)) / 2);
        stats.put("신뢰 수준",    100 - normalized.getOrDefault("DISORGANIZED", 50.0));

        List<String> subTypes = normalized.entrySet().stream()
            .filter(e -> !e.getKey().equals(mainCode))
            .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
            .limit(2)
            .map(e -> TYPE_INFO.getOrDefault(e.getKey(), new String[]{e.getKey()})[0])
            .collect(Collectors.toList());

        return ScoringResult.builder()
            .testCode("ATTACHMENT")
            .mainTypeCode(mainCode)
            .mainType(meta[0])
            .subTypes(subTypes)
            .dimensionScores(normalized)
            .characterName("관계 속 " + meta[2])
            .characterClass(meta[2])
            .characterEmoji(meta[1])
            .coreDesire("안전하고 의미 있는 연결")
            .coreFear("버려지거나 거절당하는 것")
            .statAbilities(stats)
            .build();
    }
}

// ============================================================
// EqScoringStrategy.java — 감정지능 EQ 점수 계산
// ============================================================
@Component
class EqScoringStrategy implements ScoringStrategy {

    @Override
    public String getTestCode() { return "EQ"; }

    @Override
    public ScoringResult calculate(List<TestQuestion> questions, List<AnswerSubmitRequest> answers) {
        Map<String, Double> raw = aggregateDimensionScores(questions, answers, 5);

        Map<String, Double> normalized = new LinkedHashMap<>();
        Map<String, Long> counts = questions.stream()
            .collect(Collectors.groupingBy(TestQuestion::getDimensionCode, Collectors.counting()));

        for (Map.Entry<String, Double> e : raw.entrySet()) {
            long count = counts.getOrDefault(e.getKey(), 1L);
            normalized.put(e.getKey(), normalize(e.getValue(), count, count * 5.0));
        }

        // 전체 EQ 점수 (4개 평균)
        double avgEq = normalized.values().stream()
            .mapToDouble(Double::doubleValue).average().orElse(50.0);

        // EQ 수준별 캐릭터
        String characterName = avgEq >= 75 ? "감성 지휘자"
                             : avgEq >= 55 ? "균형 잡힌 공감자"
                             : "성장 중인 감정 탐험가";

        // 능력치 = EQ 4개 지표 + 파생
        Map<String, Double> stats = new LinkedHashMap<>();
        stats.put("감정 인식",  normalized.getOrDefault("RECOGNITION", 50.0));
        stats.put("감정 표현",  normalized.getOrDefault("EXPRESSION", 50.0));
        stats.put("자기 조절",  normalized.getOrDefault("REGULATION", 50.0));
        stats.put("타인 공감",  normalized.getOrDefault("EMPATHY", 50.0));
        stats.put("사회적 직관", (normalized.getOrDefault("RECOGNITION", 50.0)
                                + normalized.getOrDefault("EMPATHY", 50.0)) / 2);
        stats.put("스트레스 관리", normalized.getOrDefault("REGULATION", 50.0) * 0.8
                                + normalized.getOrDefault("RECOGNITION", 50.0) * 0.2);

        return ScoringResult.builder()
            .testCode("EQ")
            .mainTypeCode("EQ_OVERALL")
            .mainType(String.format("EQ %.0f점", avgEq))
            .subTypes(List.of(
                String.format("감정인식 %.0f", normalized.getOrDefault("RECOGNITION", 50.0)),
                String.format("자기조절 %.0f", normalized.getOrDefault("REGULATION", 50.0))
            ))
            .dimensionScores(normalized)
            .characterName(characterName)
            .characterClass("감정 지능의 수호자")
            .characterEmoji("🧠")
            .coreDesire("감정의 흐름을 이해하고 조화롭게 살기")
            .coreFear("감정에 압도되거나 공감받지 못하는 것")
            .statAbilities(stats)
            .build();
    }
}

// ============================================================
// ViaStrengthScoringStrategy.java — VIA 강점 점수 계산
// ============================================================
@Component
class ViaStrengthScoringStrategy implements ScoringStrategy {

    private static final Map<String, String> STRENGTH_NAMES = Map.of(
        "CREATIVITY",  "창의성",
        "CURIOSITY",   "호기심",
        "JUDGMENT",    "판단력",
        "LOVE_LEARNING","학구열",
        "PERSPECTIVE", "통찰력",
        "BRAVERY",     "용감성",
        "PERSEVERANCE","끈기",
        "HONESTY",     "정직성",
        "ZEST",        "활력",
        "LOVE",        "사랑",
        "KINDNESS",    "친절",
        "FAIRNESS",    "공정성"
        // 나머지 12개는 실제 구현 시 추가
    );

    @Override
    public String getTestCode() { return "VIA_STRENGTH"; }

    @Override
    public ScoringResult calculate(List<TestQuestion> questions, List<AnswerSubmitRequest> answers) {
        Map<String, Double> raw = aggregateDimensionScores(questions, answers, 5);

        // 각 강점 정규화
        Map<String, Double> normalized = new LinkedHashMap<>();
        Map<String, Long> counts = questions.stream()
            .collect(Collectors.groupingBy(TestQuestion::getDimensionCode, Collectors.counting()));
        for (Map.Entry<String, Double> e : raw.entrySet()) {
            long count = counts.getOrDefault(e.getKey(), 1L);
            normalized.put(e.getKey(), normalize(e.getValue(), count, count * 5.0));
        }

        // 내림차순 정렬 → TOP 5 추출
        List<Map.Entry<String, Double>> sortedStrengths = normalized.entrySet().stream()
            .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
            .collect(Collectors.toList());

        String mainCode = sortedStrengths.isEmpty() ? "CREATIVITY" : sortedStrengths.get(0).getKey();
        String mainName = STRENGTH_NAMES.getOrDefault(mainCode, mainCode);

        List<String> top5 = sortedStrengths.stream()
            .limit(5)
            .map(e -> STRENGTH_NAMES.getOrDefault(e.getKey(), e.getKey()))
            .collect(Collectors.toList());

        // 능력치 = 상위 6개 강점 점수
        Map<String, Double> stats = new LinkedHashMap<>();
        for (int i = 0; i < Math.min(6, sortedStrengths.size()); i++) {
            Map.Entry<String, Double> entry = sortedStrengths.get(i);
            stats.put(STRENGTH_NAMES.getOrDefault(entry.getKey(), entry.getKey()), entry.getValue());
        }

        return ScoringResult.builder()
            .testCode("VIA_STRENGTH")
            .mainTypeCode(mainCode)
            .mainType("TOP 강점: " + mainName)
            .subTypes(top5.size() > 1 ? top5.subList(1, Math.min(5, top5.size())) : List.of())
            .dimensionScores(normalized)
            .characterName(mainName + "의 영웅")
            .characterClass("덕목의 기사")
            .characterEmoji("⚡")
            .coreDesire("자신의 강점으로 세상에 기여하기")
            .coreFear("자신의 잠재력을 발휘하지 못하는 것")
            .statAbilities(stats)
            .build();
    }
}

// ============================================================
// CareerScoringStrategy.java — 커리어 성향 점수 계산
// ============================================================
@Component
class CareerScoringStrategy implements ScoringStrategy {

    private static final Map<String, Map<String, Object>> CAREER_META = new LinkedHashMap<>();

    static {
        CAREER_META.put("LEADER", Map.of(
            "name", "리더형", "emoji", "👑", "class", "비전의 지휘관",
            "jobs", List.of("CEO", "프로젝트 매니저", "팀장", "스타트업 창업자"),
            "collaboration", "목표 설정 후 팀을 이끄는 방식"
        ));
        CAREER_META.put("ANALYST", Map.of(
            "name", "분석형", "emoji", "🔬", "class", "데이터의 현자",
            "jobs", List.of("데이터 사이언티스트", "전략 컨설턴트", "리서처", "퀀트"),
            "collaboration", "데이터 기반 의사결정으로 팀을 지원"
        ));
        CAREER_META.put("EXECUTOR", Map.of(
            "name", "실행형", "emoji", "⚡", "class", "불굴의 실행가",
            "jobs", List.of("개발자", "엔지니어", "운영 매니저", "물류 전문가"),
            "collaboration", "명확한 실행과 빠른 피드백 제공"
        ));
        CAREER_META.put("CREATOR", Map.of(
            "name", "창작형", "emoji", "🎨", "class", "아이디어의 연금술사",
            "jobs", List.of("UX 디자이너", "콘텐츠 크리에이터", "브랜드 매니저", "광고 기획자"),
            "collaboration", "창의적 아이디어로 팀에 새 관점 제공"
        ));
        CAREER_META.put("STABILIZER", Map.of(
            "name", "안정형", "emoji", "🌳", "class", "조직의 든든한 기둥",
            "jobs", List.of("회계사", "HR 매니저", "품질관리", "법무 담당"),
            "collaboration", "안정적 프로세스와 지속성으로 팀 지지"
        ));
    }

    @Override
    public String getTestCode() { return "CAREER"; }

    @Override
    @SuppressWarnings("unchecked")
    public ScoringResult calculate(List<TestQuestion> questions, List<AnswerSubmitRequest> answers) {
        Map<String, Double> raw = aggregateDimensionScores(questions, answers, 5);

        Map<String, Double> normalized = new LinkedHashMap<>();
        Map<String, Long> counts = questions.stream()
            .collect(Collectors.groupingBy(TestQuestion::getDimensionCode, Collectors.counting()));
        for (Map.Entry<String, Double> e : raw.entrySet()) {
            long count = counts.getOrDefault(e.getKey(), 1L);
            normalized.put(e.getKey(), normalize(e.getValue(), count, count * 5.0));
        }

        String mainCode = normalized.entrySet().stream()
            .max(Map.Entry.comparingByValue())
            .map(Map.Entry::getKey)
            .orElse("ANALYST");

        Map<String, Object> meta = CAREER_META.getOrDefault(mainCode, CAREER_META.get("ANALYST"));

        List<String> subTypes = normalized.entrySet().stream()
            .filter(e -> !e.getKey().equals(mainCode))
            .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
            .limit(2)
            .map(e -> (String) CAREER_META.getOrDefault(e.getKey(), Map.of("name", e.getKey())).get("name"))
            .collect(Collectors.toList());

        // 능력치
        Map<String, Double> stats = new LinkedHashMap<>();
        stats.put("리더십",  normalized.getOrDefault("LEADER", 50.0));
        stats.put("분석력",  normalized.getOrDefault("ANALYST", 50.0));
        stats.put("실행력",  normalized.getOrDefault("EXECUTOR", 50.0));
        stats.put("창의성",  normalized.getOrDefault("CREATOR", 50.0));
        stats.put("안정성",  normalized.getOrDefault("STABILIZER", 50.0));
        stats.put("협업력", (normalized.getOrDefault("LEADER", 50.0)
                           + normalized.getOrDefault("STABILIZER", 50.0)) / 2);

        return ScoringResult.builder()
            .testCode("CAREER")
            .mainTypeCode(mainCode)
            .mainType((String) meta.get("name"))
            .subTypes(subTypes)
            .dimensionScores(normalized)
            .characterName((String) meta.get("name") + " " + meta.get("class"))
            .characterClass((String) meta.get("class"))
            .characterEmoji((String) meta.get("emoji"))
            .coreDesire("자신의 역량을 최대한 발휘하는 것")
            .coreFear("자신의 능력을 인정받지 못하는 것")
            .statAbilities(stats)
            .build();
    }
}
