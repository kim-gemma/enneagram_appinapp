// ============================================================
// AiAnalysisLog.java — AI 해설 로그 엔티티
// ============================================================
package com.example.selfmap.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ai_analysis_logs",
    indexes = {
        @Index(name = "idx_ai_result_id", columnList = "result_id"),
        @Index(name = "idx_ai_report_id", columnList = "report_id")
    })
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AiAnalysisLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "analysis_id")
    private Long analysisId;

    @Column(name = "result_id")
    private Long resultId; // 개별 결과 AI 해설

    @Column(name = "report_id")
    private Long reportId; // 종합 리포트 AI 해설

    @Column(name = "user_id", nullable = false)
    private Long userId;

    @Column(name = "ai_model", length = 50)
    private String aiModel; // gpt-4o, gemini-pro

    @Column(name = "prompt_tokens")
    private Integer promptTokens;

    @Column(name = "completion_tokens")
    private Integer completionTokens;

    /** AI 응답 JSON 전체 저장 */
    @Column(name = "response_json", columnDefinition = "JSON")
    private String responseJson;

    @Column(name = "summary", columnDefinition = "TEXT")
    private String summary;

    @Column(name = "strengths_json", columnDefinition = "JSON")
    private String strengthsJson;

    @Column(name = "cautions_json", columnDefinition = "JSON")
    private String cautionsJson;

    @Column(name = "relationship_pattern", columnDefinition = "TEXT")
    private String relationshipPattern;

    @Column(name = "work_style", columnDefinition = "TEXT")
    private String workStyle;

    @Column(name = "growth_guide", columnDefinition = "TEXT")
    private String growthGuide;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "status", length = 20)
    @Enumerated(EnumType.STRING)
    @Builder.Default
    private AnalysisStatus status = AnalysisStatus.PENDING;

    public enum AnalysisStatus {
        PENDING, COMPLETED, FAILED
    }
}
