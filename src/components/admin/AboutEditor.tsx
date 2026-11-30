'use client';

import { useState, useEffect, useCallback } from 'react';
import styled from 'styled-components';
import { Plus, Trash2, Save, Upload } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { uploadFile, deleteFile } from '../../lib/uploadFile';
import type { DbSkill, DbEducation, DbExperience } from '../../lib/types/database';
import {
  PageHeader, PageTitle, PageSubtitle,
  Card, FormSection, SectionTitle, FormGroup, FormLabel,
  FormInput, FormTextarea, FormRow, FormSelect,
  PrimaryButton, SecondaryButton, GhostButton,
  TabRow, Tab, EmptyState
} from './AdminStyles';

const ItemCard = styled.div`
  padding: 16px;
  border: 1px solid var(--k-line);
  border-radius: var(--k-radius);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CategorySection = styled.div`
  padding: 16px;
  border: 1px solid var(--k-line);
  border-radius: var(--k-radius);
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const CategoryLabel = styled.div`
  font-size: 12px;
  font-weight: 600;
  color: var(--k-text-weak);
  letter-spacing: 1px;
`;

const BadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  min-height: 32px;
`;

const Badge = styled.span<{ $cat: string }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px 4px 12px;
  border-radius: var(--k-radius-sm);
  font-size: 13px;
  font-weight: 500;
  background: var(--k-bg-hover);
  color: var(--k-text-sub);
`;

const BadgeRemove = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  font-size: 14px;
  line-height: 1;
  opacity: 0.6;
  color: inherit;
  &:hover { opacity: 1; }
`;

const AddSkillRow = styled.div`
  display: flex;
  gap: 8px;
`;

type ActiveTab = 'skills' | 'education' | 'experience' | 'photo';

const PhotoPreviewBox = styled.div`
  width: 200px;
  height: 260px;
  border-radius: var(--k-radius-lg);
  overflow: hidden;
  background: var(--k-bg-hover);
  margin-bottom: 20px;
  img { width: 100%; height: 100%; object-fit: cover; object-position: top; }
`;
const UploadLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: var(--k-radius);
  background: var(--k-accent);
  color: var(--k-on-accent);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  &:hover { opacity: 0.85; }
  input { display: none; }
`;
const PhotoMsg = styled.div<{ $ok: boolean }>`
  font-size: 13px;
  color: ${p => p.$ok ? 'var(--k-text)' : 'var(--k-danger)'};
  margin-top: 10px;
`;

