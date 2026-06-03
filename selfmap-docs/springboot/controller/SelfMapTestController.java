// ============================================================
// SelfMapTestController.java — 진단 목록/질문 API
// ============================================================
package com.example.selfmap.controller;

import com.example.selfmap.dto.request.AnswerBatchRequest;
import com.example.selfmap.dto.response.*;
import com.example.selfmap.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/self-map")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:3000", "${app.cors.allowed-origins}"})
public class SelfMapTestController {

    private final TestCategoryService categoryService;
    private final TestSessionService sessionService;
    private final TestResultService resultService;
    private final AiAnalysisService aiAnalysisService;
    private final IntegratedReportService reportService;

    // ─── GET /api/self-map/tests
    @GetMapping("/tests")
    public ResponseEntity<List<TestCategoryResponse>> getTestList(
            @RequestParam(required = false) Long userId) {
        return ResponseEntity.ok(categoryService.getTestList(userId));
    }

    // ─── GET /api/self-map/tests/{testCode}/questions
    @GetMapping("/tests/{testCode}/questions")
    public ResponseEntity<List<TestQuestionResponse>> getQuestions(
            @PathVariable String testCode) {
        return ResponseEntity.ok(categoryService.getQuestions(testCode));
    }

    // ─── POST /api/self-map/tests/{testCode}/sessions
    @PostMapping("/tests/{testCode}/sessions")
    public ResponseEntity<SessionCreateResponse> createSession(
            @PathVariable String testCode,
            @RequestBody Map<String, Long> body) {
        Long userId = body.get("userId");
        return ResponseEntity.ok(sessionService.createSession(testCode, userId));
    }

    // ─── POST /api/self-map/sessions/{sessionId}/answers
    @PostMapping("/sessions/{sessionId}/answers")
    public ResponseEntity<Map<String, Integer>> submitAnswers(
            @PathVariable Long sessionId,
            @RequestBody AnswerBatchRequest request) {
        int count = sessionService.saveAnswers(sessionId, request.getAnswers());
        return ResponseEntity.ok(Map.of("submitted", count));
    }

    // ─── POST /api/self-map/sessions/{sessionId}/result
    @PostMapping("/sessions/{sessionId}/result")
    public ResponseEntity<Map<String, Long>> calculateResult(
            @PathVariable Long sessionId) {
        Long resultId = resultService.calculateAndSave(sessionId);
        return ResponseEntity.ok(Map.of("resultId", resultId));
    }

    // ─── GET /api/self-map/results/{resultId}
    @GetMapping("/results/{resultId}")
    public ResponseEntity<TestResultResponse> getResult(
            @PathVariable Long resultId) {
        return ResponseEntity.ok(resultService.getResult(resultId));
    }

    // ─── GET /api/self-map/users/{userId}/results
    @GetMapping("/users/{userId}/results")
    public ResponseEntity<List<TestResultResponse>> getUserResults(
            @PathVariable Long userId) {
        return ResponseEntity.ok(resultService.getUserResults(userId));
    }

    // ─── POST /api/self-map/users/{userId}/integrated-report
    @PostMapping("/users/{userId}/integrated-report")
    public ResponseEntity<Map<String, Long>> createReport(
            @PathVariable Long userId) {
        Long reportId = reportService.createReport(userId);
        return ResponseEntity.ok(Map.of("reportId", reportId));
    }

    // ─── GET /api/self-map/reports/{reportId}
    @GetMapping("/reports/{reportId}")
    public ResponseEntity<IntegratedReportResponse> getReport(
            @PathVariable Long reportId) {
        return ResponseEntity.ok(reportService.getReport(reportId));
    }

    // ─── POST /api/self-map/results/{resultId}/ai-analysis
    @PostMapping("/results/{resultId}/ai-analysis")
    public ResponseEntity<AiAnalysisResponse> analyzeResult(
            @PathVariable Long resultId) {
        return ResponseEntity.ok(aiAnalysisService.analyzeResult(resultId));
    }

    // ─── POST /api/self-map/reports/{reportId}/ai-analysis
    @PostMapping("/reports/{reportId}/ai-analysis")
    public ResponseEntity<AiAnalysisResponse> analyzeReport(
            @PathVariable Long reportId) {
        return ResponseEntity.ok(aiAnalysisService.analyzeReport(reportId));
    }
}
