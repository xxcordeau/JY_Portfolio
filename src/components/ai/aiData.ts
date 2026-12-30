import type { CareerDiagram } from '../career/careerData';

/* AI 활용: /ai/
   숫자와 사례는 저장소와 도구에서 직접 센 값만 쓴다. 고객사 이름과 화면은 넣지 않는다. */

type Text = { ko: string; en: string };

export type AiStat = { value: string; label: Text; note: Text };
export type AiItem = {
  title: Text;
  body: Text;
  points?: Text[];
  link?: { href: string; label: Text };
};
export type AiSection = {
  id: string;
  name: Text;
  sub: Text;
  diagram?: CareerDiagram;
  items: AiItem[];
};

export const AI_LEAD: Text = {
  ko: '코드는 대부분 AI와 함께 씁니다. 주로 Claude Code를 씁니다. 대신 무엇을 만들지는 먼저 문서로 정하고, 나온 결과는 검사와 실제 화면으로 확인한 뒤에만 반영합니다. 틀린 것은 규칙으로 적어 다음 작업의 기준에 넣습니다.',
  en: 'I write most of my code with AI, mainly Claude Code. In return, I decide what to build in a document first, and I merge a result only after checks and a look at the real screen. What goes wrong is written down as a rule and becomes part of the standard for the next task.',
};

export const AI_FLOW: CareerDiagram = {
  caption: { ko: '일하는 순서', en: 'The order I work in' },
  steps: [
    [{ label: { ko: '기준 문서', en: 'Standard' }, note: { ko: '무엇이 맞는 결과인지', en: 'What a right result is' } }],
    [{ label: { ko: 'AI 구현', en: 'AI builds' }, note: { ko: '문서를 기준으로', en: 'Against the document' } }],
    [{ label: { ko: '자동 검사', en: 'Automatic checks' }, note: { ko: '타입, 빌드, 테스트', en: 'Types, build, tests' } }],
    [{ label: { ko: '내 확인', en: 'My review' }, note: { ko: '실제 화면, 현장 로그', en: 'Real screen, field logs' }, strong: true }],
    [{ label: { ko: '반영', en: 'Merge' }, note: { ko: '틀리면 규칙으로 기록', en: 'Mistakes become rules' } }],
  ],
};

export const AI_STATS: AiStat[] = [
  {
    value: '547 / 670',
    label: { ko: 'AI와 함께 쓴 커밋', en: 'Commits written with AI' },
    note: { ko: 'SnapClub에서 제가 올린 커밋. 공동 작성 표시 기준', en: 'My commits in SnapClub, counted by the co-author line' },
  },
  {
    value: '28',
    label: { ko: '구현 계약서', en: 'Implementation contracts' },
    note: { ko: 'PUUS에서 팀이 기능마다 먼저 쓴 문서', en: 'Written by the PUUS team before each feature' },
  },
  {
    value: '14',
    label: { ko: '사고 기록', en: 'Incident records' },
    note: { ko: 'SnapClub. 원인과 지킬 규칙을 함께 기록', en: 'SnapClub. Each has a cause and a rule to keep' },
  },
  {
    value: '153 / 223',
    label: { ko: '끝낸 할 일 / 등록한 할 일', en: 'Tasks done / tasks registered' },
    note: { ko: '직접 만든 관제 도구. 2026년 12월 3일부터 4주', en: 'My own tracking tool. Four weeks from December 3, 2026' },
  },
];

