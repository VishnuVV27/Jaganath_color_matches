import { createContext, useContext, useState, type ReactNode } from 'react'
import { translations, type LangCode, type Translation } from '../data/translations'

interface LanguageContextValue {
  lang: LangCode
  setLang: (l: LangCode) => void
  t: Translation
  langs: { code: LangCode; name: string; flag: string }[]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

const LANG_LIST: { code: LangCode; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'ml', name: 'മലയാളം', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'kn', name: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
]

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    const saved = localStorage.getItem('jcm-lang') as LangCode | null
    return saved && translations[saved] ? saved : 'en'
  })

  const setLang = (l: LangCode) => {
    setLangState(l)
    localStorage.setItem('jcm-lang', l)
    document.documentElement.lang = l
    document.documentElement.dir = translations[l].dir
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang], langs: LANG_LIST }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
