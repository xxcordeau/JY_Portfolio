'use client';

import { useState, type KeyboardEvent } from 'react';
import styled from 'styled-components';
import { X, Plus } from 'lucide-react';

/* 관리자 화면의 태그 입력. 입력칸과 버튼은 PUUS 입력칸, 태그는 PUUS 배지 모양 */

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--k-space-2);
`;

const Label = styled.label`
  font-size: var(--k-text-sm);
  font-weight: 600;
  color: var(--k-text-sub);
`;

const InputRow = styled.div`
  display: flex;
  gap: var(--k-space-2);
`;

const Input = styled.input`
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 var(--k-space-3);
  font-family: inherit;
  font-size: var(--k-text-md);
  color: var(--k-text);
  background: var(--k-bg);
  border: 1px solid var(--k-line-strong);
  border-radius: var(--k-radius);
  transition: border-color 0.15s var(--k-ease);

  &:hover { border-color: var(--k-text-disabled); }
  &:focus { outline: none; border-color: var(--k-accent); }
  &::placeholder { color: var(--k-text-disabled); }
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  padding: 0 var(--k-space-3);
  border: 1px solid var(--k-line-strong);
  border-radius: var(--k-radius);
  background: var(--k-bg);
  color: var(--k-text);
  font-family: inherit;
  font-size: var(--k-text-sm);
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s var(--k-ease);

  &:hover { background: var(--k-bg-hover); }

  svg { width: 14px; height: 14px; }
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 24px;
  padding: 0 4px 0 8px;
  border-radius: var(--k-radius-sm);
  background: var(--k-bg-hover);
  color: var(--k-text-sub);
  font-size: var(--k-text-sm);
  font-weight: 500;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0;
    border: none;
    border-radius: 3px;
    background: none;
    color: var(--k-text-weak);
    cursor: pointer;

    &:hover { background: var(--k-line); color: var(--k-text); }
    svg { width: 12px; height: 12px; }
  }
`;

interface TagInputProps {
  label?: string;
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
}

export default function TagInput({ label, tags, onChange, placeholder = '태그 입력' }: TagInputProps) {
  const [value, setValue] = useState('');

  const addTag = () => {
    const trimmed = value.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed]);
      setValue('');
    }
  };

  const removeTag = (index: number) => {
    onChange(tags.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // 한글 입력 중 Enter는 글자 확정이라 태그로 넣지 않는다
    if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <Wrapper>
      {label && <Label>{label}</Label>}
      <InputRow>
        <Input
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label={label}
        />
        <AddButton type="button" onClick={addTag}>
          <Plus /> 추가
        </AddButton>
      </InputRow>
      {tags.length > 0 && (
        <TagList>
          {tags.map((tag, i) => (
            <Tag key={`${tag}-${i}`}>
              {tag}
              <button type="button" onClick={() => removeTag(i)} aria-label={`${tag} 지우기`}><X /></button>
            </Tag>
          ))}
        </TagList>
      )}
    </Wrapper>
  );
}
