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

/* 이력서: /resume/
   표 한 칸에 한 줄씩 읽히는 이력서 형식. 프로젝트를 길게 설명하는 일은 사이트의 프로젝트 페이지가 맡는다.
   경력, 학력, 기술, 프로젝트는 관리자에서 고치는 데이터를 그대로 읽어서, 고치면 이력서도 같이 바뀐다.
   "PDF로 저장"은 브라우저 인쇄 창을 열고, 인쇄용 스타일이 A4에 맞춰 준다. */

const SITE = 'developer-pino.info';
const DUTIES = 3; // 외주 한 줄에 보여 줄 주요 업무 수. 정규직 경력은 다 보여 준다

/* 개인 프로젝트는 실제로 배포했거나 출품한 것만. 사이트의 프로젝트 페이지에는 전부 있다 */
const PICKED_PROJECTS = ['youth-jupjup', 'typing-battle', 'boothly'];

/* 기술: 주력은 앞에. 협업 도구와 기성 UI 라이브러리는 이력서에서 뺀다.
   공통 컴포넌트를 직접 만든 게 강점이라 Ant Design은 오히려 그 이야기를 흐린다 */
const MAIN_SKILLS = ['Vue 3', 'Nuxt 3', 'React', 'TypeScript', 'Next.js'];
const HIDDEN_SKILLS = ['Jira / Notion / Slack', 'Ant Design', 'JavaScript', 'Sass'];

