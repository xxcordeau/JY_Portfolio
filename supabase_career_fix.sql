-- 기술경력 페이지와 어긋나는 문구 고치기
-- 1) SnapClub: 장비 연동과 서버 운영도 직접 했으므로 "파트너: 인프라 + 하드웨어"를 뺀다.
-- 2) 윈앤티켓: 첫 로딩 파일 크기를 분리 전후로 다시 빌드해서 잰 값으로 통일한다 (2,648KB에서 562KB).
-- 3) 청년줍줍: "프론트엔드만 하던 제가"는 이전 풀스택 경력과 안 맞아 고친다.
-- 4) 포트폴리오: 지금은 없는 파티클 화면과 예전 기술(Vite, React Router)을 뺀다.
-- 5) 회사에서 진행 중인 프로젝트 네 개(PUUS, HILLMARU, 인증 콘솔, 홈페이지)를 실무 목록에 넣는다.
-- 6) 이력서의 동훈아이텍 경력에 진행 중인 일 두 줄을 더한다.
BEGIN;

-- 1) SnapClub
UPDATE projects SET
  role_ko = '풀스택 (프론트, 서버, 장비 연동, 서버 운영) · 2인 개발팀',
  role_en = 'Fullstack (frontend, server, devices, operations) · team of 2',
  highlights_ko[1] = '2인 개발팀에서 부스 앱, 관리자, 서버, 장비 연동, 서버 운영을 직접 담당',
  highlights_en[1] = 'Team of 2: I built the booth app, admin, server, and device integration, and ran the server'
WHERE id = 'snapclub';

-- 2) 윈앤티켓 (프로젝트와 이력서)
UPDATE projects SET
  highlights_ko[2] = '코드 분할로 첫 로딩 파일 크기 79% 감소 (2,648KB에서 562KB, gzip 기준 687KB에서 170KB)',
  highlights_en[2] = 'Cut the initial bundle by 79% with code splitting (2,648KB to 562KB, or 687KB to 170KB gzipped)',
  solution_ko = replace(solution_ko, '42% 줄였습니다(580KB→336KB)', '79% 줄였습니다(2,648KB에서 562KB)'),
  solution_en = replace(solution_en, 'by 42% (580KB→336KB)', 'by 79% (2,648KB to 562KB)')
WHERE id = 'winnticket';

UPDATE experiences SET
  achievements_ko[2] = '코드 분할로 첫 로딩 파일 크기 79% 감소 (2,648KB에서 562KB)',
  achievements_en[2] = 'Cut the initial bundle size by 79% with code splitting (2,648KB to 562KB)'
WHERE id = '40d7a473-6383-4cfe-8ad3-c335b53c4c09';

-- 3) 청년줍줍
UPDATE projects SET
  full_description_ko = replace(full_description_ko,
    '프론트엔드만 하던 제가 Python(FastMCP)으로 서버를 짜고, Docker로 이미지화해 카카오 클라우드에 배포하기까지 기획→개발→인프라 배포를 처음으로 혼자 끝까지 경험했습니다. 이 프로젝트로 "나는 화면만이 아니라 서비스 전체를 책임질 수 있다"는 자신감을 얻었습니다.',
    '평소 쓰지 않던 Python(FastMCP)으로 서버를 만들고, Docker 이미지로 카카오 클라우드에 배포했습니다. 기획부터 개발, 배포까지 혼자 진행했습니다.'),
  full_description_en = replace(full_description_en,
    'As a frontend-only developer, I challenged myself to write a Python (FastMCP) server, containerize it with Docker, and deploy to Kakao Cloud — experiencing the full cycle from planning to development to infrastructure deployment for the first time, entirely solo. This project gave me confidence that I can take responsibility for an entire service, not just the UI.',
    'I wrote the server in Python (FastMCP), a language I do not usually work in, and deployed it to Kakao Cloud as a Docker image. I handled planning, development, and deployment on my own.')
WHERE id = 'youth-jupjup';

