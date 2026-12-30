'use client';

import { Fragment, useEffect } from 'react';
import Link from 'next/link';
import styled, { createGlobalStyle } from 'styled-components';
import { ArrowRight, Download } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import Footer from '../Footer';
import { useProjects } from '../../hooks/useProjects';
import { AWARDS } from '../../data/awards';
import { AI_NOTES, CAREER, ONGOING, TEAM_NOTES, type AiNote, type CareerCase, type CareerDiagram, type CareerFigure } from './careerData';

/* 기술경력: /career/
   이력서가 "무엇을 했나"라면 여기는 "왜 그렇게 했나"를 적는다.
   맨 위에 한눈에 보는 표, 그 아래 왼쪽에 프로젝트 정보, 오른쪽에 문제 · 원인 · 해결 · 결과.
   인쇄하면 A4 문서가 된다. */

// 표지 그림이 있는 프로젝트. 자리를 미리 잡아 두어 그림이 늦게 떠도 글이 밀리지 않는다
const SHOTS = new Set(['keyrke', 'snapclub', 'winnticket', 'tongin-express']);

const T = {
  ko: {
    title: '기술경력',
    desc: '실무에서 만난 문제를 어떻게 찾고 풀었는지 프로젝트별로 정리했습니다.',
    save: 'PDF로 저장', resume: '이력서 보기',
    role: '역할', period: '기간', tech: '기술',
    problem: '문제', cause: '원인', solution: '해결', result: '결과',
    project: '프로젝트 보기', post: '자세히 쓴 글', file: '허정연_기술경력서',
    name: '허정연 · 프론트엔드 개발자',
    ai: 'AI와 일하는 방식', aiSub: '맡기는 일과 직접 확인하는 일', aiMore: '자세히 보기',
    overview: '한눈에 보기', stage: '지금 단계', before: '전', after: '후',
    ongoing: '진행 중인 다른 일', ongoingSub: '지금 만들고 있어 짧게 적었습니다',
    team: '같이 일하는 방식', teamSub: '문서, PR, 테스트로 맞추는 일',
    awards: '수상', awardsSub: '회사에서 받은 평가',
  },
  en: {
    title: 'Technical experience',
    desc: 'How I found and solved real problems at work, project by project.',
    save: 'Save as PDF', resume: 'View resume',
    role: 'Role', period: 'Period', tech: 'Tech',
    problem: 'Problem', cause: 'Cause', solution: 'Solution', result: 'Result',
    project: 'View project', post: 'Read the full post', file: 'HeoJeongYeon_Technical_Experience',
    name: 'Heo JeongYeon · Frontend Developer',
    ai: 'How I work with AI', aiSub: 'What I delegate and what I check myself', aiMore: 'Read more',
    overview: 'At a glance', stage: 'Status', before: 'Before', after: 'After',
    ongoing: 'Other work in progress', ongoingSub: 'Still being built, so kept short',
    team: 'How I work with a team', teamSub: 'Aligning through documents, PRs, and tests',
    awards: 'Awards', awardsSub: 'Recognition at work',
  },
};

/* 인쇄할 때는 헤더, 챗봇, 버튼을 빼고 다크 모드여도 흰 종이로 */
export const PrintStyle = createGlobalStyle`
  @media print {
    @page { size: A4; margin: 12mm 14mm; }

    html:root[data-theme] {
      --k-text: #111111;
      --k-text-sub: #4d4d4d;
      --k-text-weak: #666666;
      --k-bg: #ffffff;
      --k-line: #e5e5e5;
      --k-line-strong: #d1d1d1;
    }
    html, body { background: #ffffff !important; }
    .no-print { display: none !important; }
  }
`;

export const Page = styled.main`
  max-width: var(--k-page-max);
  margin: 0 auto;
  padding: var(--k-space-10) var(--k-space-6) 96px;
  color: var(--k-text);

  @media (max-width: 768px) {
    padding: var(--k-space-6) var(--k-space-4) 72px;
  }
  @media print { max-width: none; padding: 0; }
`;

