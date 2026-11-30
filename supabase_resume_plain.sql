-- 경력 문장을 쉬운 말로 다시 쓰기
-- 화살표, 더하기 기호, 내부 용어(cutType, IPC, composable 등)를 빼고 읽는 사람이 바로 알 수 있는 말로 바꾼다.
-- 숫자와 사실은 그대로 두고 말투만 바꾼다.
-- 이력서는 외주 경력마다 앞의 3줄만 보여 주므로, 가장 중요한 줄을 앞에 둔다.
-- 통인익스프레스 외주 기간은 2024년이 맞아서 2024.03 - 2024.08 로 고친다.
BEGIN;

-- 동훈아이텍
UPDATE experiences SET
  achievements_ko = ARRAY[
    'Keyrke 프론트엔드를 처음 설계부터 고객사 납품까지 혼자 개발 (팀: 백엔드 3명, 프론트엔드 1명, PM 1명)',
    '현대모비스, 현대오토에버, 현대케피코에 납품해 실제 운영 중',
    '테이블, 폼, 트리 같은 공통 컴포넌트 62종을 먼저 만들어 이후 화면 개발에 재사용',
    '노드 500개가 넘는 조직도 트리 화면 개발 (드래그앤드롭, 여러 개 선택)',
    '수천 건이 쌓이는 로그·인증 기록 테이블에 가상 스크롤 적용',
    '골프장 운영 시스템 HILLMARU (진행 중): 현장에서 요구사항을 듣고 화면 디자인, 개발, 시연까지 맡아 실제 운영에 채택됨'
  ],
  achievements_en = ARRAY[
    'Built the Keyrke frontend alone, from initial design to customer delivery (team: 3 backend, 1 frontend, 1 PM)',
    'Delivered to Hyundai Mobis, Hyundai AutoEver, and Hyundai Kefico, where it runs in production',
    'Built 62 shared components (tables, forms, trees) first and reused them for every later screen',
    'Org chart tree with 500+ nodes, drag and drop, and multi-select',
    'Virtual scrolling for log and auth tables with thousands of rows',
    'HILLMARU golf course operations system (in progress): gathered requirements on site, designed and built the screens, and gave the demo; it was adopted for real operations'
  ]
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa';

-- SnapClub
UPDATE experiences SET
  achievements_ko = ARRAY[
    '기존 WPF 프로그램을 분석해 Electron, React, NestJS로 새로 개발',
    '카메라(Canon), 결제기(Nayax), 프린터(Sinfonia) 연동',
    '인쇄용 사진 합성 기능 개발 (Canvas, 1200×1800px, 사진 배치 10종 이상)',
    '대기, 결제, 촬영, 편집, 꾸미기, QR 다운로드까지 15단계 촬영 흐름 구현',
    '매출 분석, 기기 원격 관리, 프레임 편집을 하는 관리자 페이지 17개 개발',
    '프론트엔드와 서버가 같은 타입을 쓰도록 모노레포(pnpm) 구성',
    '테스트 케이스 66개 작성 (Vitest, Jest, Supertest)'
  ],
  achievements_en = ARRAY[
    'Analyzed the legacy WPF app and rebuilt it with Electron, React, and NestJS',
    'Integrated the camera (Canon), payment terminal (Nayax), and printer (Sinfonia)',
    'Print-quality photo compositing (Canvas, 1200×1800px, 10+ layouts)',
    '15-step booth flow: idle, payment, capture, editing, decorating, and QR download',
    '17 admin pages for sales analytics, remote device management, and frame editing',
    'pnpm monorepo so the frontend and server share the same types',
    '66 test cases (Vitest, Jest, Supertest)'
  ]
WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad';

