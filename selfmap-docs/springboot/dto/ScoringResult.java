// ============================================================
// ScoringResult.java — Strategy 계산 결과 DTO (내부용)
// ============================================================
package com.example.selfmap.dto.response;

import lombok.*;
import java.util.List;
import java.util.Map;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class ScoringResult {
    private String testCode;
    private String mainTypeCode;
    private String mainType;
    private List<String> subTypes;

    // 차원별 정규화 점수 (0~100)
    private Map<String, Double> dimensionScores;

    // RPG 캐릭터 정보
    private String characterName;
    private String characterClass;
    private String characterEmoji;
    private String coreDesire;
    private String coreFear;

    // 7가지 능력치 (레이더 차트용)
    private Map<String, Double> statAbilities;
}

// ============================================================
// AiAnalysisResponse.java
// ============================================================
/*
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class AiAnalysisResponse {
    private Long analysisId;
    private Long resultId;
    private Long reportId;
    private String summary;
    private List<String> strengths;
    private List<String> cautions;
    private String relationshipPattern;
    private String workStyle;
    private String growthGuide;
    private LocalDateTime createdAt;
}
*/

// ============================================================
// TestResultResponse.java
// ============================================================
/*
@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class TestResultResponse {
    private Long resultId;
    private String testCode;
    private String testName;
    private String characterName;
    private String characterClass;
    private String characterEmoji;
    private String mainType;
    private String mainTypeCode;
    private List<String> subTypes;
    private String coreDesire;
    private String coreFear;
    private List<String> strengths;
    private List<String> weaknesses;
    private String stressPattern;
    private String relationshipPattern;
    private String workStyle;
    private String growthDirection;
    private String templateSummary;
    private List<StatAbilityDto> statAbilities;
    private List<DimensionScoreDto> dimensionScores;
    private Boolean hasAiAnalysis;
    private LocalDateTime createdAt;

    public static TestResultResponse from(TestResult result) {
        // 엔티티 → DTO 변환 (ObjectMapper로 JSON 파싱)
        ...
    }
}
*/
