-- ============================================================
-- Self Map Seed Data — 초기 개발용 데이터
-- 포트폴리오용 자체 문항 (기존 검사 문항 미사용)
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- 1. test_categories (6개 진단)
-- ─────────────────────────────────────────────────────────────
INSERT INTO test_categories (test_code, test_name, description, question_count, estimated_minutes, icon_emoji, color_theme, display_order) VALUES
('ENNEAGRAM',    '에니어그램',       '9가지 성격 유형으로 핵심 욕망과 두려움을 탐구합니다',              18, 10, '🔮', 'from-purple-500 to-indigo-600', 1),
('BIG_FIVE',     '빅파이브 OCEAN',   '개방성·성실성·외향성·친화성·신경성 5가지 지표 분석',              10,  5, '🌊', 'from-blue-500 to-cyan-500',    2),
('ATTACHMENT',   '애착유형 검사',    '연애와 인간관계에서 나타나는 애착 패턴을 분석합니다',              8,  4, '💞', 'from-rose-500 to-pink-500',    3),
('EQ',           '감정지능 EQ',      '감정 인식·표현·조절·공감 능력을 4가지 지표로 분석합니다',          8,  4, '🧠', 'from-amber-500 to-orange-500', 4),
('VIA_STRENGTH', 'VIA 강점 검사',   '나만의 핵심 강점 TOP 5를 발견합니다',                               12,  6, '⚡', 'from-yellow-500 to-lime-500',  5),
('CAREER',       '커리어 성향 검사', '일하는 방식과 추천 직무·협업 스타일을 분석합니다',                  10,  5, '🚀', 'from-emerald-500 to-teal-600', 6);

-- ─────────────────────────────────────────────────────────────
-- 2. 테스트 사용자
-- ─────────────────────────────────────────────────────────────
INSERT INTO users (user_id, email, nickname) VALUES
(1, 'test@example.com', '테스트유저');

-- ─────────────────────────────────────────────────────────────
-- 3. 에니어그램 질문 (18개, 각 유형 2문항씩)
-- dimension_code: TYPE_1 ~ TYPE_9
-- ─────────────────────────────────────────────────────────────
INSERT INTO test_questions (test_code, question_text, dimension_code, weight, reverse_scored, order_index, input_type) VALUES
-- TYPE_1 (개혁가)
('ENNEAGRAM', '나는 옳고 그름에 대한 기준이 분명하고, 그것을 지키는 것이 중요하다고 생각한다', 'TYPE_1', 1.0, 0, 1,  'LIKERT_5'),
('ENNEAGRAM', '내 주변이 정돈되지 않거나 일이 제대로 되지 않으면 마음이 불편하다', 'TYPE_1', 1.5, 0, 10, 'LIKERT_5'),

-- TYPE_2 (조력가)
('ENNEAGRAM', '나는 다른 사람이 무엇을 필요로 하는지 금방 알아채고 도와주고 싶어진다', 'TYPE_2', 1.0, 0, 2,  'LIKERT_5'),
('ENNEAGRAM', '나는 사람들에게 필요한 존재가 되는 것에서 큰 보람을 느낀다', 'TYPE_2', 1.5, 0, 11, 'LIKERT_5'),

-- TYPE_3 (성취가)
('ENNEAGRAM', '나는 목표를 세우고 달성할 때 가장 에너지가 넘친다', 'TYPE_3', 1.0, 0, 3,  'LIKERT_5'),
('ENNEAGRAM', '다른 사람에게 성공적이고 유능한 사람으로 보이는 것이 나에게 중요하다', 'TYPE_3', 1.5, 0, 12, 'LIKERT_5'),

-- TYPE_4 (예술가)
('ENNEAGRAM', '나는 평범하지 않고 나만의 독특한 감성과 정체성이 있다고 느낀다', 'TYPE_4', 1.0, 0, 4,  'LIKERT_5'),
('ENNEAGRAM', '나는 감정의 깊이와 풍부함을 다른 사람보다 더 강하게 느끼는 편이다', 'TYPE_4', 1.5, 0, 13, 'LIKERT_5'),

-- TYPE_5 (탐구가)
('ENNEAGRAM', '나는 무언가를 깊이 이해하고 싶어서 혼자 조용히 공부하거나 연구하는 시간이 좋다', 'TYPE_5', 1.0, 0, 5,  'LIKERT_5'),
('ENNEAGRAM', '사람들과 오래 어울리면 에너지가 소진된다고 느끼며, 혼자만의 시간이 꼭 필요하다', 'TYPE_5', 1.5, 0, 14, 'LIKERT_5'),

