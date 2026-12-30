-- 전체 점검에서 나온 수정. Supabase SQL Editor에서 한 번 실행한다. 여러 번 실행해도 결과는 같다.

-- 1. 이력서는 외주 경력을 위에서 세 줄만 보여 준다.
--    SnapClub에서 가장 강한 내용(매장 운영, PR과 테스트)이 그 세 줄에 들어가게 순서만 바꾼다. 문구는 그대로다.
UPDATE experiences SET
  achievements_ko = ARRAY[
    '기존 WPF 프로그램을 분석해 Electron, React, NestJS로 새로 개발',
    '현재 3호점까지 열었고 팝업 매장도 3회 이상 운영',
    '2인 팀에서 PR로 코드를 합치고, PR마다 테스트와 타입 검사를 자동 실행 (테스트 파일 50개, GitHub Actions)',
    '카메라(Canon), 결제기(Nayax), 프린터(Sinfonia) 연동',
    '인쇄용 사진 합성 기능 개발 (Canvas, 1200×1800px, 사진 배치 10종 이상)',
    '대기, 결제, 촬영, 편집, 꾸미기, QR 다운로드까지 15단계 촬영 흐름 구현',
    '매출 분석, 기기 원격 관리, 프레임 편집을 하는 관리자 페이지 17개 개발',
    '프론트엔드와 서버가 같은 타입을 쓰도록 모노레포(pnpm) 구성'
  ],
  achievements_en = ARRAY[
    'Reverse-engineered a legacy WPF kiosk app and rebuilt it with Electron, React, and NestJS',
    'Three stores open so far, plus more than three pop-ups',
    'Merged through pull requests on a team of 2, with tests and type checks run on every PR (50 test files, GitHub Actions)',
    'Integrated the camera (Canon), payment terminal (Nayax), and printer (Sinfonia)',
    'Built print-quality photo compositing (Canvas, 1200×1800px, 10+ layouts)',
    'Implemented a 15-step booth flow: idle, payment, capture, editing, decorating, and QR download',
    'Built 17 admin pages for sales analytics, remote device management, and frame editing',
    'Set up a pnpm monorepo so the frontend and server share the same types'
  ]
WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad';

-- 2. SnapClub 프로젝트의 GitHub 버튼은 비공개 저장소라 누르면 404가 나온다. 버튼을 뺀다.
UPDATE projects SET link_github = NULL WHERE id = 'snapclub';

-- 3. 청년줍줍 역할이 한국어 화면에서도 영어로 나온다.
UPDATE projects SET role_ko = '1인 개발' WHERE id = 'youth-jupjup';

-- 4. 이력서 기술 목록에서 근거를 찾지 못한 기술 빼기
DELETE FROM skills WHERE name IN ('Redux', 'Storybook', 'Webpack');

-- 5. 통인익스프레스 GitHub 버튼 빼기
UPDATE projects SET link_github = NULL WHERE id = 'tongin-express';

-- 6. 프로젝트 상세 글을 쉬운 말투로 다시 쓰기. 사실과 숫자는 그대로다.
UPDATE projects SET title_ko = btrim(replace(title_ko, ' — ', ' - ')), title_en = btrim(replace(title_en, ' — ', ' - ')), role_ko = btrim(role_ko) WHERE id = 'boothly';

UPDATE projects SET
  description_ko = $q$기업 보안 자산관리 솔루션의 프론트엔드를 맡아 개발$q$,
  description_en = $q$Frontend for a security asset management product used by companies$q$,
  full_description_ko = $q$기업이 직원 단말기와 보안 정책을 관리하는 솔루션입니다. 단말기 자산 현황, 보안 정책, 저장 공간 사용량, 원드라이브 동기화, 하드웨어 관리, 보고서를 한곳에서 봅니다. 현대오토에버, 현대모비스, 현대케피코에 납품되어 운영 중입니다.

Nuxt 3와 TypeScript로 프론트엔드 구조를 처음부터 잡았습니다. 공통 컴포넌트, 여러 조건을 조합하는 검색, 조직도 트리 화면을 만들었고, 로그가 수천 건 쌓여도 화면이 버벅이지 않게 했습니다.$q$,
  full_description_en = $q$A product companies use to manage employee devices and security policies. Device assets, security policies, storage usage, OneDrive sync, hardware, and reports are all in one place. It is delivered to and running at Hyundai AutoEver, Hyundai Mobis, and Hyundai Kefico.

I set up the frontend from scratch with Nuxt 3 and TypeScript. I built the shared components, a search that combines many conditions, and the org chart tree, and kept the screens smooth even with thousands of log rows.$q$,
  highlights_ko = ARRAY[
    $q$프론트엔드 1명으로 화면 전체를 설계, 개발, 유지보수 (팀: 백엔드 3, 프론트엔드 1, PM 1)$q$,
    $q$테이블, 폼, 트리, 드롭다운 같은 공통 컴포넌트 62종과 공용 함수(composable) 제작$q$,
    $q$날짜, 사용자, 상태, 정책, 장치 조건을 조합하는 검색과 태그 필터 개발$q$,
    $q$수천 건이 쌓이는 로그와 인증 기록 테이블에 가상 스크롤 적용$q$,
    $q$조직도 트리 화면: 드래그앤드롭, 여러 개 선택, 노드 500개 이상$q$,
    $q$Ant Design Vue와 직접 만든 차트로 보고서 화면 개발 (저장 공간 사용량, 정책 준수율 등)$q$,
    $q$현대모비스, 현대오토에버, 현대케피코에 납품되어 운영 중$q$
  ],
  highlights_en = ARRAY[
    $q$The one frontend developer, designing, building, and maintaining every screen (team: 3 backend, 1 frontend, 1 PM)$q$,
    $q$Built 62 shared components (tables, forms, trees, dropdowns) and shared composables$q$,
    $q$Built a search that combines date, user, status, policy, and device conditions, with tag filters$q$,
    $q$Added virtual scrolling to log and auth tables with thousands of rows$q$,
    $q$Org chart tree with drag and drop, multi-select, and 500+ nodes$q$,
    $q$Report screens with Ant Design Vue and custom charts (storage usage, policy compliance, and more)$q$,
    $q$Delivered to and running at Hyundai Mobis, Hyundai AutoEver, and Hyundai Kefico$q$
  ],
  challenge_ko = $q$보안 로그와 인증 기록이 수천 건씩 쌓여도 한 화면에서 끊기지 않고 보여야 했습니다. 노드가 500개 넘는 조직도 트리에서는 펼치기, 드래그앤드롭, 여러 개 선택이 함께 되어야 했습니다. 고객사마다 보안 정책과 설치 환경도 달랐습니다.$q$,
  challenge_en = $q$Thousands of security log and auth rows had to show on one screen without stutter. The org chart tree, with 500+ nodes, needed expand, drag and drop, and multi-select together. Each customer also had different security policies and install environments.$q$,
  solution_ko = $q$큰 테이블은 필요한 만큼만 불러오고 화면에 보이는 줄만 그리게 했습니다(가상 스크롤). 트리는 노드마다 상태를 따로 두어 500개가 넘어도 느려지지 않게 했습니다. 공통 컴포넌트 62종을 조합해 고객사마다 다른 요구를 같은 부품으로 처리했습니다.$q$,
  solution_en = $q$Large tables load only what is needed and draw only the visible rows (virtual scrolling). The tree keeps state per node, so it stays fast past 500 nodes. The 62 shared components cover each customer's different needs with the same parts.$q$
