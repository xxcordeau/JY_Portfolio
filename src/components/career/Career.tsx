'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import styled, { createGlobalStyle } from 'styled-components';
import { Download } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import Footer from '../Footer';
import { AI_NOTES, CAREER, type CareerCase } from './careerData';

/* 기술경력: /career/
   이력서가 "무엇을 했나"라면 여기는 "왜 그렇게 했나"를 적는다.
   왼쪽에 프로젝트 정보, 오른쪽에 문제 · 원인 · 해결 · 결과. 인쇄하면 A4 문서가 된다. */

const T = {
  ko: {
    title: '기술경력',
    desc: '실무에서 만난 문제를 어떻게 찾고 풀었는지 프로젝트별로 정리했습니다.',
    save: 'PDF로 저장', resume: '이력서 보기',
    role: '역할', period: '기간', tech: '기술',
    problem: '문제', cause: '원인', solution: '해결', result: '결과',
    project: '프로젝트 보기', post: '자세히 쓴 글', file: '허정연_기술경력서',
    name: '허정연 · 프론트엔드 개발자',
    ai: 'AI와 일하는 방식', aiSub: '맡기는 일과 직접 확인하는 일',
  },
  en: {
    title: 'Technical experience',
    desc: 'How I found and solved real problems at work, project by project.',
    save: 'Save as PDF', resume: 'View resume',
    role: 'Role', period: 'Period', tech: 'Tech',
    problem: 'Problem', cause: 'Cause', solution: 'Solution', result: 'Result',
    project: 'View project', post: 'Read the full post', file: 'HeoJeongYeon_Technical_Experience',
    name: 'Heo JeongYeon · Frontend Developer',
    ai: 'How I work with AI', aiSub: 'What I delegate and what I check myself',
  },
};

/* 인쇄할 때는 헤더, 챗봇, 버튼을 빼고 다크 모드여도 흰 종이로 */
const PrintStyle = createGlobalStyle`
  @media print {
    @page { size: A4; margin: 14mm 15mm; }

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

const Page = styled.main`
  max-width: var(--k-page-max);
  margin: 0 auto;
  padding: var(--k-space-10) var(--k-space-6) 96px;
  color: var(--k-text);

  @media (max-width: 768px) {
    padding: var(--k-space-6) var(--k-space-4) 72px;
  }
  @media print { max-width: none; padding: 0; }
`;

const Top = styled.header`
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

const Actions = styled.div`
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

const Work = styled.section`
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
    gap: 14pt;
    margin-top: 16pt;
    padding-top: 10pt;
  }
`;

const Side = styled.div`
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
  @media print { max-width: none; font-size: 9.5pt; line-height: 1.6; break-after: avoid; }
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
    margin-top: 9pt;
    padding-top: 9pt;
    break-inside: avoid;
    h3 { font-size: 10.5pt; }
    dl > div { grid-template-columns: 38pt minmax(0, 1fr); gap: 6pt; margin-top: 3pt; font-size: 9pt; line-height: 1.55; }
  }
`;

const Notes = styled.ul`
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
    li + li { margin-top: 8pt; padding-top: 8pt; }
    h3 { font-size: 10.5pt; }
    p { font-size: 9pt; line-height: 1.55; }
  }
`;

const ROWS = ['problem', 'cause', 'solution', 'result'] as const satisfies readonly (keyof CareerCase)[];

export default function Career() {
  const { language: lang } = useLanguage();
  const t = T[lang];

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

        {CAREER.map(w => (
          <Work key={w.id} id={w.id}>
            <Side>
              <h2>{w.name[lang]}</h2>
              <p>{w.company[lang]}</p>
              <dl>
                <dt>{t.period}</dt><dd>{w.period[lang]}</dd>
                <dt>{t.role}</dt><dd>{w.role[lang]}</dd>
                <dt>{t.tech}</dt><dd>{w.tech}</dd>
              </dl>
              {w.project && <Link className="no-print" href={`/projects/${w.project}?from=career&at=${w.id}`}>{t.project}</Link>}
            </Side>
            <div>
              <Summary>{w.summary[lang]}</Summary>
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
                  {c.post && <Link className="no-print" href={`/blog/${c.post}?from=career&at=${w.id}`}>{t.post}</Link>}
                </Case>
              ))}
            </div>
          </Work>
        ))}

        <Work id="ai">
          <Side>
            <h2>{t.ai}</h2>
            <p>{t.aiSub}</p>
          </Side>
          <Notes>
            {AI_NOTES.map(n => (
              <li key={n.title.ko}>
                <h3>{n.title[lang]}</h3>
                <p>{n.body[lang]}</p>
                {n.project && <Link className="no-print" href={`/projects/${n.project}?from=career&at=ai`}>{t.project}</Link>}
              </li>
            ))}
          </Notes>
        </Work>
      </Page>
      <div className="no-print"><Footer /></div>
    </>
  );
}