-- TYPE_6 (충성가)
('ENNEAGRAM', '나는 믿을 수 있는 사람과 안정적인 환경이 있을 때 비로소 편안함을 느낀다', 'TYPE_6', 1.0, 0, 6,  'LIKERT_5'),
('ENNEAGRAM', '예상치 못한 변화나 불확실한 상황에서 걱정과 불안이 높아지는 편이다', 'TYPE_6', 1.5, 0, 15, 'LIKERT_5'),

-- TYPE_7 (낙천가)
('ENNEAGRAM', '나는 새로운 경험과 가능성을 탐색하는 것을 좋아하며 지루함을 잘 못 참는다', 'TYPE_7', 1.0, 0, 7,  'LIKERT_5'),
('ENNEAGRAM', '부정적인 감정이나 고통스러운 상황에서 빠르게 긍정적인 것으로 관심을 돌리는 편이다', 'TYPE_7', 1.5, 0, 16, 'LIKERT_5'),

-- TYPE_8 (도전자)
('ENNEAGRAM', '나는 직접적이고 강하게 자신의 의견을 표현하는 것을 두려워하지 않는다', 'TYPE_8', 1.0, 0, 8,  'LIKERT_5'),
('ENNEAGRAM', '부당하거나 약자를 억압하는 상황에서는 강하게 맞서야 한다고 생각한다', 'TYPE_8', 1.5, 0, 17, 'LIKERT_5'),

-- TYPE_9 (중재자)
('ENNEAGRAM', '나는 갈등 상황을 불편하게 느끼며, 조화로운 분위기를 만들기 위해 노력한다', 'TYPE_9', 1.0, 0, 9,  'LIKERT_5'),
('ENNEAGRAM', '다른 사람의 의견과 내 의견이 다를 때, 충돌을 피하기 위해 내 생각을 말하지 않는 경우가 있다', 'TYPE_9', 1.5, 0, 18, 'LIKERT_5');

-- ─────────────────────────────────────────────────────────────
-- 4. 빅파이브 OCEAN 질문 (10개)
-- dimension_code: OPENNESS, CONSCIENTIOUSNESS, EXTRAVERSION, AGREEABLENESS, NEUROTICISM
-- ─────────────────────────────────────────────────────────────
INSERT INTO test_questions (test_code, question_text, dimension_code, weight, reverse_scored, order_index, input_type) VALUES
('BIG_FIVE', '나는 예술, 음악, 문학 등 창의적 분야에 깊은 관심이 있다',                   'OPENNESS',          1.0, 0, 1, 'LIKERT_5'),
('BIG_FIVE', '나는 일상적이고 익숙한 방식보다 새로운 방법을 시도하는 것을 좋아한다',     'OPENNESS',          1.0, 0, 2, 'LIKERT_5'),
('BIG_FIVE', '나는 계획을 세우고 그것을 성실히 따르는 사람이다',                          'CONSCIENTIOUSNESS', 1.0, 0, 3, 'LIKERT_5'),
('BIG_FIVE', '나는 세세한 것에도 주의를 기울이며 실수를 잘 하지 않는 편이다',             'CONSCIENTIOUSNESS', 1.0, 0, 4, 'LIKERT_5'),
('BIG_FIVE', '나는 사람들과 어울릴 때 활력이 생기고, 모임에서 말을 많이 하는 편이다',    'EXTRAVERSION',      1.0, 0, 5, 'LIKERT_5'),
('BIG_FIVE', '나는 조용히 혼자 있는 것보다 사람들과 함께하는 것이 더 좋다',              'EXTRAVERSION',      1.0, 1, 6, 'LIKERT_5'), -- 역채점 주의
('BIG_FIVE', '나는 다른 사람의 감정을 배려하며, 친절하게 대하는 것을 중요하게 생각한다', 'AGREEABLENESS',     1.0, 0, 7, 'LIKERT_5'),
('BIG_FIVE', '나는 경쟁보다 협력을 선호하고, 다른 사람과 사이좋게 지내는 것이 편하다',   'AGREEABLENESS',     1.0, 0, 8, 'LIKERT_5'),
('BIG_FIVE', '나는 스트레스 상황에서 감정이 격해지거나 불안해지는 편이다',                'NEUROTICISM',       1.0, 0, 9, 'LIKERT_5'),
('BIG_FIVE', '나는 사소한 일에도 걱정이 많고 기분 변화가 잦은 편이다',                   'NEUROTICISM',       1.0, 0,10, 'LIKERT_5');

