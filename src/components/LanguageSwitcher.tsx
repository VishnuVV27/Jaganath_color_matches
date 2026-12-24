import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLang } from '../context/LanguageContext'

export function LanguageSwitcher() {
  const { lang, setLang, langs } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const current = langs.find(l => l.code === lang)!

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        aria-label="Select language"
        aria-expanded={open}
        className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[--text-mid] bg-white/4 border border-[--border] rounded-full px-3 py-2 hover:border-[--border-hover] hover:text-[--text] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[--accent] focus-visible:outline-offset-2"
      >
        <span>{current.flag}</span>
        <span>{lang.toUpperCase()}</span>
        <span className="opacity-50">▾</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-[calc(100%+10px)] z-[600] min-w-[160px] rounded-2xl border border-[--border] overflow-hidden shadow-2xl dark:bg-[#0F1019]/95 bg-white/95 backdrop-blur-xl"
            role="listbox"
            aria-label="Language options"
          >
            {langs.map(l => (
              <button
                key={l.code}
                role="option"
                aria-selected={lang === l.code}
                onClick={() => { setLang(l.code); setOpen(false) }}
                className={`w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-left transition-all duration-200 min-h-[44px]
                  ${lang === l.code
                    ? 'text-[--accent] dark:bg-white/8 bg-black/5'
                    : 'text-[--text-dim] hover:text-[--text] dark:hover:bg-white/5 hover:bg-black/5'
                  }`}
              >
                <span>{l.flag}</span>
                <span>{l.name}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
