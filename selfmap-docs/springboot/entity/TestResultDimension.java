// ============================================================
// TestResultDimension.java — 차원별 점수 엔티티
// ============================================================
package com.example.selfmap.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "test_result_dimensions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestResultDimension {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "dimension_id")
    private Long dimensionId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "result_id", nullable = false)
    private TestResult testResult;

    @Column(name = "dimension_code", length = 30, nullable = false)
    private String dimensionCode; // TYPE_1, OPENNESS, SECURE ...

    @Column(name = "dimension_name", length = 50)
    private String dimensionName; // 탐구가, 개방성, 안정형 ...

    @Column(name = "raw_score")
    private Double rawScore;

    @Column(name = "normalized_score")
    private Double normalizedScore; // 0~100

    @Column(name = "rank_in_test")
    private Integer rankInTest; // 해당 진단 내 순위 (1위 = 주요 유형)
}
