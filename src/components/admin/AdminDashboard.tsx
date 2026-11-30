'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import styled from 'styled-components';
import {
  LayoutGrid, Mail, User, FolderOpen, BookOpen, Github,
  MessageSquare, FileText, Settings, LogOut,
  Menu, X, Sun, Moon, ArrowUpRight,
} from 'lucide-react';
import { Toaster } from '../ui/sonner';
import { useTheme } from '../../contexts/ThemeContext';

/* 관리자 화면 틀. 왼쪽 메뉴(240px) + 위 막대(56px) + 본문.
   PUUS처럼 흰 바탕에 가는 선으로만 나누고, 고른 메뉴는 회색 칸과 굵은 글자로 표시한다. */

const Shell = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
  background: var(--k-bg);
  color: var(--k-text);
  font-family: var(--k-font);
`;

// --- 왼쪽 메뉴 ---

const Side = styled.aside<{ $open: boolean }>`
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 240px;
  height: 100vh;
  overflow-y: auto;
  background: var(--k-bg-sub);
  border-right: 1px solid var(--k-line);

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 300;
    width: 260px;
    transform: translateX(${p => (p.$open ? '0' : '-100%')});
    transition: transform 0.2s var(--k-ease);
  }
`;

const Brand = styled.div`
  display: flex;
  align-items: baseline;
  gap: var(--k-space-2);
  height: 56px;
  padding: 0 var(--k-space-5);
  line-height: 56px;
  font-size: var(--k-text-lg);
  font-weight: 700;

  small {
    font-size: var(--k-text-sm);
    font-weight: 500;
    color: var(--k-text-weak);
  }
`;

const Nav = styled.nav`
  flex: 1;
  padding: var(--k-space-2) var(--k-space-3);
`;

const Group = styled.div`
  margin-top: var(--k-space-4);
`;

const GroupLabel = styled.div`
  padding: var(--k-space-2) var(--k-space-3) 6px;
  font-size: var(--k-text-xs);
  font-weight: 600;
  color: var(--k-text-weak);
`;

const NavItem = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  height: 38px;
  padding: 0 var(--k-space-3);
  border: none;
  border-radius: var(--k-radius);
  background: ${p => (p.$active ? 'var(--k-bg-hover)' : 'transparent')};
  color: ${p => (p.$active ? 'var(--k-text)' : 'var(--k-text-sub)')};
  font-family: inherit;
  font-size: var(--k-text-md);
  font-weight: ${p => (p.$active ? 700 : 500)};
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.15s var(--k-ease), color 0.15s var(--k-ease);

  &:hover {
    background: var(--k-bg-hover);
    color: var(--k-text);
  }

  svg {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    color: ${p => (p.$active ? 'var(--k-text)' : 'var(--k-text-weak)')};
  }
`;

const SideFoot = styled.div`
  padding: var(--k-space-3);
  border-top: 1px solid var(--k-line);
`;

// --- 본문 ---

const Main = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
  height: 100vh;
`;

const Top = styled.header`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  gap: var(--k-space-3);
  height: 56px;
  padding: 0 var(--k-space-6);
  border-bottom: 1px solid var(--k-line);

  @media (max-width: 768px) {
    padding: 0 var(--k-space-4);
  }
`;

const TopLeft = styled.div`
  display: flex;
  align-items: center;
  gap: var(--k-space-2);
  min-width: 0;
`;

const Crumb = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: var(--k-text-md);
  color: var(--k-text-weak);
  white-space: nowrap;

  b {
    overflow: hidden;
    text-overflow: ellipsis;
    font-weight: 600;
    color: var(--k-text);
  }
`;

const IconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: var(--k-control-sm);
  height: var(--k-control-sm);
  padding: 0;
  border: none;
  border-radius: var(--k-radius);
  background: none;
  color: var(--k-text-weak);
  cursor: pointer;

  &:hover {
    background: var(--k-bg-hover);
    color: var(--k-text);
  }

  svg { width: 18px; height: 18px; }
`;

const MenuBtn = styled(IconBtn)`
  display: none;
  margin-left: -6px;

  @media (max-width: 768px) {
    display: inline-flex;
  }
`;

const Content = styled.main`
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  padding: var(--k-space-8) var(--k-space-6) var(--k-space-12);

  @media (max-width: 768px) {
    padding: var(--k-space-5) var(--k-space-4) var(--k-space-10);
  }
`;

/* 넓은 화면에서도 한 줄이 너무 길어지지 않게 본문 폭을 묶는다 */
const ContentInner = styled.div`
  max-width: 1120px;
  margin: 0 auto;
