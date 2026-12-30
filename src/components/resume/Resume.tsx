'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import styled, { createGlobalStyle } from 'styled-components';
import { ArrowLeft, Download } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useAbout } from '../../hooks/useAbout';
import { useProjects } from '../../hooks/useProjects';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import type { Skill, Experience } from '../../data/aboutData';
import { AWARDS } from '../../data/awards';

/* 이력서: /resume/
   처음 몇 초 안에 읽히는 순서로 둔다: 이름과 연락처, 소개, 경력, 수상, 외주, AI 활용, 기술, 개인 프로젝트, 학력.
   프로젝트를 길게 설명하는 일은 기술경력(/career)과 프로젝트 페이지가 맡는다.
   경력, 학력, 기술, 프로젝트는 관리자에서 고치는 데이터를 그대로 읽어서, 고치면 이력서도 같이 바뀐다.
   "PDF로 저장"은 브라우저 인쇄 창을 열고, 인쇄용 스타일이 A4 두 쪽에 맞춰 준다. */

const SITE = 'developer-pino.info';
const DUTIES = 4; // 외주 한 건에 보여 줄 주요 업무 수. 정규직 경력은 다 보여 준다

/* 개인 프로젝트는 지금 열려 있거나 출품한 것만. 사이트의 프로젝트 페이지에는 전부 있다 */
const PICKED_PROJECTS = ['youth-jupjup', 'typing-battle'];

/* 기술: 주력은 앞에. 협업 도구와 기성 UI 라이브러리는 이력서에서 뺀다.
   공통 컴포넌트를 직접 만든 게 강점이라 Ant Design은 오히려 그 이야기를 흐린다 */
const MAIN_SKILLS = ['Vue 3', 'Nuxt 3', 'React', 'TypeScript', 'Next.js'];
const HIDDEN_SKILLS = ['Jira / Notion / Slack', 'Ant Design', 'JavaScript', 'Sass'];
const AI_SKILLS = 'Claude Code, MCP (FastMCP)';

type Text = { ko: string; en: string };

/* AI 활용: /ai 페이지에 근거가 있는 내용만 짧게 */
const AI_POINTS: Text[] = [
  {
    ko: '코드는 대부분 AI(Claude Code)와 함께 씁니다. SnapClub에서 제가 올린 커밋 670건 중 547건이 AI와 함께 쓴 것입니다.',
    en: 'I write most of my code with AI (Claude Code). Of my 670 commits in SnapClub, 547 were written with AI.',
  },
  {
    ko: '맡기기 전에 요구사항과 API 모양을 문서로 먼저 정하고, 결과는 타입 검사, 빌드, 실제 화면으로 확인한 뒤에만 반영합니다.',
    en: 'Before delegating, I fix the requirements and API shapes in a document. A result is merged only after a type check, a build, and a look at the real screen.',
  },
  {
    ko: '여러 AI 세션의 할 일과 확인 대기를 한 화면에서 보는 관제 도구, 주간보고 자동 기록 도구를 직접 만들어 쓰고 있습니다.',
    en: 'I built and use a tool that shows tasks and pending reviews across several AI sessions on one screen, and another that fills in my weekly report.',
  },
];