WHERE id = 'keyrke';

UPDATE projects SET
  description_ko = $q$호주 포토부스 브랜드의 오래된 키오스크를 Electron, React, NestJS로 새로 만든 프로젝트$q$,
  description_en = $q$A rebuild of an old photo booth kiosk for an Australian brand with Electron, React, and NestJS$q$,
  full_description_ko = $q$호주 멜버른의 포토부스 브랜드 SnapClub이 쓰던 WPF 키오스크 프로그램을 새로 만들었습니다. 부스에서 도는 키오스크 앱, 관리자 화면, 서버를 pnpm 모노레포 하나로 개발했습니다. 지금은 3호점까지 열어 매장에서 쓰고 있습니다.

부스 앱은 대기 화면부터 언어 선택, 프레임 선택, 결제, 촬영, 편집, 꾸미기, QR 다운로드까지 15단계로 진행됩니다. 인쇄용 사진은 Canvas로 1200×1800px 크기로 합성하고, 사진 배치는 10종이 넘습니다. Canon 카메라, Nayax 결제기, Sinfonia 프린터는 C# 프로그램이 제어하고 부스 앱과 통신합니다.

관리자 화면은 17개 페이지입니다. 매출 분석, 기기 원격 관리, 프레임 편집, 쿠폰 발행, 공지와 FAQ 같은 콘텐츠 관리를 합니다.$q$,
  full_description_en = $q$I rebuilt the WPF kiosk program used by SnapClub, a photo booth brand in Melbourne, Australia. The booth kiosk app, the admin, and the server live in one pnpm monorepo. Three stores are open and using it today.

The booth app runs in 15 steps: idle, language, frame, payment, capture, editing, decorating, and QR download. Print photos are composited on Canvas at 1200×1800px, with more than 10 layouts. A C# program controls the Canon camera, the Nayax payment terminal, and the Sinfonia printer, and talks to the booth app.

