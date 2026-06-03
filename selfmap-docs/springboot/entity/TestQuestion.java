// ============================================================
// TestQuestion.java — 진단 질문 엔티티
// ============================================================
package com.example.selfmap.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "test_questions")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "question_id")
    private Long questionId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "test_code", nullable = false)
    private TestCategory testCategory;

    @Column(name = "question_text", columnDefinition = "TEXT", nullable = false)
    private String questionText;

    /** 해당 질문이 측정하는 차원 코드 (e.g. TYPE_1, OPENNESS, SECURE) */
    @Column(name = "dimension_code", length = 30)
    private String dimensionCode;

    /** 가중치: 일반 문항은 1.0, 핵심 문항은 1.5 등 */
    @Column(name = "weight")
    @Builder.Default
    private Double weight = 1.0;

    /** 역채점 여부 (빅파이브 등) */
    @Column(name = "reverse_scored")
    @Builder.Default
    private Boolean reverseScored = false;

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex;

    @Enumerated(EnumType.STRING)
    @Column(name = "input_type", length = 20)
    @Builder.Default
    private InputType inputType = InputType.LIKERT_5;

    @OneToMany(mappedBy = "question", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @OrderBy("orderIndex ASC")
    private List<TestQuestionOption> options;

    public enum InputType {
        LIKERT_5, LIKERT_7, CHOICE
    }
}