export const Top = styled.header`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--k-space-4);

  h1 {
    font-size: var(--k-text-2xl);
    font-weight: 700;
    letter-spacing: -0.03em;
  }
  p {
    margin-top: var(--k-space-2);
    font-size: var(--k-text-lg);
    line-height: 1.6;
    color: var(--k-text-sub);
    word-break: keep-all;
  }
  .who { display: none; }

  @media print {
    h1 { font-size: 20pt; }
    p { font-size: 10pt; margin-top: 2pt; }
    .who { display: block; }
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: var(--k-space-2);

  a, button {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: var(--k-control-sm);
    padding: 0 var(--k-space-3);
    border: 1px solid var(--k-line-strong);
    border-radius: var(--k-radius);
    background: var(--k-bg);
    color: var(--k-text);
    font: inherit;
    font-size: var(--k-text-md);
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 0.15s var(--k-ease);
  }
  a:hover, button:hover { background: var(--k-bg-hover); }
  svg { width: 14px; height: 14px; }
`;

const Overview = styled.nav`
  margin-top: var(--k-space-8);

  h2 {
    font-size: var(--k-text-sm);
    font-weight: 600;
    color: var(--k-text-weak);
  }
  ul {
    list-style: none;
    margin-top: var(--k-space-2);
    border-top: 1px solid var(--k-line);
  }
  a {
    display: grid;
    grid-template-columns: 200px minmax(0, 1fr) auto;
    gap: var(--k-space-4);
    align-items: baseline;
    padding: 10px 0;
    border-bottom: 1px solid var(--k-line);
    color: inherit;
    text-decoration: none;
    font-size: 15px;
    line-height: 1.5;
  }
  b { font-weight: 700; word-break: keep-all; }
  .line { color: var(--k-text-sub); word-break: keep-all; }
  .when {
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  a:hover b { text-decoration: underline; text-underline-offset: 4px; }

  @media (max-width: 768px) {
    a { grid-template-columns: 1fr; gap: 0; }
    .when { margin-top: 2px; }
  }
  @media print {
    margin-top: 12pt;
    h2 { font-size: 8.5pt; }
    a { grid-template-columns: 110pt minmax(0, 1fr) auto; gap: 8pt; padding: 2.5pt 0; font-size: 8.6pt; }
    .when { font-size: 8pt; }
  }
`;

