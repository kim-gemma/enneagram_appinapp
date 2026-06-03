// ============================================================
// AiAnalysisService.java — AI 해설 생성 서비스
// ============================================================
package com.example.selfmap.service;

import com.example.selfmap.dto.response.AiAnalysisResponse;
import com.example.selfmap.entity.AiAnalysisLog;
import com.example.selfmap.entity.TestResult;
import com.example.selfmap.repository.AiAnalysisLogRepository;
import com.example.selfmap.repository.TestResultRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Slf4j
@Service
@RequiredArgsConstructor
public class AiAnalysisService {

    private final TestResultRepository resultRepository;
    private final AiAnalysisLogRepository analysisLogRepository;
    private final ObjectMapper objectMapper;
    private final RestTemplate restTemplate;

    @Value("${openai.api.key}")
    private String openAiApiKey;

    @Value("${openai.api.model:gpt-4o}")
    private String aiModel;

    // ─────────────────────────────────────────────────────────────
    // 개별 진단 AI 해설
    // ─────────────────────────────────────────────────────────────
    @Transactional
    public AiAnalysisResponse analyzeResult(Long resultId) {
        TestResult result = resultRepository.findByResultIdWithDimensions(resultId)
            .orElseThrow(() -> new IllegalArgumentException("결과를 찾을 수 없습니다: " + resultId));

        // 1. 프롬프트 생성
        String prompt = buildIndividualPrompt(result);

        // 2. OpenAI API 호출
        String rawResponse = callOpenAi(prompt);

        // 3. JSON 파싱
        AiAnalysisResponse analysisResponse = parseAiResponse(rawResponse);

        // 4. 로그 저장
        saveLog(result.getUserId(), resultId, null, rawResponse, analysisResponse);

        // 5. 결과에 AI 분석 완료 표시
        result.setHasAiAnalysis(true);
        resultRepository.save(result);

        return analysisResponse;
    }

    // ─────────────────────────────────────────────────────────────
    // 개별 진단 AI 프롬프트 생성
    // ─────────────────────────────────────────────────────────────
    private String buildIndividualPrompt(TestResult result) {
        // 차원 점수 JSON 문자열 조합
        String dimensionScoresStr = result.getDimensions().stream()
            .map(d -> String.format("  - %s(%s): %.1f점",
                d.getDimensionName() != null ? d.getDimensionName() : d.getDimensionCode(),
                d.getDimensionCode(),
                d.getNormalizedScore()))
            .reduce("", (a, b) -> a + "\n" + b);

        return String.format("""
            당신은 전문 심리 분석가입니다. 아래 심리 진단 결과를 바탕으로 개인화된 심리 해석을 제공해주세요.
            
            ## 진단 정보
            - 진단 유형: %s
            - 메인 유형: %s (%s)
            - 보조 유형: %s
            - 핵심 욕구: %s
            - 핵심 두려움: %s
            
            ## 차원별 점수
            %s
            
            ## 요청 사항
            위 데이터를 기반으로 아래 JSON 형태로만 응답하세요. 다른 텍스트는 포함하지 마세요.
            
            {
              "summary": "2~3문장의 핵심 성격 요약 (한국어, 따뜻하고 공감적 어조)",
              "strengths": ["강점1", "강점2", "강점3"],
              "cautions": ["주의점1", "주의점2"],
              "relationshipPattern": "관계와 연애 패턴 1~2문장",
              "workStyle": "일하는 방식 1~2문장",
              "growthGuide": "성장을 위한 구체적 제안 1~2문장"
            }
            """,
            result.getTestCode(),
            result.getMainType(), result.getMainTypeCode(),
            result.getSubTypes(),
            result.getCoreDesire(),
            result.getCoreFear(),
            dimensionScoresStr
        );
    }

    // ─────────────────────────────────────────────────────────────
    // OpenAI API 호출
    // ─────────────────────────────────────────────────────────────
    private String callOpenAi(String userPrompt) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(openAiApiKey);

        Map<String, Object> body = Map.of(
            "model", aiModel,
            "messages", List.of(
                Map.of("role", "system",
                       "content", "당신은 전문 심리 분석가입니다. 항상 JSON 형태로만 응답합니다."),
                Map.of("role", "user", "content", userPrompt)
            ),
            "temperature", 0.7,
            "max_tokens", 1000,
            "response_format", Map.of("type", "json_object")
        );

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<String> response = restTemplate.postForEntity(
                "https://api.openai.com/v1/chat/completions",
                request,
                String.class
            );

            JsonNode root = objectMapper.readTree(response.getBody());
            return root.path("choices").get(0)
                       .path("message").path("content").asText();
        } catch (Exception e) {
            log.error("OpenAI API 호출 실패", e);
            throw new RuntimeException("AI 분석 요청에 실패했습니다. 잠시 후 다시 시도해주세요.");
        }
    }

    // ─────────────────────────────────────────────────────────────
    // AI 응답 JSON 파싱
    // ─────────────────────────────────────────────────────────────
    private AiAnalysisResponse parseAiResponse(String rawJson) {
        try {
            return objectMapper.readValue(rawJson, AiAnalysisResponse.class);
        } catch (Exception e) {
            log.error("AI 응답 파싱 실패: {}", rawJson, e);
            // 파싱 실패 시 기본 응답
            return AiAnalysisResponse.builder()
                .summary("AI 분석 결과를 처리하는 중 오류가 발생했습니다.")
                .strengths(List.of())
                .cautions(List.of())
                .relationshipPattern("")
                .workStyle("")
                .growthGuide("")
                .build();
        }
    }

    private void saveLog(Long userId, Long resultId, Long reportId,
                         String rawJson, AiAnalysisResponse response) {
        try {
            AiAnalysisLog log = AiAnalysisLog.builder()
                .userId(userId)
                .resultId(resultId)
                .reportId(reportId)
                .aiModel(aiModel)
                .responseJson(rawJson)
                .summary(response.getSummary())
                .strengthsJson(objectMapper.writeValueAsString(response.getStrengths()))
                .cautionsJson(objectMapper.writeValueAsString(response.getCautions()))
                .relationshipPattern(response.getRelationshipPattern())
                .workStyle(response.getWorkStyle())
                .growthGuide(response.getGrowthGuide())
                .status(AiAnalysisLog.AnalysisStatus.COMPLETED)
                .build();
            analysisLogRepository.save(log);
        } catch (Exception ex) {
            // 로그 저장 실패는 비즈니스 로직에 영향 없음
        }
    }
}
