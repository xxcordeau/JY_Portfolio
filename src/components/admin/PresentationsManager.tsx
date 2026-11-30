'use client';

import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Plus, Trash2, Save, Upload, Eye, EyeOff, ExternalLink } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { uploadFile } from '../../lib/uploadFile';
import { compressPdf } from '../../lib/compressPdf';
import type { DbPresentation } from '../../lib/types/database';
import {
  PageHeader, PageTitle, PageSubtitle,
  Card, FormSection, SectionTitle, FormGroup, FormLabel,
  FormInput, FormTextarea, FormRow,
  PrimaryButton, SecondaryButton, DestructiveButton, GhostButton,
  Badge, EmptyState, Table, FileUploadArea,
  ToggleWrapper, ToggleSwitch, ToggleLabel
} from './AdminStyles';

const ActionCell = styled.div`
  display: flex;
  gap: 4px;
  justify-content: flex-end;
`;

const EditPanel = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9998;
  display: flex;
  justify-content: flex-end;
  background: var(--k-dim);
`;

const EditDrawer = styled.div`
  width: 560px;
  max-width: 95vw;
  background: var(--k-bg);
  border-left: 1px solid var(--k-line-strong);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`;

const DrawerHeader = styled.div`
  padding: 20px 24px;
  border-bottom: 1px solid var(--k-line);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DrawerTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: var(--k-text);
`;

const DrawerBody = styled.div`
  flex: 1;
  overflow-y: auto;
`;

const DrawerFooter = styled.div`
  padding: 16px 24px;
  border-top: 1px solid var(--k-line);
  display: flex;
  gap: 8px;
  justify-content: flex-end;
`;

const ThumbnailPreview = styled.img`
  width: 100%;
  max-width: 200px;
  border-radius: var(--k-radius);
  object-fit: cover;
  margin-top: 8px;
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