const T = {
  ko: {
    name: '허정연',
    role: '프론트엔드 개발자',
    email: '이메일',
    portfolio: '포트폴리오',
    total: '경력',
    summary:
      '시각디자인을 전공하고 웹 퍼블리셔로 시작해, 지금은 화면을 직접 디자인하고 개발하는 프론트엔드 개발자입니다. 동훈아이텍에서 보안 자산관리 플랫폼 Keyrke의 프론트엔드를 처음 설계부터 고객사 납품까지 혼자 맡았습니다. 외주에서는 서버 개발과 카메라, 결제기, 프린터 연동, 매장 장애 대응까지 했습니다.',
    back: '포트폴리오',
    save: 'PDF로 저장',
    lang: 'EN',
    langLabel: 'Switch to English',
    experience: '경력',
    experienceNote: '문제와 해결 과정은',
    ongoing: '진행 중',
    awards: '수상',
    freelance: '외주 프로젝트',
    ai: 'AI 활용',
    aiNote: '자세한 내용은',
    projects: '개인 프로젝트',
    skills: '보유 기술',
    education: '학력',
    loading: '불러오는 중',
    error: '내용을 불러오지 못했어요. 잠시 뒤 새로고침해 주세요.',
    file: '허정연_이력서',
    cats: { frontend: '프론트엔드', backend: '백엔드', design: '디자인', other: '도구' },
    span: (y: number, m: number) => [y && `${y}년`, m && `${m}개월`].filter(Boolean).join(' ') || '1개월 미만',
  },
  en: {
    name: 'Heo JeongYeon',
    role: 'Frontend Developer',
    email: 'Email',
    portfolio: 'Portfolio',
    total: 'Experience',
    summary:
      'Frontend developer with a visual design degree who started out as a web publisher and now designs and builds the UI end to end. At Donghun I-Tech I have been the sole frontend developer on Keyrke, a security asset management platform, from first design to customer delivery. On freelance projects I also built backends, integrated cameras, payment terminals, and printers, and handled incidents in the stores.',
    back: 'Portfolio',
    save: 'Save as PDF',
    lang: '한국어',
    langLabel: '한국어로 전환',
    experience: 'Experience',
    experienceNote: 'Problems and how I solved them:',
    ongoing: 'In progress',
    awards: 'Awards',
    freelance: 'Freelance',
    ai: 'Working with AI',
    aiNote: 'More at',
    projects: 'Personal projects',
    skills: 'Skills',
    education: 'Education',
    loading: 'Loading',
    error: 'Could not load the content. Please refresh in a moment.',
    file: 'HeoJeongYeon_Resume',
    cats: { frontend: 'Frontend', backend: 'Backend', design: 'Design', other: 'Tools' },
    span: (y: number, m: number) => [y && `${y} yr`, m && `${m} mo`].filter(Boolean).join(' ') || 'under 1 mo',
  },
};

/* DB 문장의 긴 줄표는 가운뎃점으로 */
const tidy = (s: string) => s.replace(/\s*[—–]\s*/g, ' · ').replace(/\s{2,}/g, ' ').trim();
/* 직무 뒤 괄호(정규직, 프리랜서 같은 구분)는 칸이 따로 있어서 뺀다 */
const bare = (s: string) => tidy(s.replace(/\s*\([^)]*\)\s*$/, ''));

/* 한국어는 "2023.08 ~ 현재", 영어는 영문 이력서 관례대로 "Aug 2023 - Present" */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const period = (s: string, lang: 'ko' | 'en') => {
  if (lang === 'ko') return s.replace(/\s*[-–—]\s*/g, ' ~ ').trim();
  return s
    .replace(/(\d{4})\.(\d{1,2})/g, (_, y, m) => `${MON[+m - 1] ?? m} ${y}`)
    .replace('현재', 'Present')
    .replace(/\s*[-–—~]\s*/g, ' - ')
    .trim();
};

/* "2023.08 - 현재" 같은 기간을 개월 수로. 못 읽으면 null.
   이력서 관례대로 시작 달과 끝 달을 모두 센다 (2026.04 ~ 2026.06 은 3개월) */
const months = (s: string) => {
  const m = s.match(/(\d{4})\.(\d{1,2})\s*[-–—~]\s*(?:(\d{4})\.(\d{1,2})|현재|Present)/i);
  if (!m) return null;
  const now = new Date();
  const y2 = m[3] ? +m[3] : now.getFullYear();
  const m2 = m[4] ? +m[4] : now.getMonth() + 1;
  return Math.max(0, (y2 - +m[1]) * 12 + (m2 - +m[2]) + 1);
};

const isFreelance = (x: Experience) => /프리랜서|freelance/i.test(`${x.position.ko} ${x.position.en}`);

/* "GOOS (진행 중): 설명" 꼴의 업무는 프로젝트 이름을 굵게 떼어 보여 준다.
   한 회사 안의 여러 프로젝트가 한 문장처럼 섞여 읽히지 않게 하려는 것 */
