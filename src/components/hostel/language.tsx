import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Language } from '@/lib/hostel';
const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({ language: 'en', setLanguage: () => {} });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}
export function useLanguage() { const { language, setLanguage } = useContext(LanguageContext); return { language, setLanguage, t: (en: string, ne: string) => language === 'en' ? en : ne }; }
