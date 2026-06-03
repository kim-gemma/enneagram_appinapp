// ============================================================
// TestResultService.java — 점수 계산 + 결과 저장 핵심 서비스
// ============================================================
package com.example.selfmap.service;

import com.example.selfmap.dto.request.AnswerSubmitRequest;
import com.example.selfmap.dto.response.ScoringResult;
import com.example.selfmap.dto.response.TestResultResponse;
import com.example.selfmap.entity.*;
import com.example.selfmap.repository.*;
import com.example.selfmap.strategy.ScoringStrategy;
import com.example.selfmap.strategy.ScoringStrategyFactory;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TestResultService {

    private final TestSessionRepository sessionRepository;
    private final TestQuestionRepository questionRepository;
    private final TestAnswerRepository answerRepository;
    private final TestResultRepository resultRepository;
    private final ScoringStrategyFactory scoringFactory;
    private final ObjectMapper objectMapper;
    private final ResultTemplateService templateService; // 템플릿 텍스트 조회

    /**
     * 점수 계산 + 결과 저장
     * POST /api/self-map/sessions/{sessionId}/result
     */
    @Transactional
    public Long calculateAndSave(Long sessionId) {
        // 1. 세션 조회 (완료 여부 확인)
        TestSession session = sessionRepository.findById(sessionId)
            .orElseThrow(() -> new IllegalArgumentException("세션을 찾을 수 없습니다: " + sessionId));

        if (session.getStatus() == TestSession.SessionStatus.COMPLETED) {
            // 이미 결과가 있으면 기존 resultId 반환
            return resultRepository.findBySession(session)
                .map(TestResult::getResultId)
                .orElseThrow(() -> new IllegalStateException("완료된 세션이지만 결과가 없습니다."));
        }

        // 2. 질문 및 답변 조회
        String testCode = session.getTestCode();
        List<TestQuestion> questions = questionRepository.findByTestCategoryTestCodeOrderByOrderIndex(testCode);
        List<TestAnswer> savedAnswers = answerRepository.findBySession(session);

        // TestAnswer → AnswerSubmitRequest 변환
        List<AnswerSubmitRequest> answers = savedAnswers.stream()
            .map(a -> AnswerSubmitRequest.builder()
                .questionId(a.getQuestion().getQuestionId())
                .selectedOptionId(a.getSelectedOptionId())
                .score(a.getScore())
                .build())
            .collect(Collectors.toList());

        // 3. Strategy로 점수 계산
        ScoringStrategy strategy = scoringFactory.getStrategy(testCode);
        ScoringResult scoringResult = strategy.calculate(questions, answers);

        // 4. 템플릿 텍스트 조회 (DB에서 유형별 해설 가져오기)
        ResultTemplate template = templateService.getTemplate(testCode, scoringResult.getMainTypeCode());

        // 5. TestResult 엔티티 저장
        TestResult result = TestResult.builder()
            .userId(session.getUserId())
            .testCode(testCode)
            .session(session)
            .characterName(scoringResult.getCharacterName())
            .characterClass(scoringResult.getCharacterClass())
            .characterEmoji(scoringResult.getCharacterEmoji())
            .mainType(scoringResult.getMainType())
            .mainTypeCode(scoringResult.getMainTypeCode())
            .subTypes(toJson(scoringResult.getSubTypes()))
            .coreDesire(scoringResult.getCoreDesire())
            .coreFear(scoringResult.getCoreFear())
            .strengths(toJson(template.getStrengths()))
            .weaknesses(toJson(template.getWeaknesses()))
            .stressPattern(template.getStressPattern())
            .relationshipPattern(template.getRelationshipPattern())
            .workStyle(template.getWorkStyle())
            .growthDirection(template.getGrowthDirection())
            .templateSummary(template.getSummary())
            .build();

        TestResult saved = resultRepository.save(result);

        // 6. 차원별 점수 저장
        saveDimensions(saved, scoringResult);

        // 7. 세션 완료 처리
        session.complete();
        sessionRepository.save(session);

        return saved.getResultId();
    }

    private void saveDimensions(TestResult result, ScoringResult scoringResult) {
        Map<String, Double> scores = scoringResult.getDimensionScores();
        List<TestResultDimension> dimensions = new java.util.ArrayList<>();

        int rank = 1;
        for (Map.Entry<String, Double> entry : scores.entrySet()) {
            TestResultDimension dim = TestResultDimension.builder()
                .testResult(result)
                .dimensionCode(entry.getKey())
                .normalizedScore(entry.getValue())
                .rawScore(entry.getValue())
                .rankInTest(rank++)
                .build();
            dimensions.add(dim);
        }
        result.setDimensions(dimensions);
    }

    private String toJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (Exception e) {
            return "[]";
        }
    }

    /**
     * 사용자의 모든 결과 조회
     */
    @Transactional(readOnly = true)
    public List<TestResultResponse> getUserResults(Long userId) {
        return resultRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
            .map(TestResultResponse::from)
            .collect(Collectors.toList());
    }
}