const ONGOING = /^(.+?)\s*\((?:진행 중|in progress)\)\s*:\s*(.+)$/i;
const sortDuties = (list: string[]) => {
  const plain: string[] = [];
  const ongoing: { label: string; text: string }[] = [];
  list.forEach(raw => {
    const a = tidy(raw);
    const m = a.match(ONGOING);
    if (m) ongoing.push({ label: m[1], text: m[2].charAt(0).toUpperCase() + m[2].slice(1) });
    else plain.push(a);
  });
  return { plain, ongoing };
};

/* 링크는 도메인만 보여 준다. 주소가 길어도 종이에서 한 줄로 끝난다 */
const host = (url?: string) => {
  if (!url) return undefined;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url.replace(/^https?:\/\//, '').split('/')[0];
  }
};

/* ── 스타일 ── */

/* 인쇄할 때는 다크 모드여도 흰 종이에 검은 글자로 */
const PrintStyle = createGlobalStyle`
  @media print {
    @page { size: A4; margin: 13mm 15mm; }

    html:root[data-theme] {
      --k-text: #111111;
      --k-text-sub: #444444;
      --k-text-weak: #6b6b6b;
      --k-bg: #ffffff;
      --k-bg-sub: #f7f7f7;
      --k-bg-hover: #f1f1f1;
      --k-line: #e3e3e3;
      --k-line-strong: #cfcfcf;
    }
    html, body { background: #ffffff !important; }
  }
`;

const Page = styled.div`
  min-height: 100vh;
  background: var(--k-bg-sub);
  color: var(--k-text);
  font-family: var(--k-font);

  @media print {
    min-height: 0;
    background: none;
  }
`;

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--k-space-3);
  height: 56px;
  padding: 0 var(--k-space-6);
  background: var(--k-bg);
  border-bottom: 1px solid var(--k-line);

  @media (max-width: 640px) { padding: 0 var(--k-space-4); }
  @media print { display: none; }
`;

const Back = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--k-text-md);
  font-weight: 600;
  color: var(--k-text-sub);
  text-decoration: none;

  &:hover { color: var(--k-text); }
  svg { width: 16px; height: 16px; }
`;

const BarRight = styled.div`
  display: flex;
  align-items: center;
  gap: var(--k-space-2);
`;

const TextBtn = styled.button`
  height: 36px;
  padding: 0 var(--k-space-3);
  border: none;
  border-radius: var(--k-radius);
  background: none;
  color: var(--k-text-sub);
  font-family: inherit;
  font-size: var(--k-text-sm);
  font-weight: 600;
  cursor: pointer;

  &:hover { background: var(--k-bg-hover); color: var(--k-text); }
`;

const SaveBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding: 0 var(--k-space-4);
  border: none;
  border-radius: var(--k-radius);
  background: var(--k-accent);
  color: var(--k-on-accent);
  font-family: inherit;
  font-size: var(--k-text-md);
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s var(--k-ease);

  &:hover:not(:disabled) { background: var(--k-accent-hover); }
  &:active:not(:disabled) { transform: scale(0.97); }
  &:disabled { background: var(--k-bg-hover); color: var(--k-text-disabled); cursor: default; }
  svg { width: 16px; height: 16px; }
`;

/* 화면에서는 A4 폭의 종이 한 장처럼, 인쇄하면 테두리 없이 종이 전체를 쓴다 */
const Paper = styled.article`
  max-width: 820px;
  margin: var(--k-space-8) auto var(--k-space-12);
  padding: 60px 64px 64px;
  background: var(--k-bg);
  border: 1px solid var(--k-line);
  border-radius: var(--k-radius-lg);
  font-size: var(--k-text-md);
  line-height: 1.65;
  word-break: keep-all;

  a { color: inherit; text-decoration: none; }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }

  @media (max-width: 860px) {
    margin: 0;
    padding: var(--k-space-8) var(--k-space-5) var(--k-space-12);
    border: none;
    border-radius: 0;
  }

  @media print {
    max-width: none;
    margin: 0;
    padding: 0;
    border: none;
    border-radius: 0;
    font-size: 9.2pt;
    line-height: 1.5;
  }