-- 윈앤티켓
UPDATE experiences SET
  achievements_ko = ARRAY[
    '쇼핑몰, 관리자, 현장 관리 화면 3개를 하나의 React 앱으로 개발 (팀: 풀스택 1명, 백엔드 2명)',
    '코드 분할로 첫 로딩 파일 크기 42% 감소 (580KB에서 336KB, gzip 기준)',
    'Spring Boot, MyBatis, PostgreSQL로 API 50개 이상 설계와 개발',
    'KCP 결제와 포인트 전액 결제 연동',
    'QR·바코드로 현장에서 티켓을 확인하는 기능 개발 (입장 처리 3초 이내)',
    '관리자, 현장 관리자, 파트너 3단계로 권한을 나누고 화면과 API 양쪽에서 확인'
  ],
  achievements_en = ARRAY[
    'Built the storefront, admin, and on-site screens as one React app (team: 1 fullstack, 2 backend)',
    'Cut the initial download by 42% with code splitting (580KB to 336KB gzip)',
    'Designed and built 50+ APIs with Spring Boot, MyBatis, and PostgreSQL',
    'KCP payments and full point payments',
    'On-site ticket check by QR and barcode (entry processed within 3 seconds)',
    'Three permission levels (admin, on-site staff, partner), checked on both screens and APIs'
  ]
WHERE id = '40d7a473-6383-4cfe-8ad3-c335b53c4c09';

-- 통인익스프레스 외주 (기간 2024년으로 수정, 성과 숫자를 앞으로)
UPDATE experiences SET
  period = '2024.03 - 2024.08',
  achievements_ko = ARRAY[
    '종이 계약서를 태블릿 웹앱으로 바꾸는 프로젝트의 프론트엔드 단독 개발 (팀: 백엔드 1명, 프론트엔드 1명, 기획 1명)',
    '현장 계약 처리 시간 평균 25분에서 10분으로 단축',
    '전자서명 완료율 52%에서 87%로 상승',
    '문자로 계약서 링크를 보내고 서명 상태를 실시간으로 표시 (WebSocket)',
    '계약 상태(대기, 서명 중, 완료, 취소) 관리와 관리자 통계 화면 개발'
  ],
  achievements_en = ARRAY[
    'Sole frontend developer moving paper contracts to a tablet web app (team: 1 backend, 1 frontend, 1 planner)',
    'Cut on-site contract time from 25 to 10 minutes on average',
    'Raised the e-signature completion rate from 52% to 87%',
    'Contract links sent by text message, with signing status shown live (WebSocket)',
    'Contract status tracking (pending, signing, done, cancelled) and admin statistics screens'
  ]
WHERE id = '2bd947d2-f8af-4ff8-8303-601e5a39e211';

-- 통인익스프레스 정규직
UPDATE experiences SET
  achievements_ko = ARRAY[
    '홈앤무브 웹사이트 전면 개편: 화면 디자인부터 마크업까지 혼자 담당',
    '디자인과 퍼블리싱을 한 사람이 맡아, 시안을 주고받으며 고치는 과정 없이 진행',
    'Vue.js와 SCSS로 컴포넌트 구조 구성',
    '사내 웹사이트 기능 개발과 유지보수'
  ],
  achievements_en = ARRAY[
    'Full redesign of the Home&Move website, from screen design to markup, on my own',
    'Doing both design and markup removed the back-and-forth of handing off and revising mockups',
    'Component structure with Vue.js and SCSS',
    'Feature work and maintenance on company websites'
  ]
WHERE id = '3dc2e7b3-0942-4e59-b274-cfab00a945a8';

-- 청년줍줍: 카카오 공모전 출품 사실을 한 줄 설명에 붙인다 (이미 있으면 건너뜀)
UPDATE projects SET
  description_ko = rtrim(description_ko, '. ') || '. 카카오 Agentic Player 10 출품작',
  description_en = rtrim(COALESCE(description_en, ''), '. ') || '. Entry for Kakao Agentic Player 10'
WHERE id = 'youth-jupjup' AND description_ko NOT LIKE '%출품%';

COMMIT;
