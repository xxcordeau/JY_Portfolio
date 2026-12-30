'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface LanguageContextType {
  language: 'ko' | 'en';
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<'ko' | 'en'>('ko');

  // 주소 끝에 ?lang=en 을 붙이면 영어로 연다. 영어 이력서 링크를 바로 보낼 수 있다
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('lang') === 'en') setLanguage('en');
  }, []);

  const toggleLanguage = () => setLanguage(prev => prev === 'ko' ? 'en' : 'ko');

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
