'use client';

import styled from 'styled-components';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProjects } from '../../hooks/useProjects';
import { useBlogPosts } from '../../hooks/useBlogPosts';
import { useContactModal } from './ContactModalContext';
import HeroCharacter from '../HeroCharacter';

const GITHUB_URL = 'https://github.com/xxcordeau';

/* 톤은 PUUS 토큰(회색 + 검정, Pretendard, 4px 간격)을 쓰고,
   내용은 숫자 대신 실제 작업 화면과 직접 만든 글 썸네일로 채운다. */

const Main = styled.main`
  max-width: var(--k-page-max);
  margin: 0 auto;
  padding: 72px var(--k-space-6) 96px;
  color: var(--k-text);

  @media (max-width: 768px) {
    padding: var(--k-space-10) var(--k-space-4) 72px;
  }
`;

/* 소개 글 왼쪽, 직접 만든 3D 캐릭터 오른쪽 */
const Hero = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 480px);
  align-items: center;
  gap: var(--k-space-10);

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr) minmax(0, 300px);
    gap: var(--k-space-6);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--k-space-4);
  }
`;

const ModelSlot = styled.div`
  justify-self: end;
  width: 100%;
  /* 위쪽은 말풍선이 머리 위에 뜰 자리를 남긴다 */
  margin: -8px 0 -32px;

  @media (max-width: 900px) {
    margin: 16px 0 -24px;
  }

  @media (max-width: 640px) {
    justify-self: center;
    max-width: 300px;
    margin: 0;
    order: -1;
  }
`;

const Intro = styled.section`
  max-width: 620px;
  animation: k-enter 0.3s var(--k-ease) both;

  h1 {
    font-size: var(--k-text-2xl);
    font-weight: 700;
    letter-spacing: -0.03em;
    margin-bottom: var(--k-space-4);
  }

  p {
    font-size: var(--k-text-lg);
    line-height: 1.75;
    color: var(--k-text-sub);
    word-break: keep-all;
    text-wrap: pretty;
  }

  p + p { margin-top: var(--k-space-3); }

  strong {
    font-weight: 600;
    color: var(--k-text);
    white-space: nowrap;
  }

  @media (max-width: 768px) {
    p { font-size: 15px; }
  }
`;

const IntroLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--k-space-3) var(--k-space-5);
  margin-top: var(--k-space-6);

  a, button {
    display: inline-flex;
    align-items: center;
    gap: 2px;
    padding: 0;
    white-space: nowrap;
    border: none;
    background: none;
    font: inherit;
    font-size: var(--k-text-md);
    font-weight: 600;
    color: var(--k-text);
    text-decoration: underline;
    text-decoration-color: var(--k-line-strong);
    text-underline-offset: 4px;
    cursor: pointer;
    transition: text-decoration-color 0.15s var(--k-ease);
  }

  a:hover, button:hover { text-decoration-color: var(--k-text); }
  svg { width: 14px; height: 14px; }
`;

const Section = styled.section`
  margin-top: 88px;

  @media (max-width: 768px) {
    margin-top: 64px;
  }
`;

const Head = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: var(--k-space-5);

  h2 {
    font-size: var(--k-text-lg);
    font-weight: 700;
  }

  h2 span {
    margin-left: var(--k-space-2);
    font-size: var(--k-text-sm);
    font-weight: 400;
    color: var(--k-text-weak);
  }

  a {
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
    text-decoration: none;
  }

  a:hover { color: var(--k-text); }
`;

/* 할 수 있는 일: 아이콘이나 막대 없이 문장으로. 근거가 되는 작업을 같이 적는다 */
const Abilities = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--k-space-8);
  border-top: 1px solid var(--k-line);

  li {
    padding: var(--k-space-5) 0;
    border-bottom: 1px solid var(--k-line);
    animation: k-enter 0.25s var(--k-ease) both;
  }

  h3 {
    font-size: 15px;
    font-weight: 700;
  }

  p {
    margin-top: 6px;
    font-size: var(--k-text-md);
    line-height: 1.65;
    color: var(--k-text-sub);
    word-break: keep-all;
    text-wrap: pretty;
  }

  small {
    display: block;
    margin-top: var(--k-space-2);
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const WorkGrid = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--k-space-10) var(--k-space-6);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--k-space-8);
  }
`;

