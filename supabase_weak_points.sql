-- 윈앤티켓 "API 50개 이상" 문구를 빼고, 팀 구성과 협업 내용을 이력서와 프로젝트에 맞춘다.
-- Supabase SQL Editor에서 한 번 실행한다. 여러 번 실행해도 결과는 같다.

-- 1. 이력서: 윈앤티켓 경력에서 API 개수 빼기
UPDATE experiences SET
  achievements_ko = array_replace(achievements_ko,
    'Spring Boot, MyBatis, PostgreSQL로 API 50개 이상 설계와 개발',
    'Spring Boot, MyBatis, PostgreSQL로 서버 API 설계와 개발'),
  achievements_en = array_replace(achievements_en,
    'Designed and built 50+ APIs with Spring Boot, MyBatis, and PostgreSQL',
    'Designed and built server APIs with Spring Boot, MyBatis, and PostgreSQL')
WHERE id = '40d7a473-6383-4cfe-8ad3-c335b53c4c09';

-- 2. 프로젝트: 윈앤티켓에서 API 개수 빼기, 영어의 "Solo" 표현을 3인 팀에 맞게 고치기
UPDATE projects SET
  role_ko = '풀스택 개발 · 3인 팀',
  role_en = 'Fullstack · team of 3',
  highlights_ko = array_replace(highlights_ko,
    'Spring Boot + MyBatis + PostgreSQL 기반 RESTful API 50+ 엔드포인트 설계·구현',
    'Spring Boot + MyBatis + PostgreSQL 기반 RESTful API 설계·구현'),
  highlights_en = array_replace(array_replace(highlights_en,
    'Spring Boot + MyBatis + PostgreSQL RESTful API — 50+ endpoints designed and implemented',
    'Spring Boot + MyBatis + PostgreSQL RESTful APIs designed and implemented'),
    'Solo fullstack — designed and built 3 systems (shop, admin, field manager) as a unified React app',
    'Fullstack: designed and built 3 systems (shop, admin, field manager) as one React app (team: 1 fullstack, 2 backend)')
WHERE id = 'winnticket';

-- 3. 프로젝트: PUUS를 4인 팀으로 표시하고 협업 방식 한 줄 추가
UPDATE projects SET
  role_ko = '프론트엔드 1명 · 4인 팀 · 진행 중',
  role_en = 'Frontend · team of 4 · in progress',
  highlights_ko = CASE WHEN '네 명이 한 저장소에서 기능별 브랜치로 일하고, 기능마다 API 문서를 먼저 확정한 뒤 화면을 개발' = ANY(highlights_ko)
    THEN highlights_ko
    ELSE array_append(highlights_ko, '네 명이 한 저장소에서 기능별 브랜치로 일하고, 기능마다 API 문서를 먼저 확정한 뒤 화면을 개발') END,
  highlights_en = CASE WHEN 'Four of us work in one repository on feature branches, and each feature starts from an agreed API document' = ANY(highlights_en)
    THEN highlights_en
    ELSE array_append(highlights_en, 'Four of us work in one repository on feature branches, and each feature starts from an agreed API document') END
WHERE id = 'puus';

-- 4. 이력서: PUUS 줄에 팀과 협업 방식 넣기
UPDATE experiences SET
  achievements_ko = array_replace(achievements_ko,
    '통신사 URL 차단 목록 관리 시스템 PUUS (진행 중): 프론트엔드를 혼자 맡아, 서버가 나오기 전에 가짜 서버로 화면을 먼저 만들고 실제 서버에 단계별로 연결',
    '통신사 URL 차단 목록 관리 시스템 PUUS (진행 중): 4인 팀의 프론트엔드를 맡아, 기능마다 API를 문서로 먼저 정하고 가짜 서버로 화면을 만든 뒤 실제 서버에 단계별로 연결'),
  achievements_en = array_replace(achievements_en,
    'PUUS, a URL block list manager for a telecom (in progress): sole frontend, building screens against a mock API before the server existed and connecting them to the real server step by step',
    'PUUS, a URL block list manager for a telecom (in progress): frontend on a team of 4, agreeing each API in a document first, building screens against a mock API, then connecting them to the real server step by step')
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa';

-- 5. 이력서: SnapClub 테스트 줄을 지금 저장소 기준으로 고치고 PR, 자동 검사 내용 넣기
UPDATE experiences SET
  achievements_ko = array_replace(achievements_ko,
    '테스트 케이스 66개 작성 (Vitest, Jest, Supertest)',
    '2인 팀에서 PR로 코드를 합치고, PR마다 테스트와 타입 검사를 자동 실행 (테스트 파일 50개, GitHub Actions)'),
  achievements_en = array_replace(achievements_en,
    'Wrote 66 test cases (Vitest, Jest, Supertest)',
    'Merged through pull requests on a team of 2, with tests and type checks run on every PR (50 test files, GitHub Actions)')
WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad';

UPDATE projects SET
  highlights_ko = array_replace(highlights_ko,
    '66개 테스트 케이스 (Vitest + Jest + Supertest)',
    '테스트 파일 50개, PR마다 서버 테스트와 관리자 테스트, 부스 앱 타입 검사 자동 실행 (GitHub Actions)'),
  highlights_en = array_replace(highlights_en,
    '66 test cases (Vitest + Jest + Supertest)',
    '50 test files, with server tests, admin tests, and a booth type check run on every PR (GitHub Actions)')
WHERE id = 'snapclub';

-- 확인: 모두 true 여야 한다
SELECT
  (SELECT NOT (array_to_string(achievements_ko, '|') ~ '50개' OR array_to_string(achievements_en, '|') ~ '50\+')
     FROM experiences WHERE id = '40d7a473-6383-4cfe-8ad3-c335b53c4c09') AS winn_resume_ok,
  (SELECT NOT (array_to_string(highlights_ko, '|') ~ '50\+' OR array_to_string(highlights_en, '|') ~ '50\+' OR role_en ~ 'Solo')
     FROM projects WHERE id = 'winnticket') AS winn_project_ok,
  (SELECT role_ko ~ '4인 팀' AND array_to_string(highlights_ko, '|') ~ '네 명이' FROM projects WHERE id = 'puus') AS puus_project_ok,
  (SELECT array_to_string(achievements_ko, '|') ~ '4인 팀의 프론트엔드' FROM experiences WHERE id = '04547563-b910-45e8-ace4-614f761f45fa') AS puus_resume_ok,
  (SELECT array_to_string(achievements_ko, '|') ~ '테스트 파일 50개' FROM experiences WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad') AS snap_resume_ok,
  (SELECT array_to_string(highlights_ko, '|') ~ '테스트 파일 50개' FROM projects WHERE id = 'snapclub') AS snap_project_ok;