The admin has 17 pages: sales analytics, remote device management, frame editing, coupons, and content such as notices and FAQs.$q$,
  highlights_ko = ARRAY[
    $q$2인 팀에서 부스 앱, 관리자 화면, 서버, 장비 연동, 서버 운영을 맡음$q$,
    $q$실행 파일과 로그만 남은 WPF 프로그램을 분석해 Electron, React, NestJS로 새로 개발$q$,
    $q$현재 3호점까지 열었고 팝업 매장도 3회 이상 운영$q$,
    $q$인쇄용 사진 합성 기능 개발 (Canvas, 1200×1800px, 사진 배치 10종 이상)$q$,
    $q$Canon 카메라, Nayax 결제기, Sinfonia 프린터 연동 (C# 프로그램과 통신)$q$,
    $q$대기, 결제, 촬영, 편집, 꾸미기, QR 다운로드까지 15단계 촬영 흐름$q$,
    $q$매출 분석, 기기 원격 관리, 프레임 편집을 하는 관리자 페이지 17개$q$,
    $q$프론트엔드와 서버가 같은 타입을 쓰도록 pnpm 모노레포 구성$q$,
    $q$PR 20개 이상을 합침. 기능별 브랜치와 코드 리뷰로 협업$q$,
    $q$테스트 파일 50개, PR마다 서버 테스트와 관리자 테스트, 부스 앱 타입 검사 자동 실행 (GitHub Actions)$q$
  ],
  highlights_en = ARRAY[
    $q$On a team of 2, I owned the booth app, admin, server, device integration, and server operations$q$,
    $q$Analyzed a WPF program that survived only as binaries and logs, then rebuilt it with Electron, React, and NestJS$q$,
    $q$Three stores open so far, plus more than three pop-ups$q$,
    $q$Built print-quality photo compositing (Canvas, 1200×1800px, 10+ layouts)$q$,
    $q$Integrated the Canon camera, Nayax payment terminal, and Sinfonia printer through a C# program$q$,
    $q$A 15-step booth flow: idle, payment, capture, editing, decorating, and QR download$q$,
    $q$17 admin pages for sales analytics, remote device management, and frame editing$q$,
    $q$A pnpm monorepo so the frontend and server share the same types$q$,
    $q$Merged 20+ pull requests, working with feature branches and code review$q$,
    $q$50 test files, with server tests, admin tests, and a booth type check run on every PR (GitHub Actions)$q$
  ],
  challenge_ko = $q$기존 프로그램은 실행 파일과 로그만 남아 있었습니다. 그것만 보고 프린터와 통신하는 방식, 결제기 통신 규격(MDB/VMC), 프레임 파일 구조를 알아내야 했습니다. 웹 기술로 만든 앱에서는 카메라, 결제기, 프린터를 직접 제어할 수 없다는 제약도 있었습니다.$q$,
  challenge_en = $q$Only the binaries and logs of the old program were left. From those alone I had to work out how it talked to the printer, the payment terminal protocol (MDB/VMC), and the frame file structure. An app built with web technology also cannot control the camera, payment terminal, or printer directly.$q$,
  solution_ko = $q$장비 제어는 C#(.NET 8) 프로그램으로 따로 떼어 내고, 부스 앱과는 Named Pipe로 통신하게 했습니다. 부스 앱은 장비 종류를 몰라도 명령만 보내면 됩니다. 모노레포로 타입을 함께 써서 앱과 서버의 데이터 모양이 어긋나지 않게 했습니다.$q$,
  solution_en = $q$Device control moved into a separate C# (.NET 8) program that talks to the booth app over a named pipe. The booth app only sends commands and does not need to know the device. Shared types in the monorepo keep the app and the server in the same data shape.$q$
WHERE id = 'snapclub';

UPDATE projects SET
  description_ko = $q$티켓과 이용권을 팔고 현장에서 확인까지 하는 티켓 판매 서비스$q$,
  description_en = $q$A ticket service that sells tickets and vouchers and checks them on site$q$,
  full_description_ko = $q$공연, 레저, 숙박 티켓을 온라인으로 파는 서비스입니다. 고객이 쓰는 쇼핑몰, 관리자 화면, 현장 관리자 화면을 React 앱 하나로 만들었습니다.

판매 채널마다 다른 가격, 시즌별 요금, 제휴사 할인, QR과 바코드 쿠폰 발행, KCP 결제, 주문 관리, 공지와 이벤트와 FAQ와 1:1 문의, 배너와 팝업 관리까지 운영에 필요한 기능을 넣었습니다.

관리자와 현장 관리자의 권한을 나눴고, 현장에서는 티켓을 스캔해 바로 입장을 확인합니다. 화면 코드를 나눠 받게 해서 첫 로딩을 줄였습니다.

* 실제 운영 중인 서비스라 관리자 화면은 데모 링크로 대신합니다. 쇼핑몰은 웹사이트 버튼에서 볼 수 있습니다.$q$,
  full_description_en = $q$A service that sells event, leisure, and lodging tickets online. I built the customer shop, the admin, and the on-site manager screens as one React app.

It covers what operations need: prices per sales channel, seasonal rates, partner discounts, QR and barcode coupons, KCP payments, orders, notices, events, FAQs, inquiries, and banner and popup management.

Admin and on-site manager permissions are separate, and staff scan tickets on site to confirm entry. Screen code is split so the first load is small.

* The service is live, so the admin is shown through a demo link. The shop is available from the website button.$q$,
  highlights_ko = ARRAY[
    $q$쇼핑몰, 관리자, 현장 관리자 화면 3개를 React 앱 하나로 개발 (팀: 풀스택 1, 백엔드 2)$q$,
    $q$코드 분할로 첫 로딩 파일 크기 79% 감소 (2,648KB에서 562KB, gzip 기준 687KB에서 170KB)$q$,
    $q$KCP 결제와 포인트 전액 결제 연동$q$,
    $q$QR과 바코드로 현장에서 티켓 확인, 입장 처리 3초 이내$q$,
    $q$관리자, 현장 관리자, 파트너 3단계 권한을 화면과 API 양쪽에서 확인$q$,
    $q$Spring Boot, MyBatis, PostgreSQL로 서버 API 설계와 개발$q$,
    $q$JWT, Spring Security, Redis로 로그인과 권한 처리, 토큰 자동 갱신$q$,
    $q$채널별 할인율, 시즌별 요금, 제휴사 할인을 함께 관리하는 가격 정책$q$,
    $q$AWS S3 파일 업로드, 엑셀 내보내기, 배너와 팝업 예약 노출$q$
  ],
  highlights_en = ARRAY[
    $q$Built the shop, admin, and on-site manager screens as one React app (team: 1 fullstack, 2 backend)$q$,
    $q$Cut the initial bundle by 79% with code splitting (2,648KB to 562KB, or 687KB to 170KB gzipped)$q$,
    $q$Integrated KCP payments and full point payments$q$,
    $q$On-site ticket checks by QR and barcode, with entry processed within 3 seconds$q$,
    $q$Three roles (admin, on-site manager, partner), checked on both the screens and the API$q$,
    $q$Designed and built server APIs with Spring Boot, MyBatis, and PostgreSQL$q$,
    $q$Sign-in and permissions with JWT, Spring Security, and Redis, with automatic token refresh$q$,
    $q$A pricing policy that handles channel discounts, seasonal rates, and partner discounts together$q$,
    $q$AWS S3 uploads, Excel export, and scheduled banners and popups$q$
  ],
  challenge_ko = $q$쇼핑몰, 관리자, 현장 관리자 화면을 앱 하나로 운영하면서 채널별 할인율, 시즌 요금, 제휴사 할인이 동시에 적용되는 가격 정책을 만들어야 했습니다. 3단계 권한을 화면과 API 양쪽에서 막으면서도 첫 로딩이 느려지면 안 됐습니다.$q$,
  challenge_en = $q$One app had to run the shop, the admin, and the on-site manager screens, with a pricing policy where channel discounts, seasonal rates, and partner discounts apply at once. Three roles had to be enforced on both the screens and the API without slowing the first load.$q$,
  solution_ko = $q$React.lazy와 Suspense로 화면 묶음별로 코드를 나눠 첫 로딩 파일을 79% 줄였습니다(2,648KB에서 562KB). 가격은 상품, 채널, 옵션 순서의 단계 구조로 만들어 단계마다 할인율을 따로 관리합니다. 권한은 한곳(PermissionStore)에서 보기, 등록, 수정, 삭제, 승인, 내보내기로 나눠 관리하고 화면과 API 양쪽에서 확인합니다.$q$,
  solution_en = $q$React.lazy and Suspense split the code by screen group, cutting the initial bundle by 79% (2,648KB to 562KB). Pricing is a product, channel, option hierarchy with its own discount at each level. Permissions live in one place (PermissionStore), split into view, create, edit, delete, approve, and export, and are checked on both the screens and the API.$q$
WHERE id = 'winnticket';

UPDATE projects SET
  description_ko = $q$영업사원이 태블릿으로 계약을 등록하고 고객이 전자서명하는 계약 관리 웹앱$q$,
  description_en = $q$A contract web app where sales staff register contracts on a tablet and customers sign electronically$q$,
  full_description_ko = $q$이사 전문 브랜드 통인익스프레스의 계약 업무를 종이에서 태블릿 웹앱으로 옮겼습니다. 영업사원이 고객 집에서 태블릿으로 계약을 등록하고, 고객은 문자로 받은 링크에서 서명합니다.

계약 등록, 견적, 계약서 작성과 전송, 고객 서명, 진행 상태가 실시간으로 이어집니다. 관리자 화면에서는 계약 내역, 진행 현황, 서명 기록을 봅니다.

종이로 하던 계약이 태블릿으로 바뀌면서 계약 처리 시간은 평균 25분에서 10분으로 줄고, 서명 완료율은 52%에서 87%로 올랐습니다.

※ 태블릿에 맞춘 화면이라 모바일 모드로 봐야 합니다.$q$,
  full_description_en = $q$I moved the contract work of Tongin Express, a moving company, from paper to a tablet web app. Sales staff register the contract on a tablet at the customer's home, and the customer signs from a link sent by text.

Registration, quotes, writing and sending the contract, the customer's signature, and progress are connected in real time. The admin shows contracts, progress, and signature records.

With contracts on the tablet, average handling time fell from 25 to 10 minutes, and signing completion rose from 52% to 87%.

Note: the screens are made for tablets, so view them in mobile mode.$q$,
  highlights_ko = ARRAY[
    $q$프론트엔드 1명으로 종이 계약을 태블릿 웹앱으로 바꾸는 일을 맡음 (팀: 백엔드 1, 프론트엔드 1, PM 1)$q$,
    $q$아이패드 Pro 11인치 기준의 터치 화면: 버튼은 최소 44px, 밀어서 넘기는 이동$q$,
    $q$전자서명: 문자로 계약서 링크를 보내고, 서명이 끝나면 화면에 바로 반영$q$,
    $q$계약 등록, 조회, 수정, 삭제와 네 단계 상태(대기, 서명 중, 완료, 취소) 관리$q$,
    $q$관리자 화면: 계약 통계, 일별과 월별 추이 차트, 서명 기록$q$,
    $q$현장 계약 처리 시간 평균 25분에서 10분으로 단축 (60% 감소)$q$,
    $q$전자서명 완료율 52%에서 87%로 상승 (35%p)$q$,
    $q$React와 TypeScript로 상태 흐름을 분명하게 나누고 API 코드를 모듈로 정리$q$
  ],
  highlights_en = ARRAY[
    $q$The one frontend developer, moving paper contracts to a tablet web app (team: 1 backend, 1 frontend, 1 PM)$q$,
    $q$Touch screens designed for an 11-inch iPad Pro: buttons at least 44px, swipe navigation$q$,
    $q$E-signature: the contract link goes out by text, and the screen updates as soon as the customer signs$q$,
    $q$Create, read, update, and delete for contracts, with four states (waiting, signing, done, cancelled)$q$,
    $q$Admin: contract statistics, daily and monthly trend charts, signature records$q$,
    $q$Average on-site contract time cut from 25 to 10 minutes (60% less)$q$,
    $q$E-signature completion up from 52% to 87% (35 points)$q$,
    $q$Clear state flow and modular API code with React and TypeScript$q$
  ],
  challenge_ko = $q$영업사원이 고객 집에서 종이로 쓰던 계약서를 태블릿으로 옮겨야 했습니다. 고객이 자기 휴대폰에서 서명을 끝내면 영업사원 화면에 바로 보여야 한다는 점이 가장 어려웠습니다. 현장에서 손가락으로 쓰기 편한 화면도 필요했습니다.$q$,
  challenge_en = $q$The paper contracts sales staff wrote at customers' homes had to move to a tablet. The hardest part was that when a customer finished signing on their own phone, the sales rep's screen had to show it right away. The screens also had to be easy to use by touch on site.$q$,
  solution_ko = $q$계약은 대기, 서명 중, 완료, 취소 네 단계로만 움직이게 했습니다. 문자로 서명 링크를 보내고, 서명이 끝나면 WebSocket으로 영업사원 화면에 바로 알립니다. 아이패드 Pro 11인치 기준으로 버튼을 44px 이상으로 만들고 밀어서 넘기는 이동을 넣었습니다. 계약 처리 시간은 25분에서 10분으로 60% 줄었습니다.$q$,
  solution_en = $q$A contract moves only through four states: waiting, signing, done, and cancelled. The signing link goes out by text, and WebSocket tells the sales rep's screen as soon as signing ends. Buttons are 44px or larger for an 11-inch iPad Pro, with swipe navigation. Contract time fell 60%, from 25 to 10 minutes.$q$
WHERE id = 'tongin-express';

UPDATE projects SET
  description_ko = $q$React와 Supabase로 만든 포트폴리오. 글과 프로젝트를 관리자 화면에서 고칠 수 있습니다.$q$,
  description_en = $q$A portfolio built with React and Supabase. Posts and projects are edited from an admin.$q$,
  full_description_ko = $q$처음에는 링크 하나로 보여 줄 포트폴리오가 목적이었습니다. 그런데 내용을 코드에 직접 적어 두니 고칠 때마다 코드를 건드려야 해서 불편했습니다. 그래서 내용을 Supabase로 옮기고 읽기와 쓰기 권한(RLS)을 나눴고, 자연스럽게 관리자 화면까지 만들게 됐습니다. 지금은 프로젝트, 블로그, 기술 목록, 챗봇 질문과 답을 모두 관리자 화면에서 고칩니다.$q$,
  full_description_en = $q$At first I only wanted a portfolio I could share with one link. But with the content written into the code, every edit meant touching code. So I moved the content to Supabase, separated read and write access with RLS, and ended up building an admin. Projects, blog posts, skills, and chatbot Q&A are now all edited from the admin.$q$,
  highlights_ko = ARRAY[
    $q$코드를 고치지 않고 관리자 화면에서 모든 내용을 등록, 수정, 삭제$q$,
    $q$관리자 전용 화면 (프로젝트, 블로그, 소개, 챗봇, 설정)$q$,
    $q$이력서와 기술경력을 웹에서 보고 PDF로 저장하는 페이지$q$,
    $q$아이콘을 한 모듈로 모으고, 이름 뒤의 버전 표시를 자동으로 떼어 내 찾음 (resolveIcon)$q$,
    $q$RLS로 누구나 읽고 로그인한 사람만 쓰게 구분$q$
  ],
  highlights_en = ARRAY[
    $q$All content is created, edited, and deleted from the admin without code changes$q$,
    $q$Admin-only screens (projects, blog, about, chatbot, settings)$q$,
    $q$Resume and technical experience pages that can be viewed on the web and saved as PDF$q$,
    $q$One shared icon module that strips version suffixes from names automatically (resolveIcon)$q$,
    $q$RLS lets anyone read and only signed-in users write$q$
  ],
  challenge_ko = $q$파일로 관리하던 내용을 DB로 어떻게 옮길지, JSX로 쓴 블로그 글 13개를 마크다운으로 어떻게 바꿀지가 가장 어려웠습니다.$q$,
  challenge_en = $q$The hardest parts were moving file-based content into a database and converting 13 blog posts written in JSX to Markdown.$q$,
  solution_ko = $q$스크립트로 기존 내용을 Supabase에 한 번에 넣었습니다. 마크다운을 화면으로 바꾸는 MarkdownRenderer를 직접 만들어 JSX 없이도 블로그 글을 보여 줍니다.$q$,
  solution_en = $q$A seed script loaded the existing content into Supabase in one go. I wrote my own MarkdownRenderer so blog posts render without JSX.$q$
WHERE id = 'jy-portfolio';

UPDATE projects SET
  description_ko = $q$매일의 루틴을 관리하고 달성률을 기록하는 모바일 앱$q$,
  description_en = $q$A mobile app for managing daily routines and tracking completion$q$,
  full_description_ko = $q$꼭 해야 하는 일과 평소 루틴을 나눠 관리하는 개인용 앱입니다. 할 일에는 세부 항목과 메모를 달 수 있고 목표도 정할 수 있습니다. 앱을 닫을 때 그날의 완료율이 자동으로 기록되고, 달력에 색으로 표시되어 오래 이어 온 흐름이 보입니다. 모든 데이터는 기기 안(Hive)에 저장되어 인터넷이 없어도 됩니다.$q$,
  full_description_en = $q$A personal app that keeps must-do tasks and regular routines apart. Tasks can have sub-items and notes, and you can set goals. The day's completion rate is saved automatically when the app closes and shown as color on a calendar, so long-term patterns are visible. All data is stored on the device with Hive, so it works offline.$q$,
  highlights_ko = ARRAY[
    $q$필수 루틴, 평소 루틴, 완료한 루틴 세 구역으로 나눈 화면$q$,
    $q$앱이 닫히거나 뒤로 갈 때를 감지해 하루 기록을 자동 저장$q$,
    $q$달력 히트맵으로 오랜 기간의 달성 흐름 표시$q$,
    $q$Hive 로컬 DB로 인터넷 없이 동작$q$,
    $q$Riverpod으로 상태를 관리하고 데이터 접근 코드를 계층별로 분리$q$
  ],
  highlights_en = ARRAY[
    $q$A screen split into three sections: must-do, regular, and completed routines$q$,
    $q$Saves the daily record automatically when the app closes or goes to the background$q$,
    $q$A calendar heatmap that shows long-term completion patterns$q$,
    $q$Works fully offline with a local Hive database$q$,
    $q$State managed with Riverpod, with data access split into repository layers$q$
  ],
  challenge_ko = $q$루틴 앱은 단순한 체크리스트가 되기 쉽습니다. "오늘만 할 일"과 "매일 반복할 일"을 나누면서, 완료 기록을 날짜별로 정확히 남기는 데이터 구조를 만드는 것이 핵심이었습니다.$q$,
  challenge_en = $q$A routine app easily becomes a plain checklist. The key was a data structure that separates "today only" from "every day" while keeping accurate completion history by date.$q$,
  solution_ko = $q$할 일에 루틴 여부(isRoutine)를 두어 필수와 루틴을 나눴습니다. 완료 기록(TaskCompletion)은 날짜를 키로 따로 저장해 기록이 쌓이게 했습니다. 앱이 뒤로 가거나 닫힐 때(AppLifecycleState) 하루 기록을 자동 저장하고, 달력에서 날짜별 완료율을 봅니다.$q$,
  solution_en = $q$An isRoutine flag on each task separates must-do tasks from routines. Completions (TaskCompletion) are stored separately by date so history builds up. The daily record is saved when the app goes to the background or closes (AppLifecycleState), and the calendar shows the completion rate per day.$q$
WHERE id = 'daily-routine';

UPDATE projects SET
  description_ko = $q$앱 설치 없이 브라우저에서 사진을 찍고 프레임을 입혀 저장하는 웹 포토부스$q$,
  description_en = $q$A web photo booth: take photos in the browser, add a frame, and save, with no app to install$q$,
  full_description_ko = $q$포토부스를 웹으로 옮긴 프로젝트입니다. 카메라 켜기, 촬영, 프레임 고르기, 내려받기까지 브라우저 안에서 끝납니다. 화면은 모드 선택, 템플릿, 촬영, 결과 네 단계로 나눴고 데이터는 Supabase로 관리합니다. GitHub에 올리면 Netlify가 자동으로 배포합니다.$q$,
  full_description_en = $q$A photo booth brought to the web. Turning on the camera, shooting, picking a frame, and downloading all happen inside the browser. The flow has four steps (mode, template, capture, result), and data is managed with Supabase. Pushing to GitHub deploys automatically through Netlify.$q$,
  highlights_ko = ARRAY[
    $q$기획, 디자인, 개발, 배포를 혼자 진행$q$,
    $q$브라우저 카메라(MediaStream)로 찍고 Canvas로 프레임을 합성해 내려받기까지 구현$q$,
    $q$iOS Safari와 Android Chrome에서 카메라가 다르게 동작하는 문제를 직접 찾아 해결$q$,
    $q$프레임 파일은 Supabase Storage로 관리하고 API 키는 환경 변수로 분리$q$,
    $q$GitHub에 올리면 Netlify가 자동 배포$q$
  ],
  highlights_en = ARRAY[
    $q$Planned, designed, built, and deployed it on my own$q$,
    $q$Capture with the browser camera (MediaStream), frame compositing on Canvas, and download$q$,
    $q$Found and fixed camera differences between iOS Safari and Android Chrome$q$,
    $q$Frame files in Supabase Storage, with API keys kept in environment variables$q$,
    $q$Automatic Netlify deploys on every GitHub push$q$
  ],
  challenge_ko = $q$카메라 켜기부터 촬영, 프레임 합성, 내려받기까지 전부 브라우저에서 해야 했습니다. iOS Safari와 Android Chrome의 카메라 동작이 다르고, 영상이 자동으로 재생되지 않는 제약이 가장 큰 벽이었습니다.$q$,
  challenge_en = $q$Everything from the camera to capture, compositing, and download had to happen in the browser. The biggest obstacles were the camera differences between iOS Safari and Android Chrome and the limits on video autoplay.$q$,
  solution_ko = $q$Canvas로 찍은 사진 위에 프레임을 합성합니다. 템플릿 5종의 캔버스 크기와 배치는 설정값으로 분리했습니다. iOS Safari의 재생 제약은 브라우저별로 나눠 처리했고, Supabase Storage가 안 될 때는 DataURL로 대신 저장하게 했습니다.$q$,
  solution_en = $q$Frames are composited over the photo on Canvas. Canvas sizes and layouts for the five templates live in configuration. The iOS Safari playback limits are handled per browser, and a DataURL fallback covers the case where Supabase Storage is unavailable.$q$
WHERE id = 'boothly';

UPDATE projects SET
  description_ko = $q$말 한마디로 청년 지원금, 정책, 훈련, 임대 공고를 찾아 주는 카카오톡 AI용 MCP 서버. 카카오 Agentic Player 10 출품작$q$,
  description_en = $q$An MCP server that lets a KakaoTalk AI find youth grants, policies, training, and rental notices in plain language. Entered in Kakao Agentic Player 10$q$,
  full_description_ko = $q$시작은 제 경험이었습니다. 청년도약계좌를 알아보는데 조건, 혜택, 신청처가 사이트마다 흩어져 있어 한참 헤맸습니다. 자취방을 구할 때는 청년 월세 지원이 있다는 것도 뒤늦게 알았습니다. 받을 수 있었는데 몰라서 못 받는 사람이 저만은 아닐 것 같았습니다.

청년 정책은 많지만 부처와 지자체마다 흩어져 있고, 용어가 어렵고, 마감도 제각각입니다. 평소 말투로 물어보면 AI가 찾아 주면 좋겠다는 생각으로 카카오 Agentic Player 10(카카오톡 기반 MCP 공모전)에 출품하며 만들었습니다.

나이, 지역, 상황을 말로 입력하면 온통청년, 고용24, LH 공공 API에서 맞는 정책을 바로 조회해 마감이 가까운 순서로 정리해 줍니다. 도구는 4개입니다. 지원금과 정책 검색, 상황에 맞춘 추천, 국민내일배움카드 훈련 과정 검색, LH 공공임대 모집 공고 검색입니다.

평소 쓰지 않던 Python(FastMCP)으로 서버를 만들고 Docker 이미지로 카카오 클라우드에 배포했습니다. 기획부터 배포까지 혼자 했습니다.$q$,
  full_description_en = $q$It started with my own experience. Looking into a youth savings account, I found the conditions, benefits, and application sites scattered across different pages. When I rented my first place, I learned about youth rent support only afterward. I doubted I was the only one missing support I qualified for.

There are many youth policies, but they are spread across ministries and local governments, the terms are hard, and the deadlines all differ. I wanted an AI that finds them when you ask in everyday words, and built this for Kakao Agentic Player 10, an MCP contest based on KakaoTalk.

You describe your age, region, and situation, and it queries the Youth Center, Work24, and LH public APIs live and lists matching policies by nearest deadline. There are four tools: grant and policy search, recommendations for your situation, training course search, and LH public rental notices.

I built the server in Python (FastMCP), which I do not normally use, and deployed it to Kakao Cloud as a Docker image. I did everything from planning to deployment myself.$q$,
  highlights_ko = ARRAY[
    $q$나이, 지역, 상황을 말로 입력하면 온통청년, 고용24, LH 공공 API 3종을 바로 조회$q$,
    $q$FastMCP로 도구 4개 개발 (정책 검색, 맞춤 추천, 직업훈련 검색, 임대 공고 검색)$q$,
    $q$2,600건이 넘는 청년 정책 중 마감이 가까운 유효한 정책을 먼저 표시$q$,
    $q$Docker 이미지로 카카오 클라우드에 배포하고 카카오톡 AI 채팅에서 동작 확인$q$,
    $q$공공 API가 바뀌거나 멈춰도 서비스가 서지 않게 응답 항목을 방어적으로 읽고 오류를 처리$q$,
    $q$실행 중 환경 변수를 못 쓰는 배포 환경이라, 이미지 빌드와 비공개 저장소와 토큰 인증으로 키를 넣는 방법을 설계$q$,
    $q$카카오 Agentic Player 10 출품작. 기획, 개발, 배포를 혼자 진행$q$
  ],
  highlights_en = ARRAY[
    $q$Describe your age, region, and situation, and it queries three public APIs live (Youth Center, Work24, LH)$q$,
    $q$Four tools built with FastMCP: policy search, tailored recommendations, training search, rental notices$q$,
    $q$Shows valid policies with the nearest deadlines first, out of more than 2,600$q$,
    $q$Deployed to Kakao Cloud as a Docker image and confirmed working in KakaoTalk AI chat$q$,
    $q$Reads response fields defensively and handles errors so changes or outages in public APIs do not stop the service$q$,
    $q$The deploy target has no runtime environment variables, so keys go in through the image build, a private registry, and token auth$q$,
    $q$Entered in Kakao Agentic Player 10. Planned, built, and deployed on my own$q$
  ],
  challenge_ko = $q$공공 API가 문서와 달랐습니다. 문서에 없는 새 주소, 승인 직후에는 동작하지 않는 인증키, 개인 회원은 쓸 수 없는 API를 하나씩 불러 보며 확인해야 했습니다. 배포 환경이 실행 중 환경 변수를 지원하지 않아 API 키를 안전하게 넣는 방법도 따로 만들어야 했습니다.$q$,
  challenge_en = $q$The public APIs did not match their documentation. New endpoints missing from the docs, keys that do not work right after approval, and APIs closed to individual members all had to be checked one call at a time. The deploy target also has no runtime environment variables, so I needed a separate way to supply API keys safely.$q$,
  solution_ko = $q$막힌 채용 정보 API 대신 개인도 쓸 수 있는 내일배움카드 API로 바꿨습니다. 응답 항목을 방어적으로 읽고 오류를 처리해, API가 바뀌어도 서비스가 서지 않게 했습니다. 키는 이미지 빌드 때 넣고 비공개 저장소와 토큰 인증으로 보호했습니다. 마감된 정책이 위에 뜨던 문제는 마감일을 읽어 정렬하도록 고쳤습니다.$q$,
  solution_en = $q$I replaced the blocked job posting API with the training card API that individuals can use. Fields are read defensively and errors handled, so API changes do not stop the service. Keys are added at image build time and protected by a private registry and token auth. Expired policies showing at the top were fixed by parsing and sorting on the deadline.$q$
WHERE id = 'youth-jupjup';

UPDATE projects SET
  description_ko = $q$링크 하나로 친구를 불러 타자 속도를 겨루는 실시간 레트로 타자 게임$q$,
  description_en = $q$A real-time retro typing game: invite friends with one link and race$q$,
  full_description_ko = $q$친구에게 링크를 보내 같은 글을 동시에 치며 속도를 겨루는 게임입니다. 로그인 없이 2명에서 8명까지 방 코드로 들어옵니다.

글자 하나하나의 정답 여부, 분당 타수(WPM), 정확도를 실시간으로 계산하고 상대의 진행률을 함께 보여 줍니다. 오타가 나면 화면이 흔들리고, 3초 카운트다운과 금, 은, 동 순위 카드도 넣었습니다.

화면은 외부 라이브러리 없이 레트로 픽셀 느낌으로 직접 디자인했습니다. 공룡과 고양이 SVG 캐릭터, 주사선 효과, 깜빡이는 글자로 8비트 게임 분위기를 냈습니다.$q$,
  full_description_en = $q$A game where you send friends a link and race to type the same text. Two to eight players join by room code, with no sign-in.

It checks every character, calculates WPM and accuracy live, and shows everyone's progress. Typos shake the screen, and there is a 3-second countdown and gold, silver, and bronze rank cards.

I designed the retro pixel look myself with no UI library: dinosaur and cat SVG sprites, scanlines, and blinking text for an 8-bit feel.$q$,
  highlights_ko = ARRAY[
    $q$React 화면, Spring Boot 서버, AWS 배포까지 혼자 개발$q$,
    $q$STOMP WebSocket으로 0.1초마다 진행률을 보내 실시간 동기화$q$,
    $q$글자 단위 정답 판정과 실시간 WPM, 정확도 계산 (useTyping 훅)$q$,
    $q$여러 판 승부(Best of N), 기권, 관전, 80초 시간 초과 자동 처리$q$,
    $q$한글과 영어 글 지원, 입력 언어가 다르면 바로 경고$q$,
    $q$역할별 훅 4개로 코드 분리 (useTyping, useGame, useRoom, useWebSocket)$q$,
    $q$레트로 픽셀 화면을 직접 디자인 (SVG 캐릭터, PixelBox, PixelButton)$q$,
    $q$AWS EC2와 Nginx로 배포해 typebattle.co.kr에서 운영 중$q$
  ],
  highlights_en = ARRAY[
    $q$Built the React frontend, the Spring Boot server, and the AWS deployment on my own$q$,
    $q$Real-time sync over STOMP WebSocket, sending progress every 0.1 seconds$q$,
    $q$Per-character checking with live WPM and accuracy (useTyping hook)$q$,
    $q$Best of N rounds, forfeits, spectating, and an automatic 80-second timeout$q$,
    $q$Korean and English texts, with an instant warning when the input language is wrong$q$,
    $q$Code split into four hooks by role (useTyping, useGame, useRoom, useWebSocket)$q$,
    $q$Retro pixel UI designed myself (SVG sprites, PixelBox, PixelButton)$q$,
    $q$Deployed on AWS EC2 with Nginx and live at typebattle.co.kr$q$
  ],
  challenge_ko = $q$한글은 글자를 조합해서 입력하고 영어는 그대로 비교하면 됩니다. 두 가지를 모두 글자 단위로 판정해야 했고, 여러 사람의 상태를 늦지 않게 맞춰야 했습니다.$q$,
  challenge_en = $q$Korean is typed by composing characters, while English can be compared directly. Both had to be judged per character, and several players' states had to stay in sync without lag.$q$,
  solution_ko = $q$서버와 주고받는 부분을 가짜로 먼저 만들어 화면을 서버 없이 개발했고, 나중에 실제 서버로 쉽게 바꿀 수 있게 인터페이스를 나눴습니다. Zustand의 useShallow로 필요한 값만 구독해 다시 그리는 횟수를 줄였습니다.$q$,
  solution_en = $q$I mocked the publish and subscribe layer first to build the frontend without a server, behind an interface that made the swap to the real server easy. Zustand's useShallow subscribes only to the needed values and cuts re-renders.$q$
WHERE id = 'typing-battle';

UPDATE projects SET
  description_ko = $q$방 코드로 친구를 불러 서로의 비밀 숫자를 맞히는 실시간 숫자야구 웹 게임$q$,
  description_en = $q$A real-time number baseball web game: invite a friend by room code and guess each other's secret number$q$,
  full_description_ko = $q$숫자야구를 실시간 온라인 대결로 만든 웹 게임입니다. 방 코드를 보내 친구를 부르고 서로의 비밀 세 자리 숫자를 맞힙니다.

스트라이크, 볼, 아웃, 홈런으로 힌트를 주고, 25초 턴 제한, 최대 10턴, 재대결이 있습니다.

기분에 따라 표정과 모양이 바뀌는 캐릭터, 이겼을 때 터지는 색종이, 색으로 구분한 결과 표시를 직접 만들었습니다.

Socket.IO로 상대의 숫자 선택, 턴 넘김, 결과가 바로 맞춰집니다.$q$,
  full_description_en = $q$The classic number baseball game as a real-time online match. Send a room code to a friend and guess each other's secret three-digit number.

Hints come as strike, ball, out, and home run, with a 25-second turn limit, up to 10 turns, and rematches.

I built the visuals myself: a character whose face and shape change with its mood, confetti on a win, and color-coded results.

Socket.IO keeps number selection, turn changes, and results in sync right away.$q$,
  highlights_ko = ARRAY[
    $q$React 화면, Express 서버, AWS EC2 배포까지 혼자 개발$q$,
    $q$Socket.IO로 방 만들기와 입장, 숫자 선택, 턴 관리, 재대결까지 실시간 처리$q$,
    $q$기분 7가지(excited, happy, thinking, confused, sad, neutral, win)에 따라 모양과 표정이 바뀌는 SVG 캐릭터$q$,
    $q$25초 턴 타이머와 시간 초과 때 자동 추측, 남은 시간 막대 표시$q$,
    $q$스트라이크, 볼, 아웃, 홈런 판정과 색으로 구분한 결과 표시$q$,
    $q$6자리 방 코드(nanoid), 끊겨도 30초 안에 다시 접속, 양쪽이 동의하면 재대결$q$,
    $q$Context API와 Socket 이벤트로 게임 상태 관리$q$,
    $q$Styled Components로 색, 간격, 글꼴 기준을 정해 모든 화면에 적용$q$
  ],
  highlights_en = ARRAY[
    $q$Built the React frontend, the Express server, and the AWS EC2 deployment on my own$q$,
    $q$Real-time rooms, number selection, turns, and rematches over Socket.IO$q$,
    $q$An SVG character whose shape and face change across 7 moods (excited, happy, thinking, confused, sad, neutral, win)$q$,
    $q$A 25-second turn timer with an automatic guess on timeout and a time gauge$q$,
    $q$Strike, ball, out, and home run scoring with color-coded results$q$,
    $q$6-character room codes (nanoid), a 30-second window to reconnect, and rematches when both agree$q$,
    $q$Game state managed with the Context API and socket events$q$,
    $q$Design tokens for color, spacing, and type applied everywhere with Styled Components$q$
  ],
  challenge_ko = $q$두 사람의 게임 상태를 맞추면서 턴 타이머, 재접속, 재대결 같은 예외 상황을 처리해야 했습니다. 특히 한쪽 연결이 끊겨도 게임을 끝내지 않고 다시 들어올 수 있어야 했습니다.$q$,
  challenge_en = $q$Two players' game state had to stay in sync while handling edge cases such as turn timers, reconnects, and rematches. In particular, a dropped connection should not end the game, and the player should be able to come back.$q$,
  solution_ko = $q$게임 상태는 서버의 RoomManager 한곳에서 관리합니다. 연결이 끊겨도 30초 동안 자리를 남겨 두어 다시 들어오면 이어서 합니다. 턴 타이머는 서버에서 재서 화면에서 조작할 수 없게 했고, 게임은 대기, 숫자 정하기, 진행, 결과 네 단계로만 움직입니다.$q$,
  solution_en = $q$All game state lives in one RoomManager on the server. A dropped player keeps their seat for 30 seconds and resumes on return. The turn timer runs on the server so the client cannot tamper with it, and the game moves only through four states: waiting, setting numbers, playing, and result.$q$
WHERE id = 'number-baseball';

-- 확인: 모두 true 여야 한다
SELECT
  (SELECT achievements_ko[2] ~ '3호점' AND achievements_ko[3] ~ 'PR' AND array_length(achievements_ko, 1) = 8 AND array_length(achievements_en, 1) = 8
     FROM experiences WHERE id = '6226515c-e940-4c96-bee7-00bffdaf07ad') AS snap_order_ok,
  (SELECT link_github IS NULL FROM projects WHERE id = 'snapclub') AS snap_link_ok,
  (SELECT role_ko = '1인 개발' FROM projects WHERE id = 'youth-jupjup') AS jupjup_role_ok,
  (SELECT count(*) = 0 FROM skills WHERE name IN ('Redux', 'Storybook', 'Webpack')) AS skills_ok,
  (SELECT link_github IS NULL FROM projects WHERE id = 'tongin-express') AS tongin_link_ok,
  (SELECT count(*) = 0 FROM projects
     WHERE id IN ('keyrke','snapclub','winnticket','tongin-express','jy-portfolio','daily-routine','boothly','youth-jupjup','typing-battle','number-baseball')
       AND (full_description_ko ~ '[—→]' OR array_to_string(highlights_ko, '|') ~ '[—→]' OR coalesce(solution_ko, '') ~ '[—→]' OR title_ko ~ '—')) AS rewrite_ok;