-- ─────────────────────────────────────────────────────────────
-- 5. 애착유형 질문 (8개)
-- dimension_code: SECURE, ANXIOUS, AVOIDANT, DISORGANIZED
-- ─────────────────────────────────────────────────────────────
INSERT INTO test_questions (test_code, question_text, dimension_code, weight, reverse_scored, order_index, input_type) VALUES
('ATTACHMENT', '나는 가까운 사람과 깊이 연결되어 있다는 느낌을 받을 때 안심이 된다',          'SECURE',       1.0, 0, 1, 'LIKERT_5'),
('ATTACHMENT', '나는 관계 속에서 상대가 나를 떠나지 않을까 하는 불안을 종종 느낀다',           'ANXIOUS',      1.5, 0, 2, 'LIKERT_5'),
('ATTACHMENT', '나는 감정적으로 너무 가까워지면 불편해져서 혼자만의 공간이 필요하다',           'AVOIDANT',     1.5, 0, 3, 'LIKERT_5'),
('ATTACHMENT', '나는 상대를 원하면서도 가까워지면 밀어내고 싶어지는 혼란을 느낀 적이 있다',    'DISORGANIZED', 1.0, 0, 4, 'LIKERT_5'),
('ATTACHMENT', '나는 믿는 사람에게 내 감정과 고민을 편하게 털어놓을 수 있다',                  'SECURE',       1.5, 0, 5, 'LIKERT_5'),
('ATTACHMENT', '나는 연락이 늦게 오면 혹시 내가 잘못한 건 아닐까 생각하며 걱정이 된다',        'ANXIOUS',      1.0, 0, 6, 'LIKERT_5'),
('ATTACHMENT', '나는 누군가와 가까워질수록 의존하게 될까봐 거리를 두는 편이다',                 'AVOIDANT',     1.0, 0, 7, 'LIKERT_5'),
('ATTACHMENT', '나는 친밀한 관계에서 기쁨과 두려움이 동시에 느껴지는 경험을 한 적이 있다',    'DISORGANIZED', 1.5, 0, 8, 'LIKERT_5');

-- ─────────────────────────────────────────────────────────────
-- 6. EQ 질문 (8개)
-- dimension_code: RECOGNITION, EXPRESSION, REGULATION, EMPATHY
-- ─────────────────────────────────────────────────────────────
INSERT INTO test_questions (test_code, question_text, dimension_code, weight, reverse_scored, order_index, input_type) VALUES
('EQ', '나는 내가 지금 어떤 감정을 느끼고 있는지 명확히 알 수 있다',               'RECOGNITION', 1.0, 0, 1, 'LIKERT_5'),
('EQ', '나는 특별한 이유 없이 감정이 변해도, 나중에 돌아보면 원인을 찾을 수 있다', 'RECOGNITION', 1.5, 0, 2, 'LIKERT_5'),
('EQ', '나는 내 감정을 표현해야 할 때 적절한 방식으로 전달할 수 있다',             'EXPRESSION',  1.0, 0, 3, 'LIKERT_5'),
('EQ', '나는 화가 났을 때 그 감정을 솔직하게 표현할 수 있다',                     'EXPRESSION',  1.5, 0, 4, 'LIKERT_5'),
('EQ', '나는 강한 감정이 올라올 때 행동하기 전에 잠시 멈추고 생각할 수 있다',      'REGULATION',  1.5, 0, 5, 'LIKERT_5'),
('EQ', '나는 스트레스 상황에서 감정을 조절하며 안정을 유지하는 편이다',            'REGULATION',  1.0, 0, 6, 'LIKERT_5'),
('EQ', '나는 상대방의 표정이나 말투에서 감정 상태를 잘 파악하는 편이다',           'EMPATHY',     1.0, 0, 7, 'LIKERT_5'),
('EQ', '나는 다른 사람이 힘든 상황에 있을 때 그 감정을 함께 느끼며 이해할 수 있다','EMPATHY',     1.5, 0, 8, 'LIKERT_5');