const PostGrid = styled(WorkGrid)`
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--k-space-8) var(--k-space-5);

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.li`
  animation: k-enter 0.25s var(--k-ease) both;

  a {
    display: block;
    color: inherit;
    text-decoration: none;
  }

  .shot {
    aspect-ratio: 16 / 10;
    border-radius: var(--k-radius-lg);
    border: 1px solid var(--k-line);
    background: var(--k-bg-sub);
    overflow: hidden;
  }

  .shot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .title {
    margin-top: var(--k-space-3);
    font-size: var(--k-text-lg);
    font-weight: 600;
  }

  .desc {
    margin-top: var(--k-space-2);
    font-size: var(--k-text-md);
    line-height: 1.6;
    color: var(--k-text-sub);
    word-break: keep-all;
    text-wrap: pretty;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .meta {
    margin-top: 2px;
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
    font-variant-numeric: tabular-nums;
  }

  a:hover .title {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

/* 표지가 아직 없는 진행 중인 일은 빈 카드 대신 글 목록으로 보여 준다 */
const Ongoing = styled.div`
  margin-top: var(--k-space-10);

  h3 {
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
    grid-template-columns: 220px minmax(0, 1fr);
    gap: var(--k-space-6);
    padding: var(--k-space-4) 0;
    border-bottom: 1px solid var(--k-line);
    color: inherit;
    text-decoration: none;
  }
  .title { font-size: 15px; font-weight: 700; word-break: keep-all; }
  .meta {
    margin-top: 2px;
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
    word-break: keep-all;
  }
  .desc {
    font-size: var(--k-text-md);
    line-height: 1.65;
    color: var(--k-text-sub);
    word-break: keep-all;
    text-wrap: pretty;
  }
  a:hover .title { text-decoration: underline; text-underline-offset: 4px; }

  @media (max-width: 640px) {
    a { grid-template-columns: 1fr; gap: var(--k-space-2); }
  }
`;

const PostCard = styled(Card)`
  .shot {
    aspect-ratio: 16 / 9;
    border-radius: var(--k-radius);
  }

  .title {
    font-size: 15px;
    line-height: 1.5;
    word-break: keep-all;
    text-wrap: pretty;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

const T = {
  ko: {
    name: '허정연',
    p1: (
      <>
        4년 차 프론트엔드 개발자예요.<br />
        동훈아이텍에서 <strong>보안 자산관리 플랫폼 Keyrke</strong>의 화면을
        처음 설계부터 납품까지 혼자 맡았고, 지금 현대모비스를 비롯한 세 곳에서 쓰이고 있어요.
        시각디자인을 전공해서 화면 디자인도 직접 해요.
      </>
    ),
    p2: (
      <>
        골프장 운영 시스템 <strong>GOOS</strong>는 현장 요구사항 수집부터 시연까지 맡아 실제 운영에 채택됐어요.
        호주 멜버른 포토부스 <strong>SnapClub</strong>의 키오스크는 새로 만들어 지금 3호점까지 운영 중이에요.
        2026년에는 회사에서 기술부문 우수성과자와 미래인재상에 뽑혔어요.
      </>
    ),
    contact: '연락하기',
    career: '기술경력',
    ai: 'AI 활용',
    resume: '이력서',
    can: '할 수 있는 일',
    abilities: [
      {
        title: '디자인 시스템과 공통 컴포넌트',
        desc: '색, 간격, 글자 크기 규칙을 먼저 정하고 그 위에 컴포넌트를 쌓아요. Keyrke에 쓰는 공통 컴포넌트를 직접 만들었고, 매장마다 색과 글꼴만 바꿔 쓰는 키오스크 테마 시스템도 설계했어요.',
        tech: 'Figma · Vue 3 · TypeScript',
      },
      {
        title: '복잡한 관리 화면',
        desc: '노드가 500개 넘는 조직도 트리(Keyrke), 결재 단계에 따라 보이는 지점과 권한이 달라지는 운영 화면(GOOS)처럼 관리 화면에서 까다로운 부분을 만들어 왔어요.',
        tech: 'Vue 3 · Nuxt 3 · React',
      },
      {
        title: '화면부터 서버까지',
        desc: '화면에 필요한 API를 직접 설계하고, Spring Boot나 NestJS로 서버까지 만들어요. 화면과 서버를 같이 만들면 데이터 모양을 처음부터 화면에 맞게 정할 수 있어요.',
        tech: 'Spring Boot · NestJS · PostgreSQL',
      },
    ],
    work: '실무 프로젝트', workNote: '커버 이미지도 직접 디자인했어요', moreWork: '개인 작업까지 보기', ongoing: '진행 중',
    writing: '기술 글', moreWriting: '디자인 글까지 전체 보기',
  },
  en: {
    name: 'Heo JeongYeon',
    p1: (
      <>
        I am a frontend developer in my fourth year.<br />
        At Donghun I-Tech I built the frontend of <strong>Keyrke</strong>,
        a security asset management platform, on my own from first design to delivery. It now runs at three
        companies including Hyundai Mobis. I studied visual design, so I design the screens too.
      </>
    ),
    p2: (
      <>
        I took the golf course operations system <strong>GOOS</strong> from on-site requirements to a
        live demo, and it was adopted for real operations. I also rebuilt the kiosk for <strong>SnapClub</strong>,
        a self photo booth brand in Melbourne, and it now runs in three stores. In 2026 my company named me
        a top performer in technology and gave me its Future Talent Award.
      </>
    ),
    contact: 'Contact',
    career: 'Technical experience',
    ai: 'Working with AI',
    resume: 'Resume',
    can: 'What I can do',
    abilities: [
      {
        title: 'Design systems and shared components',
        desc: 'I set the rules first (color, spacing, type) and build components on top. I built the shared components Keyrke runs on, and designed a kiosk theme system that swaps only colors and fonts per store.',
        tech: 'Figma · Vue 3 · TypeScript',
      },
      {
        title: 'Complex admin screens',
        desc: 'Org-chart trees with 500+ nodes (Keyrke) and operations screens where visible branches and permissions change by approval step (GOOS): the hard parts of admin screens.',
        tech: 'Vue 3 · Nuxt 3 · React',
      },
      {
        title: 'From screens to the server',
        desc: 'I design the APIs a screen needs and build the server too, with Spring Boot or NestJS. Building both lets me shape the data for the screen from the start.',
        tech: 'Spring Boot · NestJS · PostgreSQL',
      },
    ],
    work: 'Client work', workNote: 'I designed the cover images too', moreWork: 'See personal work too', ongoing: 'In progress',
    writing: 'Technical writing', moreWriting: 'All posts, including design',
  },
};

/* 홈 카드에는 제품 소개 대신 "내가 한 일"을 쓴다. 근거는 DB의 highlights / challenge / solution.
   여기 없는 프로젝트는 DB 설명으로 대신한다. */
const WORK: Record<string, { ko: { role: string; did: string }; en: { role: string; did: string } }> = {
  keyrke: {
    ko: { role: '프론트엔드 · 5인 팀', did: '보안 자산관리 플랫폼의 화면 설계와 개발을 맡고 있어요. 공통 컴포넌트 62종을 만들었고, 현대모비스, 현대오토에버, 현대케피코에서 운영 중이에요.' },
    en: { role: 'Frontend · team of 5', did: 'I design and build the screens of this security asset management platform. I built 62 shared components, and it runs in production at Hyundai Mobis, Hyundai AutoEver and Hyundai Kefico.' },
  },
  puus: {
    ko: { role: '프론트엔드 · 4인 팀', did: '통신사 보안팀이 쓰는 URL 차단 목록 관리 시스템이에요. 기능마다 API를 문서로 먼저 정하고, 서버가 나오기 전에 가짜 서버로 화면을 먼저 만들고, 준비되는 대로 실제 서버에 연결하고 있어요.' },
    en: { role: 'Frontend · team of 4', did: 'A URL block list manager for a telecom security team. We fix each API in a document first, and I built the screens against a mock API before the server existed and connect them to the real server as it lands.' },
  },
  hillmaru: {
    ko: { role: '요구사항, 디자인, 프론트엔드', did: '골프장 본사와 지점이 운영 제안과 매출을 함께 보는 시스템이에요. 현장에서 요구사항을 듣고 디자인, 개발, 시연까지 맡았고 실제 운영에 채택됐어요.' },
    en: { role: 'Requirements, design, frontend', did: 'A system where golf course headquarters and branches review proposals and sales together. I gathered requirements on site, designed, built and demoed it, and it was adopted for real operations.' },
  },
  'auth-console': {
    ko: { role: '프론트엔드', did: '보험사에서 쓰는 인증 서버의 관리자 콘솔을 Next.js로 다시 만들고 있어요. 버튼, 표, 폼 같은 공용 컴포넌트도 직접 만들었어요.' },
    en: { role: 'Frontend', did: 'I am rebuilding the admin console of an authentication server used by an insurance company with Next.js, including my own shared buttons, tables and forms.' },
  },
  'dh-homepage': {
    ko: { role: '기획안, 디자인, 프론트엔드', did: '회사 홈페이지를 새로 만들고 있어요. 시안 다섯 개를 만들어 비교했고, 개발자가 아니어도 내용을 고칠 수 있게 관리자 화면도 만들었어요.' },
    en: { role: 'Proposal, design, frontend', did: 'I am rebuilding the company website. I made five drafts to compare and built an admin so non-developers can edit the content.' },
  },
  snapclub: {
    ko: { role: '풀스택 · 2인 팀', did: '실행 파일과 로그만 남은 WPF 키오스크를 분석해 Electron과 NestJS로 다시 만들었어요. 부스 앱, 관리자 화면, 서버를 맡았어요.' },
    en: { role: 'Fullstack · team of 2', did: 'I reverse engineered a legacy WPF kiosk from its binaries and logs, then rebuilt it with Electron and NestJS. I owned the booth app, the admin screens and the server.' },
  },
  winnticket: {
    ko: { role: '풀스택 · 3인 팀', did: '쇼핑몰, 관리자, 현장관리자 세 시스템을 React 앱 하나로 만들고 Spring Boot 서버 일부도 맡았어요. 코드를 나눠 첫 로딩 파일을 2,648KB에서 562KB로 줄였어요.' },
    en: { role: 'Fullstack · team of 3', did: 'I built the shop, admin and on-site manager systems as one React app, plus part of the Spring Boot server. Code splitting cut the initial bundle from 2,648KB to 562KB.' },
  },
  'tongin-express': {
    ko: { role: '프론트엔드 · 3인 팀', did: '종이 계약서를 태블릿 웹앱으로 바꿨어요. 고객이 문자로 받은 링크에서 서명하면 영업사원 화면에 바로 반영되게 만들었어요.' },
    en: { role: 'Frontend · team of 3', did: 'I moved paper contracts to a tablet web app. When a customer signs from the SMS link, the sales rep sees it on screen right away.' },
  },
};
const WORK_ORDER = ['keyrke', 'snapclub', 'winnticket', 'tongin-express', 'puus', 'hillmaru', 'auth-console', 'dh-homepage'];

// 홈에는 개발 글 중 문제를 풀어 간 글을 먼저 보여 준다
const FEATURED_POSTS = ['api-mismatch-usememo-crash', 'css-print-layer-conflict', 'react-page-refactoring'];
const HOME_POSTS = 6;

// "SnapClub - 포토부스 키오스크 시스템" → "SnapClub"
const shortName = (title: string) => title.split(/\s+[-—–]\s+/)[0].trim();

export default function HomeView() {
  const { language } = useLanguage();
  const t = T[language];
  const { open: openContact } = useContactModal();
  const { projects } = useProjects();
  const { posts } = useBlogPosts();

  const work = projects
    .filter(p => p.type === 'freelance')
    .sort((a, b) => {
      const ia = WORK_ORDER.indexOf(a.id);
      const ib = WORK_ORDER.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
  // 표지가 있으면 카드로, 아직 없으면 아래 "진행 중" 목록으로
  const shipped = work.filter(p => p.image);
  const ongoing = work.filter(p => !p.image);

  // 고른 글 3개에 최신 개발 글을 더해 6개. 3열이든 2열이든 빈칸 없이 채워진다
  const featured = FEATURED_POSTS
    .map(id => posts.find(p => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p);
  const latestDev = posts
    .filter(p => p.category.ko === '개발' && !FEATURED_POSTS.includes(p.id))
    .sort((a, b) => b.date.localeCompare(a.date));
  const techPosts = [...featured, ...latestDev]
    .slice(0, HOME_POSTS)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <Main>
      <Hero>
      <Intro>
        <h1>{t.name}</h1>
        <p>{t.p1}</p>
        <p>{t.p2}</p>
        <IntroLinks>
          <button onClick={openContact}>{t.contact}</button>
          <Link href="/career">{t.career}</Link>
          <Link href="/ai">{t.ai}</Link>
          <Link href="/resume">{t.resume}</Link>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight />
          </a>
        </IntroLinks>
      </Intro>
      <ModelSlot>
        <HeroCharacter />
      </ModelSlot>
      </Hero>

      <Section>
        <Head>
          <h2>{t.can}</h2>
        </Head>
        <Abilities>
          {t.abilities.map((a, i) => (
            <li key={a.title} style={{ animationDelay: `${i * 30}ms` }}>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
              <small>{a.tech}</small>
            </li>
          ))}
        </Abilities>
      </Section>

      <Section>
        <Head>
          <h2>{t.work}<span>{t.workNote}</span></h2>
          <Link href="/projects">{t.moreWork}</Link>
        </Head>
        <WorkGrid>
          {shipped.map((p, i) => {
            const copy = WORK[p.id]?.[language];
            return (
              <Card key={p.id} style={{ animationDelay: `${i * 40}ms` }}>
                <Link href={`/projects/${p.id}`}>
                  <div className="shot">
                    <img src={p.image} alt="" loading="lazy" />
                  </div>
                  <div className="title">{shortName(p.title[language])}</div>
                  <div className="meta">
                    {copy ? `${copy.role} · ` : ''}{p.year.replace(/[–—]/g, '-')}
                  </div>
                  <div className="desc">{copy ? copy.did : p.description[language]}</div>
                </Link>
              </Card>
            );
          })}
        </WorkGrid>
        {ongoing.length > 0 && (
          <Ongoing>
            <h3>{t.ongoing}</h3>
            <ul>
              {ongoing.map(p => {
                const copy = WORK[p.id]?.[language];
                return (
                  <li key={p.id}>
                    <Link href={`/projects/${p.id}`}>
                      <div>
                        <div className="title">{shortName(p.title[language])}</div>
                        {copy && <div className="meta">{copy.role}</div>}
                      </div>
                      <div className="desc">{copy ? copy.did : p.description[language]}</div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Ongoing>
        )}
      </Section>

      <Section>
        <Head>
          <h2>{t.writing}</h2>
          <Link href="/blog">{t.moreWriting}</Link>
        </Head>
        <PostGrid>
          {techPosts.map((b, i) => (
            <PostCard key={b.id} style={{ animationDelay: `${i * 40}ms` }}>
              <Link href={`/blog/${b.id}`}>
                <div className="shot">
                  {b.thumbnail && <img src={b.thumbnail} alt="" loading="lazy" />}
                </div>
                <div className="title">{b.title[language]}</div>
                <div className="meta">{b.date.replace(/-/g, '.')}</div>
              </Link>
            </PostCard>
          ))}
        </PostGrid>
      </Section>
    </Main>
  );
}