const DialogActions = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
`;

const emptyPresentation: Omit<DbPresentation, 'created_at'> = {
  id: crypto.randomUUID(),
  title_ko: '', title_en: '',
  description_ko: null, description_en: null,
  category_tag: null,
  file_url: '',
  thumbnail_url: null,
  date: new Date().toISOString().split('T')[0],
  is_public: true,
  sort_order: 0,
};

export default function PresentationsManager() {
  const [presentations, setPresentations] = useState<DbPresentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Omit<DbPresentation, 'created_at'> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');  // 압축 중 / 업로드 중 등
  const [saveError, setSaveError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);

  const fetchPresentations = async () => {
    setLoading(true);
    const { data } = await supabase.from('presentations').select('*').order('sort_order');
    setPresentations((data as DbPresentation[]) ?? []);
    setLoading(false);
  };

  // 메뉴에 보일지는 사이트 설정에서만 정한다. 여기 들어왔다고 켜지 않는다
  useEffect(() => {
    fetchPresentations();
  }, []);

  const openNew = () => {
    setEditing({ ...emptyPresentation, id: crypto.randomUUID(), sort_order: presentations.length });
    setIsNew(true);
    setPdfFile(null);
    setThumbFile(null);
  };

  const openEdit = (p: DbPresentation) => {
    // created_at 제외하고 편집 state에 올림
    const { created_at: _omit, ...rest } = p;
    setEditing(rest);
    setIsNew(false);
    setPdfFile(null);
    setThumbFile(null);
  };

  // 각 필드를 명시적으로 업데이트하는 헬퍼
  const update = (patch: Partial<Omit<DbPresentation, 'id' | 'created_at'>>) => {
    setEditing(prev => prev ? { ...prev, ...patch } : null);
  };

  const handleSave = async () => {
    if (!editing || !editing.title_ko) return;
    setSaving(true);
    setSaveError('');
    setSaveStatus('');
    try {
      let fileUrl = editing.file_url;
      if (pdfFile) {
        // 1) 압축
        setSaveStatus('🗜️ PDF 압축 중...');
        const compressed = await compressPdf(pdfFile);
        const originalMB = (pdfFile.size / 1024 / 1024).toFixed(1);
        const compressedMB = (compressed.size / 1024 / 1024).toFixed(1);
        console.log(`PDF 압축: ${originalMB}MB → ${compressedMB}MB`);

        // 2) 업로드
        setSaveStatus(`⬆️ 업로드 중... (${compressedMB}MB)`);
        fileUrl = await uploadFile('presentations', `${editing.id}.pdf`, compressed);
        setSaveStatus('');
      }

      if (isNew && !fileUrl) {
        setSaveError('PDF 파일을 업로드해주세요.');
        setSaving(false);
        return;
      }

      let thumbUrl = editing.thumbnail_url;
      if (thumbFile) {
        const ext = thumbFile.name.split('.').pop();
        thumbUrl = await uploadFile('presentations', `thumb-${editing.id}.${ext}`, thumbFile);
      }

      // id, created_at 제외하고 명시적으로 payload 구성
      const payload = {
        id: editing.id,
        title_ko: editing.title_ko,
        title_en: editing.title_en,
        description_ko: editing.description_ko,
        description_en: editing.description_en,
        category_tag: editing.category_tag,
        file_url: fileUrl,
        thumbnail_url: thumbUrl,
        date: editing.date,
        is_public: editing.is_public,
        sort_order: editing.sort_order,
      };

      if (isNew) {
        const { error } = await supabase.from('presentations').insert({ ...payload, created_at: new Date().toISOString() });
        if (error) throw error;
      } else {
        const { error } = await supabase.from('presentations').update(payload).eq('id', editing.id);
        if (error) throw error;
      }

      setEditing(null);
      fetchPresentations();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      setSaveError(`저장 실패: ${msg}`);
      console.error('Save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const toggleVisibility = async (p: DbPresentation) => {
    await supabase.from('presentations').update({ is_public: !p.is_public }).eq('id', p.id);
    fetchPresentations();
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await supabase.from('presentations').delete().eq('id', deleteTarget);
    setDeleteTarget(null);
    fetchPresentations();
  };

  return (
    <>
      <PageHeader>
        <div>
          <PageTitle>PT 자료 관리</PageTitle>
          <PageSubtitle>총 {presentations.length}개</PageSubtitle>
        </div>
        <PrimaryButton onClick={openNew}><Plus /> 새 PT 자료</PrimaryButton>
      </PageHeader>

      <Card>
        {loading ? (
          <EmptyState>불러오는 중...</EmptyState>
        ) : presentations.length === 0 ? (
          <EmptyState>PT 자료가 없습니다</EmptyState>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <Table>
              <thead>
                <tr>
                  <th>제목</th>
                  <th>카테고리</th>
                  <th>날짜</th>
                  <th>상태</th>
                  <th style={{ width: 120, textAlign: 'right' }}>관리</th>
                </tr>
              </thead>
              <tbody>
                {presentations.map(p => (
                  <tr key={p.id}>
                    <td style={{ fontWeight: 600 }}>{p.title_ko}</td>
                    <td><Badge>{p.category_tag || '-'}</Badge></td>
                    <td style={{ fontSize: 13, color: 'var(--k-text-weak)' }}>{p.date}</td>
                    <td>
                      <Badge $variant={p.is_public ? 'success' : 'warning'}>
                        {p.is_public ? '공개' : '비공개'}
                      </Badge>
                    </td>
                    <td>
                      <ActionCell>
                        <GhostButton onClick={() => toggleVisibility(p)}>
                          {p.is_public ? <EyeOff /> : <Eye />}
                        </GhostButton>
                        <GhostButton onClick={() => openEdit(p)}>
                          <ExternalLink />
                        </GhostButton>
                        <GhostButton onClick={() => setDeleteTarget(p.id)} style={{ color: 'var(--k-danger)' }}>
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

      {/* Edit Drawer */}
      {editing && (
        <EditPanel onClick={() => setEditing(null)}>
          <EditDrawer onClick={e => e.stopPropagation()}>
            <DrawerHeader>
              <DrawerTitle>{isNew ? '새 PT 자료' : '수정'}</DrawerTitle>
              <SecondaryButton onClick={() => setEditing(null)}>닫기</SecondaryButton>
            </DrawerHeader>
            <DrawerBody>
              <FormSection>
                <FormRow>
                  <FormGroup>
                    <FormLabel>제목 (KO)</FormLabel>
                    <FormInput value={editing.title_ko} onChange={e => update({ title_ko: e.target.value })} />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>제목 (EN)</FormLabel>
                    <FormInput value={editing.title_en} onChange={e => update({ title_en: e.target.value })} />
                  </FormGroup>
                </FormRow>
                <FormGroup>
                  <FormLabel>설명 (KO)</FormLabel>
                  <FormTextarea value={editing.description_ko ?? ''}
                    onChange={e => update({ description_ko: e.target.value || null })} style={{ minHeight: 60 }} />
                </FormGroup>
                <FormGroup>
                  <FormLabel>설명 (EN)</FormLabel>
                  <FormTextarea value={editing.description_en ?? ''}
                    onChange={e => update({ description_en: e.target.value || null })} style={{ minHeight: 60 }} />
                </FormGroup>
                <FormRow>
                  <FormGroup>
                    <FormLabel>카테고리 태그</FormLabel>
                    <FormInput value={editing.category_tag ?? ''}
                      onChange={e => update({ category_tag: e.target.value.trim() || null })} placeholder="Design, Tech..." />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>날짜</FormLabel>
                    <FormInput type="date" value={editing.date} onChange={e => update({ date: e.target.value })} />
                  </FormGroup>
                </FormRow>
                <FormRow>
                  <FormGroup>
                    <FormLabel>정렬 순서</FormLabel>
                    <FormInput type="number" value={editing.sort_order}
                      onChange={e => update({ sort_order: Number(e.target.value) })} />
                  </FormGroup>
                  <FormGroup>
                    <ToggleWrapper onClick={() => update({ is_public: !editing.is_public })}>
                      <ToggleSwitch $on={editing.is_public} />
                      <ToggleLabel>공개</ToggleLabel>
                    </ToggleWrapper>
                  </FormGroup>
                </FormRow>
              </FormSection>

              <FormSection>
                <SectionTitle>PDF 파일</SectionTitle>
                <FileUploadArea $hasFile={!!pdfFile || !!editing.file_url}>
                  <Upload />
                  <span>{pdfFile ? pdfFile.name : editing.file_url ? '파일 업로드됨 (변경하려면 클릭)' : 'PDF 파일 업로드'}</span>
                  <input type="file" accept=".pdf" onChange={e => setPdfFile(e.target.files?.[0] ?? null)} />
                </FileUploadArea>
              </FormSection>

              <FormSection>
                <SectionTitle>썸네일</SectionTitle>
                <FileUploadArea $hasFile={!!thumbFile || !!editing.thumbnail_url}>
                  <Upload />
                  <span>{thumbFile ? thumbFile.name : '썸네일 이미지 업로드'}</span>
                  <input type="file" accept="image/*" onChange={e => setThumbFile(e.target.files?.[0] ?? null)} />
                </FileUploadArea>
                {(thumbFile || editing.thumbnail_url) && (
                  <ThumbnailPreview
                    src={thumbFile ? URL.createObjectURL(thumbFile) : editing.thumbnail_url!}
                    alt="Thumbnail preview"
                  />
                )}
              </FormSection>
            </DrawerBody>
            <DrawerFooter>
              {saveError && (
                <span style={{ fontSize: 12, color: 'var(--k-danger)', flex: 1 }}>{saveError}</span>
              )}
              {saveStatus && !saveError && (
                <span style={{ fontSize: 12, color: 'var(--k-text-weak)', flex: 1 }}>{saveStatus}</span>
              )}
              <SecondaryButton onClick={() => setEditing(null)}>취소</SecondaryButton>
              <PrimaryButton onClick={handleSave} disabled={saving || !editing.title_ko}>
                <Save /> {saving ? (saveStatus ? '처리 중...' : '저장 중...') : '저장'}
              </PrimaryButton>
            </DrawerFooter>
          </EditDrawer>
        </EditPanel>
      )}

      {deleteTarget && (
        <DeleteConfirm onClick={() => setDeleteTarget(null)}>
          <DeleteDialog onClick={e => e.stopPropagation()}>
            <DialogTitle>PT 자료 삭제</DialogTitle>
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
