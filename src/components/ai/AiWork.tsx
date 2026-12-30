'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { Download } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import Footer from '../Footer';
import { Actions, Flow, Notes, Page, PrintStyle, Side, Top, Work } from '../career/Career';
import { AI_FLOW, AI_LEAD, AI_SECTIONS, AI_STATS } from './aiData';

/* AI 활용: /ai/
   기술경력과 같은 틀을 쓴다. 맨 위에 일하는 순서와 숫자, 그 아래 주제별 설명.
   인쇄하면 A4 문서가 된다. */

const T = {
  ko: {
    title: 'AI 활용',
    desc: 'AI에게 일을 맡기는 방법과, 맡긴 결과를 확인하는 방법을 정리했습니다.',
    save: 'PDF로 저장', career: '기술경력 보기', file: '허정연_AI_활용',
    name: '허정연 · 프론트엔드 개발자',
    stats: '숫자로 보기',
  },
  en: {
    title: 'Working with AI',
    desc: 'How I hand work to AI, and how I check what comes back.',
    save: 'Save as PDF', career: 'Technical experience', file: 'HeoJeongYeon_Working_with_AI',
    name: 'Heo JeongYeon · Frontend Developer',
    stats: 'In numbers',
  },
};

const Lead = styled.p`
  max-width: 720px;
  margin-top: var(--k-space-8);
  font-size: var(--k-text-lg);
  line-height: 1.75;
  word-break: keep-all;
  text-wrap: pretty;

  @media (max-width: 768px) { font-size: 15px; }
  @media print { max-width: none; margin-top: 10pt; font-size: 9pt; line-height: 1.5; }
`;

/* 기술경력의 그림은 사례 글에 맞춰 안쪽으로 들어가 있다. 여기서는 왼쪽 끝에 맞춘다 */
const Plain = styled.div`
  figure { margin-left: 0; }

  @media print {
    figure { margin-left: 0; }
  }
`;

const Stats = styled.section`
  margin-top: var(--k-space-8);

  h2 {
    font-size: var(--k-text-sm);
    font-weight: 600;
    color: var(--k-text-weak);
  }
  dl {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: var(--k-space-5);
    margin-top: var(--k-space-2);
    padding-top: var(--k-space-4);
    border-top: 1px solid var(--k-line);
  }
  dt {
    font-size: var(--k-text-2xl);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  dd { word-break: keep-all; }
  .label {
    margin-top: var(--k-space-1);
    font-size: var(--k-text-md);
    font-weight: 600;
  }
  .note {
    margin-top: 2px;
    font-size: var(--k-text-sm);
    line-height: 1.5;
    color: var(--k-text-weak);
  }

  @media (max-width: 768px) {
    dl { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    dt { font-size: var(--k-text-xl); }
  }
  @media print {
    margin-top: 10pt;
    break-inside: avoid;
    h2 { font-size: 8.5pt; }
    dl { gap: 10pt; margin-top: 3pt; padding-top: 5pt; }
    dt { font-size: 14pt; }
    .label { font-size: 8.6pt; }
    .note { font-size: 7.8pt; }
  }
`;

const Items = styled(Notes)`
  .points {
    margin-top: var(--k-space-3);
    padding-left: var(--k-space-3);
    border-left: 2px solid var(--k-line-strong);
    display: grid;
    gap: var(--k-space-1);
    font-size: 15px;
    font-weight: 600;
    line-height: 1.6;
    word-break: keep-all;
  }

  @media print {
    .points { margin-top: 3pt; padding-left: 6pt; gap: 1pt; font-size: 8.6pt; line-height: 1.45; }
  }
`;

export default function AiWork() {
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
            <Link href="/career">{t.career}</Link>
            <button type="button" onClick={() => window.print()}><Download /> {t.save}</button>
          </Actions>
        </Top>

        <Lead>{AI_LEAD[lang]}</Lead>

        <Plain>
          <Flow d={AI_FLOW} lang={lang} />
        </Plain>

        <Stats aria-label={t.stats}>
          <h2>{t.stats}</h2>
          <dl>
            {AI_STATS.map(s => (
              <div key={s.label.ko}>
                <dt>{s.value}</dt>
                <dd className="label">{s.label[lang]}</dd>
                <dd className="note">{s.note[lang]}</dd>
              </div>
            ))}
          </dl>
        </Stats>

        {AI_SECTIONS.map(sec => (
          <Work key={sec.id} id={sec.id}>
            <Side>
              <h2>{sec.name[lang]}</h2>
              <p>{sec.sub[lang]}</p>
            </Side>
            <div>
              <Items>
                {sec.items.map(item => (
                  <li key={item.title.ko}>
                    <h3>{item.title[lang]}</h3>
                    <p>{item.body[lang]}</p>
                    {item.points && (
                      <div className="points">
                        {item.points.map(p => <div key={p.ko}>{p[lang]}</div>)}
                      </div>
                    )}
                    {item.link && <Link className="no-print" href={item.link.href}>{item.link.label[lang]}</Link>}
                  </li>
                ))}
              </Items>
              {sec.diagram && (
                <Plain>
                  <Flow d={sec.diagram} lang={lang} />
                </Plain>
              )}
            </div>
          </Work>
        ))}
      </Page>
      <div className="no-print"><Footer /></div>
    </>
  );
}