-- ─────────────────────────────────────────────────────────────
-- 7. VIA 강점 질문 (12개, 6가지 강점 각 2문항)
-- ─────────────────────────────────────────────────────────────
INSERT INTO test_questions (test_code, question_text, dimension_code, weight, reverse_scored, order_index, input_type) VALUES
('VIA_STRENGTH', '나는 기존의 방식에 의문을 품고 새로운 해결책을 생각해내는 것을 즐긴다',     'CREATIVITY',    1.0, 0,  1, 'LIKERT_5'),
('VIA_STRENGTH', '나는 일상에서 새로운 것을 만들거나 표현하는 활동에서 에너지를 얻는다',       'CREATIVITY',    1.0, 0,  2, 'LIKERT_5'),
('VIA_STRENGTH', '나는 두렵더라도 옳다고 생각하는 일은 용기 있게 행동할 수 있다',             'BRAVERY',       1.0, 0,  3, 'LIKERT_5'),
('VIA_STRENGTH', '나는 어렵고 불편한 상황에서도 내가 옳다고 믿는 것을 지켜낸다',              'BRAVERY',       1.0, 0,  4, 'LIKERT_5'),
('VIA_STRENGTH', '나는 주변 사람들이 힘들 때 자연스럽게 도움을 제공하고 싶어진다',            'KINDNESS',      1.0, 0,  5, 'LIKERT_5'),
('VIA_STRENGTH', '나는 작은 친절이라도 실천하는 것이 삶에서 중요하다고 생각한다',             'KINDNESS',      1.0, 0,  6, 'LIKERT_5'),
('VIA_STRENGTH', '나는 규칙이나 결정이 모든 사람에게 공평하게 적용되어야 한다고 생각한다',    'FAIRNESS',      1.0, 0,  7, 'LIKERT_5'),
('VIA_STRENGTH', '나는 나 자신에게도 다른 사람에게도 동일한 기준을 적용하려고 노력한다',      'FAIRNESS',      1.0, 0,  8, 'LIKERT_5'),
('VIA_STRENGTH', '나는 모르는 것이 있으면 그 원인과 배경이 궁금해서 깊이 파고드는 편이다',    'CURIOSITY',     1.0, 0,  9, 'LIKERT_5'),
('VIA_STRENGTH', '나는 새로운 주제나 분야를 탐색하는 과정 자체가 즐겁다',                     'CURIOSITY',     1.0, 0, 10, 'LIKERT_5'),
('VIA_STRENGTH', '나는 결과가 나오기까지 오래 걸려도 포기하지 않고 끝까지 해내는 편이다',     'PERSEVERANCE',  1.0, 0, 11, 'LIKERT_5'),
('VIA_STRENGTH', '나는 어려운 과정도 성장의 일부로 받아들이며 꾸준히 이어나갈 수 있다',       'PERSEVERANCE',  1.0, 0, 12, 'LIKERT_5');

-- ─────────────────────────────────────────────────────────────
-- 8. 커리어 성향 질문 (10개)
-- dimension_code: LEADER, ANALYST, EXECUTOR, CREATOR, STABILIZER
-- ─────────────────────────────────────────────────────────────
INSERT INTO test_questions (test_code, question_text, dimension_code, weight, reverse_scored, order_index, input_type) VALUES
('CAREER', '나는 팀의 방향을 설정하고 사람들을 이끄는 역할이 적성에 맞는다',                'LEADER',     1.5, 0,  1, 'LIKERT_5'),
('CAREER', '나는 불확실한 상황에서 결단을 내리고 책임을 지는 것을 두려워하지 않는다',       'LEADER',     1.0, 0,  2, 'LIKERT_5'),
('CAREER', '나는 데이터와 논리를 기반으로 문제를 분석하고 최적의 답을 찾는 것이 즐겁다',   'ANALYST',    1.5, 0,  3, 'LIKERT_5'),
('CAREER', '나는 복잡한 정보를 정리하고 패턴을 발견하는 것에서 성취감을 느낀다',           'ANALYST',    1.0, 0,  4, 'LIKERT_5'),
('CAREER', '나는 계획보다 실행이 빠르며, 일단 시작하고 조정해 나가는 스타일이다',          'EXECUTOR',   1.5, 0,  5, 'LIKERT_5'),
('CAREER', '나는 구체적인 결과물을 만들어내는 것에서 가장 큰 보람을 느낀다',               'EXECUTOR',   1.0, 0,  6, 'LIKERT_5'),
('CAREER', '나는 새로운 아이디어를 내고 그것을 독창적인 방식으로 표현하는 것을 즐긴다',    'CREATOR',    1.5, 0,  7, 'LIKERT_5'),
('CAREER', '나는 틀을 깨는 창의적 접근방식이 기존 방식보다 더 효과적이라고 믿는다',        'CREATOR',    1.0, 0,  8, 'LIKERT_5'),
('CAREER', '나는 변화보다 일관성 있고 예측 가능한 환경에서 가장 잘 일할 수 있다',          'STABILIZER', 1.0, 0,  9, 'LIKERT_5'),
('CAREER', '나는 시스템과 프로세스를 정리하고 지속 가능하게 유지하는 역할이 잘 맞는다',    'STABILIZER', 1.5, 0, 10, 'LIKERT_5');

