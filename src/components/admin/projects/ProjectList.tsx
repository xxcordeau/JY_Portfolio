'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { Plus, Pencil, Trash2, Search, Star, GripVertical } from 'lucide-react';
import { supabase } from '../../../lib/supabase';
import type { DbProject } from '../../../lib/types/database';
import {
  PageHeader, PageTitle, PageSubtitle,
  Card, PrimaryButton, DestructiveButton, GhostButton,
  Table, Badge, EmptyState, SearchInput
} from '../AdminStyles';

const HeaderLeft = styled.div``;

const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
`;

const Thumbnail = styled.img`
  width: 48px;
  height: 48px;
  border-radius: var(--k-radius);
  object-fit: cover;
  background: var(--k-bg-hover);
`;

const TitleCell = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  strong {
    font-size: 14px;
    font-weight: 600;
    color: var(--k-text);
  }

  span {
    font-size: 12px;
    color: var(--k-text-weak);
  }
`;

const TagList = styled.div`
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
`;

const MiniTag = styled.span`
  padding: 2px 8px;
  font-size: 11px;
  font-weight: 500;
  background: var(--k-bg-sub);
  color: var(--k-text-weak);
  border-radius: 4px;
`;

const ActionCell = styled.div`
  display: flex;
  gap: 4px;
  justify-content: flex-end;
`;

const GroupHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--k-line);
  background: var(--k-bg-sub);
`;

const TypeBadge = styled.span<{ $type: 'freelance' | 'personal' }>`
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: var(--k-radius-sm);
  font-size: 11px;
  font-weight: 700;
  ${p => p.$type === 'freelance'
    ? 'background: var(--k-bg-hover); color: var(--k-text);'
    : 'background: var(--k-bg-hover); color: var(--k-text);'
  }
`;

const GroupCount = styled.span`
  font-size: 12px;
  color: var(--k-text-weak);
`;

const FeaturedStar = styled.span<{ $featured: boolean }>`
  color: ${p => p.$featured ? 'var(--k-text)' : 'var(--k-text-disabled)'};
  svg { width: 14px; height: 14px; }
`;

const DeleteConfirm = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--k-dim);
`;

const DeleteDialog = styled.div`
  background: var(--k-bg);
  border-radius: var(--k-radius-lg);
  box-shadow: var(--k-shadow-pop);
  padding: 32px;
  max-width: 400px;
  width: 90%;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const DialogTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: var(--k-text);
`;

const DialogText = styled.p`
  font-size: 14px;
  color: var(--k-text-weak);
`;

const DialogActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 8px;
`;

export default function ProjectList() {
  const router = useRouter();
  const [projects, setProjects] = useState<DbProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true });
    setProjects((data as DbProject[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchProjects(); }, []);

  const filtered = projects.filter(p =>
    p.title_ko.toLowerCase().includes(search.toLowerCase()) ||
    p.title_en.toLowerCase().includes(search.toLowerCase())
  );

  const freelance = filtered.filter(p => (p.project_type ?? 'personal') === 'freelance');
  const personal  = filtered.filter(p => (p.project_type ?? 'personal') !== 'freelance');

  const renderRows = (list: DbProject[]) => (
    <Table>
      <thead>
        <tr>
          <th style={{ width: 40 }}></th>
          <th style={{ width: 60 }}></th>
          <th>프로젝트</th>
          <th>태그</th>
          <th style={{ width: 60 }}>연도</th>
          <th style={{ width: 80 }}>상태</th>
          <th style={{ width: 100, textAlign: 'right' }}>관리</th>
        </tr>
      </thead>
      <tbody>
        {list.map(project => (
          <tr key={project.id}>
            <td>
              <GripVertical size={14} style={{ color: 'var(--k-text-weak)', opacity: 0.4 }} />
            </td>
            <td>
              {project.cover_image_url ? (
                <Thumbnail src={project.cover_image_url} alt="" />
              ) : (
                <Thumbnail as="div" style={{ background: 'var(--k-bg-hover)' }} />
              )}
            </td>
            <td>
              <TitleCell>
                <strong>{project.title_ko}</strong>
                <span>{project.role_ko}</span>
              </TitleCell>
            </td>
            <td>
              <TagList>
                {project.tags.slice(0, 3).map(tag => (
                  <MiniTag key={tag}>{tag}</MiniTag>
                ))}
                {project.tags.length > 3 && (
                  <MiniTag>+{project.tags.length - 3}</MiniTag>
                )}
              </TagList>
            </td>
            <td>{project.year}</td>
            <td>
              <FeaturedStar $featured={project.is_featured}>
                <Star fill={project.is_featured ? 'currentColor' : 'none'} />
              </FeaturedStar>
              {project.is_featured && (
                <Badge $variant="success" style={{ marginLeft: 6 }}>Featured</Badge>
              )}
            </td>
            <td>
              <ActionCell>
                <GhostButton onClick={() => router.push(`/admin/projects/${project.id}`)}>
                  <Pencil />
                </GhostButton>
                <GhostButton onClick={() => setDeleteTarget(project.id)} style={{ color: 'var(--k-danger)' }}>
                  <Trash2 />
                </GhostButton>
              </ActionCell>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await supabase.from('projects').delete().eq('id', deleteTarget);
    setDeleteTarget(null);
    fetchProjects();
  };

  return (
    <>
      <PageHeader>
        <HeaderLeft>
          <PageTitle>프로젝트 관리</PageTitle>
          <PageSubtitle>총 {projects.length}개의 프로젝트</PageSubtitle>
        </HeaderLeft>
        <PrimaryButton onClick={() => router.push('/admin/projects/new')}>
          <Plus /> 새 프로젝트
        </PrimaryButton>
      </PageHeader>

      <Card>
        <FilterBar style={{ borderColor: 'var(--k-line)' }}>
          <SearchInput style={{ flex: 1, maxWidth: 320 }}>
            <Search />
            <input
              placeholder="프로젝트 검색..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </SearchInput>
        </FilterBar>

        {loading ? (
          <EmptyState>불러오는 중...</EmptyState>
        ) : filtered.length === 0 ? (
          <EmptyState>
            {search ? '검색 결과가 없습니다' : '프로젝트가 없습니다'}
          </EmptyState>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            {freelance.length > 0 && (
              <>
                <GroupHeader>
                  <TypeBadge $type="freelance">CLIENT WORK</TypeBadge>
                  <GroupCount>외주 프로젝트 · {freelance.length}개</GroupCount>
                </GroupHeader>
                {renderRows(freelance)}
              </>
            )}
            {personal.length > 0 && (
              <>
                <GroupHeader>
                  <TypeBadge $type="personal">PERSONAL</TypeBadge>
                  <GroupCount>개인 프로젝트 · {personal.length}개</GroupCount>
                </GroupHeader>
                {renderRows(personal)}
              </>
            )}
          </div>
        )}
      </Card>

      {deleteTarget && (
        <DeleteConfirm onClick={() => setDeleteTarget(null)}>
          <DeleteDialog onClick={e => e.stopPropagation()}>
            <DialogTitle>프로젝트 삭제</DialogTitle>
            <DialogText>이 프로젝트를 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.</DialogText>
            <DialogActions>
              <DestructiveButton onClick={handleDelete}>삭제</DestructiveButton>
              <PrimaryButton onClick={() => setDeleteTarget(null)}>취소</PrimaryButton>
            </DialogActions>
          </DeleteDialog>
        </DeleteConfirm>
      )}
    </>
  );
}
