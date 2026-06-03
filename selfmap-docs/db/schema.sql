-- ============================================================
-- Self Map DB Schema — MySQL 8.x
-- 공통 다중 진단 구조 (에니어그램 + 5개 확장 가능)
-- ============================================================

SET FOREIGN_KEY_CHECKS = 0;

-- ─────────────────────────────────────────────────────────────
-- 1. 사용자 (기존 서비스 연동용 최소 테이블)
--    실제 서비스에서는 메인 DB의 users 테이블 참조
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
    user_id      BIGINT        NOT NULL AUTO_INCREMENT COMMENT '사용자 PK',
    email        VARCHAR(255)  NOT NULL UNIQUE         COMMENT '이메일',
    nickname     VARCHAR(100)  NOT NULL                COMMENT '닉네임',
    created_at   DATETIME      NOT NULL DEFAULT NOW()  COMMENT '가입일',
    PRIMARY KEY (user_id),
    INDEX idx_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='사용자 테이블';

-- ─────────────────────────────────────────────────────────────
-- 2. 진단 카테고리 (6가지 진단 정의)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS test_categories (
    test_code          VARCHAR(30)   NOT NULL              COMMENT '진단 코드 PK (ENNEAGRAM, BIG_FIVE ...)',
    test_name          VARCHAR(100)  NOT NULL              COMMENT '진단명',
    description        TEXT                                COMMENT '진단 설명',
    question_count     INT           NOT NULL DEFAULT 0    COMMENT '질문 수',
    estimated_minutes  INT           NOT NULL DEFAULT 5    COMMENT '예상 소요 시간(분)',
    icon_emoji         VARCHAR(10)                         COMMENT '아이콘 이모지',
    color_theme        VARCHAR(100)                        COMMENT 'Tailwind 그라디언트 클래스',
    display_order      INT           NOT NULL DEFAULT 0    COMMENT '표시 순서',
    is_active          TINYINT(1)    NOT NULL DEFAULT 1    COMMENT '활성 여부',
    PRIMARY KEY (test_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='진단 카테고리';

-- ─────────────────────────────────────────────────────────────
-- 3. 진단 질문
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS test_questions (
    question_id    BIGINT       NOT NULL AUTO_INCREMENT    COMMENT '질문 PK',
    test_code      VARCHAR(30)  NOT NULL                   COMMENT '진단 코드 FK',
    question_text  TEXT         NOT NULL                   COMMENT '질문 내용',
    dimension_code VARCHAR(30)  NOT NULL                   COMMENT '측정 차원 코드 (TYPE_1, OPENNESS ...)',
    weight         DOUBLE       NOT NULL DEFAULT 1.0       COMMENT '가중치 (기본 1.0, 핵심문항 1.5)',
    reverse_scored TINYINT(1)   NOT NULL DEFAULT 0         COMMENT '역채점 여부',
    order_index    INT          NOT NULL                   COMMENT '질문 표시 순서',
    input_type     ENUM('LIKERT_5','LIKERT_7','CHOICE')
                               NOT NULL DEFAULT 'LIKERT_5' COMMENT 'UI 입력 유형',
    PRIMARY KEY (question_id),
    INDEX idx_question_test_code (test_code),
    INDEX idx_question_dimension (dimension_code),
    CONSTRAINT fk_question_category
        FOREIGN KEY (test_code) REFERENCES test_categories(test_code)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='진단 질문';

-- ─────────────────────────────────────────────────────────────
-- 4. 질문 선택지 (Likert 척도 문항의 선택지 정의)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS test_question_options (
    option_id    BIGINT      NOT NULL AUTO_INCREMENT  COMMENT '선택지 PK',
    question_id  BIGINT      NOT NULL                 COMMENT '질문 FK',
    option_text  VARCHAR(200) NOT NULL                COMMENT '선택지 텍스트',
    score        INT          NOT NULL                COMMENT '선택 시 부여 점수 (1~5 또는 1~7)',
    order_index  INT          NOT NULL                COMMENT '선택지 순서',
    PRIMARY KEY (option_id),
    INDEX idx_option_question (question_id),
    CONSTRAINT fk_option_question
        FOREIGN KEY (question_id) REFERENCES test_questions(question_id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='질문 선택지';

-- ─────────────────────────────────────────────────────────────
-- 5. 진단 세션 (사용자가 진단을 시작한 기록)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS test_sessions (
    session_id    BIGINT      NOT NULL AUTO_INCREMENT  COMMENT '세션 PK',
    user_id       BIGINT      NOT NULL                 COMMENT '사용자 FK',
    test_code     VARCHAR(30) NOT NULL                 COMMENT '진단 코드',
    status        ENUM('IN_PROGRESS','COMPLETED','ABANDONED')
                              NOT NULL DEFAULT 'IN_PROGRESS' COMMENT '세션 상태',
    started_at    DATETIME    NOT NULL DEFAULT NOW()   COMMENT '시작 시각',
    completed_at  DATETIME                             COMMENT '완료 시각',
    PRIMARY KEY (session_id),
    INDEX idx_session_user_test (user_id, test_code),
    INDEX idx_session_status (status),
    CONSTRAINT fk_session_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='진단 세션';

-- ─────────────────────────────────────────────────────────────
-- 6. 사용자 답변
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS test_answers (
    answer_id          BIGINT  NOT NULL AUTO_INCREMENT  COMMENT '답변 PK',
    session_id         BIGINT  NOT NULL                 COMMENT '세션 FK',
    question_id        BIGINT  NOT NULL                 COMMENT '질문 FK',
    selected_option_id BIGINT  NOT NULL                 COMMENT '선택한 선택지 FK',
    score              INT     NOT NULL                 COMMENT '실제 부여 점수 (역채점 미적용 원점수)',
    answered_at        DATETIME NOT NULL DEFAULT NOW()  COMMENT '답변 시각',
    PRIMARY KEY (answer_id),
    UNIQUE KEY uk_answer_session_question (session_id, question_id),
    INDEX idx_answer_session (session_id),
    CONSTRAINT fk_answer_session
        FOREIGN KEY (session_id) REFERENCES test_sessions(session_id)
        ON DELETE CASCADE,
    CONSTRAINT fk_answer_question
        FOREIGN KEY (question_id) REFERENCES test_questions(question_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='사용자 답변';

-- ─────────────────────────────────────────────────────────────
-- 7. 진단 결과
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS test_results (
    result_id            BIGINT        NOT NULL AUTO_INCREMENT  COMMENT '결과 PK',
    user_id              BIGINT        NOT NULL                 COMMENT '사용자 FK',
    test_code            VARCHAR(30)   NOT NULL                 COMMENT '진단 코드',
    session_id           BIGINT        NOT NULL UNIQUE          COMMENT '세션 FK (1:1)',
    -- RPG 캐릭터
    character_name       VARCHAR(100)                           COMMENT 'RPG 캐릭터명',
    character_class      VARCHAR(100)                           COMMENT 'RPG 직업명',
    character_emoji      VARCHAR(10)                            COMMENT '캐릭터 이모지',
    -- 유형 결과
    main_type            VARCHAR(50)                            COMMENT '메인 유형명',
    main_type_code       VARCHAR(30)                            COMMENT '메인 유형 코드',
    sub_types            JSON                                   COMMENT '보조 유형 배열 ["4번 예술가",...]',
    -- 핵심 분석
    core_desire          VARCHAR(200)                           COMMENT '핵심 욕구',
    core_fear            VARCHAR(200)                           COMMENT '핵심 두려움',
    strengths            JSON                                   COMMENT '강점 배열',
    weaknesses           JSON                                   COMMENT '약점 배열',
    stress_pattern       TEXT                                   COMMENT '스트레스 패턴',
    relationship_pattern TEXT                                   COMMENT '관계 패턴',
    work_style           TEXT                                   COMMENT '일하는 방식',
    growth_direction     TEXT                                   COMMENT '성장 방향',
    template_summary     TEXT                                   COMMENT 'DB 템플릿 요약',
    -- 상태
    has_ai_analysis      TINYINT(1)    NOT NULL DEFAULT 0       COMMENT 'AI 해설 완료 여부',
    created_at           DATETIME      NOT NULL DEFAULT NOW()   COMMENT '결과 생성 시각',
    PRIMARY KEY (result_id),
    INDEX idx_result_user (user_id),
    INDEX idx_result_test_code (test_code),
    INDEX idx_result_created (user_id, created_at DESC),
    CONSTRAINT fk_result_user
        FOREIGN KEY (user_id) REFERENCES users(user_id),
    CONSTRAINT fk_result_session
        FOREIGN KEY (session_id) REFERENCES test_sessions(session_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='진단 결과';

-- ─────────────────────────────────────────────────────────────
-- 8. 차원별 점수 (결과 세부 수치)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS test_result_dimensions (
    dimension_id      BIGINT      NOT NULL AUTO_INCREMENT  COMMENT '차원 점수 PK',
    result_id         BIGINT      NOT NULL                 COMMENT '결과 FK',
    dimension_code    VARCHAR(30) NOT NULL                 COMMENT '차원 코드 (TYPE_1, OPENNESS ...)',
    dimension_name    VARCHAR(50)                          COMMENT '차원 한글명',
    raw_score         DOUBLE      NOT NULL DEFAULT 0       COMMENT '원점수',
    normalized_score  DOUBLE      NOT NULL DEFAULT 0       COMMENT '0~100 정규화 점수',
    rank_in_test      INT                                  COMMENT '진단 내 순위',
    PRIMARY KEY (dimension_id),
    INDEX idx_dim_result (result_id),
    CONSTRAINT fk_dim_result
        FOREIGN KEY (result_id) REFERENCES test_results(result_id)
        ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='차원별 점수';

-- ─────────────────────────────────────────────────────────────
-- 9. 종합 리포트 (여러 진단 완료 후 종합 분석)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS integrated_reports (
    report_id            BIGINT   NOT NULL AUTO_INCREMENT  COMMENT '리포트 PK',
    user_id              BIGINT   NOT NULL                 COMMENT '사용자 FK',
    completed_tests      JSON     NOT NULL                 COMMENT '완료 진단 코드 배열',
    report_summary       TEXT                              COMMENT '전체 요약',
    common_traits        JSON                              COMMENT '공통 특성 배열',
    overall_strengths    JSON                              COMMENT '전반적 강점 배열',
    overall_cautions     JSON                              COMMENT '전반적 주의점 배열',
    personality_profile  TEXT                              COMMENT '종합 성격 프로필',
    relationship_insight TEXT                              COMMENT '관계 인사이트',
    career_insight       TEXT                              COMMENT '커리어 인사이트',
    growth_roadmap       TEXT                              COMMENT '성장 로드맵',
    has_ai_analysis      TINYINT(1) NOT NULL DEFAULT 0    COMMENT 'AI 해설 완료 여부',
    created_at           DATETIME   NOT NULL DEFAULT NOW() COMMENT '생성 시각',
    PRIMARY KEY (report_id),
    INDEX idx_report_user (user_id),
    CONSTRAINT fk_report_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='종합 리포트';

-- ─────────────────────────────────────────────────────────────
-- 10. AI 해설 로그
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ai_analysis_logs (
    analysis_id          BIGINT       NOT NULL AUTO_INCREMENT  COMMENT 'AI 해설 PK',
    user_id              BIGINT       NOT NULL                 COMMENT '사용자 FK',
    result_id            BIGINT                                COMMENT '개별 결과 FK (nullable)',
    report_id            BIGINT                                COMMENT '리포트 FK (nullable)',
    ai_model             VARCHAR(50)                           COMMENT '사용 AI 모델',
    prompt_tokens        INT                                   COMMENT '프롬프트 토큰 수',
    completion_tokens    INT                                   COMMENT '응답 토큰 수',
    response_json        JSON                                  COMMENT 'AI 전체 응답 JSON',
    summary              TEXT                                  COMMENT '요약',
    strengths_json       JSON                                  COMMENT '강점 배열',
    cautions_json        JSON                                  COMMENT '주의점 배열',
    relationship_pattern TEXT                                  COMMENT '관계 패턴',
    work_style           TEXT                                  COMMENT '일하는 방식',
    growth_guide         TEXT                                  COMMENT '성장 가이드',
    status               ENUM('PENDING','COMPLETED','FAILED')
                                      NOT NULL DEFAULT 'PENDING' COMMENT 'AI 처리 상태',
    created_at           DATETIME     NOT NULL DEFAULT NOW()   COMMENT '생성 시각',
    PRIMARY KEY (analysis_id),
    INDEX idx_ai_result (result_id),
    INDEX idx_ai_report (report_id),
    INDEX idx_ai_user (user_id),
    CONSTRAINT fk_ai_user
        FOREIGN KEY (user_id) REFERENCES users(user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='AI 해설 로그';

-- ─────────────────────────────────────────────────────────────
-- 11. 결과 템플릿 (유형별 고정 해설 텍스트)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS result_templates (
    template_id          BIGINT      NOT NULL AUTO_INCREMENT  COMMENT '템플릿 PK',
    test_code            VARCHAR(30) NOT NULL                 COMMENT '진단 코드',
    type_code            VARCHAR(30) NOT NULL                 COMMENT '유형 코드 (TYPE_1, OPENNESS ...)',
    summary              TEXT                                 COMMENT '요약 텍스트',
    strengths            JSON                                 COMMENT '강점 목록',
    weaknesses           JSON                                 COMMENT '약점 목록',
    stress_pattern       TEXT                                 COMMENT '스트레스 패턴',
    relationship_pattern TEXT                                 COMMENT '관계 패턴',
    work_style           TEXT                                 COMMENT '일하는 방식',
    growth_direction     TEXT                                 COMMENT '성장 방향',
    PRIMARY KEY (template_id),
    UNIQUE KEY uk_template_type (test_code, type_code),
    INDEX idx_template_test (test_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  COMMENT='유형별 결과 템플릿';

SET FOREIGN_KEY_CHECKS = 1;

-- ─────────────────────────────────────────────────────────────
-- ERD 관계 요약
-- ─────────────────────────────────────────────────────────────
--
-- users (1) ──────────── (N) test_sessions
--                              │
-- test_categories (1) ────── (N) test_questions
--                              │         │
-- test_questions (1) ──── (N) test_question_options
--                              │
-- test_sessions (1) ──────── (N) test_answers ──── (N:1) test_questions
--                              │
-- test_sessions (1) ─────── (1) test_results
--                              │
-- test_results (1) ────────── (N) test_result_dimensions
--                              │
-- test_results (1) ────────── (0..1) ai_analysis_logs
--
-- users (1) ──────────── (N) integrated_reports
-- integrated_reports (1) ─ (0..1) ai_analysis_logs