-- ─────────────────────────────────────────────────────────────
-- 9. 각 질문의 선택지 (LIKERT_5 공통 선택지 생성)
-- 주의: 실제 구현 시 question_id를 조회하여 삽입해야 함
-- 아래는 개념적 예시 (프로시저 또는 앱에서 초기화 처리 권장)
-- ─────────────────────────────────────────────────────────────
-- 방법 1: stored procedure로 일괄 생성
DELIMITER //
CREATE PROCEDURE IF NOT EXISTS insert_likert5_options()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE qid BIGINT;
    DECLARE cur CURSOR FOR
        SELECT question_id FROM test_questions WHERE input_type = 'LIKERT_5';
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

    OPEN cur;
    read_loop: LOOP
        FETCH cur INTO qid;
        IF done THEN LEAVE read_loop; END IF;

        -- 기존 선택지가 없을 때만 삽입
        IF NOT EXISTS (SELECT 1 FROM test_question_options WHERE question_id = qid) THEN
            INSERT INTO test_question_options (question_id, option_text, score, order_index) VALUES
            (qid, '전혀 그렇지 않다', 1, 1),
            (qid, '그렇지 않다',      2, 2),
            (qid, '보통이다',         3, 3),
            (qid, '그렇다',           4, 4),
            (qid, '매우 그렇다',     5, 5);
        END IF;
    END LOOP;
    CLOSE cur;
END //
DELIMITER ;

CALL insert_likert5_options();

-- ─────────────────────────────────────────────────────────────
-- 10. 결과 템플릿 (에니어그램 9개 유형)
-- ─────────────────────────────────────────────────────────────
INSERT INTO result_templates
(test_code, type_code, summary, strengths, weaknesses, stress_pattern, relationship_pattern, work_style, growth_direction)
VALUES
('ENNEAGRAM', 'TYPE_1',
 '당신은 높은 기준과 원칙을 가진 완벽주의자입니다.',
 '["객관적 판단력","일관성","성실함","책임감"]',
 '["완벽주의로 인한 스트레스","비판적 성향","유연성 부족"]',
 '스트레스 상황에서 더욱 엄격해지고 타인을 비판하거나 비난하는 경향이 있습니다.',
 '기준이 높아 갈등이 생길 수 있지만, 신뢰와 원칙을 지키는 관계를 추구합니다.',
 '품질과 정확성을 중시하며, 체계적이고 올바른 방식으로 일을 처리합니다.',
 '완벽하지 않아도 괜찮다는 자기 수용 연습이 필요합니다.'),

('ENNEAGRAM', 'TYPE_5',
 '당신은 조용히 관찰하고 깊게 이해하려는 성향이 강합니다.',
 '["분석력","독립심","집중력","전문성"]',
 '["감정 표현 어려움","고립 경향","실행 지연"]',
 '스트레스 상황에서 더욱 내면으로 움츠러들고 분석에 집착하는 경향이 있습니다.',
 '가까워지고 싶지만 혼자만의 시간이 절대적으로 필요합니다.',
 '독립적으로 깊게 파고드는 업무에서 빛을 발합니다.',
 '생각을 정리한 뒤 작은 실행으로 옮기는 연습이 필요합니다.');

-- 나머지 7개 유형 템플릿은 유사한 구조로 추가
-- TYPE_2, TYPE_3, TYPE_4, TYPE_6, TYPE_7, TYPE_8, TYPE_9

-- ─────────────────────────────────────────────────────────────
-- question_count 업데이트 (seed 후 실행)
-- ─────────────────────────────────────────────────────────────
UPDATE test_categories tc
SET question_count = (
    SELECT COUNT(*) FROM test_questions tq WHERE tq.test_code = tc.test_code
);
