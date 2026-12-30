/* 기술경력 내용. 커밋, 장애 기록, 블로그 글에서 확인한 사실만 적는다.
   숫자는 직접 잰 것만 쓴다 (윈앤티켓 번들은 분리 전후 커밋을 각각 빌드해서 비교). */

type Text = { ko: string; en: string };

/* 전과 후를 막대로 보여 줄 숫자. 직접 잰 값만 넣는다. */
export interface CareerFigure {
  label: Text;
  before: number;
  after: number;
  unit: Text;
}

/* 구조 그림. 왼쪽에서 오른쪽으로 읽는 칸들이고, 한 칸에 상자가 여러 개 들어갈 수 있다.
   회사 화면을 싣지 못하는 사례에서 화면 대신 구조를 보여 준다. */
export interface DiagramNode {
  label: Text;
  note?: Text;
  strong?: boolean; // 이 사례의 핵심 상자
}
export interface CareerDiagram {
  caption: Text;
  steps: DiagramNode[][];
}

export interface CareerCase {
  title: Text;
  problem: Text;
  cause?: Text;
  solution: Text;
  result: Text;
  figures?: CareerFigure[];
  diagram?: CareerDiagram;
  post?: string; // 자세히 쓴 블로그 글 id
}

export interface CareerWork {
  id: string;
  name: Text;
  company: Text;
  period: Text;
  role: Text;
  tech: string;
  headline: Text; // 맨 위 요약 표에 쓰는 한 줄
  stage?: Text; // 진행 중인 일이 지금 어디까지 왔는지
  summary: Text;
  project?: string; // 프로젝트 상세 id
  cases: CareerCase[];
}

