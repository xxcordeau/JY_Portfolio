'use client';

import { useState, useRef, useEffect, Children, isValidElement } from 'react';
import type { ReactNode } from 'react';
import styled, { keyframes } from 'styled-components';

/* 관리자 화면 공통 부품. 사이트 본문과 같은 PUUS 토큰을 쓴다.
   회색 단계와 검정 하나로 만들고, 다크 모드는 토큰 값만 바뀌어서 여기서는 분기하지 않는다. */

export const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: var(--k-space-4);
  margin-bottom: var(--k-space-6);
`;

export const PageTitle = styled.h1`
  font-size: var(--k-text-2xl);
  font-weight: 700;
  line-height: 1.3;
  color: var(--k-text);
`;

export const PageSubtitle = styled.p`
  margin-top: var(--k-space-1);
  font-size: var(--k-text-sm);
  color: var(--k-text-weak);
`;

// --- Cards ---

export const Card = styled.div`
  background: var(--k-bg);
  border: 1px solid var(--k-line);
  border-radius: var(--k-radius-lg);
  overflow: hidden;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--k-space-3);
  padding: var(--k-space-4) var(--k-space-5);
  border-bottom: 1px solid var(--k-line);
`;

export const CardBody = styled.div`
  padding: var(--k-space-5);
`;

// --- Buttons ---

const buttonBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 var(--k-space-4);
  border: 1px solid transparent;
  border-radius: var(--k-radius);
  font-family: inherit;
  font-size: var(--k-text-md);
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s var(--k-ease), border-color 0.15s var(--k-ease), color 0.15s var(--k-ease);

  &:active:not(:disabled) { transform: scale(0.97); }
  &:disabled {
    background: var(--k-bg-hover);
    border-color: transparent;
    color: var(--k-text-disabled);
    cursor: not-allowed;
  }

  svg { width: 16px; height: 16px; }
`;

export const PrimaryButton = styled.button`
  ${buttonBase}
  background: var(--k-accent);
  color: var(--k-on-accent);

  &:hover:not(:disabled) { background: var(--k-accent-hover); }
`;

export const SecondaryButton = styled.button`
  ${buttonBase}
  background: var(--k-bg);
  border-color: var(--k-line-strong);
  color: var(--k-text);

  &:hover:not(:disabled) { background: var(--k-bg-hover); }
`;

export const DestructiveButton = styled.button`
  ${buttonBase}
  background: var(--k-bg);
  border-color: var(--k-line-strong);
  color: var(--k-danger);

  &:hover:not(:disabled) { background: var(--k-danger-bg); }
`;

export const GhostButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--k-control-sm);
  height: var(--k-control-sm);
  background: none;
  border: none;
  border-radius: var(--k-radius);
  color: var(--k-text-weak);
  cursor: pointer;
  transition: background 0.15s var(--k-ease), color 0.15s var(--k-ease);

  &:hover {
    background: var(--k-bg-hover);
    color: var(--k-text);
  }

  svg { width: 16px; height: 16px; }
`;

// --- Form Elements ---

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--k-space-2);
`;

export const FormLabel = styled.label`
  font-size: var(--k-text-sm);
  font-weight: 600;
  color: var(--k-text-sub);
`;

const fieldBase = `
  width: 100%;
  font-family: inherit;
  font-size: var(--k-text-md);
  color: var(--k-text);
  background: var(--k-bg);
  border: 1px solid var(--k-line-strong);
  border-radius: var(--k-radius);
  transition: border-color 0.15s var(--k-ease);

  &:hover { border-color: var(--k-text-disabled); }
  &:focus { outline: none; border-color: var(--k-accent); }
  &:disabled { background: var(--k-bg-sub); color: var(--k-text-weak); }
  &::placeholder { color: var(--k-text-disabled); }
`;

export const FormInput = styled.input`
  ${fieldBase}
  height: var(--k-control-md);
  padding: 0 var(--k-space-3);
`;

export const FormTextarea = styled.textarea`
  ${fieldBase}
  min-height: 100px;
  padding: 10px var(--k-space-3);
  line-height: 1.6;
  resize: vertical;
`;

/* ── 직접 만든 선택 상자 (기본 <select> 대신) ── */

const dropIn = keyframes`
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: none; }
`;