`;

/* 이름은 크게 왼쪽, 연락처는 오른쪽에 모은다 */
const Top = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--k-space-6);
  padding-bottom: var(--k-space-5);
  border-bottom: 2px solid var(--k-text);

  h1 {
    font-size: 36px;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.03em;
  }
  .role {
    margin-top: 6px;
    font-size: var(--k-text-lg);
    font-weight: 600;
    color: var(--k-text-sub);
  }
  .role span { color: var(--k-text-weak); font-weight: 500; }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--k-space-4);
    h1 { font-size: 30px; }
  }

  @media print {
    padding-bottom: 9pt;
    h1 { font-size: 23pt; }
    .role { margin-top: 2pt; font-size: 10.5pt; }
  }
`;

const Contact = styled.dl`
  display: grid;
  grid-template-columns: auto auto;
  gap: 1px var(--k-space-3);
  margin: 0;
  font-size: var(--k-text-sm);
  line-height: 1.6;

  dt { color: var(--k-text-weak); }
  dd { margin: 0; font-weight: 500; }

  @media print { font-size: 8.6pt; gap: 0 8pt; }
`;

const Summary = styled.p`
  margin-top: var(--k-space-5);
  font-size: 15px;
  line-height: 1.75;
  text-wrap: pretty;

  @media print { margin-top: 10pt; font-size: 9.4pt; line-height: 1.6; }
`;

/* 구역 제목: 글자 옆으로 선이 끝까지 이어진다 */
const Section = styled.section`
  margin-top: var(--k-space-8);

  > h2 {
    display: flex;
    align-items: center;
    gap: var(--k-space-3);
    font-size: var(--k-text-lg);
    font-weight: 700;
    white-space: nowrap;
  }
  > h2::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--k-line-strong);
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  > h2 small {
    font-size: var(--k-text-sm);
    font-weight: 500;
    color: var(--k-text-weak);
    white-space: normal;
  }

  @media (max-width: 640px) {
    > h2 { flex-wrap: wrap; row-gap: 0; }
    > h2::after { flex-basis: 100%; margin-top: 6px; }
  }

  @media print {
    margin-top: 13pt;
    /* 짧은 구역은 두 쪽에 걸치지 않게 한다 */
    &.keep { break-inside: avoid; }
    > h2 { gap: 7pt; font-size: 10.5pt; break-after: avoid; }
    > h2 small { font-size: 8pt; }
  }
`;

/* 경력 한 건: 윗줄에 회사와 직무, 오른쪽 끝에 기간 */
const Entry = styled.div`
  margin-top: var(--k-space-4);

  & + & {
    margin-top: var(--k-space-5);
    padding-top: var(--k-space-5);
    border-top: 1px solid var(--k-line);
  }

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--k-space-4);
  }
  .who { min-width: 0; }
  .who b { font-size: var(--k-text-lg); font-weight: 700; }
  .who em {
    margin-left: var(--k-space-2);
    font-style: normal;
    color: var(--k-text-sub);
  }
  .when {
    flex: none;
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .when span { margin-left: 6px; color: var(--k-text-weak); }

  @media (max-width: 560px) {
    .head { flex-direction: column; gap: 0; }
  }

  @media print {
    margin-top: 7pt;
    & + & { margin-top: 7pt; padding-top: 7pt; }
    /* 한 건이 두 쪽에 걸치지 않게 한다. 첫 건은 길어서 그대로 둔다 */
    & + & { break-inside: avoid; }
    .head { break-after: avoid; }
    .who b { font-size: 10.2pt; }
    .when { font-size: 8.4pt; }
  }
`;

/* 사이트 공통 스타일이 목록 점을 지워서, 작은 점을 직접 그린다 */
const Duties = styled.ul`
  margin: 6px 0 0;
  padding: 0;
  list-style: none;

  li {
    position: relative;
    padding-left: 14px;
    break-inside: avoid;
  }
  li + li { margin-top: 2px; }
  /* 진행 중인 프로젝트는 이름을 굵게, 설명은 다음 줄에 */
  li b { font-weight: 700; }
  li i {
    margin-left: 6px;
    font-style: normal;
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
  }
  li span { display: block; }
  li::before {
    content: '';
    position: absolute;
    left: 3px;
    top: 0.72em;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--k-text-weak);
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }

  @media print {
    margin-top: 3pt;
    li { padding-left: 9pt; }
    li + li { margin-top: 0.5pt; }
    li::before { left: 2pt; width: 2.6pt; height: 2.6pt; }
  }
`;