export const CAREER: CareerWork[] = [
  {
    id: 'keyrke',
    name: { ko: 'Keyrke', en: 'Keyrke' },
    company: { ko: '동훈아이텍 · 정규직', en: 'Donghun I-Tech · Full-time' },
    period: { ko: '2023.08 ~ 현재', en: 'Aug 2023 - Present' },
    role: { ko: '프론트엔드 1명 · 5인 팀 (백엔드 3, PM 1)', en: 'The one frontend developer · team of 5 (3 backend, 1 PM)' },
    tech: 'Vue 3, Nuxt 3, TypeScript, Ant Design Vue',
    headline: { ko: '기업 보안 관리 솔루션입니다. 현대모비스 등 3곳에 납품했습니다.', en: 'A security management product for companies. Delivered to three Hyundai companies.' },
    summary: {
      ko: '기업의 단말기와 보안 정책을 관리하는 솔루션입니다. 백엔드 3명, PM 1명과 일하는 5인 팀에서 처음 설계부터 납품까지 프론트엔드를 맡았고, 공통 컴포넌트 62종을 만들어 모든 화면에 썼습니다. 현대모비스, 현대오토에버, 현대케피코에서 운영 중입니다.',
      en: 'A product for managing company devices and security policies. On a team of five (3 backend, 1 PM) I owned the frontend from first design to delivery, with 62 shared components used on every screen. It runs in production at Hyundai Mobis, Hyundai AutoEver, and Hyundai Kefico.',
    },
    project: 'keyrke',
    cases: [
      {
        title: { ko: '조직도 트리에서 같은 요청이 반복되고 선택한 사용자를 못 찾던 문제', en: 'An org chart tree that repeated requests and lost the selected user' },
        problem: {
          ko: '노드가 500개를 넘는 조직도에서 같은 부서를 다시 펼치면 요청이 또 나갔습니다. 테이블에서 사용자를 눌러도 트리가 그 위치를 찾지 못했습니다.',
          en: 'In an org chart with 500+ nodes, reopening a department sent the request again. Clicking a user in the table did not reveal that user in the tree.',
        },
        cause: {
          ko: '트리 데이터만 있고 노드마다 불러왔는지, 불러오는 중인지 알 방법이 없었습니다. 그래서 부모를 받기 전에 자식을 찾다가 실패했습니다.',
          en: 'The tree held data only, with no record of whether a node was loaded or loading. The code looked for children before their parent had arrived.',
        },
        solution: {
          ko: '노드가 자기 상태(불러옴, 불러오는 중, 펼침)를 갖게 했습니다. 사용자를 누르면 위 부서부터 차례로 불러오며 펼치도록 하고, 선택 상태는 트리와 테이블이 함께 쓰게 했습니다.',
          en: 'Each node now carries its own state (loaded, loading, expanded). Selecting a user loads and opens each level from the top down, and the tree and table share one selection state.',
        },
        result: {
          ko: '한 번 받은 부서는 다시 요청하지 않고, 테이블과 트리의 선택이 항상 같습니다.',
          en: 'A loaded department is never requested twice, and the table and tree always show the same selection.',
        },
        post: 'tree-structure-management',
      },
      {
        title: { ko: '화면마다 따로 짠 테이블을 하나로 모은 일', en: 'Replacing per-page table code with one shared table' },
        problem: {
          ko: '거의 모든 화면이 테이블인데 페이지 이동, 정렬, 호출 코드가 화면마다 조금씩 달랐습니다. 늦게 도착한 이전 응답이 새 결과를 덮기도 했습니다.',
          en: 'Almost every screen is a table, yet paging, sorting, and fetching differed slightly on each one. A late response could also overwrite newer results.',
        },
        cause: {
          ko: '여러 곳에서 상태를 지켜보다가 호출해서, 언제 요청이 나가는지 코드만 보고 알 수 없었습니다.',
          en: 'Several watchers triggered fetches, so the code did not show when a request would go out.',
        },
        solution: {
          ko: 'useTable 하나로 합치고 순서를 "주소에서 조건 읽기, 정리, 호출"로 고정했습니다. 새 요청이 나가면 이전 요청은 취소합니다.',
          en: 'I merged it into one useTable with a fixed order: read conditions from the URL, normalize, fetch. A new request cancels the previous one.',
        },
        result: {
          ko: '새로고침, 링크 공유, 뒤로가기 후에도 검색 조건이 그대로 남습니다. 새 화면에서는 컬럼과 API만 정하면 됩니다.',
          en: 'Search conditions survive refresh, shared links, and the back button. A new screen only needs its columns and API.',
        },
        post: 'table-component-structuring',
      },
      {
        title: { ko: '필터 하나를 지우면 전부 초기화되던 검색', en: 'A search where clearing one filter reset them all' },
        problem: {
          ko: '날짜, 상태, 사용자, 태그를 섞어 검색하는데 하나만 지워도 전체가 초기화되고 요청도 중복으로 나갔습니다.',
          en: 'Search combined date, status, user, and tags, but clearing one reset everything and sent duplicate requests.',
        },
        cause: {
          ko: '모든 조건을 객체 하나에 넣고 통째로 지켜봐서, 일부만 바꿔도 전부 바뀐 것으로 처리됐습니다.',
          en: 'All conditions lived in one watched object, so a partial change counted as a full one.',
        },
        solution: {
          ko: '조건을 각각 따로 관리하는 useFilter를 만들고, 걸린 조건을 태그로 보여 줘 그 자리에서 지울 수 있게 했습니다.',
          en: 'I built useFilter to hold each condition separately and showed active ones as tags that can be removed in place.',
        },
        result: {
          ko: '조건 하나를 지워도 나머지는 유지되고, 지금 무엇으로 검색했는지 한눈에 보입니다.',
          en: 'Clearing one condition keeps the rest, and the active search is visible at a glance.',
        },
        post: 'filter-system-implementation',
      },
    ],
  },
  {
    id: 'snapclub',
    name: { ko: 'SnapClub', en: 'SnapClub' },
    company: { ko: '호주 포토부스 브랜드 · 외주', en: 'Australian photo booth brand · Freelance' },
    period: { ko: '2026.04 ~ 2026.06, 이후 유지보수', en: 'Apr - Jun 2026, then maintenance' },
    role: { ko: '부스 앱, 관리자, 서버, 장비 연동, 서버 운영 · 2인 팀', en: 'Booth app, admin, server, devices, operations · team of 2' },
    tech: 'Electron, React, TypeScript, NestJS, PostgreSQL, C#, AWS EC2',
    headline: { ko: '포토부스 키오스크입니다. 새로 만들었고 지금 3호점까지 열었습니다.', en: 'A photo booth kiosk. I rebuilt it, and the third store is now open.' },
    summary: {
      ko: '실행 파일과 로그만 남은 기존 키오스크를 분석해 새로 만들었습니다. 카메라, 결제기, 프린터는 C# 프로그램이 제어하고 부스 앱과 통신합니다. 서버 운영과 매장 장애 대응까지 직접 했습니다. 지금은 3호점까지 열었고, 팝업 매장도 세 번 넘게 운영했습니다.',
      en: 'I analyzed an old kiosk from its binaries and logs and rebuilt it. C# programs control the camera, payment terminal, and printer and talk to the booth app. I also ran the server and handled incidents in the stores. The third store is now open, and it has run at more than three pop-ups.',
    },
    project: 'snapclub',
    cases: [
      {
        title: { ko: '인터넷이 느린 날, 업로드 대기열이 통째로 사라진 문제', en: 'An upload queue that vanished on a slow network' },
        problem: {
          ko: '매장 인터넷이 불안정한 날, 서버로 보내려고 쌓아 둔 촬영 데이터가 한꺼번에 사라졌습니다. 에러 로그는 한 줄도 없었습니다.',
          en: 'On a day with unstable store internet, all sessions waiting to upload disappeared at once, without a single error log.',
        },
        cause: {
          ko: '한 건이 50~100MB인데 대기열 전체를 JSON 파일 하나에 저장했습니다. 파일이 자바스크립트 문자열의 최대 크기(약 512MB)를 넘자 읽기가 실패했고, 그 예외를 무시한 코드가 빈 목록으로 파일을 덮어썼습니다.',
          en: 'Each item was 50 to 100MB, and the whole queue sat in one JSON file. Once it passed the maximum JavaScript string size (about 512MB), reading failed, and code that ignored the error overwrote the file with an empty list.',
        },
        solution: {
          ko: '한 건에 파일 하나씩 저장하도록 바꿨습니다. 읽지 못한 파일은 지우지 않고 따로 보관하며 로그를 남깁니다.',
          en: 'Each item now has its own file. Unreadable files are set aside and logged instead of deleted.',
        },
        result: {
          ko: '한 건이 손상돼도 나머지는 남습니다. 손상된 파일을 넣어 보고 나머지가 살아 있는 것까지 확인했습니다.',
          en: 'One damaged item no longer affects the rest, which I confirmed by testing with a corrupted file.',
        },
      },
      {
        title: { ko: '카드는 결제됐는데 화면이 넘어가지 않던 문제', en: 'A paid card that did not move the screen forward' },
        problem: {
          ko: '일부 부스에서 카드 승인이 끝났는데도 앱이 결제 화면에 멈춰 있었습니다.',
          en: 'In some booths the card was approved, but the app stayed on the payment screen.',
        },
        cause: {
          ko: '모니터가 두 대인 부스에서만 생겼습니다. 결제 신호를 창 목록의 첫 번째 창으로 보냈는데, 보조 모니터 창이 첫 번째로 잡힐 때가 있었습니다.',
          en: 'It only happened with two monitors. The payment event went to the first window in the list, which was sometimes the second monitor.',
        },
        solution: {
          ko: '메인 화면을 정확히 찾는 함수를 만들고 결제, 인쇄, 장치 신호를 모두 그 창으로 보내게 했습니다.',
          en: 'I wrote a function that finds the main window and routed payment, print, and device events through it.',
        },
        result: {
          ko: '모니터 수와 상관없이 결제 신호가 메인 화면에 도착합니다. 같은 방식으로 보내던 원격 명령의 오류도 찾아 고쳤습니다.',
          en: 'Payment events reach the main screen regardless of monitor count. I found and fixed the same mistake in remote commands.',
        },
      },
      {
        title: { ko: '첫 번째 추측이 틀렸던 영상 누락', en: 'Missing videos, and a first guess that was wrong' },
        problem: {
          ko: '일부 부스에서 손님이 QR로 받는 촬영 영상이 빠졌습니다.',
          en: 'In some booths, the video customers download by QR was missing.',
        },
        cause: {
          ko: '처음에는 캔버스 크기 변경을 의심해 고쳤지만 틀렸습니다. 화면 쪽 로그가 수집되지 않던 것부터 고치고 나서야 원인이 보였습니다. 촬영 후 1초를 더 녹화하는데 화면은 0.8초 뒤에 넘어가서, React 정리 코드가 저장 전인 영상을 버리고 있었습니다.',
          en: 'I first suspected canvas resizing, and that fix was wrong. The cause appeared only after I made the booths collect screen logs. Recording ran 1 second past the shot, but the screen moved on after 0.8 seconds, and the React cleanup threw away the unsaved clip.',
        },
        solution: {
          ko: '화면이 먼저 넘어가도 녹화 중이던 영상을 버리지 않고 저장하게 했습니다.',
          en: 'The clip is now saved even when the screen moves on first.',
        },
        result: {
          ko: '매장의 실제 촬영에서 컷마다 저장되는 것을 확인했습니다. 부스별 영상 비율을 매시간 확인하는 감시도 추가했습니다.',
          en: 'I confirmed on a real session that every cut was saved, and added an hourly check of each booth’s video rate.',
        },
      },
      {
        title: { ko: '영상 변환이 몰려 서버가 멈춘 문제', en: 'A server that stopped when video jobs piled up' },
        problem: {
          ko: '운영 서버가 응답하지 않아 사진 업로드와 QR 다운로드가 멈췄습니다.',
          en: 'The production server stopped responding, which halted photo uploads and QR downloads.',
        },
        cause: {
          ko: '영상 변환 작업 여러 개가 동시에 돌면서 메모리를 다 썼습니다.',
          en: 'Several video conversions ran at the same time and used all the memory.',
        },
        solution: {
          ko: '메모리를 늘려 먼저 복구하고, 영상 변환은 한 번에 하나씩만 돌게 바꿨습니다.',
          en: 'I added memory to recover first, then limited conversion to one job at a time.',
        },
        result: {
          ko: '촬영이 몰려도 변환이 차례대로 처리됩니다. 이때 데이터베이스 일일 백업도 함께 설정했습니다.',
          en: 'Jobs now run in turn during busy hours. I also set up daily database backups.',
        },
      },
    ],
  },
  {
    id: 'puus',
    name: { ko: 'PUUS', en: 'PUUS' },
    company: { ko: '동훈아이텍 · 정규직 · 고객사 통신사', en: 'Donghun I-Tech · Full-time · telecom client' },
    period: { ko: '2026.11 ~ 진행 중', en: 'Nov 2026 - In progress' },
    role: { ko: '프론트엔드 1명 · 4인 팀', en: 'The one frontend developer · team of 4' },
    tech: 'React, TypeScript, Vite, TanStack Query, Radix UI',
    headline: { ko: '통신사의 URL 차단 목록 관리 시스템입니다. 서버보다 화면을 먼저 만들었습니다.', en: 'A URL block list manager for a telecom. I built the screens before the server.' },
    stage: { ko: '1차 화면을 고객사 환경에 설치했고, 2차 화면을 실제 서버에 연결하는 중', en: 'Phase 1 is installed at the client. Phase 2 screens are being connected to the real server' },
    summary: {
      ko: '통신사 보안팀이 보안 장비에 내려보낼 URL 차단 목록을 관리하는 시스템입니다. 기존 시스템을 새로 만드는 일이고, 네 명이 한 저장소에서 일하며 저는 프론트엔드를 맡았습니다. URL 관리, 변경 기록, 사용자 관리, 2단계 인증, 접속 IP 제한 화면을 한국어와 영어로 만들고 있습니다.',
      en: 'A system a telecom security team uses to manage the URL block lists sent to its security devices. It replaces an existing system. Four of us work in one repository, and I own the frontend. I am building URL management, change history, user management, two-factor sign-in, and IP allowlist screens in Korean and English.',
    },
    project: 'puus',
    cases: [
      {
        title: { ko: '서버가 나오기 전에 화면을 먼저 만든 방법', en: 'Building screens before the server existed' },
        problem: {
          ko: '서버와 화면 개발이 같은 날 시작했습니다. 화면을 만들 때 부를 API가 없었습니다.',
          en: 'Server and frontend work started on the same day, so there was no API to call while building screens.',
        },
        solution: {
          ko: '데이터 모양을 문서로 먼저 정했습니다. 화면은 api 객체 하나만 부르게 하고, 그 뒤에 가짜 서버(목 API)와 실제 서버를 같은 모양으로 두었습니다. 연결 실패나 잠긴 계정 같은 상황도 가짜 서버에서 만들어 볼 수 있게 했습니다.',
          en: 'We agreed on the data shapes in documents first. Screens call a single api object, with a mock API and the real API behind it in the same shape. The mock can also produce failures such as a lost connection or a locked account.',
        },
        result: {
          ko: '11월 30일에 가짜 서버로 1차와 2차 화면을 만들었고, 12월 4일부터 준비된 기능 순서대로 실제 서버에 연결했습니다. 연결할 때는 화면 코드를 그대로 두고 메뉴 표시만 바꿉니다. 실패 화면도 서버 없이 미리 확인했습니다.',
          en: 'The phase 1 and 2 screens were built on the mock by November 30, and from December 4 they were connected to the real server as each feature landed. Connecting keeps the screen code and flips one menu flag. Failure screens were checked ahead of time without a server.',
        },
        diagram: {
          caption: { ko: '화면은 api 객체만 부릅니다', en: 'Screens call only the api object' },
          steps: [
            [{ label: { ko: '화면', en: 'Screens' }, note: { ko: '목록, 입력 창, 오류 화면', en: 'Lists, forms, error states' } }],
            [{ label: { ko: 'api 객체', en: 'api object' }, note: { ko: '문서로 정한 모양 하나', en: 'One shape, fixed in the document' }, strong: true }],
            [
              { label: { ko: '가짜 서버', en: 'Mock API' }, note: { ko: '서버가 없을 때, 실패 상황 연습', en: 'Before the server exists, and for failure cases' } },
              { label: { ko: '실제 서버', en: 'Real API' }, note: { ko: '기능이 준비되면 전환', en: 'Switched on as each feature lands' } },
            ],
          ],
        },
      },
      {
        title: { ko: '1차와 2차 배포를 같은 코드로 내보내기', en: 'Shipping phase 1 and phase 2 from one codebase' },
        problem: {
          ko: '1차는 기존 시스템과 함께 돌리는 읽기 전용이고, 2차에서 등록과 수정이 열립니다. 같은 화면이 두 가지 모습으로 나가야 했습니다.',
          en: 'Phase 1 is read-only and runs next to the old system. Phase 2 opens create and edit. The same screens had to ship in two forms.',
        },
        solution: {
          ko: '배포 차수를 빌드 설정 한 곳에서 정하게 했습니다. 아직 서버가 없는 화면은 메뉴와 주소에서 함께 빠집니다. 버튼을 보여줄지는 역할과 운영 모드를 보는 권한 함수 한 곳에서 판단합니다.',
          en: 'The phase is set in one build setting. Screens without a server yet are removed from both the menu and the routes. Whether a button shows is decided in one permission function that reads the role and the operating mode.',
        },
        result: {
          ko: '코드 하나에서 1차 빌드, 2차 빌드, 시연용 빌드를 만듭니다. 화면마다 조건문을 따로 넣지 않습니다.',
          en: 'One codebase produces the phase 1 build, the phase 2 build, and a demo build, with no per-screen conditions.',
        },
        diagram: {
          caption: { ko: '무엇을 내보낼지는 빌드 설정 한 곳에서 정합니다', en: 'One build setting decides what ships' },
          steps: [
            [{ label: { ko: '코드 하나', en: 'One codebase' }, note: { ko: '화면마다 조건문 없음', en: 'No per-screen conditions' } }],
            [{ label: { ko: '빌드 설정', en: 'Build setting' }, note: { ko: '배포 차수, 서버 종류', en: 'Phase and API type' }, strong: true }],
            [
              { label: { ko: '1차 빌드', en: 'Phase 1 build' }, note: { ko: '읽기 전용, 실제 서버', en: 'Read-only, real API' } },
              { label: { ko: '2차 빌드', en: 'Phase 2 build' }, note: { ko: '등록과 수정, 실제 서버', en: 'Create and edit, real API' } },
              { label: { ko: '시연용 빌드', en: 'Demo build' }, note: { ko: '가짜 서버', en: 'Mock API' } },
            ],
          ],
        },
      },
    ],
  },
  {
    id: 'hillmaru',
    name: { ko: 'GOOS', en: 'GOOS' },
    company: { ko: '동훈아이텍 · 정규직 · 자사 솔루션', en: 'Donghun I-Tech · Full-time · in-house product' },
    period: { ko: '2026 ~ 진행 중', en: '2026 - In progress' },
    role: { ko: '요구사항 수집, 디자인, 프론트엔드', en: 'Requirements, design, frontend' },
    tech: 'React, TypeScript, Vite, styled-components, Figma',
    headline: { ko: '골프장 운영 시스템입니다. 시연 후 실제 운영에 채택됐습니다.', en: 'A golf course operations system. It was adopted after my demo.' },
    stage: { ko: '시연 후 운영에 채택됐고, 파일럿 환경에서 다듬는 중', en: 'Adopted after the demo, now being refined in a pilot environment' },
    summary: {
      ko: '골프장 본사, 운영팀, 지점이 예약 현황과 매출을 보고 운영 안건을 결재하는 시스템(Golf Operation OS)입니다. HILLMARU 골프장 현장에 가서 요구사항을 듣고 화면 디자인, 개발, 시연까지 맡았고, 시연 후 실제 운영에 채택됐습니다. 지금은 현황 달력, 안건 결재, 통계, 고객 문자 발송 화면을 만들고 있습니다.',
      en: 'A system (Golf Operation OS) where golf course headquarters, operations, and branches review bookings and sales and approve operating proposals. I gathered requirements on site at the HILLMARU golf courses, then designed, built, and demoed it, and it was adopted for real operations. I am now building the status calendar, proposal approval, statistics, and customer text message screens.',
    },
    project: 'hillmaru',
    cases: [
      {
        title: { ko: '자료를 못 받았는데 "없어요"나 0으로 보이던 화면', en: 'Screens that showed "no data" or 0 when the load had failed' },
        problem: {
          ko: '서버 응답이 실패하거나 늦으면 달력, 통계, 알림 화면이 "자료가 없어요"나 0으로 보였습니다. 실제 서버 자료를 못 받았을 때 시연용 숫자가 나오는 곳도 있었습니다.',
          en: 'When a response failed or was slow, the calendar, statistics, and alerts showed "no data" or 0. In some places demo numbers appeared when real data had not arrived.',
        },
        cause: {
          ko: '화면이 "못 받았다"와 "정말 없다"를 구분하지 않았습니다.',
          en: 'The screens did not tell "failed to load" apart from "really empty".',
        },
        solution: {
          ko: '모든 화면을 점검해, 못 받은 곳에는 이유와 다시 불러오기 버튼을 넣었습니다. 결재와 안건 올리기는 중간에 끊겨도 같은 것이 두 번 만들어지지 않게 했습니다. 시연용 값은 실제 서버에서는 나오지 않게 했습니다.',
          en: 'I went through every screen and added the reason and a retry button wherever a load can fail. Approvals and new proposals no longer create duplicates when the connection drops midway. Demo values no longer appear against the real server.',
        },
        result: {
          ko: '자료를 못 받으면 빈 칸과 이유가 나오고, 0은 실제로 0일 때만 보입니다.',
          en: 'A failed load now shows a blank with the reason, and 0 appears only when the value really is 0.',
        },
        diagram: {
          caption: { ko: '고친 뒤 화면이 구분하는 세 가지', en: 'The three states the screens now tell apart' },
          steps: [
            [{ label: { ko: '서버 응답', en: 'Server response' } }],
            [
              { label: { ko: '값이 있음', en: 'Has data' }, note: { ko: '값을 그대로 표시', en: 'Show the value' } },
              { label: { ko: '정말 없음', en: 'Really empty' }, note: { ko: '"없어요" 또는 0', en: '"No data" or 0' } },
              { label: { ko: '못 받음', en: 'Failed to load' }, note: { ko: '빈 칸, 이유, 다시 불러오기', en: 'Blank, the reason, and retry' }, strong: true },
            ],
          ],
        },
      },
    ],
  },
  {
    id: 'winnticket',
    name: { ko: '윈앤티켓', en: 'WinnTicket' },
    company: { ko: '티켓 커머스 · 외주', en: 'Ticket commerce · Freelance' },
    period: { ko: '2025.11 ~ 2026.03, 이후 유지보수', en: 'Nov 2025 - Mar 2026, then maintenance' },
    role: { ko: '프론트엔드 전체, 서버 일부 · 3인 팀', en: 'All frontend, part of the server · team of 3' },
    tech: 'React, TypeScript, Tailwind CSS, Spring Boot, MyBatis, PostgreSQL',
    headline: { ko: '티켓 쇼핑몰입니다. 첫 로딩 파일을 79% 줄였습니다.', en: 'A ticket shop. I cut the initial bundle by 79%.' },
    summary: {
      ko: '공연, 레저, 숙박 티켓을 파는 서비스입니다. 쇼핑몰, 관리자, 현장 확인 화면을 React 앱 하나로 만들었습니다. 서버에서는 배너와 채널 관리, 현장 주문 관리 API와 결제 로직 일부를 맡았습니다.',
      en: 'A service selling event, leisure, and lodging tickets. I built the shop, admin, and on-site screens as one React app. On the server I worked on banner and channel management, on-site order APIs, and parts of the payment logic.',
    },
    project: 'winnticket',
    cases: [
      {
        title: { ko: '첫 로딩 파일을 2,648KB에서 562KB로', en: 'Cutting the first load from 2,648KB to 562KB' },
        problem: {
          ko: '로그인 화면만 열어도 관리자와 쇼핑몰 코드를 전부 내려받았습니다.',
          en: 'Opening only the login page downloaded all admin and shop code.',
        },
        cause: {
          ko: '페이지 70여 개를 한 파일에서 모두 바로 불러왔습니다. 페이지가 한 폴더에 섞여 있어 어디서 나눠야 할지도 분명하지 않았습니다.',
          en: 'One file imported 70+ pages directly. All pages sat in one folder, so it was not clear where to split.',
        },
        solution: {
          ko: '먼저 폴더를 관리자, 쇼핑몰, 로그인, 현장으로 나누고, 그 기준으로 React.lazy를 적용해 필요한 페이지만 받게 했습니다.',
          en: 'I first grouped folders by admin, shop, auth, and on-site, then applied React.lazy along those lines so only the needed page loads.',
        },
        result: {
          ko: '첫 로딩 자바스크립트가 79% 줄었습니다 (2,648KB에서 562KB, gzip 기준 687KB에서 170KB).',
          en: 'Initial JavaScript dropped by 79% (2,648KB to 562KB, or 687KB to 170KB gzipped).',
        },
        figures: [
          { label: { ko: '첫 로딩 자바스크립트', en: 'Initial JavaScript' }, before: 2648, after: 562, unit: { ko: 'KB', en: 'KB' } },
        ],
        post: 'react-page-refactoring',
      },
      {
        title: { ko: '제휴 사이트 안에서만 결제 완료가 전달되지 않던 문제', en: 'Payment results lost only inside partner sites' },
        problem: {
          ko: '쇼핑몰이 제휴사 페이지 안(iframe)에 열리면, 결제를 마쳐도 주문 화면이 넘어가지 않았습니다.',
          en: 'When the shop opened inside a partner page (iframe), the order screen did not move on after payment.',
        },
        cause: {
          ko: '결제 창이 localStorage로 완료를 알렸는데, 브라우저가 다른 사이트 안에서는 저장 공간을 분리해 신호가 닿지 않았습니다.',
          en: 'The payment popup signaled through localStorage, but browsers separate that storage inside other sites, so the signal never arrived.',
        },
        solution: {
          ko: '결제 창이 원래 창에 postMessage로 직접 알리게 하고, 기존 방식은 예비로 남겼습니다.',
          en: 'The popup now tells the original window directly with postMessage, with the old method kept as a fallback.',
        },
        result: {
          ko: '제휴 사이트 안에서도 결제 후 주문 완료 화면으로 넘어갑니다.',
          en: 'Orders complete correctly inside partner sites as well.',
        },
      },
      {
        title: { ko: '카드 결제를 취소하면 포인트만 빠지던 문제', en: 'Points lost when a card payment was abandoned' },
        problem: {
          ko: '카드와 포인트를 함께 쓰는 결제에서 카드 결제창을 닫으면 포인트만 빠진 상태가 됐습니다.',
          en: 'When paying with card and points together, closing the card window left only the points deducted.',
        },
        cause: {
          ko: '포인트를 먼저 빼고 나서 카드 결제창을 열었습니다.',
          en: 'Points were deducted before the card window opened.',
        },
        solution: {
          ko: '카드 결제가 끝난 뒤에 포인트를 빼도록 순서를 바꿨습니다. 포인트 차감이 실패하면 카드를 수수료 없이 전액 취소합니다.',
          en: 'I reversed the order so points are deducted after the card succeeds. If that fails, the card is refunded in full without a fee.',
        },
        result: {
          ko: '결제 중간에 나가도 포인트가 빠지지 않습니다.',
          en: 'Leaving midway no longer costs the customer any points.',
        },
      },
    ],
  },
  {
    id: 'tongin',
    name: { ko: '통인익스프레스 전자계약', en: 'Tongin Express e-contracts' },
    company: { ko: '이사 전문 브랜드 · 외주', en: 'Moving company · Freelance' },
    period: { ko: '2024.03 ~ 2024.08', en: 'Mar - Aug 2024' },
    role: { ko: '프론트엔드 1명 · 3인 팀 (백엔드 1, PM 1)', en: 'The one frontend developer · team of 3 (1 backend, 1 PM)' },
    tech: 'React, TypeScript, WebSocket',
    headline: { ko: '이사 전자계약 앱입니다. 계약 시간을 25분에서 10분으로 줄였습니다.', en: 'An e-contract app for a moving company. Contract time went from 25 to 10 minutes.' },
    summary: {
      ko: '영업사원이 현장에서 쓰던 종이 계약서를 태블릿 웹앱으로 바꿨습니다.',
      en: 'I replaced the paper contracts sales staff used on site with a tablet web app.',
    },
    project: 'tongin-express',
    cases: [
      {
        title: { ko: '고객이 자기 휴대폰에서 서명하고, 영업사원이 바로 확인하게', en: 'Customers sign on their phone, staff see it right away' },
        problem: {
          ko: '종이 계약 한 건에 평균 25분이 걸렸고, 서명까지 끝나는 비율은 52%였습니다.',
          en: 'A paper contract took 25 minutes on average, and only 52% were signed to completion.',
        },
        solution: {
          ko: '고객에게 문자로 서명 링크를 보내고, 서명이 끝나면 WebSocket으로 영업사원 화면에 바로 표시했습니다. 계약은 대기, 서명 중, 완료, 취소 네 단계로만 움직이게 했습니다.',
          en: 'Customers get a signing link by text, and WebSocket shows the result on the staff screen at once. A contract moves only through four states: waiting, signing, done, and cancelled.',
        },
        result: {
          ko: '처리 시간은 평균 10분으로 줄고, 서명 완료율은 87%로 올랐습니다.',
          en: 'Average time fell to 10 minutes, and completion rose to 87%.',
        },
        figures: [
          { label: { ko: '계약 한 건 처리 시간', en: 'Time per contract' }, before: 25, after: 10, unit: { ko: '분', en: ' min' } },
          { label: { ko: '서명 완료율', en: 'Signing completion' }, before: 52, after: 87, unit: { ko: '%', en: '%' } },
        ],
      },
    ],
  },
];