const SelectWrap = styled.div`
  position: relative;
`;

const SelectTrigger = styled.button<{ $open: boolean }>`
  ${fieldBase}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--k-space-2);
  height: var(--k-control-md);
  padding: 0 var(--k-space-3);
  text-align: left;
  cursor: pointer;
  border-color: ${p => (p.$open ? 'var(--k-text-disabled)' : 'var(--k-line-strong)')};

  span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: var(--k-text-weak);
    transition: transform 0.15s var(--k-ease);
    transform: rotate(${p => (p.$open ? '180deg' : '0deg')});
  }
`;

const SelectMenu = styled.div`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  z-index: 500;
  max-height: 320px;
  overflow-y: auto;
  padding: var(--k-space-1);
  background: var(--k-bg-pop);
  border-radius: var(--k-radius);
  box-shadow: var(--k-shadow-pop);
  animation: ${dropIn} 0.12s var(--k-ease);
`;

const SelectItem = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--k-space-3);
  padding: var(--k-space-2) var(--k-space-3);
  border-radius: var(--k-radius-sm);
  font-size: var(--k-text-md);
  font-weight: ${p => (p.$active ? 600 : 400)};
  color: var(--k-text);
  cursor: pointer;

  &:hover { background: var(--k-bg-hover); }

  svg {
    flex-shrink: 0;
    width: 14px;
    height: 14px;
  }
`;

interface FormSelectProps {
  value?: string;
  onChange?: (e: { target: { value: string } }) => void;
  children: ReactNode;
  style?: React.CSSProperties;
}

export function FormSelect({ value, onChange, children, style }: FormSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const options: { value: string; label: string }[] = [];
  Children.forEach(children, child => {
    if (isValidElement(child) && child.type === 'option') {
      const props = child.props as { value?: string; children?: string };
      options.push({
        value: props.value ?? String(props.children ?? ''),
        label: String(props.children ?? ''),
      });
    }
  });

  const selectedLabel = options.find(o => o.value === value)?.label ?? options[0]?.label ?? '';

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <SelectWrap ref={ref} style={style}>
      <SelectTrigger $open={open} type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}>
        <span>{selectedLabel}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </SelectTrigger>
      {open && (
        <SelectMenu role="listbox">
          {options.map(opt => (
            <SelectItem
              key={opt.value}
              role="option"
              aria-selected={opt.value === value}
              $active={opt.value === value}
              onClick={() => {
                onChange?.({ target: { value: opt.value } });
                setOpen(false);
              }}
            >
              <span>{opt.label}</span>
              {opt.value === value && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              )}
            </SelectItem>
          ))}
        </SelectMenu>
      )}
    </SelectWrap>
  );
}

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--k-space-4);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const FormSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--k-space-4);
  padding: var(--k-space-5);
  border-bottom: 1px solid var(--k-line);

  &:last-child { border-bottom: none; }
`;

export const SectionTitle = styled.h3`
  font-size: var(--k-text-lg);
  font-weight: 700;
  color: var(--k-text);
`;

// --- Tabs (PUUS 탭: 글자만, 고른 탭 아래 검은 줄) ---

export const TabRow = styled.div`
  display: flex;
  gap: var(--k-space-6);
  border-bottom: 1px solid var(--k-line);
  overflow-x: auto;
  scrollbar-width: none;

  /* 카드 안에서는 카드 본문과 같은 여백을 둬서 탭이 테두리에 붙지 않게 */
  ${Card} > & {
    padding: 0 var(--k-space-5);
  }
`;

export const Tab = styled.button<{ $active: boolean }>`
  position: relative;
  flex: none;
  height: 44px;
  padding: 0;
  background: none;
  border: none;
  font-family: inherit;
  font-size: var(--k-text-md);
  font-weight: ${p => (p.$active ? 700 : 500)};
  color: ${p => (p.$active ? 'var(--k-text)' : 'var(--k-text-weak)')};
  white-space: nowrap;
  cursor: pointer;

  &:hover { color: var(--k-text); }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: ${p => (p.$active ? 'var(--k-accent)' : 'transparent')};
  }
`;