export default function AboutEditor() {
  const [tab, setTab] = useState<ActiveTab>('skills');
  const [skills, setSkills] = useState<DbSkill[]>([]);
  const [education, setEducation] = useState<DbEducation[]>([]);
  const [experiences, setExperiences] = useState<DbExperience[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoMsg, setPhotoMsg] = useState('');

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const [s, e, x, ps] = await Promise.all([
      supabase.from('skills').select('*').order('sort_order'),
      supabase.from('education').select('*').order('sort_order'),
      supabase.from('experiences').select('*').order('sort_order'),
      supabase.from('site_settings').select('value').eq('key', 'profile_photo_url').maybeSingle(),
    ]);
    setSkills((s.data as DbSkill[]) ?? []);
    setEducation((e.data as DbEducation[]) ?? []);
    setExperiences((x.data as DbExperience[]) ?? []);
    setPhotoUrl(ps.data?.value ?? null);
    setLoading(false);
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  // === Skills ===
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<DbSkill['category']>('frontend');

  const addSkill = () => {
    const name = newSkillName.trim();
    if (!name) return;
    setSkills(prev => [...prev, {
      id: crypto.randomUUID(),
      name,
      category: newSkillCat,
      sort_order: prev.length,
    }]);
    setNewSkillName('');
  };

  const removeSkill = (id: string) => {
    setSkills(prev => prev.filter(s => s.id !== id));
  };

  const CATEGORIES: DbSkill['category'][] = ['frontend', 'backend', 'design', 'other'];
  const CATEGORY_LABELS: Record<DbSkill['category'], string> = {
    frontend: 'Frontend',
    backend: 'Backend',
    design: 'Design',
    other: 'Other',
  };

  const groupedSkills = CATEGORIES.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {} as Record<DbSkill['category'], DbSkill[]>);

  // === Education ===
  const addEducation = () => {
    setEducation(prev => [...prev, {
      id: crypto.randomUUID(),
      school_ko: '', school_en: '',
      degree_ko: '', degree_en: '',
      major_ko: '', major_en: '',
      period: '',
      description_ko: null, description_en: null,
      sort_order: prev.length,
    }]);
  };

  const updateEdu = (index: number, field: keyof DbEducation, value: string | null) => {
    setEducation(prev => prev.map((e, i) => i === index ? { ...e, [field]: value } : e));
  };

  const removeEdu = (index: number) => {
    setEducation(prev => prev.filter((_, i) => i !== index));
  };

  // === Experiences ===
  const addExperience = () => {
    setExperiences(prev => [...prev, {
      id: crypto.randomUUID(),
      company_ko: '', company_en: '',
      position_ko: '', position_en: '',
      period: '',
      description_ko: null, description_en: null,
      achievements_ko: [], achievements_en: [],
      sort_order: prev.length,
    }]);
  };

  const updateExp = (index: number, field: keyof DbExperience, value: unknown) => {
    setExperiences(prev => prev.map((e, i) => i === index ? { ...e, [field]: value } : e));
  };

  const removeExp = (index: number) => {
    setExperiences(prev => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await Promise.all([
        supabase.from('skills').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('education').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
        supabase.from('experiences').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
      ]);
      await Promise.all([
        skills.length > 0 && supabase.from('skills').insert(skills),
        education.length > 0 && supabase.from('education').insert(education),
        experiences.length > 0 && supabase.from('experiences').insert(experiences),
      ]);
    } catch (err) {
      console.error('Save failed:', err);
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoUploading(true);
    setPhotoMsg('');
    try {
      const ext = file.name.split('.').pop();
      const url = await uploadFile('about', `profile.${ext}`, file);
      await supabase.from('site_settings').upsert({ key: 'profile_photo_url', value: url }, { onConflict: 'key' });
      setPhotoUrl(url);
      setPhotoMsg('✓ 사진이 업로드되었어요');
    } catch (err) {
      setPhotoMsg('업로드 실패: ' + (err as Error).message);
    } finally {
      setPhotoUploading(false);
    }
  };

  const handlePhotoDelete = async () => {
    if (!confirm('프로필 사진을 삭제할까요?')) return;
    setPhotoUploading(true);
    try {
      // Extract path from URL and delete from storage (best-effort)
      try { await deleteFile('about', 'profile.png'); } catch {}
      try { await deleteFile('about', 'profile.jpg'); } catch {}
      try { await deleteFile('about', 'profile.jpeg'); } catch {}
      await supabase.from('site_settings').delete().eq('key', 'profile_photo_url');
      setPhotoUrl(null);
      setPhotoMsg('삭제되었어요');
    } catch (err) {
      setPhotoMsg('삭제 실패: ' + (err as Error).message);
    } finally {
      setPhotoUploading(false);
    }
  };

  if (loading) {
    return <EmptyState>불러오는 중...</EmptyState>;
  }

  return (
    <>
      <PageHeader>
        <div>
          <PageTitle>About 관리</PageTitle>
          <PageSubtitle>스킬, 학력, 경력 정보를 관리합니다</PageSubtitle>
        </div>
        <PrimaryButton onClick={handleSave} disabled={saving}>
          <Save /> {saving ? '저장 중...' : '전체 저장'}
        </PrimaryButton>
      </PageHeader>

      <Card>
        <TabRow>
          <Tab $active={tab === 'skills'} onClick={() => setTab('skills')}>
            스킬 ({skills.length})
          </Tab>
          <Tab $active={tab === 'education'} onClick={() => setTab('education')}>
            학력 ({education.length})
          </Tab>
          <Tab $active={tab === 'experience'} onClick={() => setTab('experience')}>
            경력 ({experiences.length})
          </Tab>
          <Tab $active={tab === 'photo'} onClick={() => setTab('photo')}>
            사진
          </Tab>
        </TabRow>

        {/* === Skills Tab === */}
        {tab === 'skills' && (
          <FormSection>
            <SectionTitle>기술 스택 뱃지</SectionTitle>

            {/* 뱃지 추가 */}
            <AddSkillRow>
              <FormInput
                value={newSkillName}
                onChange={e => setNewSkillName(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && addSkill()}
                placeholder="기술명 입력 (예: React)"
                style={{ flex: 1 }}
              />
              <FormSelect
                value={newSkillCat}
                onChange={e => setNewSkillCat(e.target.value as DbSkill['category'])}
                style={{ width: 130 }}
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="design">Design</option>
                <option value="other">Other</option>
              </FormSelect>
              <SecondaryButton onClick={addSkill}>
                <Plus /> 추가
              </SecondaryButton>
            </AddSkillRow>

            {/* 카테고리별 뱃지 목록 */}
            {CATEGORIES.map(cat => (
              <CategorySection key={cat}>
                <CategoryLabel>{CATEGORY_LABELS[cat]}</CategoryLabel>
                <BadgeRow>
                  {groupedSkills[cat].length === 0
                    ? <span style={{ fontSize: 13, color: 'var(--k-text-weak)' }}>뱃지 없음</span>
                    : groupedSkills[cat].map(skill => (
                        <Badge key={skill.id} $cat={skill.category}>
                          {skill.name}
                          <BadgeRemove onClick={() => removeSkill(skill.id)} title="삭제">×</BadgeRemove>
                        </Badge>
                      ))
                  }
                </BadgeRow>
              </CategorySection>
            ))}
          </FormSection>
        )}

        {/* === Education Tab === */}
        {tab === 'education' && (
          <FormSection>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SectionTitle>학력 목록</SectionTitle>
              <SecondaryButton onClick={addEducation}><Plus /> 추가</SecondaryButton>
            </div>
            {education.map((edu, i) => (
              <ItemCard key={edu.id}>
                <FormRow>
                  <FormGroup>
                    <FormLabel>학교 (KO)</FormLabel>
                    <FormInput value={edu.school_ko}
                      onChange={e => updateEdu(i, 'school_ko', e.target.value)} />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>학교 (EN)</FormLabel>
                    <FormInput value={edu.school_en}
                      onChange={e => updateEdu(i, 'school_en', e.target.value)} />
                  </FormGroup>
                </FormRow>
                <FormRow>
                  <FormGroup>
                    <FormLabel>학위 (KO)</FormLabel>
                    <FormInput value={edu.degree_ko}
                      onChange={e => updateEdu(i, 'degree_ko', e.target.value)} />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>학위 (EN)</FormLabel>
                    <FormInput value={edu.degree_en}
                      onChange={e => updateEdu(i, 'degree_en', e.target.value)} />
                  </FormGroup>
                </FormRow>
                <FormRow>
                  <FormGroup>
                    <FormLabel>전공 (KO)</FormLabel>
                    <FormInput value={edu.major_ko}
                      onChange={e => updateEdu(i, 'major_ko', e.target.value)} />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>전공 (EN)</FormLabel>
                    <FormInput value={edu.major_en}
                      onChange={e => updateEdu(i, 'major_en', e.target.value)} />
                  </FormGroup>
                </FormRow>
                <FormRow>
                  <FormGroup>
                    <FormLabel>기간</FormLabel>
                    <FormInput value={edu.period}
                      onChange={e => updateEdu(i, 'period', e.target.value)} placeholder="2020.03 - 2024.02" />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>정렬 순서</FormLabel>
                    <FormInput type="number" value={edu.sort_order}
                      onChange={e => updateEdu(i, 'sort_order', Number(e.target.value) as any)} />
                  </FormGroup>
                </FormRow>
                <GhostButton onClick={() => removeEdu(i)} style={{ color: 'var(--k-danger)', alignSelf: 'flex-end' }}>
                  <Trash2 />
                </GhostButton>
              </ItemCard>
            ))}
            {education.length === 0 && <EmptyState>학력 정보가 없습니다</EmptyState>}
          </FormSection>
        )}

        {/* === Experience Tab === */}
        {tab === 'experience' && (
          <FormSection>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <SectionTitle>경력 목록</SectionTitle>
              <SecondaryButton onClick={addExperience}><Plus /> 추가</SecondaryButton>
            </div>
            {experiences.map((exp, i) => (
              <ItemCard key={exp.id}>
                <FormRow>
                  <FormGroup>
                    <FormLabel>회사 (KO)</FormLabel>
                    <FormInput value={exp.company_ko}
                      onChange={e => updateExp(i, 'company_ko', e.target.value)} />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>회사 (EN)</FormLabel>
                    <FormInput value={exp.company_en}
                      onChange={e => updateExp(i, 'company_en', e.target.value)} />
                  </FormGroup>
                </FormRow>
                <FormRow>
                  <FormGroup>
                    <FormLabel>직위 (KO)</FormLabel>
                    <FormInput value={exp.position_ko}
                      onChange={e => updateExp(i, 'position_ko', e.target.value)} />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>직위 (EN)</FormLabel>
                    <FormInput value={exp.position_en}
                      onChange={e => updateExp(i, 'position_en', e.target.value)} />
                  </FormGroup>
                </FormRow>
                <FormRow>
                  <FormGroup>
                    <FormLabel>기간</FormLabel>
                    <FormInput value={exp.period}
                      onChange={e => updateExp(i, 'period', e.target.value)} placeholder="2023.01 - 현재" />
                  </FormGroup>
                  <FormGroup>
                    <FormLabel>정렬 순서</FormLabel>
                    <FormInput type="number" value={exp.sort_order}
                      onChange={e => updateExp(i, 'sort_order', Number(e.target.value) as any)} />
                  </FormGroup>
                </FormRow>
                <FormGroup>
                  <FormLabel>설명 (KO)</FormLabel>
                  <FormTextarea value={exp.description_ko ?? ''}
                    onChange={e => updateExp(i, 'description_ko', e.target.value || null)}
                    style={{ minHeight: 60 }} />
                </FormGroup>
                <FormGroup>
                  <FormLabel>설명 (EN)</FormLabel>
                  <FormTextarea value={exp.description_en ?? ''}
                    onChange={e => updateExp(i, 'description_en', e.target.value || null)}
                    style={{ minHeight: 60 }} />
                </FormGroup>
                <GhostButton onClick={() => removeExp(i)} style={{ color: 'var(--k-danger)', alignSelf: 'flex-end' }}>
                  <Trash2 />
                </GhostButton>
              </ItemCard>
            ))}
            {experiences.length === 0 && <EmptyState>경력 정보가 없습니다</EmptyState>}
          </FormSection>
        )}

        {tab === 'photo' && (
          <FormSection>
            <SectionTitle>프로필 사진</SectionTitle>
            {photoUrl ? (
              <PhotoPreviewBox>
                <img
                  src={photoUrl}
                  alt="프로필 사진"
                  onError={e => { (e.target as HTMLImageElement).style.opacity = '0.3'; }}
                />
              </PhotoPreviewBox>
            ) : (
              <div style={{ marginBottom: 20, color: 'var(--k-text-weak)', fontSize: 14 }}>
                등록된 사진이 없어요 — 기본 사진(profile.png)이 사용됩니다.
              </div>
            )}
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <UploadLabel>
                <Upload size={16} />
                {photoUploading ? '업로드 중...' : '사진 업로드'}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} disabled={photoUploading} />
              </UploadLabel>
              {photoUrl && (
                <>
                  <GhostButton
                    onClick={async () => {
                      if (!confirm('저장된 URL을 초기화해서 기본 사진으로 되돌릴까요?')) return;
                      await supabase.from('site_settings').delete().eq('key', 'profile_photo_url');
                      setPhotoUrl(null);
                      setPhotoMsg('✓ 기본 사진으로 되돌렸어요');
                    }}
                    disabled={photoUploading}
                  >
                    기본으로 되돌리기
                  </GhostButton>
                  <GhostButton onClick={handlePhotoDelete} disabled={photoUploading}>
                    <Trash2 size={14} /> 사진 삭제
                  </GhostButton>
                </>
              )}
            </div>
            {photoMsg && <PhotoMsg $ok={photoMsg.startsWith('✓')}>{photoMsg}</PhotoMsg>}
            <div style={{ marginTop: 16, fontSize: 13, color: 'var(--k-text-weak)' }}>
              * 업로드한 사진은 포트폴리오 소개 섹션에 자동으로 반영됩니다.<br />
              * URL이 깨져서 사진이 안 보이면 "기본으로 되돌리기"를 눌러주세요.
            </div>
          </FormSection>
        )}
      </Card>
    </>
  );
}