-- 4) 포트폴리오
UPDATE projects SET
  highlights_ko[3] = '이력서와 기술경력을 웹에서 보고 PDF로 저장하는 페이지',
  highlights_en[3] = 'Resume and technical experience pages that can be saved as PDF',
  tech_frontend = ARRAY['React', 'TypeScript', 'Next.js', 'Styled-Components']
WHERE id = 'jy-portfolio';

-- 5) 회사에서 진행 중인 프로젝트 네 개를 실무 목록에 넣는다 (고객사 이름은 통신사, 보험사로만 적는다)
INSERT INTO projects (
  id, project_type, title_ko, title_en, description_ko, description_en,
  full_description_ko, full_description_en, role_ko, role_en, year, tags,
  cover_image_url, tech_frontend, tech_backend, tech_design, tech_others,
  highlights_ko, highlights_en, challenge_ko, challenge_en, solution_ko, solution_en,
  is_featured, sort_order
) VALUES
(
  'puus', 'freelance',
  'PUUS - 통신사 URL 차단 목록 관리 시스템',
  'PUUS - URL block list manager for a telecom',
  '통신사 보안팀이 쓰는 URL 차단 목록 관리 시스템. 프론트엔드를 혼자 맡아 개발 중',
  'A URL block list manager for a telecom security team. I am the only frontend developer, and it is in progress',
  E'통신사 보안팀이 보안 장비에 내려보낼 URL 차단 목록을 등록하고 관리하는 관리자 웹입니다. 기존 시스템을 새로 만드는 일이며, 1차로는 기존 시스템과 함께 돌리는 읽기 전용 화면을, 2차로는 등록과 수정, 변경 기록, 사용자 관리, 2단계 인증 화면을 만들고 있습니다.\n\n서버와 같은 날 개발을 시작해서, 화면이 부를 API를 문서로 먼저 정하고 가짜 서버(목 API)로 화면을 만든 뒤 실제 서버에 하나씩 연결하고 있습니다. 아직 출시 전이라 화면 사진은 싣지 않았습니다.',
  E'An admin web app where a telecom security team registers and manages the URL block lists sent to its security devices. It replaces an existing system. Phase 1 is a read-only view that runs next to the old system, and phase 2 adds create and edit, change history, user management, and two-factor sign-in.\n\nServer and frontend work started on the same day, so we agreed on the API in documents first. I built the screens against a mock API and connect them to the real server one feature at a time. It has not launched yet, so there are no screenshots.',
  '프론트엔드 단독 · 진행 중', 'Sole frontend · in progress', '2026',
  ARRAY['React', 'TypeScript', 'Admin', 'Security'],
  NULL,
  ARRAY['React', 'TypeScript', 'Vite', 'TanStack Query', 'Radix UI', 'React Router'],
  ARRAY[]::text[], ARRAY[]::text[], ARRAY[]::text[],
  ARRAY[
    'URL 관리, 변경 기록, 사용자 관리, 2단계 인증, 접속 IP 제한 등 관리자 화면 전체를 혼자 개발',
    '서버가 나오기 전에 문서로 정한 모양대로 가짜 서버(목 API)를 만들어 화면을 먼저 개발하고, 이후 실제 서버로 전환',
    '1차(읽기 전용)와 2차(등록, 수정) 배포를 같은 코드에서 빌드 설정으로 구분',
    '역할과 운영 모드에 따라 버튼과 메뉴를 보여주는 판단을 권한 함수 한 곳으로 모음',
    '불러오기에 실패한 화면이 빈 목록이나 0으로 보이지 않게 오류 상태를 따로 표시',
    '한국어와 영어 화면, 좁은 화면, 키보드와 터치 사용까지 대응'
  ],
  ARRAY[
    'Built the whole admin on my own: URL management, change history, user management, two-factor sign-in, IP allowlist',
    'Built screens first against a mock API that follows the agreed documents, then switched to the real server',
    'Phase 1 (read-only) and phase 2 (create and edit) ship from the same code through build settings',
    'One permission function decides which buttons and menus show for each role and operating mode',
    'A failed load shows an error state instead of an empty list or a zero',
    'Korean and English screens, narrow screens, and keyboard and touch use are all covered'
  ],
  '서버와 화면 개발이 같은 날 시작해서 화면을 만들 때 부를 API가 없었습니다. 또 1차는 기존 시스템과 함께 돌리는 읽기 전용이고 2차에서 등록과 수정이 열려, 같은 화면이 두 가지 모습으로 나가야 했습니다.',
  'Server and frontend work started on the same day, so there was no API to call while building screens. Phase 1 is also read-only next to the old system while phase 2 opens create and edit, so the same screens had to ship in two forms.',
  '화면은 api 객체 하나만 부르게 하고, 그 뒤에 가짜 서버와 실제 서버를 같은 모양으로 두었습니다. 서버 기능이 준비되면 메뉴 표시 하나만 바꿔 실제 서버에 연결합니다. 배포 차수는 빌드 설정 한 곳에서 정해, 아직 서버가 없는 화면은 메뉴와 주소에서 함께 빠지게 했습니다.',
  'Screens call a single api object, with a mock API and the real API behind it in the same shape. When a server feature is ready, one menu flag connects it to the real server. The phase is set in one build setting, so screens without a server yet drop out of both the menu and the routes.',
  false, 1
),
(
  'hillmaru', 'freelance',
  'HILLMARU - 골프장 통합 운영 시스템',
  'HILLMARU - Golf course operations system',
  '골프장 본사와 지점이 함께 쓰는 통합 관리자 웹. 요구사항 수집부터 디자인, 프론트엔드까지 맡아 개발 중',
  'An operations admin shared by golf course headquarters and branches. I handle requirements, design, and frontend, and it is in progress',
  E'골프장 본사, 운영팀, 지점이 운영 제안과 매출을 함께 보고 결정하는 시스템입니다. 현장에 가서 요구사항을 듣고 화면 디자인, 개발, 시연까지 맡았고, 시연 후 실제 운영에 채택됐습니다.\n\n대시보드, 코스 관리, 매출 관리, 조직 관리 화면을 만들었습니다. 외부 UI 라이브러리 없이 CSS 변수로 디자인 기준을 만들어 밝은 화면과 어두운 화면을 함께 지원합니다. 아직 진행 중이라 화면 사진은 싣지 않았습니다.',
  E'A system where golf course headquarters, operations, and branches review proposals and sales together. I gathered requirements on site, then designed, built, and demoed it, and it was adopted for real operations.\n\nI built the dashboard, course management, sales, and organization screens. The design tokens are plain CSS variables with no external UI library, and both light and dark themes are supported. It is still in progress, so there are no screenshots.',
  '요구사항 수집, 디자인, 프론트엔드 · 진행 중', 'Requirements, design, frontend · in progress', '2026',
  ARRAY['React', 'TypeScript', 'Admin', 'Dashboard'],
  NULL,
  ARRAY['React', 'TypeScript', 'Vite', 'TanStack Query', 'Zustand', 'Recharts'],
  ARRAY[]::text[], ARRAY['Figma'], ARRAY[]::text[],
  ARRAY[
    '현장에서 요구사항을 듣고 화면 디자인, 개발, 시연까지 맡아 실제 운영에 채택됨',
    '대시보드, 코스 관리(홀 상태, 작업 일지), 매출 관리(기간과 채널 필터, 전년 비교) 화면 개발',
    '로그인과 권한 체계, 부서 트리로 보는 조직 관리 화면 개발',
    '가짜 데이터와 실제 서버를 같은 인터페이스로 두어 설정 하나로 전환',
    'AI 챗봇 모듈: API 키가 브라우저에 드러나지 않게 서버를 거쳐 호출하는 구조',
    '외부 UI 라이브러리 없이 CSS 변수로 디자인 기준을 만들고 밝은 화면, 어두운 화면, 한국어, 영어 지원'
  ],
  ARRAY[
    'Gathered requirements on site, designed, built, and demoed the system, which was adopted for real operations',
    'Built the dashboard, course management (hole status, work log), and sales (period and channel filters, year over year)',
    'Built sign-in and permissions, plus an organization screen with a department tree',
    'Mock data and the real server share one interface and switch with a single setting',
    'AI chatbot module that calls the model through the server so the API key never reaches the browser',
    'Design tokens in plain CSS variables with no external UI library, with light and dark themes and Korean and English'
  ],
  NULL, NULL, NULL, NULL,
  false, 2
),
(
  'auth-console', 'freelance',
  '인증 관리자 콘솔 - 보험사 관리자 화면 개편',
  'Auth admin console - Admin rebuild for an insurance company',
  '보험사에서 쓰는 인증 서버의 관리자 콘솔을 Next.js로 다시 만드는 중',
  'Rebuilding the admin console of an authentication server used by an insurance company with Next.js',
  E'보험사에서 쓰는 인증 서버의 관리자 콘솔을 새로 만드는 일입니다. 사용자, 관리자, 감사 기록, 라이선스 화면을 Next.js로 만들고 있습니다.\n\n외부 UI 라이브러리 없이 버튼, 표, 폼, 알림, 창 같은 공용 컴포넌트를 직접 만들어 모든 화면에 씁니다. 아직 진행 중이라 화면 사진은 싣지 않았습니다.',
  E'I am rebuilding the admin console of an authentication server used by an insurance company. The user, admin, audit log, and license screens are built with Next.js.\n\nButtons, tables, forms, alerts, and dialogs are my own shared components with no external UI library. It is still in progress, so there are no screenshots.',
  '프론트엔드 단독 · 진행 중', 'Sole frontend · in progress', '2026',
  ARRAY['Next.js', 'React', 'TypeScript', 'Admin'],
  NULL,
  ARRAY['Next.js', 'React', 'TypeScript', 'styled-components'],
  ARRAY[]::text[], ARRAY[]::text[], ARRAY[]::text[],
  ARRAY[
    '사용자, 관리자, 감사 기록, 라이선스 등 관리자 화면 개발',
    '버튼, 표, 폼, 알림, 창 등 공용 컴포넌트를 외부 라이브러리 없이 직접 제작',
    '사설 인증서를 쓰는 개발 서버에 연결하려고 개발용 API 프록시를 직접 작성'
  ],
  ARRAY[
    'Built the admin screens: users, admins, audit log, license',
    'Made the shared components (buttons, tables, forms, alerts, dialogs) with no external library',
    'Wrote a development API proxy to reach a dev server that uses a self-signed certificate'
  ],
  NULL, NULL, NULL, NULL,
  false, 5
),
(
  'dh-homepage', 'freelance',
  '회사 홈페이지 개편 - 동훈아이텍',
  'Company website redesign - Donghun I-Tech',
  '회사 홈페이지를 새로 만드는 중. 시안 다섯 개와 관리자 화면까지 혼자 제작',
  'Rebuilding the company website. I made five drafts and the admin on my own',
  E'회사 홈페이지를 새로 만드는 일입니다. 시안 다섯 개를 만들어 비교했고, 지금은 다섯 번째 시안을 기준으로 다듬고 있습니다.\n\n개발자가 아니어도 글, 메뉴, 메인 화면 구성을 고칠 수 있게 관리자 화면을 함께 만들었습니다. 프레임워크 없이 HTML, CSS, JavaScript로 만들었습니다. 아직 공개 전이라 화면 사진은 싣지 않았습니다.',
  E'I am rebuilding the company website. I made five design drafts to compare and am now refining the fifth.\n\nI also built an admin so non-developers can edit posts, menus, and the main page layout. It is plain HTML, CSS, and JavaScript with no framework. It is not public yet, so there are no screenshots.',
  '기획안, 디자인, 프론트엔드 단독 · 진행 중', 'Proposal, design, sole frontend · in progress', '2026',
  ARRAY['HTML', 'CSS', 'JavaScript', 'Website'],
  NULL,
  ARRAY['HTML', 'CSS', 'JavaScript'],
  ARRAY[]::text[], ARRAY[]::text[], ARRAY[]::text[],
  ARRAY[
    '시안 다섯 개와 기획안 발표 화면을 직접 제작',
    '관리자 화면에서 메뉴, 메인 화면 구간, 솔루션, 글을 추가하고 지우고 순서를 바꿀 수 있게 개발',
    '지우면 바로 지우고 되돌리기를 주는 방식으로 통일하고, 사용성 점검표를 만들어 넓은 화면과 휴대폰에서 확인',
    '국문과 영문 전환, 좁은 화면 대응',
    '글꼴을 프로젝트 안에 넣어 외부 서버에 기대지 않게 함'
  ],
  ARRAY[
    'Made five design drafts and the proposal presentation screens',
    'Built an admin to add, remove, and reorder menus, main page sections, solutions, and posts',
    'Unified deletion as delete now with undo, and checked the admin against a usability checklist on desktop and phone',
    'Korean and English switching and narrow screen support',
    'Bundled the fonts in the project so it does not depend on an outside server'
  ],
  NULL, NULL, NULL, NULL,
  false, 6
)
ON CONFLICT (id) DO NOTHING;