/* 진행 중이고 아직 풀어 쓴 사례가 없는 일. 한 칸에 짧게 묶어 보여 준다. */
export const ONGOING: CareerWork[] = [
  {
    id: 'auth-console',
    name: { ko: '인증 관리자 콘솔', en: 'Auth admin console' },
    company: { ko: '동훈아이텍 · 정규직 · 고객사 보험사', en: 'Donghun I-Tech · Full-time · insurance client' },
    period: { ko: '2026.09 ~ 진행 중', en: 'Sep 2026 - In progress' },
    role: { ko: '프론트엔드', en: 'Frontend' },
    tech: 'Next.js, React, TypeScript, styled-components',
    headline: { ko: '보험사 인증 서버의 관리 화면입니다. Next.js로 다시 만들고 있습니다.', en: 'The admin of an auth server at an insurer. I am rebuilding it with Next.js.' },
    stage: { ko: '공용 컴포넌트와 주요 화면을 먼저 만든 단계', en: 'Shared components and the main screens are built first' },
    summary: {
      ko: '보험사에서 쓰는 인증 서버의 관리자 콘솔을 Next.js로 다시 만들고 있습니다. 사용자, 관리자, 감사 기록, 라이선스 화면을 맡았습니다. 외부 UI 라이브러리 없이 버튼, 표, 폼, 알림 같은 공용 컴포넌트를 직접 만들어 모든 화면에 씁니다.',
      en: 'I am rebuilding the admin console of an authentication server used by an insurance company with Next.js. I own the user, admin, audit log, and license screens. Buttons, tables, forms, and alerts are my own shared components, with no external UI library.',
    },
    project: 'auth-console',
    cases: [],
  },
  {
    id: 'dh-homepage',
    name: { ko: '회사 홈페이지 개편', en: 'Company website redesign' },
    company: { ko: '동훈아이텍 · 정규직', en: 'Donghun I-Tech · Full-time' },
    period: { ko: '2026.12 ~ 진행 중', en: 'Dec 2026 - In progress' },
    role: { ko: '기획안, 디자인, 프론트엔드, 관리자 화면', en: 'Proposal, design, frontend, admin' },
    tech: 'HTML, CSS, JavaScript',
    headline: { ko: '시안 다섯 개를 만들어 비교했고, 관리자 화면도 만들었습니다.', en: 'I made five drafts to compare and built the admin too.' },
    stage: { ko: '다섯 번째 시안을 기준으로 다듬는 중', en: 'Refining the fifth draft' },
    summary: {
      ko: '회사 홈페이지를 새로 만들고 있습니다. 시안 다섯 개를 만들어 비교했고, 지금은 다섯 번째 시안을 기준으로 다듬고 있습니다. 개발자가 아니어도 글, 메뉴, 메인 화면 구성을 고칠 수 있게 관리자 화면도 함께 만들었습니다. 관리자 화면은 사용성 점검표를 만들어 넓은 화면과 휴대폰에서 하나씩 확인했습니다.',
      en: 'I am rebuilding the company website. I made five design drafts to compare and am now refining the fifth. I also built an admin so non-developers can edit posts, menus, and the main page layout, and checked it against a usability checklist on desktop and phone.',
    },
    project: 'dh-homepage',
    cases: [],
  },
];

