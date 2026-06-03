// ============================================================
// ScoringStrategyFactory.java — Strategy 팩토리
// ============================================================
package com.example.selfmap.strategy;

import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * ScoringStrategyFactory
 * Spring이 ScoringStrategy 구현체들을 자동으로 주입.
 * 새 진단 추가 시: 구현체 + @Component 만 추가하면 자동 등록.
 */
@Component
public class ScoringStrategyFactory {

    private final Map<String, ScoringStrategy> strategies;

    public ScoringStrategyFactory(List<ScoringStrategy> strategyList) {
        // testCode → Strategy 매핑
        this.strategies = strategyList.stream()
            .collect(Collectors.toMap(
                ScoringStrategy::getTestCode,
                Function.identity()
            ));
    }

    /**
     * testCode에 해당하는 Strategy 반환
     * @throws IllegalArgumentException testCode가 등록되지 않은 경우
     */
    public ScoringStrategy getStrategy(String testCode) {
        ScoringStrategy strategy = strategies.get(testCode.toUpperCase());
        if (strategy == null) {
            throw new IllegalArgumentException(
                "지원하지 않는 진단 유형입니다: " + testCode +
                ". 지원 목록: " + strategies.keySet()
            );
        }
        return strategy;
    }

    /** 등록된 모든 진단 코드 목록 */
    public List<String> getSupportedTestCodes() {
        return List.copyOf(strategies.keySet());
    }

    /** 특정 testCode가 지원되는지 확인 */
    public boolean isSupported(String testCode) {
        return strategies.containsKey(testCode.toUpperCase());
    }
}

// ============================================================
// 나머지 Strategy 구현체 요약 (전체 코드는 간결하게)
// ============================================================

/*
@Component
class AttachmentScoringStrategy implements ScoringStrategy {
    // 4가지 유형: SECURE(안정형), ANXIOUS(불안형), AVOIDANT(회피형), DISORGANIZED(혼란형)
    // 가장 높은 유형 → 대표 애착유형
    // 능력치: 친밀감 수용, 감정 표현, 독립성, 관계 안정성
}

@Component
class EqScoringStrategy implements ScoringStrategy {
    // 4가지 지표: RECOGNITION(감정인식), EXPRESSION(표현), REGULATION(조절), EMPATHY(공감)
    // 각 지표 0~100 정규화
    // 능력치: 감정인식, 감정표현, 자기조절, 타인공감, 사회적직관, 스트레스관리
}

@Component
class ViaStrengthScoringStrategy implements ScoringStrategy {
    // 24개 강점 중 TOP 5 추출
    // mainType = 1위 강점, subTypes = 2~5위
    // 강점별 점수를 레이더 차트로 시각화
}

@Component
class CareerScoringStrategy implements ScoringStrategy {
    // 5가지 유형: LEADER, ANALYST, EXECUTOR, CREATOR, STABILIZER
    // 주요 유형 + 추천 직무 + 협업 스타일 매핑
    // 능력치: 리더십, 분석력, 실행력, 창의성, 안정성
}
*/
