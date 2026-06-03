// ============================================================
// ScoringStrategy.java — 점수 계산 전략 인터페이스
// ============================================================
package com.example.selfmap.strategy;

import com.example.selfmap.dto.request.AnswerSubmitRequest;
import com.example.selfmap.dto.response.ScoringResult;
import com.example.selfmap.entity.TestQuestion;
import java.util.List;
import java.util.Map;

/**
 * 각 진단 유형별 점수 계산 전략 인터페이스.
 * Strategy Pattern으로 분리하여 새 진단 추가 시 구현체만 추가하면 됨.
 */
public interface ScoringStrategy {

    /** 이 전략이 담당하는 진단 코드 */
    String getTestCode();

    /**
     * 핵심 점수 계산 메서드
     * @param questions  해당 진단의 전체 질문 목록 (dimension_code, weight, reverse_scored 포함)
     * @param answers    사용자의 답변 목록 (questionId, selectedOptionId, score)
     * @return ScoringResult (mainType, subTypes, dimensionScores, characterInfo 등)
     */
    ScoringResult calculate(List<TestQuestion> questions, List<AnswerSubmitRequest> answers);

    /**
     * 차원별 원점수 집계 (공통 유틸)
     * dimension_code → 누적 점수 맵 계산 (역채점 포함)
     */
    default Map<String, Double> aggregateDimensionScores(
            List<TestQuestion> questions,
            List<AnswerSubmitRequest> answers,
            int maxScalePoint) {

        // questionId → question 매핑
        Map<Long, TestQuestion> questionMap = new java.util.HashMap<>();
        for (TestQuestion q : questions) {
            questionMap.put(q.getQuestionId(), q);
        }

        // questionId → answer 매핑
        Map<Long, Integer> answerMap = new java.util.HashMap<>();
        for (AnswerSubmitRequest a : answers) {
            answerMap.put(a.getQuestionId(), a.getScore());
        }

        Map<String, Double> dimensionScores = new java.util.LinkedHashMap<>();

        for (TestQuestion q : questions) {
            Integer rawScore = answerMap.get(q.getQuestionId());
            if (rawScore == null) continue;

            // 역채점 처리: (최대점수 + 1) - 원점수
            double score = Boolean.TRUE.equals(q.getReverseScored())
                    ? (maxScalePoint + 1 - rawScore)
                    : rawScore;

            // 가중치 적용
            score *= q.getWeight();

            String dim = q.getDimensionCode();
            dimensionScores.merge(dim, score, Double::sum);
        }

        return dimensionScores;
    }

    /**
     * 0~100점 정규화
     * @param raw   원점수
     * @param min   이론적 최솟값
     * @param max   이론적 최댓값
     */
    default double normalize(double raw, double min, double max) {
        if (max == min) return 50.0;
        return Math.min(100, Math.max(0, (raw - min) / (max - min) * 100));
    }
}
