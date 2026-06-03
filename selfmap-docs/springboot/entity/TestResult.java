// ============================================================
// TestResult.java — 진단 결과 엔티티
// ============================================================
package com.example.selfmap.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "test_results",
    indexes = {
        @Index(name = "idx_result_user", columnList = "user_id"),
        @Index(name = "idx_result_test_code", columnList = "test_code")
    })
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "result_id")
    private Long resultId;

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "test_code", length = 30, nullable = false)
    private String testCode;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "session_id", nullable = false)
    private TestSession session;

    // ── RPG 캐릭터 정보
    @Column(name = "character_name", length = 100)
    private String characterName;

    @Column(name = "character_class", length = 100)
    private String characterClass;

    @Column(name = "character_emoji", length = 10)
    private String characterEmoji;

    // ── 주요 결과
    @Column(name = "main_type", length = 50)
    private String mainType;

    @Column(name = "main_type_code", length = 30)
    private String mainTypeCode;

    /** JSON 배열로 저장: ["4번 예술가", "9번 중재자"] */
    @Column(name = "sub_types", columnDefinition = "JSON")
    private String subTypes;

    // ── 핵심 분석 텍스트
    @Column(name = "core_desire", length = 200)
    private String coreDesire;

    @Column(name = "core_fear", length = 200)
    private String coreFear;

    @Column(name = "strengths", columnDefinition = "JSON")
    private String strengths; // ["분석력", "독립심", ...]

    @Column(name = "weaknesses", columnDefinition = "JSON")
    private String weaknesses;

    @Column(name = "stress_pattern", columnDefinition = "TEXT")
    private String stressPattern;

    @Column(name = "relationship_pattern", columnDefinition = "TEXT")
    private String relationshipPattern;

    @Column(name = "work_style", columnDefinition = "TEXT")
    private String workStyle;

    @Column(name = "growth_direction", columnDefinition = "TEXT")
    private String growthDirection;

    @Column(name = "template_summary", columnDefinition = "TEXT")
    private String templateSummary;

    /** 차원별 점수 (OneToMany) */
    @OneToMany(mappedBy = "testResult", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<TestResultDimension> dimensions;

    @Column(name = "has_ai_analysis")
    @Builder.Default
    private Boolean hasAiAnalysis = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
}
