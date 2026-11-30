'use client';

import styled from 'styled-components';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { adminMenu } from './AdminDashboard';
import { PageHeader, PageTitle, PageSubtitle } from './AdminStyles';

/* 관리자 첫 화면. PUUS 목록처럼 가는 선으로 나눈 줄 하나에 메뉴 하나 */

const Section = styled.section`
  & + & { margin-top: var(--k-space-8); }
`;

const SectionLabel = styled.h2`
  margin-bottom: var(--k-space-2);
  font-size: var(--k-text-sm);
  font-weight: 600;
  color: var(--k-text-weak);
`;

const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--k-line);
`;

const Row = styled(Link)`
  display: flex;
  align-items: center;
  gap: var(--k-space-4);
  min-height: 64px;
  padding: 0 var(--k-space-2);
  border-bottom: 1px solid var(--k-line);
  color: var(--k-text);
  text-decoration: none;
  transition: background 0.15s var(--k-ease);

  &:hover { background: var(--k-bg-sub); }

  > svg:first-child {
    flex: none;
    width: 20px;
    height: 20px;
    color: var(--k-text-sub);
  }
  > svg:last-child {
    flex: none;
    width: 16px;
    height: 16px;
    margin-left: auto;
    color: var(--k-text-disabled);
  }
`;

const Text = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;

  b { font-size: var(--k-text-md); font-weight: 600; }
  span { font-size: var(--k-text-sm); color: var(--k-text-weak); }
`;

export default function AdminHome() {
  const group = (label: string, section: 'content' | 'system') => (
    <Section>
      <SectionLabel>{label}</SectionLabel>
      <List>
        {adminMenu.filter(m => m.section === section).map(item => (
          <li key={item.id}>
            <Row href={item.path}>
              <item.icon />
              <Text>
                <b>{item.label}</b>
                <span>{item.desc}</span>
              </Text>
              <ChevronRight />
            </Row>
          </li>
        ))}
      </List>
    </Section>
  );

  return (
    <>
      <PageHeader>
        <div>
          <PageTitle>대시보드</PageTitle>
          <PageSubtitle>고칠 곳을 고르세요</PageSubtitle>
        </div>
      </PageHeader>
      {group('콘텐츠', 'content')}
      {group('시스템', 'system')}
    </>
  );
}
