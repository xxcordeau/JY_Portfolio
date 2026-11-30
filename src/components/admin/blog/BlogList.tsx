'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';
import { Plus, Pencil, Trash2, Search, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../../../lib/supabase';
import type { DbBlogPost } from '../../../lib/types/database';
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

const FilterBtn = styled.button<{ $active: boolean }>`
  height: 32px;
  padding: 0 14px;
  font-size: 13px;
  font-weight: ${p => p.$active ? '600' : '500'};
  border-radius: var(--k-radius);
  border: 1px solid ${p => p.$active ? 'var(--k-accent)' : 'var(--k-line-strong)'};
  background: ${p => p.$active ? 'var(--k-bg-hover)' : 'transparent'};
  color: ${p => p.$active ? 'var(--k-text)' : 'var(--k-text-weak)'};
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s var(--k-ease), border-color 0.15s var(--k-ease), color 0.15s var(--k-ease);

  &:hover { border-color: var(--k-accent); color: var(--k-text); }
`;

const Thumbnail = styled.img`
  width: 56px;
  height: 40px;
  border-radius: 6px;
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
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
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

export default function BlogList() {
  const router = useRouter();
  const [posts, setPosts] = useState<DbBlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .order('date', { ascending: false });
    setPosts((data as DbBlogPost[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchPosts(); }, []);

  const filtered = posts.filter(p => {
    const matchSearch = p.title_ko.toLowerCase().includes(search.toLowerCase()) ||
      p.title_en.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const { error } = await supabase.from('blog_posts').delete().eq('id', deleteTarget);
    if (error) {
      console.error('Delete failed:', error);
      toast.error(`삭제 실패: ${error.message}`);
      return;
    }
    toast.success('삭제되었습니다.');
    setDeleteTarget(null);
    fetchPosts();
  };

  const toggleStatus = async (post: DbBlogPost) => {
    const newStatus = post.status === 'published' ? 'draft' : 'published';
    const { error } = await supabase
      .from('blog_posts')
      .update({ status: newStatus })
      .eq('id', post.id);
    if (error) {
      console.error('Status update failed:', error);
      toast.error(`상태 변경 실패: ${error.message}`);
      return;
    }
    toast.success(newStatus === 'published' ? 'Published 처리되었습니다.' : 'Draft로 변경되었습니다.');
    fetchPosts();
  };

  return (
    <>
      <PageHeader>
        <HeaderLeft>
          <PageTitle>블로그 관리</PageTitle>
          <PageSubtitle>
            총 {posts.length}개 · Published {posts.filter(p => p.status === 'published').length}개
          </PageSubtitle>
        </HeaderLeft>
        <PrimaryButton onClick={() => router.push('/admin/blog/new')}>
          <Plus /> 새 글 작성
        </PrimaryButton>
      </PageHeader>

      <Card>
        <FilterBar style={{ borderColor: 'var(--k-line)' }}>
          <SearchInput style={{ flex: 1, maxWidth: 320 }}>
            <Search />
            <input
              placeholder="블로그 검색..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </SearchInput>
          <FilterBtn $active={statusFilter === 'all'} onClick={() => setStatusFilter('all')}>
            전체
          </FilterBtn>
          <FilterBtn $active={statusFilter === 'published'} onClick={() => setStatusFilter('published')}>
            Published
          </FilterBtn>
          <FilterBtn $active={statusFilter === 'draft'} onClick={() => setStatusFilter('draft')}>
            Draft
          </FilterBtn>
        </FilterBar>

        {loading ? (
          <EmptyState>불러오는 중...</EmptyState>
        ) : filtered.length === 0 ? (
          <EmptyState>
            {search || statusFilter !== 'all' ? '검색 결과가 없습니다' : '블로그 글이 없습니다'}
          </EmptyState>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <Table>
              <thead>
                <tr>
                  <th style={{ width: 70 }}></th>
                  <th>제목</th>
                  <th>카테고리</th>
                  <th>태그</th>
                  <th style={{ width: 90 }}>날짜</th>
                  <th style={{ width: 90 }}>상태</th>
                  <th style={{ width: 100, textAlign: 'right' }}>관리</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(post => (
                  <tr key={post.id}>
                    <td>
                      {post.thumbnail_url ? (
                        <Thumbnail src={post.thumbnail_url} alt="" />
                      ) : (
                        <Thumbnail as="div" style={{ background: 'var(--k-bg-hover)' }} />
                      )}
                    </td>
                    <td>
                      <TitleCell>
                        <strong>{post.title_ko}</strong>
                        <span>{post.excerpt_ko}</span>
                      </TitleCell>
                    </td>
                    <td>
                      <Badge>{post.category_ko}</Badge>
                    </td>
                    <td>
                      <TagList>
                        {post.tags.slice(0, 2).map(tag => (
                          <MiniTag key={tag}>{tag}</MiniTag>
                        ))}
                        {post.tags.length > 2 && (
                          <MiniTag>+{post.tags.length - 2}</MiniTag>
                        )}
                      </TagList>
                    </td>
                    <td style={{ fontSize: 13, color: 'var(--k-text-weak)' }}>{post.date}</td>
                    <td>
                      <Badge $variant={post.status === 'published' ? 'success' : 'warning'}>
                        {post.status === 'published' ? 'Published' : 'Draft'}
                      </Badge>
                    </td>
                    <td>
                      <ActionCell>
                        <GhostButton onClick={() => toggleStatus(post)}
                          title={post.status === 'published' ? 'Draft로 변경' : 'Publish'}>
                          {post.status === 'published' ? <EyeOff /> : <Eye />}
                        </GhostButton>
                        <GhostButton onClick={() => router.push(`/admin/blog/${post.id}`)}>
                          <Pencil />
                        </GhostButton>
                        <GhostButton onClick={() => setDeleteTarget(post.id)} style={{ color: 'var(--k-danger)' }}>
                          <Trash2 />
                        </GhostButton>
                      </ActionCell>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Card>

      {deleteTarget && (
        <DeleteConfirm onClick={() => setDeleteTarget(null)}>
          <DeleteDialog onClick={e => e.stopPropagation()}>
            <DialogTitle>블로그 글 삭제</DialogTitle>
            <DialogText>이 글을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.</DialogText>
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
