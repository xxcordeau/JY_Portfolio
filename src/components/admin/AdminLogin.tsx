'use client';

import { useState } from 'react';
import styled from 'styled-components';
import { Eye, EyeOff } from 'lucide-react';

/* 관리자 로그인. PUUS 로그인처럼 가운데 좁은 칸 하나에 입력 두 개와 검은 버튼 */

const Page = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: var(--k-space-5);
  background: var(--k-bg);
  color: var(--k-text);
  font-family: var(--k-font);
`;

const Box = styled.div`
  width: 100%;
  max-width: 360px;
`;

const Title = styled.h1`
  font-size: var(--k-text-2xl);
  font-weight: 700;
  line-height: 1.3;
`;

const Sub = styled.p`
  margin: var(--k-space-1) 0 var(--k-space-8);
  font-size: var(--k-text-md);
  color: var(--k-text-weak);
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--k-space-4);
`;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: var(--k-space-2);

  > span {
    font-size: var(--k-text-sm);
    font-weight: 600;
    color: var(--k-text-sub);
  }
`;

const InputWrap = styled.div`
  position: relative;
`;

const Input = styled.input<{ $padRight?: boolean }>`
  width: 100%;
  height: 44px;
  padding: 0 ${p => (p.$padRight ? '44px' : 'var(--k-space-3)')} 0 var(--k-space-3);
  border: 1px solid var(--k-line-strong);
  border-radius: var(--k-radius);
  background: var(--k-bg);
  color: var(--k-text);
  font-family: inherit;
  font-size: var(--k-text-lg);
  transition: border-color 0.15s var(--k-ease);

  &:hover { border-color: var(--k-text-disabled); }
  &:focus { outline: none; border-color: var(--k-accent); }
  &:disabled { background: var(--k-bg-sub); color: var(--k-text-weak); }
  &::placeholder { color: var(--k-text-disabled); }
`;

const Peek = styled.button`
  position: absolute;
  top: 50%;
  right: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: var(--k-radius);
  background: none;
  color: var(--k-text-weak);
  transform: translateY(-50%);
  cursor: pointer;

  &:hover { background: var(--k-bg-hover); color: var(--k-text); }

  svg { width: 18px; height: 18px; }
`;

const Submit = styled.button`
  height: 48px;
  margin-top: var(--k-space-2);
  border: none;
  border-radius: var(--k-radius);
  background: var(--k-accent);
  color: var(--k-on-accent);
  font-family: inherit;
  font-size: var(--k-text-lg);
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s var(--k-ease);

  &:hover:not(:disabled) { background: var(--k-accent-hover); }
  &:active:not(:disabled) { transform: scale(0.98); }
  &:disabled {
    background: var(--k-bg-hover);
    color: var(--k-text-disabled);
    cursor: not-allowed;
  }
`;

const ErrorText = styled.p`
  margin: 0;
  font-size: var(--k-text-sm);
  color: var(--k-danger);
`;

interface AdminLoginProps {
  onLogin: (email: string, password: string) => Promise<boolean>;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const success = await onLogin(email, password);
      if (!success) setError('이메일 또는 비밀번호가 맞지 않아요.');
    } catch {
      setError('로그인하는 중에 문제가 생겼어요. 잠시 뒤 다시 해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Page>
      <Box>
        <Title>관리자 로그인</Title>
        <Sub>포트폴리오 내용을 고치려면 로그인하세요</Sub>

        <Form onSubmit={handleSubmit}>
          <Field>
            <span>이메일</span>
            <Input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              disabled={loading}
              autoComplete="email"
              required
            />
          </Field>

          <Field>
            <span>비밀번호</span>
            <InputWrap>
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={loading}
                autoComplete="current-password"
                required
                $padRight
              />
              <Peek
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </Peek>
            </InputWrap>
          </Field>

          {error && <ErrorText role="alert">{error}</ErrorText>}

          <Submit type="submit" disabled={loading || !email || !password}>
            {loading ? '로그인 중' : '로그인'}
          </Submit>
        </Form>
      </Box>
    </Page>
  );
}