/* 기술, 개인 프로젝트, 학력: 왼쪽 좁은 칸에 분류나 기간 */
const Rows = styled.div`
  margin-top: var(--k-space-3);
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  gap: var(--k-space-4);
  padding: 7px 0;
  break-inside: avoid;

  & + & { border-top: 1px solid var(--k-line); }

  .key {
    font-size: var(--k-text-sm);
    font-weight: 600;
    color: var(--k-text-sub);
    font-variant-numeric: tabular-nums;
    line-height: 1.8;
    white-space: nowrap;
  }
  .val b { font-weight: 700; }
  .val em {
    margin-left: var(--k-space-2);
    font-style: normal;
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
  }
  .val p { color: var(--k-text-sub); }
  .val .tech { font-size: var(--k-text-sm); color: var(--k-text-weak); }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 0;
  }

  @media print {
    grid-template-columns: 92pt minmax(0, 1fr);
    gap: 8pt;
    padding: 3pt 0;
    .key { font-size: 8.4pt; line-height: 1.65; }
    .val em, .val .tech { font-size: 8.2pt; }
  }
`;

const Note = styled.p`
  padding: var(--k-space-10) 0;
  text-align: center;
  color: var(--k-text-weak);
`;

/* ── 화면 ── */

const CATEGORY_ORDER: Skill['category'][] = ['frontend', 'backend', 'design', 'other'];

