-- 골프장 운영 시스템의 이름을 자사 솔루션 이름 GOOS로 바꾸고, SnapClub 3호점 소식을 넣는다.
-- Supabase SQL Editor에서 한 번 실행한다. 여러 번 실행해도 결과는 같다.
-- 프로젝트 주소(/projects/hillmaru)는 그대로 둔다.

-- 1. 프로젝트: HILLMARU 를 GOOS 로
UPDATE projects SET
  title_ko = 'GOOS - 골프장 운영 시스템',
  title_en = 'GOOS - Golf course operations system',
  description_ko = '골프장 본사와 지점이 함께 쓰는 자사 운영 솔루션. 요구사항 수집부터 디자인, 프론트엔드까지 맡아 개발 중',
  description_en = 'An in-house operations product shared by golf course headquarters and branches. I handle requirements, design, and frontend, and it is in progress',
  full_description_ko = E'골프장 본사, 운영팀, 지점이 예약 현황과 매출을 보고 운영 안건을 결재하는 시스템(Golf Operation OS)입니다. HILLMARU 골프장 현장에 가서 요구사항을 듣고 화면 디자인, 개발, 시연까지 맡았고, 시연 후 실제 운영에 채택됐습니다.\n\n처음에는 대시보드, 코스 관리, 매출 관리, 조직 관리 화면을 시제품으로 만들어 시연했습니다. 지금은 현황 달력, 안건 결재, 통계, 고객 문자 발송 화면을 만들고 있습니다. 아직 진행 중이라 화면 사진은 싣지 않았습니다.',
  full_description_en = E'A system (Golf Operation OS) where golf course headquarters, operations, and branches review bookings and sales and approve operating proposals. I gathered requirements on site at the HILLMARU golf courses, then designed, built, and demoed it, and it was adopted for real operations.\n\nThe first prototype covered the dashboard, course management, sales, and organization screens. I am now building the status calendar, proposal approval, statistics, and customer text message screens. It is still in progress, so there are no screenshots.',
  highlights_ko = CASE WHEN '서버에서 자료를 못 받은 것과 정말 없는 것을 구분해, 못 받으면 이유와 다시 불러오기를 표시' = ANY(highlights_ko)
    THEN highlights_ko
    ELSE highlights_ko || ARRAY[
      '서버에서 자료를 못 받은 것과 정말 없는 것을 구분해, 못 받으면 이유와 다시 불러오기를 표시',
      '처음 쓰는 사람을 위한 화면 사용법과 안건 올리기 연습 기능 개발'] END,
  highlights_en = CASE WHEN 'Screens tell a failed load apart from empty data, showing the reason and a retry button' = ANY(highlights_en)
    THEN highlights_en
    ELSE highlights_en || ARRAY[
      'Screens tell a failed load apart from empty data, showing the reason and a retry button',
      'Built an in-app guide and a practice mode for submitting proposals, for first-time users'] END
WHERE id = 'hillmaru';

-- 2. 이력서: 동훈아이텍 경력의 HILLMARU 를 GOOS 로
UPDATE experiences SET
  description_ko = replace(description_ko, '골프장 운영 시스템 HILLMARU의', '자사 골프장 운영 솔루션 GOOS의'),
  description_en = replace(description_en, 'for HILLMARU, a golf course operations system', 'for GOOS, our in-house golf course operations product'),
  achievements_ko = array_replace(achievements_ko,
    '골프장 운영 시스템 HILLMARU (진행 중): 현장에서 요구사항을 듣고 화면 디자인, 개발, 시연까지 맡아 실제 운영에 채택됨',
    '자사 골프장 운영 솔루션 GOOS (진행 중): 골프장 현장에서 요구사항을 듣고 화면 디자인, 개발, 시연까지 맡아 실제 운영에 채택됨'),
  achievements_en = array_replace(achievements_en,
    'HILLMARU golf course operations system (in progress): gathered requirements on site, designed and built the UI, and ran the demo that led to its adoption',
    'GOOS, our in-house golf course operations product (in progress): gathered requirements on site, designed and built the UI, and ran the demo that led to its adoption')
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa';

-- 3. SnapClub: 3호점과 팝업 매장 내용 추가
UPDATE experiences SET
  achievements_ko = CASE WHEN '현재 3호점까지 열었고 팝업 매장도 3회 이상 운영' = ANY(achievements_ko) THEN achievements_ko
    ELSE array_append(achievements_ko, '현재 3호점까지 열었고 팝업 매장도 3회 이상 운영') END,
  achievements_en = CASE WHEN 'Three stores open so far, plus more than three pop-ups' = ANY(achievements_en) THEN achievements_en
    ELSE array_append(achievements_en, 'Three stores open so far, plus more than three pop-ups') END
WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad';

UPDATE projects SET
  highlights_ko = CASE WHEN '현재 3호점까지 열었고 팝업 매장도 3회 이상 운영' = ANY(highlights_ko) THEN highlights_ko
    ELSE array_append(highlights_ko, '현재 3호점까지 열었고 팝업 매장도 3회 이상 운영') END,
  highlights_en = CASE WHEN 'Three stores open so far, plus more than three pop-ups' = ANY(highlights_en) THEN highlights_en
    ELSE array_append(highlights_en, 'Three stores open so far, plus more than three pop-ups') END
WHERE id = 'snapclub';

-- 확인: 모두 true 여야 한다
SELECT
  (SELECT title_ko ~ '^GOOS' AND array_to_string(highlights_ko, '|') ~ '다시 불러오기' FROM projects WHERE id = 'hillmaru') AS goos_project_ok,
  (SELECT description_ko ~ 'GOOS' AND array_to_string(achievements_ko, '|') ~ 'GOOS' AND NOT array_to_string(achievements_ko, '|') ~ 'HILLMARU'
     FROM experiences WHERE id = '04547563-b910-45e8-ace4-614f761f45fa') AS goos_resume_ok,
  (SELECT array_to_string(achievements_ko, '|') ~ '3호점' FROM experiences WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad') AS snap_resume_ok,
  (SELECT array_to_string(highlights_ko, '|') ~ '3호점' FROM projects WHERE id = 'snapclub') AS snap_project_ok;