-- 실무 목록 순서: Keyrke, PUUS, HILLMARU, SnapClub, 윈앤티켓, 인증 콘솔, 홈페이지, 통인
UPDATE projects SET sort_order = CASE id
  WHEN 'keyrke' THEN 0
  WHEN 'puus' THEN 1
  WHEN 'hillmaru' THEN 2
  WHEN 'snapclub' THEN 3
  WHEN 'winnticket' THEN 4
  WHEN 'auth-console' THEN 5
  WHEN 'dh-homepage' THEN 6
  WHEN 'tongin-express' THEN 7
END
WHERE id IN ('keyrke', 'puus', 'hillmaru', 'snapclub', 'winnticket', 'auth-console', 'dh-homepage', 'tongin-express');

-- 6) 이력서의 동훈아이텍 경력에 진행 중인 일 두 줄 추가 (이미 넣었으면 다시 넣지 않는다)
UPDATE experiences SET
  achievements_ko = achievements_ko || ARRAY[
    '통신사 URL 차단 목록 관리 시스템 PUUS (진행 중): 프론트엔드를 혼자 맡아, 서버가 나오기 전에 가짜 서버로 화면을 먼저 만들고 실제 서버에 단계별로 연결',
    '보험사 인증 관리자 콘솔 개편, 회사 홈페이지 개편 (진행 중): 공용 컴포넌트와 관리자 화면까지 직접 제작'
  ],
  achievements_en = achievements_en || ARRAY[
    'PUUS, a URL block list manager for a telecom (in progress): sole frontend, building screens against a mock API before the server existed and connecting them to the real server step by step',
    'Admin console rebuild for an insurance company and the company website redesign (in progress): built the shared components and the admin myself'
  ]
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa'
  AND array_to_string(achievements_ko, ' ') NOT LIKE '%PUUS%';

COMMIT;

-- 확인: 아홉 줄 모두 true 여야 한다
SELECT id,
  CASE id
    WHEN 'snapclub' THEN highlights_ko[1] NOT LIKE '%파트너%'
    WHEN 'winnticket' THEN highlights_ko[2] LIKE '%79%' AND solution_ko NOT LIKE '%42%' AND solution_en NOT LIKE '%42%'
    WHEN 'youth-jupjup' THEN full_description_ko NOT LIKE '%프론트엔드만%' AND full_description_en NOT LIKE '%frontend-only%'
    WHEN 'jy-portfolio' THEN highlights_ko[3] NOT LIKE '%파티클%'
    ELSE project_type = 'freelance'
  END AS fixed
FROM projects
WHERE id IN ('snapclub', 'winnticket', 'youth-jupjup', 'jy-portfolio', 'puus', 'hillmaru', 'auth-console', 'dh-homepage')
UNION ALL
SELECT '이력서', array_to_string(achievements_ko, ' ') LIKE '%PUUS%'
FROM experiences
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa';