const T = {
  ko: {
    doc: '이력서',
    name: '허정연',
    role: '프론트엔드 개발자',
    email: '이메일',
    portfolio: '포트폴리오',
    total: '총 경력',
    summary: [
      '시각디자인을 전공하고 웹 퍼블리셔로 일을 시작했습니다. 지금은 화면을 직접 디자인하고 개발하는 프론트엔드 개발자입니다.',
      '동훈아이텍에서 보안 솔루션 Keyrke의 프론트엔드를 3년 넘게 혼자 맡고 있습니다.',
      '외주에서는 서버 개발과 카메라, 결제기, 프린터 같은 장비 연동도 했습니다.',
    ],
    back: '포트폴리오',
    save: 'PDF로 저장',
    lang: 'EN',
    langLabel: 'Switch to English',
    experience: '경력',
    freelance: '외주 프로젝트',
    freelanceNote: '재직 중 야간·주말에 진행',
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
    doc: 'Resume',
    name: 'Heo JeongYeon',
    role: 'Frontend Developer',
    email: 'Email',
    portfolio: 'Portfolio',
    total: 'Total experience',
    summary: [
      'Frontend developer with a visual design degree who started out as a web publisher. Designs and builds the UI end to end.',
      'Sole frontend developer on Keyrke, a security product at Donghun I-Tech, for over three years.',
      'On freelance projects, also built backends and integrated hardware such as cameras, payment terminals, and printers.',
    ],
    back: 'Portfolio',
    save: 'Save as PDF',
    lang: '한국어',
    langLabel: '한국어로 전환',
    experience: 'Experience',
    freelance: 'Freelance',
    freelanceNote: 'Evenings and weekends alongside a full-time role',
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
    @page { size: A4; margin: 14mm 15mm; }

    html:root[data-theme] {
      --k-text: #111111;
      --k-text-sub: #4d4d4d;
      --k-text-weak: #666666;
      --k-bg: #ffffff;
      --k-bg-sub: #f7f7f7;
      --k-bg-hover: #f1f1f1;
      --k-line: #e5e5e5;
      --k-line-strong: #d1d1d1;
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
  max-width: 794px;
  margin: var(--k-space-8) auto var(--k-space-12);
  padding: 56px 60px;
  background: var(--k-bg);
  border: 1px solid var(--k-line);
  border-radius: var(--k-radius-lg);
  font-size: var(--k-text-md);
  line-height: 1.6;

  @media (max-width: 840px) {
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
    font-size: 9.5pt;
    line-height: 1.5;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--k-space-6);
  flex-wrap: wrap;

  small {
    display: block;
    margin-bottom: var(--k-space-1);
    font-size: var(--k-text-sm);
    font-weight: 600;
    color: var(--k-text-weak);
  }
  h1 {
    font-size: 30px;
    font-weight: 700;
    line-height: 1.25;
  }
  h1 span {
    margin-left: var(--k-space-3);
    font-size: var(--k-text-lg);
    font-weight: 600;
    color: var(--k-text-sub);
  }

  @media print {
    small { font-size: 9pt; }
    h1 { font-size: 22pt; }
    h1 span { font-size: 11pt; }
  }
`;

/* 인적사항: 이름 아래 작은 표 */
const Facts = styled.dl`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2px var(--k-space-4);
  margin: var(--k-space-5) 0 0;
  padding: var(--k-space-4) 0;
  border-top: 2px solid var(--k-text);
  border-bottom: 1px solid var(--k-line);
  font-size: var(--k-text-sm);

  dt { font-weight: 600; color: var(--k-text-weak); }
  dd { margin: 0; }
  a { color: inherit; text-decoration: none; }
  a:hover { text-decoration: underline; text-underline-offset: 3px; }

  @media print { font-size: 9pt; padding: 8pt 0; }
`;

/* 맨 위 요약 세 줄: 처음 몇 초 안에 어떤 사람인지 읽히게 */
const Summary = styled.ul`
  margin-top: var(--k-space-5);
  padding-left: 1.1em;
  list-style: disc;
  color: var(--k-text);

  li + li { margin-top: 2px; }
  li::marker { color: var(--k-text-weak); }

  @media print { margin-top: 10pt; }
`;

const Section = styled.section`
  margin-top: var(--k-space-8);

  > h2 {
    display: flex;
    align-items: baseline;
    gap: var(--k-space-2);
    padding-bottom: var(--k-space-2);
    border-bottom: 1px solid var(--k-text);
    font-size: var(--k-text-lg);
    font-weight: 700;
  }
  > h2 small {
    font-size: var(--k-text-sm);
    font-weight: 500;
    color: var(--k-text-weak);
  }

  @media print {
    margin-top: 16pt;
    break-inside: auto;
    > h2 { font-size: 11pt; padding-bottom: 4pt; break-after: avoid; }
    > h2 small { font-size: 8.5pt; }
  }
`;

/* 표 한 줄: 왼쪽 기간, 오른쪽 내용 */
const Row = styled.div`
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: var(--k-space-4);
  padding: var(--k-space-3) 0;
  border-bottom: 1px solid var(--k-line);
  break-inside: avoid;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: 2px;
  }

  @media print {
    grid-template-columns: 105pt 1fr;
    gap: 10pt;
    padding: 6pt 0;
  }
`;

const When = styled.div`
  font-size: var(--k-text-sm);
  color: var(--k-text-sub);
  font-variant-numeric: tabular-nums;

  span {
    display: block;
    color: var(--k-text-weak);
  }

  @media (max-width: 560px) {
    span { display: inline; margin-left: var(--k-space-2); }
  }
  @media print { font-size: 8.5pt; }
`;

const What = styled.div`
  min-width: 0;

  b { font-weight: 700; }
  em {
    margin-left: var(--k-space-2);
    font-style: normal;
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
  }

  @media print { em { font-size: 9pt; } }
`;

const Duties = styled.ul`
  margin: 4px 0 0;
  padding-left: 1.1em;
  list-style: disc; /* 사이트 공통 스타일이 목록 점을 지워서 다시 켠다 */
  color: var(--k-text-sub);

  li { margin-top: 1px; }
  li::marker { color: var(--k-text-weak); }
`;

const Line = styled.p`
  margin-top: 2px;
  color: var(--k-text-sub);
`;

const Tech = styled.p`
  margin-top: 2px;
  font-size: var(--k-text-sm);
  color: var(--k-text-weak);

  @media print { font-size: 8.5pt; }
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

  const careerRows = (list: Experience[], limit?: number) =>
    list.map((x, i) => (
      <Row key={i}>
        <When>
          {period(x.period, lang)}
          <span>{span(months(x.period))}</span>
        </When>
        <What>
          <b>{tidy(x.company[lang])}</b>
          <em>{bare(x.position[lang])}</em>
          {x.achievements[lang].length > 0 && (
            <Duties>
              {x.achievements[lang].slice(0, limit).map((a, j) => <li key={j}>{tidy(a)}</li>)}
            </Duties>
          )}
        </What>
      </Row>
    ));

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
            <small>{t.doc}</small>
            <h1>{t.name}<span>{t.role}</span></h1>
          </div>
        </Top>

        <Facts>
          {email && (<><dt>{t.email}</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></>)}
          {github && (<><dt>GitHub</dt><dd><a href={github} target="_blank" rel="noreferrer">{github.replace(/^https?:\/\/(www\.)?/, '')}</a></dd></>)}
          <dt>{t.portfolio}</dt>
          <dd><a href={`https://${SITE}`} target="_blank" rel="noreferrer">{SITE}</a></dd>
          {!loading && total > 0 && (<><dt>{t.total}</dt><dd>{span(total)}</dd></>)}
        </Facts>

        <Summary>
          {t.summary.map((s, i) => <li key={i}>{s}</li>)}
        </Summary>

        {loading ? (
          <Note>{t.loading}</Note>
        ) : error ? (
          <Note role="alert">{t.error}</Note>
        ) : (
          <>
            {jobs.length > 0 && (
              <Section>
                <h2>{t.experience}</h2>
                {careerRows(jobs)}
              </Section>
            )}

            {gigs.length > 0 && (
              <Section>
                <h2>{t.freelance}<small>{t.freelanceNote}</small></h2>
                {careerRows(gigs, DUTIES)}
              </Section>
            )}

            <Section>
              <h2>{t.skills}</h2>
              {CATEGORY_ORDER.map(cat => {
                const rank = (n: string) => (MAIN_SKILLS.includes(n) ? MAIN_SKILLS.indexOf(n) : MAIN_SKILLS.length);
                const names = about.skills
                  .filter(s => s.category === cat && !HIDDEN_SKILLS.includes(s.name))
                  .map(s => s.name)
                  .sort((a, b) => rank(a) - rank(b)); // 정렬은 안정적이라 주력 외에는 관리자 순서 그대로
                if (names.length === 0) return null;
                return (
                  <Row key={cat}>
                    <When>{t.cats[cat]}</When>
                    <What>{names.join(', ')}</What>
                  </Row>
                );
              })}
            </Section>

            {personal.length > 0 && (
              <Section>
                <h2>{t.projects}</h2>
                {personal.map(p => {
                  const tech = [...(p.techStack.frontend ?? []), ...(p.techStack.backend ?? [])];
                  const site = host(p.links.website || p.links.demo);
                  return (
                    <Row key={p.id}>
                      <When>{period(p.year, lang)}</When>
                      <What>
                        <b>{tidy(p.title[lang])}</b>
                        {site && <em>{site}</em>}
                        <Line>{tidy(p.description[lang])}</Line>
                        {tech.length > 0 && <Tech>{tech.join(', ')}</Tech>}
                      </What>
                    </Row>
                  );
                })}
              </Section>
            )}

            {about.education.length > 0 && (
              <Section>
                <h2>{t.education}</h2>
                {about.education.map((e, i) => (
                  <Row key={i}>
                    <When>{period(e.period, lang)}</When>
                    <What>
                      <b>{tidy(e.school[lang])}</b>
                      <em>{[e.major[lang], e.degree[lang]].filter(Boolean).join(' · ')}</em>
                    </What>
                  </Row>
                ))}
              </Section>
            )}
          </>
        )}
      </Paper>
    </Page>
  );
}
