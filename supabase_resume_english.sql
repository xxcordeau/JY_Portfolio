-- 영어 이력서 문장 다듬기 (한국어는 건드리지 않음)
-- 영문 이력서 관례대로 각 줄을 동사 과거형으로 시작하고, "screens" 같은 한국어식 표현을 자연스러운 영어로 바꾼다.
-- 사실과 숫자는 그대로.
BEGIN;

-- 동훈아이텍
UPDATE experiences SET achievements_en = ARRAY[
  'Built the Keyrke frontend on my own, from initial design to customer delivery (team: 3 backend, 1 frontend, 1 PM)',
  'Shipped to Hyundai Mobis, Hyundai AutoEver, and Hyundai Kefico, where it runs in production',
  'Built 62 shared components (tables, forms, trees) up front and reused them across every later page',
  'Built an org chart tree with 500+ nodes, drag and drop, and multi-select',
  'Added virtual scrolling to log and auth tables with thousands of rows',
  'HILLMARU golf course operations system (in progress): gathered requirements on site, designed and built the UI, and ran the demo that led to its adoption'
]
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa';

-- SnapClub
UPDATE experiences SET achievements_en = ARRAY[
  'Reverse-engineered a legacy WPF kiosk app and rebuilt it with Electron, React, and NestJS',
  'Integrated the camera (Canon), payment terminal (Nayax), and printer (Sinfonia)',
  'Built print-quality photo compositing (Canvas, 1200×1800px, 10+ layouts)',
  'Implemented a 15-step booth flow: idle, payment, capture, editing, decorating, and QR download',
  'Built 17 admin pages for sales analytics, remote device management, and frame editing',
  'Set up a pnpm monorepo so the frontend and server share the same types',
  'Wrote 66 test cases (Vitest, Jest, Supertest)'
]
WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad';

-- 윈앤티켓 (회사 이름도 다른 회사들처럼 짧게)
UPDATE experiences SET
  company_en = 'WinnTicket',
  achievements_en = ARRAY[
    'Built the storefront, admin console, and on-site entry tool in a single React codebase (team: 1 fullstack, 2 backend)',
    'Cut the initial bundle size by 42% with code splitting (580KB to 336KB gzipped)',
    'Designed and built server APIs with Spring Boot, MyBatis, and PostgreSQL',
    'Integrated KCP payments and full point payments',
    'Built on-site ticket checks by QR and barcode, with entry processed within 3 seconds',
    'Split permissions into three roles (admin, on-site staff, partner), enforced on both the UI and the API'
  ]
WHERE id = '40d7a473-6383-4cfe-8ad3-c335b53c4c09';

-- 통인익스프레스 외주
UPDATE experiences SET achievements_en = ARRAY[
  'Moved paper contracts to a tablet web app as the sole frontend developer (team: 1 backend, 1 frontend, 1 planner)',
  'Cut average on-site contract time from 25 to 10 minutes',
  'Raised the e-signature completion rate from 52% to 87%',
  'Sent contract links by text message and showed signing status live (WebSocket)',
  'Built contract status tracking (pending, signing, done, cancelled) and admin statistics pages'
]
WHERE id = '2bd947d2-f8af-4ff8-8303-601e5a39e211';

-- 통인익스프레스 정규직
UPDATE experiences SET achievements_en = ARRAY[
  'Redesigned the Home&Move website end to end, from visual design to markup',
  'Handled both design and markup, so there was no handoff and revision loop with a separate designer',
  'Set up a component structure with Vue.js and SCSS',
  'Built features for and maintained company websites'
]
WHERE id = '3dc2e7b3-0942-4e59-b274-cfab00a945a8';

-- 개인 프로젝트 영어 한 줄 설명 (긴 줄표가 가운뎃점으로 바뀌어 어색하던 것 포함)
UPDATE projects SET description_en = 'A retro multiplayer typing game where friends race each other in real time from a single shared link'
WHERE id = 'typing-battle';

UPDATE projects SET description_en = 'A browser photo booth: take photos, add frames, and save them with no app to install'
WHERE id = 'boothly';

COMMIT;
