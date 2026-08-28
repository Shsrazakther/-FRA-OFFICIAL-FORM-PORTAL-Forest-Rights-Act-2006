import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, TranslationSchema, getTranslation } from '../data/translations';
import { useAuth } from './AuthContext';

export interface LanguageOption {
  code: Language;
  label: string;
  nativeName: string;
  shortLabel: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English', shortLabel: 'EN', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिंदी', shortLabel: 'HI', dir: 'ltr' },
  { code: 'ur', label: 'Urdu', nativeName: 'اردو', shortLabel: 'UR', dir: 'rtl' },
  { code: 'roman-ur', label: 'Roman Urdu', nativeName: 'Roman Urdu', shortLabel: 'R-UR', dir: 'ltr' }
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof TranslationSchema, params?: Record<string, string>) => string;
  isRTL: boolean;
  dir: 'ltr' | 'rtl';
  fontFamilyClass: string;
  supportedLanguages: LanguageOption[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { profile, updateUserProfile } = useAuth();

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('fra_language');
      if (stored && (stored === 'en' || stored === 'hi' || stored === 'ur' || stored === 'roman-ur')) {
        return stored as Language;
      }
    } catch (e) {
      console.warn('Could not read fra_language from localStorage', e);
    }
    return 'en';
  });

  // Sync with cloud profile on login/load
  useEffect(() => {
    if (profile?.preferredLanguage && profile.preferredLanguage !== language) {
      const cloudLang = profile.preferredLanguage;
      if (['en', 'hi', 'ur', 'roman-ur'].includes(cloudLang)) {
        setLanguageState(cloudLang);
        try {
          localStorage.setItem('fra_language', cloudLang);
        } catch (e) {
          // ignore storage error
        }
      }
    }
  }, [profile?.preferredLanguage]);

  // Update HTML tag attributes whenever language changes
  useEffect(() => {
    const isUrdu = language === 'ur';
    const dir = isUrdu ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', dir);

    // Toggle typography helper classes on root
    document.documentElement.classList.remove('lang-en', 'lang-hi', 'lang-ur', 'lang-roman-ur');
    document.documentElement.classList.add(`lang-${language}`);

    if (isUrdu) {
      document.body.classList.add('font-urdu');
      document.body.classList.remove('font-hindi');
    } else if (language === 'hi') {
      document.body.classList.add('font-hindi');
      document.body.classList.remove('font-urdu');
    } else {
      document.body.classList.remove('font-urdu', 'font-hindi');
    }
  }, [language]);

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem('fra_language', newLang);
    } catch (e) {
      console.warn('Could not write fra_language to localStorage', e);
    }

    // Persist to user profile in Firebase if logged in
    if (profile?.userId) {
      updateUserProfile({ preferredLanguage: newLang }).catch(err => {
        console.warn('Failed to update preferredLanguage in Firebase profile', err);
      });
    }
  };

  const isRTL = language === 'ur';
  const dir = isRTL ? 'rtl' : 'ltr';
  const fontFamilyClass = language === 'ur' ? 'font-urdu' : language === 'hi' ? 'font-hindi' : '';

  const t = (key: keyof TranslationSchema, params?: Record<string, string>) => {
    return getTranslation(language, key, params);
  };

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage,
      t,
      isRTL,
      dir,
      fontFamilyClass,
      supportedLanguages: SUPPORTED_LANGUAGES
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    // Fallback if rendered outside provider
    return {
      language: 'en' as Language,
      setLanguage: () => {},
      t: (key: keyof TranslationSchema, params?: Record<string, string>) => getTranslation('en', key, params),
      isRTL: false,
      dir: 'ltr' as const,
      fontFamilyClass: '',
      supportedLanguages: SUPPORTED_LANGUAGES
    };
  }
  return context;
};