`;

const Dim = styled.div<{ $open: boolean }>`
  display: none;

  @media (max-width: 768px) {
    display: ${p => (p.$open ? 'block' : 'none')};
    position: fixed;
    inset: 0;
    z-index: 250;
    background: var(--k-dim);
  }
`;

// ============================================
// 메뉴
// ============================================

export interface AdminMenuItem {
  id: string;
  path: string;
  icon: React.ElementType;
  label: string;
  desc: string;
  section: 'content' | 'system';
}

export const adminMenu: AdminMenuItem[] = [
  { id: 'mail',          path: '/admin/mail',          icon: Mail,          label: '메일',        desc: '받은 문의 메일 확인',        section: 'content' },
  { id: 'projects',      path: '/admin/projects',      icon: FolderOpen,    label: '프로젝트',    desc: '프로젝트 추가, 수정, 삭제',  section: 'content' },
  { id: 'blog',          path: '/admin/blog',          icon: BookOpen,      label: '블로그',      desc: '글 쓰기와 공개 설정',        section: 'content' },
  { id: 'about',         path: '/admin/about',         icon: User,          label: 'About',       desc: '소개, 기술, 경력',           section: 'content' },
  { id: 'opensource',    path: '/admin/opensource',    icon: Github,        label: '오픈소스',    desc: '오픈소스 프로젝트 목록',     section: 'content' },
  { id: 'presentations', path: '/admin/presentations', icon: FileText,      label: 'PT 자료',     desc: '발표 자료 PDF 올리기',       section: 'content' },
  { id: 'chatbot',       path: '/admin/chatbot',       icon: MessageSquare, label: '챗봇',        desc: '챗봇 질문과 답',             section: 'system' },
  { id: 'settings',      path: '/admin/settings',      icon: Settings,      label: '사이트 설정', desc: '메뉴, 연락처',               section: 'system' },
];

interface AdminDashboardProps {
  children?: React.ReactNode;
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout, children }: AdminDashboardProps) {
  const { isDark, toggleDarkMode } = useTheme();
  const router = useRouter();
  const pathname = (usePathname() || '').replace(/\/$/, '') || '/';
  const [open, setOpen] = useState(false);

  const isActive = (item: AdminMenuItem) => pathname === item.path || pathname.startsWith(item.path + '/');
  const active = adminMenu.find(isActive);

  const go = (path: string) => {
    router.push(path);
    setOpen(false);
  };

  const renderGroup = (label: string, section: AdminMenuItem['section']) => (
    <Group>
      <GroupLabel>{label}</GroupLabel>
      {adminMenu.filter(m => m.section === section).map(item => (
        <NavItem
          key={item.id}
          $active={isActive(item)}
          onClick={() => go(item.path)}
          aria-current={isActive(item) ? 'page' : undefined}
        >
          <item.icon />
          {item.label}
        </NavItem>
      ))}
    </Group>
  );

  return (
    <Shell>
      <Dim $open={open} onClick={() => setOpen(false)} />

      <Side $open={open}>
        <Brand>
          Portfolio <small>관리자</small>
        </Brand>
        <Nav>
          <NavItem
            $active={pathname === '/admin'}
            onClick={() => go('/admin')}
            aria-current={pathname === '/admin' ? 'page' : undefined}
          >
            <LayoutGrid />
            대시보드
          </NavItem>
          {renderGroup('콘텐츠', 'content')}
          {renderGroup('시스템', 'system')}
        </Nav>
        <SideFoot>
          <NavItem as={Link} href="/" target="_blank" rel="noreferrer">
            <ArrowUpRight />
            사이트 보기
          </NavItem>
          <NavItem onClick={onLogout}>
            <LogOut />
            로그아웃
          </NavItem>
        </SideFoot>
      </Side>

      <Main>
        <Top>
          <TopLeft>
            <MenuBtn onClick={() => setOpen(!open)} aria-label={open ? '메뉴 닫기' : '메뉴 열기'}>
              {open ? <X /> : <Menu />}
            </MenuBtn>
            <Crumb>
              <span>관리자</span>
              {active && (
                <>
                  <span aria-hidden>/</span>
                  <b>{active.label}</b>
                </>
              )}
            </Crumb>
          </TopLeft>
          <IconBtn
            onClick={e => toggleDarkMode({ x: e.clientX, y: e.clientY })}
            aria-label={isDark ? '밝은 화면으로' : '어두운 화면으로'}
          >
            {isDark ? <Sun /> : <Moon />}
          </IconBtn>
        </Top>

        <Content>
          <ContentInner>{children}</ContentInner>
        </Content>
      </Main>

      <Toaster position="bottom-center" />
    </Shell>
  );
}
