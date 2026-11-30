-- 이력서 경력 정리
-- 1) 동훈아이텍: Keyrke를 초기 설계부터 납품까지 맡은 것과 공통 컴포넌트가 이후 개발에 쓰인 것을 적고,
--    회사 프로젝트인 HILLMARU(진행 중)를 같은 경력 아래에 넣는다. 회사 이름에서 (Keyrke)는 뺀다.
-- 2) 윈앤티켓: 근거 숫자가 없는 "전환율 개선"을 경력과 프로젝트 양쪽에서 뺀다. 결제 연동 사실은 남긴다.
BEGIN;

UPDATE experiences SET
  company_ko = '동훈아이텍',
  company_en = 'Donghun I-Tech',
  description_ko = '보안 자산관리 솔루션 Keyrke의 프론트엔드를 초기 설계부터 납품까지 혼자 맡았습니다. 현대모비스, 현대오토에버, 현대케피코 등에 납품되어 실제 운영 중입니다. 2026년부터는 골프장 운영 시스템 HILLMARU의 요구사항 수집, 디자인, 구현을 맡고 있습니다.',
  description_en = 'Owned the frontend of Keyrke, a security asset management solution, from initial architecture through delivery. It runs in production at Hyundai Mobis, Hyundai AutoEver, Hyundai Kefico, and others. Since 2026 I have also handled requirements, design, and implementation for HILLMARU, a golf course operations system.',
  achievements_ko = ARRAY[
    'Keyrke 프론트엔드를 초기 설계부터 고객사 납품까지 1인 전담 (팀: 백엔드 3, 프론트 1, PM 1)',
    '현대모비스·현대오토에버·현대케피코 납품, 프로덕션 운영 중',
    '테이블·폼·트리·드롭다운 등 공통 컴포넌트 62종과 composable을 먼저 구축해, 이후 화면은 공통 컴포넌트 조합으로 개발',
    '조직도 트리 UI: 재귀 탐색·드래그앤드롭·다중 선택, 노드 500개 이상 처리',
    '수천 건 로그·인증 기록 테이블에 lazy-load와 가상 스크롤 적용',
    '골프장 운영 시스템 HILLMARU (진행 중): 현장 요구사항 수집, UI/UX 디자인과 구현, 시연 후 실제 운영 채택'
  ],
  achievements_en = ARRAY[
    'Sole frontend developer on Keyrke from initial architecture through customer delivery (team: 3 backend, 1 frontend, 1 PM)',
    'Delivered to and running in production at Hyundai Mobis, Hyundai AutoEver, and Hyundai Kefico',
    'Built 62 common components (tables, forms, trees, dropdowns) and composables first, so later screens were assembled from them',
    'Org-chart tree UI with recursive traversal, drag-and-drop, and multi-select for 500+ nodes',
    'Lazy-load and virtual scrolling for log and auth tables with thousands of rows',
    'HILLMARU golf course operations system (in progress): on-site requirements, UI/UX design and build, adopted for real operations after the demo'
  ]
WHERE id = '04547563-b910-45e8-ace4-614f761f45fa';

-- 윈앤티켓 경력: 결제 줄에서 화살표 뒤 "전환율 개선"만 잘라낸다
UPDATE experiences SET
  achievements_ko = ARRAY(
    SELECT CASE WHEN a LIKE '%전환율%' THEN regexp_replace(a, '\s*(→|->).*$', '') ELSE a END
    FROM unnest(achievements_ko) WITH ORDINALITY AS t(a, n) ORDER BY n
  ),
  achievements_en = ARRAY(
    SELECT CASE WHEN a ILIKE '%conversion%' THEN regexp_replace(a, '\s*(→|->).*$', '') ELSE a END
    FROM unnest(achievements_en) WITH ORDINALITY AS t(a, n) ORDER BY n
  )
WHERE id = '40d7a473-6383-4cfe-8ad3-c335b53c4c09';

-- 윈앤티켓 프로젝트 상세도 같은 줄을 같은 방식으로
UPDATE projects SET
  highlights_ko = ARRAY(
    SELECT CASE WHEN h LIKE '%전환율%' THEN regexp_replace(h, '\s*(→|->).*$', '') ELSE h END
    FROM unnest(highlights_ko) WITH ORDINALITY AS t(h, n) ORDER BY n
  ),
  highlights_en = ARRAY(
    SELECT CASE WHEN h ILIKE '%conversion%' THEN regexp_replace(h, '\s*(→|->).*$', '') ELSE h END
    FROM unnest(highlights_en) WITH ORDINALITY AS t(h, n) ORDER BY n
  )
WHERE id = 'winnticket';

COMMIT;

-- 확인용
-- SELECT company_ko, achievements_ko FROM experiences ORDER BY sort_order;
-- SELECT highlights_ko FROM projects WHERE id = 'winnticket';
