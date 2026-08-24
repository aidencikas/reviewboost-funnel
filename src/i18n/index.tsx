import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { lt } from './lt';
import { en } from './en';

export type Lang = 'lt' | 'en';
export type Translations = typeof lt;

interface I18nContextValue {
  lang: Lang;
  t: Translations;
  toggle: () => void;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'lt',
  t: lt,
  toggle: () => {},
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('lt');

  const toggle = useCallback(() => {
    setLang((prev) => (prev === 'lt' ? 'en' : 'lt'));
  }, []);

  const value: I18nContextValue = {
    lang,
    t: lang === 'lt' ? lt : en,
    toggle,
  };

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