/* 같이 일하는 방식. 저장소의 문서, PR, 테스트에서 확인되는 것만 적는다. */
export const TEAM_NOTES: AiNote[] = [
  {
    title: { ko: '기능마다 API 약속을 문서로 먼저 정합니다', en: 'We agree on each API in a document first' },
    body: {
      ko: 'PUUS는 네 명이 한 저장소에서 기능별 브랜치로 일합니다. 기능마다 API 모양을 적은 문서를 먼저 확정하고, 저는 그 문서대로 화면과 가짜 서버를 만듭니다. 서버가 완성되면 문서와 화면을 대조한 요청서를 받아 다른 부분을 고칩니다.',
      en: 'On PUUS, four of us work in one repository on feature branches. Each feature starts with a document that fixes the API shape, and I build the screen and the mock from it. When the server is done, I get a review that compares the screen with the document and fix what differs.',
    },
  },
  {
    title: { ko: '고객 요청은 화면으로 만들어 확인받습니다', en: 'I turn client requests into screens to confirm them' },
    body: {
      ko: 'PUUS는 12월 고객사 방문 때 받은 요청 세 건(국가 표시, 긴 주소 보기와 복사, 화면 안 설명 문구)을 먼저 화면으로 만들어 검토받고 반영했습니다. GOOS는 골프장 현장에서 요구사항을 직접 듣고 시연했고, 시연 후 운영에 채택됐습니다.',
      en: 'On PUUS, three requests from a client visit in December (country display, viewing and copying long addresses, in-screen help text) were built as screens first, reviewed, then shipped. On GOOS I gathered requirements on site at the golf courses and ran the demo that led to its adoption.',
    },
  },
  {
    title: { ko: 'PR로 합치고, 합치기 전에 자동으로 검사합니다', en: 'Changes merge through PRs with automatic checks' },
    body: {
      ko: 'SnapClub은 두 명이 PR로 코드를 합쳤습니다. PR을 올리면 서버 테스트, 관리자 화면 테스트, 부스 앱 타입 검사가 자동으로 돕니다. 테스트 파일은 50개이고 결제, 가격 계산, 프린터, 업로드 같은 부분을 확인합니다.',
      en: 'On SnapClub, two of us merged through pull requests. Each PR runs the server tests, the admin tests, and a type check of the booth app. There are 50 test files covering payment, pricing, the printer, uploads, and more.',
    },
    project: 'snapclub',
  },
];

