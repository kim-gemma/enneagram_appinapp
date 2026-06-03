// ============================================================
// TestCategory.java — 진단 카테고리 엔티티
// ============================================================
package com.example.selfmap.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

@Entity
@Table(name = "test_categories")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TestCategory {

    @Id
    @Column(name = "test_code", length = 30)
    private String testCode; // PK: ENNEAGRAM, BIG_FIVE, ...

    @Column(name = "test_name", nullable = false, length = 100)
    private String testName;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "question_count")
    private Integer questionCount;

    @Column(name = "estimated_minutes")
    private Integer estimatedMinutes;

    @Column(name = "icon_emoji", length = 10)
    private String iconEmoji;

    @Column(name = "color_theme", length = 100)
    private String colorTheme;

    @Column(name = "is_active")
    @Builder.Default
    private Boolean isActive = true;

    @Column(name = "display_order")
    private Integer displayOrder;

    @OneToMany(mappedBy = "testCategory", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @OrderBy("orderIndex ASC")
    private List<TestQuestion> questions;
}
