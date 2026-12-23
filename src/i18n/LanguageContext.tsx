import { useEffect, useState, type ReactNode } from 'react';
import type { Language } from '../types';
import { TRANSLATIONS } from './translations';
import { LanguageContext } from './useLanguage';

const LANG_STORAGE_KEY = 'safar_sm_lang';

function readInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'EN' || saved === 'AM' || saved === 'AO') return saved;
  } catch {
    // ignore storage errors
  }
  return 'EN';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(readInitialLang);
  const t = TRANSLATIONS[lang];

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