export default function Resume() {
  const { language: lang, toggleLanguage } = useLanguage();
  const t = T[lang];
  const about = useAbout();
  const { projects, loading: projectsLoading, error: projectsError } = useProjects();
  const { settings } = useSiteSettings();

  const loading = about.loading || projectsLoading;
  const error = about.error || projectsError;
  const email = settings.contact_email;
  const github = settings.github_url;

  const jobs = about.experiences.filter(x => !isFreelance(x));
  const gigs = about.experiences.filter(isFreelance);
  const personal = PICKED_PROJECTS
    .map(id => projects.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);

  // 총 경력은 정규직 기간만 더한다. 외주는 재직 중에 겹쳐서 넣지 않는다
  const total = jobs.reduce((sum, x) => sum + (months(x.period) ?? 0), 0);
  const span = (n: number | null) => (n === null ? '' : t.span(Math.floor(n / 12), n % 12));

  // 저장할 때 PDF 파일 이름이 페이지 제목을 따라가서, 인쇄하는 동안만 제목을 바꾼다
  useEffect(() => {
    const original = document.title;
    const before = () => { document.title = t.file; };
    const after = () => { document.title = original; };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, [t.file]);

  const entries = (list: Experience[], limit?: number) =>
    list.map((x, i) => {
      const { plain, ongoing } = sortDuties(x.achievements[lang]);
      const shown = plain.slice(0, limit);
      return (
        <Entry key={i}>
          <div className="head">
            <div className="who">
              <b>{tidy(x.company[lang])}</b>
              <em>{bare(x.position[lang])}</em>
            </div>
            <div className="when">
              {period(x.period, lang)}
              <span>{span(months(x.period))}</span>
            </div>
          </div>
          {shown.length + ongoing.length > 0 && (
            <Duties>
              {shown.map((a, j) => <li key={j}>{a}</li>)}
              {ongoing.map((o, j) => (
                <li key={`o${j}`}>
                  <b>{o.label}</b><i>{t.ongoing}</i>
                  <span>{o.text}</span>
                </li>
              ))}
            </Duties>
          )}
        </Entry>
      );
    });

  return (
    <Page>
      <PrintStyle />
      <Bar>
        <Back href="/">
          <ArrowLeft /> {t.back}
        </Back>
        <BarRight>
          <TextBtn onClick={toggleLanguage} aria-label={t.langLabel}>{t.lang}</TextBtn>
          <SaveBtn onClick={() => window.print()} disabled={loading}>
            <Download /> {t.save}
          </SaveBtn>
        </BarRight>
      </Bar>

      <Paper lang={lang}>
        <Top>
          <div>
            <h1>{t.name}</h1>
            <p className="role">
              {t.role}
              {!loading && total > 0 && <span> · {t.total} {span(total)}</span>}
            </p>
          </div>
          <Contact>
            {email && (<><dt>{t.email}</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></>)}
            {github && (<><dt>GitHub</dt><dd><a href={github} target="_blank" rel="noreferrer">{github.replace(/^https?:\/\/(www\.)?/, '')}</a></dd></>)}
            <dt>{t.portfolio}</dt>
            <dd><a href={`https://${SITE}`} target="_blank" rel="noreferrer">{SITE}</a></dd>
          </Contact>
        </Top>

        <Summary>{t.summary}</Summary>

        {loading ? (
          <Note>{t.loading}</Note>
        ) : error ? (
          <Note role="alert">{t.error}</Note>
        ) : (
          <>
            {jobs.length > 0 && (
              <Section>
                <h2>
                  {t.experience}
                  <small>{t.experienceNote} <a href={`https://${SITE}/career/`} target="_blank" rel="noreferrer">{SITE}/career</a></small>
                </h2>
                {entries(jobs)}
              </Section>
            )}

            <Section className="keep">
              <h2>{t.awards}</h2>
              <Rows>
                {AWARDS.map(a => (
                  <Row key={a.when}>
                    <div className="key">{period(a.when, lang)}</div>
                    <div className="val">
                      <b>{a.title[lang]}</b>
                      <em>{a.by[lang]}</em>
                    </div>
                  </Row>
                ))}
              </Rows>
            </Section>

            {gigs.length > 0 && (
              <Section>
                <h2>{t.freelance}</h2>
                {entries(gigs, DUTIES)}
              </Section>
            )}

            <Section className="keep">
              <h2>
                {t.ai}
                <small>{t.aiNote} <a href={`https://${SITE}/ai/`} target="_blank" rel="noreferrer">{SITE}/ai</a></small>
              </h2>
              <Duties style={{ marginTop: 'var(--k-space-3)' }}>
                {AI_POINTS.map((p, i) => <li key={i}>{p[lang]}</li>)}
              </Duties>
            </Section>

            <Section className="keep">
              <h2>{t.skills}</h2>
              <Rows>
                {CATEGORY_ORDER.map(cat => {
                  const rank = (n: string) => (MAIN_SKILLS.includes(n) ? MAIN_SKILLS.indexOf(n) : MAIN_SKILLS.length);
                  const names = about.skills
                    .filter(s => s.category === cat && !HIDDEN_SKILLS.includes(s.name))
                    .map(s => s.name)
                    .sort((a, b) => rank(a) - rank(b)); // 정렬은 안정적이라 주력 외에는 관리자 순서 그대로
                  if (names.length === 0) return null;
                  return (
                    <Row key={cat}>
                      <div className="key">{t.cats[cat]}</div>
                      <div className="val">{names.join(', ')}</div>
                    </Row>
                  );
                })}
                <Row>
                  <div className="key">AI</div>
                  <div className="val">{AI_SKILLS}</div>
                </Row>
              </Rows>
            </Section>

            {personal.length > 0 && (
              <Section className="keep">
                <h2>{t.projects}</h2>
                <Rows>
                  {personal.map(p => {
                    const tech = [...(p.techStack.frontend ?? []), ...(p.techStack.backend ?? [])];
                    const site = host(p.links.website || p.links.demo || p.links.github);
                    return (
                      <Row key={p.id}>
                        <div className="key">{period(p.year, lang)}</div>
                        <div className="val">
                          <b>{tidy(p.title[lang])}</b>
                          {site && <em>{site}</em>}
                          <p>{tidy(p.description[lang])}</p>
                          {tech.length > 0 && <p className="tech">{tech.join(', ')}</p>}
                        </div>
                      </Row>
                    );
                  })}
                </Rows>
              </Section>
            )}

            {about.education.length > 0 && (
              <Section className="keep">
                <h2>{t.education}</h2>
                <Rows>
                  {about.education.map((e, i) => (
                    <Row key={i}>
                      <div className="key">{period(e.period, lang)}</div>
                      <div className="val">
                        <b>{tidy(e.school[lang])}</b>
                        <em>{[e.major[lang], e.degree[lang]].filter(Boolean).join(' · ')}</em>
                      </div>
                    </Row>
                  ))}
                </Rows>
              </Section>
            )}
          </>
        )}
      </Paper>
    </Page>
  );
}