const Shot = styled(Link)`
  display: block;
  max-width: 560px;
  aspect-ratio: 16 / 10;
  margin-top: var(--k-space-5);
  border: 1px solid var(--k-line);
  border-radius: var(--k-radius-lg);
  background: var(--k-bg-sub);
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

/* 전과 후를 같은 눈금의 막대 두 개로. 값은 막대 옆에 글자로 적는다 */
const Figures = styled.div`
  display: grid;
  gap: var(--k-space-4);
  margin: var(--k-space-4) 0 0 calc(64px + var(--k-space-3));
  max-width: 420px;

  p {
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
  }
  .row {
    display: grid;
    grid-template-columns: 2.5em minmax(0, 1fr);
    gap: var(--k-space-2);
    align-items: center;
    margin-top: 4px;
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
  }
  .track { display: flex; align-items: center; gap: var(--k-space-2); }
  .bar {
    flex: none;
    height: 10px;
    min-width: 4px;
    border-radius: 0 4px 4px 0;
    background: var(--k-line-strong);
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  .after .bar { background: var(--k-text); }
  .after .value { font-weight: 700; color: var(--k-text); }
  .value { font-variant-numeric: tabular-nums; white-space: nowrap; }

  @media (max-width: 480px) { margin-left: 0; }
  @media print {
    gap: 5pt;
    margin: 3pt 0 0 40pt;
    max-width: 240pt;
    grid-template-columns: 1fr 1fr;
    break-inside: avoid;
    p, .row { font-size: 8pt; }
    .bar { height: 6pt; }
  }
`;

/* 구조 그림: 선 하나짜리 상자와 화살표만 쓴다. 좁은 화면에서는 위에서 아래로 */
const Diagram = styled.figure`
  margin: var(--k-space-4) 0 0 calc(64px + var(--k-space-3));

  figcaption {
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
  }
  .flow {
    display: flex;
    align-items: stretch;
    gap: var(--k-space-2);
    margin-top: var(--k-space-2);
  }
  .col {
    flex: 1 1 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: var(--k-space-2);
  }
  .node {
    padding: 10px var(--k-space-3);
    border: 1px solid var(--k-line-strong);
    border-radius: var(--k-radius);
    background: var(--k-bg);
    line-height: 1.45;
    word-break: keep-all;
  }
  .node.strong { border-color: var(--k-text); }
  .node b { display: block; font-size: var(--k-text-md); font-weight: 700; }
  .node span { display: block; margin-top: 1px; font-size: var(--k-text-sm); color: var(--k-text-sub); }
  .arrow {
    flex: none;
    align-self: center;
    width: 16px;
    height: 16px;
    color: var(--k-text-weak);
  }

  @media (max-width: 640px) {
    margin-left: 0;
    .flow { flex-direction: column; }
    .arrow { transform: rotate(90deg); }
  }
  @media print {
    margin: 4pt 0 0 40pt;
    break-inside: avoid;
    figcaption { font-size: 8pt; }
    .flow { gap: 4pt; margin-top: 3pt; }
    .col { gap: 3pt; }
    .node { padding: 3pt 6pt; line-height: 1.35; }
    .node b { font-size: 8.6pt; }
    .node span { font-size: 7.8pt; }
    .arrow { width: 9pt; height: 9pt; }
  }
`;

const Brief = styled.ul`
  list-style: none;
  max-width: 720px;

  li { scroll-margin-top: 80px; }
  li + li {
    margin-top: var(--k-space-5);
    padding-top: var(--k-space-5);
    border-top: 1px solid var(--k-line);
  }
  h3 {
    font-size: var(--k-text-lg);
    font-weight: 700;
    line-height: 1.5;
    word-break: keep-all;
  }
  .meta {
    margin-top: 2px;
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
    word-break: keep-all;
  }
  .body {
    margin-top: var(--k-space-2);
    font-size: 15px;
    line-height: 1.7;
    color: var(--k-text-sub);
    word-break: keep-all;
    text-wrap: pretty;
  }
  .stage {
    margin-top: var(--k-space-2);
    font-size: 15px;
    font-weight: 600;
    word-break: keep-all;
  }
  .stage span { font-weight: 400; color: var(--k-text-weak); margin-right: var(--k-space-2); }
  a {
    display: inline-block;
    margin-top: var(--k-space-2);
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  a:hover { color: var(--k-text); }

  @media print {
    max-width: none;
    li { break-inside: avoid; }
    li + li { margin-top: 5pt; padding-top: 5pt; }
    h3 { font-size: 10pt; }
    .meta { font-size: 8pt; }
    .body, .stage { font-size: 8.6pt; line-height: 1.48; margin-top: 1pt; }
  }
`;

export const Work = styled.section`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: var(--k-space-10);
  margin-top: var(--k-space-10);
  padding-top: var(--k-space-6);
  border-top: 1px solid var(--k-text);
  scroll-margin-top: 80px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--k-space-5);
  }
  @media print {
    grid-template-columns: 118pt minmax(0, 1fr);
    gap: 12pt;
    margin-top: 11pt;
    padding-top: 8pt;
  }
`;

export const Side = styled.div`
  h2 {
    font-size: var(--k-text-xl);
    font-weight: 700;
    letter-spacing: -0.02em;
    line-height: 1.35;
    word-break: keep-all;
  }
  > p {
    margin-top: 2px;
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
  }
  dl { margin-top: var(--k-space-4); font-size: var(--k-text-sm); line-height: 1.6; }
  dt { color: var(--k-text-weak); }
  dd { margin-bottom: var(--k-space-2); word-break: keep-all; }
  a {
    font-size: var(--k-text-sm);
    font-weight: 600;
    color: var(--k-text);
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: var(--k-line-strong);
  }
  a:hover { text-decoration-color: var(--k-text); }

  @media print {
    break-inside: avoid;
    h2 { font-size: 12pt; }
    > p, dl { font-size: 8.5pt; }
    dl { margin-top: 6pt; }
  }
`;

const Summary = styled.p`
  max-width: 720px;
  font-size: var(--k-text-lg);
  line-height: 1.75;
  word-break: keep-all;
  text-wrap: pretty;

  @media (max-width: 768px) { font-size: 15px; }
  @media print { max-width: none; font-size: 9pt; line-height: 1.5; break-after: avoid; }
