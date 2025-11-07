
'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
  startTransition,
} from 'react';
import { translateText } from '@/ai/translation-flow';
import { menuItems } from '@/components/app/header';

// A simple cache for translations
const translationCache = new Map<string, string>();

interface TranslationContextType {
  language: string;
  setLanguage: (language: string) => void;
  t: (text: string) => string;
  isTranslating: boolean;
}

const TranslationContext = createContext<TranslationContextType | undefined>(
  undefined
);

export const TranslationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [language, setLanguage] = useState('en');
  const [translations, setTranslations] = useState<Record<string, string>>({});
  const [isTranslating, setIsTranslating] = useState(false);

  // Pre-fetch all known dynamic text when language changes
  useEffect(() => {
    if (language === 'en') {
      setTranslations({});
      return;
    }

    const fetchAllTranslations = async () => {
      setIsTranslating(true);
      const textsToTranslate = new Set<string>();

      // Add all known dynamic texts here
      menuItems.forEach(item => {
        textsToTranslate.add(item.label);
      });
      // Add any other static text that needs translation
      textsToTranslate.add('Select Language');
      textsToTranslate.add('User');
      textsToTranslate.add('Profile');
      textsToTranslate.add('Settings');
      textsToTranslate.add('Log out');


      const newTranslations: Record<string, string> = {};
      const promises: Promise<void>[] = [];

      for (const text of Array.from(textsToTranslate)) {
        const cacheKey = `${language}:${text}`;
        if (translationCache.has(cacheKey)) {
          newTranslations[cacheKey] = translationCache.get(cacheKey)!;
        } else {
          const promise = translateText({ text, targetLanguage: language })
            .then(result => {
              const translated = result.translatedText;
              translationCache.set(cacheKey, translated);
              newTranslations[cacheKey] = translated;
            })
            .catch(error => {
              console.error('Translation failed:', error, { text, language });
              // Fallback to original text on error
              const errorKey = `${language}:${text}`;
              translationCache.set(errorKey, text); 
              newTranslations[errorKey] = text;
            });
          promises.push(promise);
        }
      }

      await Promise.all(promises);

      startTransition(() => {
        setTranslations(prev => ({ ...prev, ...newTranslations }));
        setIsTranslating(false);
      });
    };

    fetchAllTranslations();
  }, [language]);


  const t = useCallback(
    (text: string): string => {
      if (language === 'en') {
        return text;
      }
      const cacheKey = `${language}:${text}`;
      return translations[cacheKey] || text;
    },
    [language, translations]
  );
  
  const setLanguageHandler = (lang: string) => {
    if (lang !== language) {
        startTransition(() => {
            setLanguage(lang);
        });
    }
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage: setLanguageHandler,
      t,
      isTranslating,
    }),
    [language, t, isTranslating]
  );

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  );
};

export const useTranslation = (): TranslationContextType => {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};