/* AI와 일하는 방식. 직접 만든 도구와 프로젝트에서 확인되는 것만 적는다. */
export interface AiNote {
  title: Text;
  body: Text;
  project?: string;
}

export const AI_NOTES: AiNote[] = [
  {
    title: { ko: '맡기기 전에 기준을 먼저 씁니다', en: 'I write the standard before I delegate' },
    body: {
      ko: '요구사항과 데이터 모양을 문서로 먼저 정하고, 그 문서를 기준으로 AI에게 구현을 맡깁니다. 무엇이 맞는 결과인지 먼저 정해 두어야 결과를 검사할 수 있기 때문입니다.',
      en: 'I settle requirements and data shapes in documents first, then have AI implement against them. A result can only be checked if the right answer was defined beforehand.',
    },
  },
  {
    title: { ko: '결과는 제가 확인합니다', en: 'I verify the result myself' },
    body: {
      ko: 'AI가 쓴 코드는 타입 검사, 빌드, 실제 화면 확인을 거친 뒤에만 반영합니다. 숫자는 직접 재서 맞는 것만 씁니다. 이 페이지의 파일 크기 숫자도 전후 커밋을 각각 빌드해서 쟀습니다.',
      en: 'AI-written code is merged only after type checks, a build, and a look at the real screen. I only use numbers I measured. The bundle sizes on this page come from building the before and after commits.',
    },
  },
  {
    title: { ko: '여러 작업을 동시에 맡기고 놓치지 않습니다', en: 'I run several tasks at once without losing track' },
    body: {
      ko: '여러 AI 세션에 맡긴 일, 내 확인을 기다리는 세션, 아직 올리지 않은 변경을 한 화면에서 보는 도구를 직접 만들어 쓰고 있습니다.',
      en: 'I built and use my own tool that shows, on one screen, the tasks given to several AI sessions, the sessions waiting for my review, and changes not yet pushed.',
    },
  },
  {
    title: { ko: 'AI 기능을 제품에 넣어 봤습니다', en: 'I have shipped AI features' },
    body: {
      ko: '청년 정책을 말 한마디로 찾아 주는 카카오톡 AI용 MCP 서버를 혼자 만들어 배포했습니다. GOOS에는 질문에 그래프로 답하는 AI 비서를 시연용으로 만들었고, 1차 출시 범위에서는 뺐습니다.',
      en: 'I built and deployed an MCP server that lets a KakaoTalk AI search youth policies in plain language. For GOOS I built a demo AI assistant that answers with charts. It was left out of the first release.',
    },
    project: 'youth-jupjup',
  },
];
