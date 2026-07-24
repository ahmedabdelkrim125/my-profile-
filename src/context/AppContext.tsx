import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import translations, { type Lang } from '@/i18n/translations';

type Theme = 'light' | 'dark';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: typeof translations.en;
  isRTL: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function detectLang(): Lang {
  if (typeof navigator !== 'undefined') {
    const navLang = navigator.language.toLowerCase();
    if (navLang.startsWith('ar')) return 'ar';
  }
  return 'en';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(detectLang);
  const [theme, setTheme] = useState<Theme>('light');

  const isRTL = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  }, [lang, isRTL]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const value: AppContextValue = {
    lang,
    setLang,
    toggleLang: () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar')),
    theme,
    setTheme,
    toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    t: translations[lang],
    isRTL,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