export const AI_SECTIONS: AiSection[] = [
  {
    id: 'before',
    name: { ko: '맡기기 전', en: 'Before I delegate' },
    sub: { ko: '기준을 먼저 씁니다', en: 'I write the standard first' },
    items: [
      {
        title: { ko: '기능마다 구현 계약서를 먼저 씁니다', en: 'A contract comes before each feature' },
        body: {
          ko: 'PUUS에서는 기능 하나를 만들기 전에 팀이 문서 하나를 먼저 씁니다. 목적과 범위, 하지 않을 것, 결정한 것, 아직 정하지 못한 것, API 약속, 완료 기준을 적습니다. AI는 이 문서를 기준으로 구현하고, 끝나면 인계 문서를 남깁니다. 화면 쪽은 제가 맡아, 고객 요청과 남은 화면을 문서로 정리한 뒤 구현합니다.',
          en: 'On PUUS, the team writes one document before building a feature. It covers the goal and scope, what is out of scope, decisions made, open questions, the API agreement, and acceptance criteria. AI implements against that document and leaves a handoff note at the end. I own the screens, so I write up customer requests and remaining screens before building them.',
        },
      },
      {
        title: { ko: '프로젝트 안내서를 저장소에 둡니다', en: 'A project guide lives in the repository' },
        body: {
          ko: 'AI는 대화가 새로 시작되면 앞의 일을 기억하지 못합니다. 그래서 구조, 실행 방법, 지금 상태, 건드리면 안 되는 규칙을 저장소 안 문서로 적어 둡니다. SnapClub의 안내서는 1,051줄입니다. 카메라, 결제기, 프린터처럼 현장에서 확인한 내용은 절대 규칙으로 따로 적었습니다.',
          en: 'AI does not remember earlier work when a new conversation starts. So the structure, how to run things, the current state, and the rules that must not be broken are written in a document inside the repository. The SnapClub guide is 1,051 lines. What was confirmed on site about the camera, payment terminal, and printer is kept as hard rules.',
        },
      },
    ],
  },
  {
    id: 'after',
    name: { ko: '맡긴 뒤', en: 'After I delegate' },
    sub: { ko: '결과는 제가 확인합니다', en: 'I verify the result myself' },
    items: [
      {
        title: { ko: '검사를 통과해야 반영합니다', en: 'Nothing merges without passing checks' },
        body: {
          ko: '타입 검사와 빌드를 통과하지 않은 코드는 올리지 않습니다. SnapClub은 PR마다 서버 테스트, 관리자 테스트, 부스 앱 타입 검사가 자동으로 돕니다.',
          en: 'Code that fails the type check or the build does not go up. In SnapClub, server tests, admin tests, and a booth type check run automatically on every PR.',
        },
      },
      {
        title: { ko: '화면과 현장에서 다시 봅니다', en: 'I look again on the screen and on site' },
        body: {
          ko: '검사를 통과해도 실제 화면을 열어 확인합니다. 매장 장비처럼 제 컴퓨터에서 재현할 수 없는 것은, 현장 로그에서 그 코드가 실제로 돈 것을 본 뒤에 고쳤다고 말합니다.',
          en: 'Even after checks pass, I open the real screen. For things I cannot reproduce on my computer, such as store devices, I say it is fixed only after field logs show that code actually running.',
        },
      },
      {
        title: { ko: '숫자는 잰 것만 씁니다', en: 'I only use numbers I measured' },
        body: {
          ko: 'AI가 낸 숫자를 그대로 쓰지 않습니다. 기술경력에 적은 파일 크기는 고치기 전과 후의 커밋을 각각 빌드해서 잰 값입니다.',
          en: 'I do not reuse a number just because AI produced it. The bundle sizes on my technical experience page come from building the commits before and after the change.',
        },
        link: { href: '/career/#winnticket', label: { ko: '잰 숫자 보기', en: 'See the measured numbers' } },
      },
    ],
  },
  {
    id: 'rules',
    name: { ko: '틀렸을 때', en: 'When it goes wrong' },
    sub: { ko: '규칙으로 남깁니다', en: 'I turn it into a rule' },
    items: [
      {
        title: { ko: '사고 기록을 씁니다', en: 'I keep incident records' },
        body: {
          ko: 'SnapClub에서 돈이 걸린 사고는 "무슨 일이 있었나, 왜 그랬나, 다시는 이렇게 하지 않는다" 순서로 적습니다. 지금 14건입니다. AI가 낸 틀린 진단도 지우지 않고 적습니다. 안내서 맨 위에서 이 문서를 먼저 읽게 해 두어, 다음 작업은 이 규칙에서 출발합니다.',
          en: 'In SnapClub, any incident that involves money is written down in this order: what happened, why, and what we will never do again. There are 14 so far. Wrong diagnoses from AI are recorded too, not erased. The guide points to this document first, so the next task starts from these rules.',
        },
        points: [
          { ko: '통계를 읽을 때는 보관 기간을 먼저 뺀다', en: 'Subtract the retention period before reading a statistic' },
          { ko: '가설로 고친 것은 고쳤다고 하지 않는다', en: 'A fix based on a guess is not called a fix' },
          { ko: '정리 코드는 하던 작업을 버리지 않는다', en: 'Cleanup code does not throw away work in progress' },
        ],
        link: { href: '/blog/snapclub-missing-video', label: { ko: '이 규칙이 나온 사고', en: 'The incident behind these rules' } },
      },
    ],
  },
  {
    id: 'parallel',
    name: { ko: '여러 일을 동시에', en: 'Several tasks at once' },
    sub: { ko: '놓치지 않게 도구를 만들었습니다', en: 'I built a tool so nothing slips' },
    diagram: {
      caption: { ko: '직접 만든 관제 도구', en: 'The tracking tool I built' },
      steps: [
        [{ label: { ko: 'AI 세션 여러 개', en: 'Several AI sessions' }, note: { ko: '프로젝트마다 따로', en: 'One per project' } }],
        [{ label: { ko: '훅 5개', en: '5 hooks' }, note: { ko: '시작, 요청, 알림, 멈춤, 종료를 자동 기록', en: 'Start, prompt, notice, stop, end are logged' }, strong: true }],
        [
          { label: { ko: '내 차례인 세션', en: 'Sessions waiting for me' } },
          { label: { ko: '할 일', en: 'Tasks' } },
          { label: { ko: '안 올린 변경', en: 'Changes not pushed' } },
        ],
      ],
    },
    items: [
      {
        title: { ko: '한 화면에 모아 봅니다', en: 'Everything on one screen' },
        body: {
          ko: '여러 AI 세션에 일을 나눠 맡기면 어느 세션이 제 확인을 기다리는지, 무엇을 아직 올리지 않았는지 놓치기 쉽습니다. 그래서 이 세 가지를 한 화면에 모으는 도구를 만들어 쓰고 있습니다.',
          en: 'When work is split across several AI sessions, it is easy to lose track of which session is waiting for my review and what has not been pushed. So I built and use a tool that puts those on one screen.',
        },
      },
      {
        title: { ko: '끝났는지는 확인한 뒤에 표시합니다', en: 'Done means verified' },
        body: {
          ko: '받은 요청 목록을 붙여 넣으면 항목별로 나뉘어 할 일로 등록됩니다. AI는 일을 끝내고 확인까지 했을 때만 완료로 표시하고, 덜 끝났으면 남은 것을 적습니다. 4주 동안 223건을 등록해 153건을 끝냈습니다.',
          en: 'A pasted list of requests is split into items and registered as tasks. AI marks a task done only after finishing and verifying it, and otherwise writes what is left. In four weeks, 223 tasks were registered and 153 finished.',
        },
      },
    ],
  },
  {
    id: 'automation',
    name: { ko: '반복 업무', en: 'Repeated work' },
    sub: { ko: 'AI로 자동화해 쓰고 있습니다', en: 'Automated with AI and in daily use' },
    items: [
      {
        title: { ko: '주간보고 자동 기록', en: 'Weekly report, filled in automatically' },
        body: {
          ko: '평일 저녁마다 그날의 작업과 커밋을 AI가 주간보고 말투로 요약해 회사 엑셀에 채웁니다. 직접 만들어 지금 쓰고 있습니다. 시트를 바꾸지 않고 결과만 미리 보는 시험 방법도 함께 넣었습니다.',
          en: 'Every weekday evening, AI summarizes the day\'s work and commits in the weekly report style and fills in the company spreadsheet. I built it and use it now. I also added a dry run that previews the result without changing the sheet.',
        },
      },
      {
        title: { ko: '연구노트 메이커', en: 'Research note maker' },
        body: {
          ko: 'AI 대화나 업무일지를 넣으면 회사 양식의 주간 연구노트 파일을 만들어 사내 메신저에 올리는 웹앱입니다. 직접 만들어 지금 쓰고 있습니다.',
          en: 'A web app that takes AI conversations or work logs, builds the weekly research note in the company template, and posts it to the company messenger. I built it and use it now.',
        },
      },
    ],
  },
  {
    id: 'product',
    name: { ko: 'AI 기능 개발', en: 'Building AI features' },
    sub: { ko: '제품에 넣어 봤습니다', en: 'I have put AI into products' },
    items: [
      {
        title: { ko: '카카오톡 AI용 MCP 서버', en: 'An MCP server for KakaoTalk AI' },
        body: {
          ko: '청년 정책을 말 한마디로 찾아 주는 MCP 서버를 혼자 만들어 배포했습니다. 공공 API 3종을 조회하는 도구 4개로 이루어져 있습니다.',
          en: 'I built and deployed an MCP server that finds youth policies from a plain sentence. It has four tools that query three public APIs.',
        },
        link: { href: '/projects/youth-jupjup', label: { ko: '프로젝트 보기', en: 'View project' } },
      },
      {
        title: { ko: '질문에 그래프로 답하는 AI 비서', en: 'An assistant that answers with charts' },
        body: {
          ko: 'GOOS에 시연용으로 만들었습니다. 1차 출시 범위에서는 뺐습니다.',
          en: 'Built for GOOS as a demo. It was left out of the first release.',
        },
      },
    ],
  },
  {
    id: 'limits',
    name: { ko: '지키는 선', en: 'Lines I keep' },
    sub: { ko: 'AI에게 넘기지 않는 것', en: 'What I do not hand over to AI' },
    items: [
      {
        title: { ko: '되돌리기 어려운 일은 제가 정합니다', en: 'I decide the hard-to-undo things' },
        body: {
          ko: '배포, 삭제, 운영 데이터 변경은 AI가 스스로 하지 않습니다. 바꿀 내용을 먼저 보고 제가 실행하거나 지시합니다.',
          en: 'AI does not deploy, delete, or change production data on its own. I look at the change first, then run it myself or give the instruction.',
        },
      },
      {
        title: { ko: '확인한 사실만 씁니다', en: 'Only confirmed facts' },
        body: {
          ko: '확인하지 못한 숫자와 경력은 쓰지 않습니다. 이 포트폴리오에서도 근거를 찾지 못한 문구는 지웠습니다.',
          en: 'I do not write numbers or experience I could not confirm. On this portfolio too, I removed claims I could not back up.',
        },
      },
      {
        title: { ko: '고객 정보는 밖에 내지 않습니다', en: 'Customer information stays inside' },
        body: {
          ko: '고객사 이름, 화면, 보안 설정은 공개 글과 포트폴리오에 쓰지 않습니다.',
          en: 'Customer names, screens, and security settings do not appear in public posts or this portfolio.',
        },
      },
    ],
  },
];