`;

const Case = styled.article`
  max-width: 720px;
  margin-top: var(--k-space-6);
  padding-top: var(--k-space-6);
  border-top: 1px solid var(--k-line);

  h3 {
    font-size: var(--k-text-lg);
    font-weight: 700;
    line-height: 1.5;
    word-break: keep-all;
  }
  dl > div {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr);
    gap: var(--k-space-3);
    margin-top: var(--k-space-2);
    font-size: 15px;
    line-height: 1.7;
  }
  dt { color: var(--k-text-weak); }
  dd { color: var(--k-text-sub); word-break: keep-all; text-wrap: pretty; }
  .result dd { font-weight: 600; color: var(--k-text); }
  > a {
    display: inline-block;
    margin-top: var(--k-space-3);
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  > a:hover { color: var(--k-text); }

  @media (max-width: 480px) {
    dl > div { grid-template-columns: 1fr; gap: 0; margin-top: var(--k-space-3); }
  }
  @media print {
    max-width: none;
    margin-top: 6pt;
    padding-top: 6pt;
    break-inside: avoid;
    h3 { font-size: 10pt; }
    dl > div { grid-template-columns: 34pt minmax(0, 1fr); gap: 6pt; margin-top: 2pt; font-size: 8.6pt; line-height: 1.48; }
  }
`;

export const Notes = styled.ul`
  list-style: none;
  max-width: 720px;

  li + li {
    margin-top: var(--k-space-5);
    padding-top: var(--k-space-5);
    border-top: 1px solid var(--k-line);
  }
  h3 {
    font-size: var(--k-text-lg);
    font-weight: 700;
    line-height: 1.5;
    word-break: keep-all;
  }
  p {
    margin-top: var(--k-space-1);
    font-size: 15px;
    line-height: 1.7;
    color: var(--k-text-sub);
    word-break: keep-all;
    text-wrap: pretty;
  }
  a {
    display: inline-block;
    margin-top: var(--k-space-2);
    font-size: var(--k-text-sm);
    color: var(--k-text-sub);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  a:hover { color: var(--k-text); }

  @media print {
    max-width: none;
    li { break-inside: avoid; }
    li + li { margin-top: 5pt; padding-top: 5pt; }
    h3 { font-size: 10pt; }
    p { font-size: 8.6pt; line-height: 1.48; }
  }
`;

const ROWS = ['problem', 'cause', 'solution', 'result'] as const satisfies readonly (keyof CareerCase)[];

function Bars({ f, lang, t }: { f: CareerFigure; lang: 'ko' | 'en'; t: { before: string; after: string } }) {
  const max = Math.max(f.before, f.after);
  const rows = [
    { key: 'before', label: t.before, value: f.before },
    { key: 'after', label: t.after, value: f.after },
  ];
  return (
    <div>
      <p>{f.label[lang]}</p>
      {rows.map(r => (
        <div key={r.key} className={`row ${r.key}`}>
          <span>{r.label}</span>
          <span className="track">
            <span className="bar" style={{ width: `${Math.round((r.value / max) * 72)}%` }} />
            <span className="value">{r.value.toLocaleString('en-US')}{f.unit[lang]}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function Flow({ d, lang }: { d: CareerDiagram; lang: 'ko' | 'en' }) {
  return (
    <Diagram>
      <figcaption>{d.caption[lang]}</figcaption>
      <div className="flow">
        {d.steps.map((col, i) => (
          <Fragment key={i}>
            {i > 0 && <ArrowRight className="arrow" aria-hidden="true" />}
            <div className="col">
              {col.map(n => (
                <div key={n.label.ko} className={n.strong ? 'node strong' : 'node'}>
                  <b>{n.label[lang]}</b>
                  {n.note && <span>{n.note[lang]}</span>}
                </div>
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </Diagram>
  );
}

function NoteList({ notes, lang, at, more }: { notes: AiNote[]; lang: 'ko' | 'en'; at: string; more: string }) {
  return (
    <Notes>
      {notes.map(n => (
        <li key={n.title.ko}>
          <h3>{n.title[lang]}</h3>
          <p>{n.body[lang]}</p>
          {n.project && <Link className="no-print" href={`/projects/${n.project}?from=career&at=${at}`}>{more}</Link>}
        </li>
      ))}
    </Notes>
  );
}

export default function Career() {
  const { language: lang } = useLanguage();
  const t = T[lang];
  const { projects } = useProjects();
  const cover = (id?: string) => projects.find(p => p.id === id)?.image;

  // PDF 파일 이름이 페이지 제목을 따라가서 인쇄하는 동안만 바꾼다
  useEffect(() => {
    let original = document.title;
    const before = () => { original = document.title; document.title = t.file; };
    const after = () => { document.title = original; };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, [t.file]);

  return (
    <>
      <PrintStyle />
      <Page lang={lang}>
        <Top>
          <div>
            <h1>{t.title}</h1>
            <p className="who">{t.name}</p>
            <p>{t.desc}</p>
          </div>
          <Actions className="no-print">
            <Link href="/resume">{t.resume}</Link>
            <button type="button" onClick={() => window.print()}><Download /> {t.save}</button>
          </Actions>
        </Top>

        <Overview aria-label={t.overview}>
          <h2>{t.overview}</h2>
          <ul>
            {[...CAREER, ...ONGOING].map(w => (
              <li key={w.id}>
                <a href={`#${w.id}`}>
                  <b>{w.name[lang]}</b>
                  <span className="line">{w.headline[lang]}</span>
                  <span className="when">{w.period[lang]}</span>
                </a>
              </li>
            ))}
          </ul>
        </Overview>

        {CAREER.map(w => (
          <Work key={w.id} id={w.id}>
            <Side>
              <h2>{w.name[lang]}</h2>
              <p>{w.company[lang]}</p>
              <dl>
                <dt>{t.period}</dt><dd>{w.period[lang]}</dd>
                <dt>{t.role}</dt><dd>{w.role[lang]}</dd>
                <dt>{t.tech}</dt><dd>{w.tech}</dd>
                {w.stage && <><dt>{t.stage}</dt><dd>{w.stage[lang]}</dd></>}
              </dl>
              {w.project && <Link className="no-print" href={`/projects/${w.project}?from=career&at=${w.id}`}>{t.project}</Link>}
            </Side>
            <div>
              <Summary>{w.summary[lang]}</Summary>
              {w.project && SHOTS.has(w.project) && (
                <Shot className="no-print" href={`/projects/${w.project}?from=career&at=${w.id}`} aria-label={`${w.name[lang]} · ${t.project}`}>
                  {cover(w.project) && <img src={cover(w.project)} alt="" loading="lazy" />}
                </Shot>
              )}
              {w.cases.map(c => (
                <Case key={c.title.ko}>
                  <h3>{c.title[lang]}</h3>
                  <dl>
                    {ROWS.map(k => {
                      const text = c[k];
                      return text && (
                        <div key={k} className={k}>
                          <dt>{t[k]}</dt>
                          <dd>{text[lang]}</dd>
                        </div>
                      );
                    })}
                  </dl>
                  {c.figures && (
                    <Figures>
                      {c.figures.map(f => <Bars key={f.label.ko} f={f} lang={lang} t={t} />)}
                    </Figures>
                  )}
                  {c.diagram && <Flow d={c.diagram} lang={lang} />}
                  {c.post && <Link className="no-print" href={`/blog/${c.post}?from=career&at=${w.id}`}>{t.post}</Link>}
                </Case>
              ))}
            </div>
          </Work>
        ))}

        <Work id="ongoing">
          <Side>
            <h2>{t.ongoing}</h2>
            <p>{t.ongoingSub}</p>
          </Side>
          <Brief>
            {ONGOING.map(w => (
              <li key={w.id} id={w.id}>
                <h3>{w.name[lang]}</h3>
                <p className="meta">{w.company[lang]} · {w.period[lang]} · {w.role[lang]} · {w.tech}</p>
                <p className="body">{w.summary[lang]}</p>
                {w.stage && <p className="stage"><span>{t.stage}</span>{w.stage[lang]}</p>}
                {w.project && <Link className="no-print" href={`/projects/${w.project}?from=career&at=${w.id}`}>{t.project}</Link>}
              </li>
            ))}
          </Brief>
        </Work>

        <Work id="awards">
          <Side>
            <h2>{t.awards}</h2>
            <p>{t.awardsSub}</p>
          </Side>
          <Notes>
            {AWARDS.map(a => (
              <li key={a.when}>
                <h3>{a.title[lang]}</h3>
                <p>{a.by[lang]} · {a.when}</p>
              </li>
            ))}
          </Notes>
        </Work>

        <Work id="team">
          <Side>
            <h2>{t.team}</h2>
            <p>{t.teamSub}</p>
          </Side>
          <NoteList notes={TEAM_NOTES} lang={lang} at="team" more={t.project} />
        </Work>

        <Work id="ai">
          <Side>
            <h2>{t.ai}</h2>
            <p>{t.aiSub}</p>
            <p className="no-print"><Link href="/ai">{t.aiMore}</Link></p>
          </Side>
          <NoteList notes={AI_NOTES} lang={lang} at="ai" more={t.project} />
        </Work>
      </Page>
      <div className="no-print"><Footer /></div>
    </>
  );
}
