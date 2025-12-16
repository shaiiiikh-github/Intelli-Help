'use client'

import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { Language, Translations } from '@/lib/translations'
import { en } from '@/lib/translations/en'
import { es } from '@/lib/translations/es'
import { fr } from '@/lib/translations/fr'
import { useAuth } from './AuthContext'

const translations: Record<Language, Translations> = {
  en,
  es,
  fr,
  de: en, // Placeholder - add German translations later
  it: en, // Placeholder - add Italian translations later
  pt: en, // Placeholder - add Portuguese translations later
  zh: en, // Placeholder - add Chinese translations later
  ja: en, // Placeholder - add Japanese translations later
  ko: en, // Placeholder - add Korean translations later
  ar: en, // Placeholder - add Arabic translations later
  hi: en, // Placeholder - add Hindi translations later
  ru: en, // Placeholder - add Russian translations later
}

interface TranslationContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined)

export function TranslationProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const [language, setLanguageState] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Get language from user preference or localStorage
    const savedLanguage = localStorage.getItem('language') as Language | null
    const userLanguage = user?.preferredLanguage as Language | undefined
    
    if (userLanguage && translations[userLanguage]) {
      setLanguageState(userLanguage)
    } else if (savedLanguage && translations[savedLanguage]) {
      setLanguageState(savedLanguage)
    } else {
      // Detect browser language
      const browserLang = navigator.language.split('-')[0] as Language
      if (translations[browserLang]) {
        setLanguageState(browserLang)
      }
    }
  }, [user?.preferredLanguage])

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('language', language)
      // Update document direction for RTL languages
      if (language === 'ar' || language === 'he') {
        document.documentElement.setAttribute('dir', 'rtl')
      } else {
        document.documentElement.setAttribute('dir', 'ltr')
      }
    }
  }, [language, mounted])

  const setLanguage = useCallback((lang: Language) => {
    if (translations[lang]) {
      setLanguageState(lang)
    }
  }, [])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: translations[language] || translations.en,
    }),
    [language, setLanguage]
  )

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(TranslationContext)
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return context
}