// --- Table ---

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--k-text-md);

  th {
    padding: 10px var(--k-space-4);
    text-align: left;
    font-size: var(--k-text-sm);
    font-weight: 600;
    color: var(--k-text-weak);
    background: var(--k-bg-sub);
    border-bottom: 1px solid var(--k-line);
    white-space: nowrap;
  }

  td {
    padding: var(--k-space-3) var(--k-space-4);
    color: var(--k-text);
    border-bottom: 1px solid var(--k-line);
    vertical-align: middle;
  }

  tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: var(--k-bg-sub); }
`;

// --- Badge (PUUS 배지: 작은 회색 칸. 공개처럼 켜진 상태만 검정) ---

export const Badge = styled.span<{ $variant?: 'default' | 'success' | 'warning' | 'danger' }>`
  display: inline-flex;
  flex: none;
  align-items: center;
  height: 20px;
  padding: 0 6px;
  border-radius: var(--k-radius-sm);
  font-size: var(--k-text-xs);
  font-weight: 600;
  white-space: nowrap;

  ${p => {
    switch (p.$variant) {
      case 'success': return 'background: var(--k-accent); color: var(--k-on-accent);';
      case 'warning': return 'background: var(--k-warning-bg); color: var(--k-warning);';
      case 'danger':  return 'background: var(--k-danger-bg); color: var(--k-danger);';
      default:        return 'background: var(--k-bg-hover); color: var(--k-text-sub); font-weight: 500;';
    }
  }}
`;

// --- Toggle ---

export const ToggleWrapper = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
`;

export const ToggleSwitch = styled.div<{ $on: boolean }>`
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: ${p => (p.$on ? 'var(--k-accent)' : 'var(--k-line-strong)')};
  transition: background 0.15s var(--k-ease);

  &::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: ${p => (p.$on ? 'var(--k-on-accent)' : 'var(--k-white)')};
    transform: translateX(${p => (p.$on ? '16px' : '0')});
    transition: transform 0.15s var(--k-ease);
  }
`;

export const ToggleLabel = styled.span`
  font-size: var(--k-text-md);
  color: var(--k-text-sub);
`;

// --- Empty state ---

export const EmptyState = styled.div`
  padding: 72px var(--k-space-4);
  text-align: center;
  font-size: var(--k-text-md);
  color: var(--k-text-weak);
`;

// --- Search (PUUS 검색창: 옅은 회색 바탕, 누르면 흰 바탕) ---

export const SearchInput = styled.div`
  display: flex;
  align-items: center;
  gap: var(--k-space-2);
  height: 36px;
  padding: 0 var(--k-space-3);
  background: var(--k-bg-sub);
  border: 1px solid transparent;
  border-radius: var(--k-radius);
  transition: background 0.15s var(--k-ease), border-color 0.15s var(--k-ease);

  &:hover { background: var(--k-bg-hover); }
  &:focus-within {
    background: var(--k-bg);
    border-color: var(--k-accent);
  }

  svg {
    flex-shrink: 0;
    width: 16px;
    height: 16px;
    color: var(--k-text-weak);
  }

  input {
    flex: 1;
    min-width: 0;
    height: 100%;
    background: none;
    border: none;
    font-family: inherit;
    font-size: var(--k-text-md);
    color: var(--k-text);

    &:focus { outline: none; }
    &::placeholder { color: var(--k-text-disabled); }
  }
`;

// --- Actions row ---

export const ActionsRow = styled.div`
  display: flex;
  gap: var(--k-space-2);
  align-items: center;
`;

// --- File upload ---

export const FileUploadArea = styled.label<{ $hasFile?: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--k-space-2);
  padding: var(--k-space-8);
  border: 1px dashed ${p => (p.$hasFile ? 'var(--k-accent)' : 'var(--k-line-strong)')};
  border-radius: var(--k-radius-lg);
  background: var(--k-bg-sub);
  text-align: center;
  cursor: pointer;
  transition: background 0.15s var(--k-ease), border-color 0.15s var(--k-ease);

  &:hover {
    border-color: var(--k-text-disabled);
    background: var(--k-bg-hover);
  }

  input { display: none; }

  svg {
    width: 24px;
    height: 24px;
    color: var(--k-text-weak);
  }

  span {
    font-size: var(--k-text-sm);
    color: var(--k-text-weak);
  }
`;
