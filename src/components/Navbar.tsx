import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeSwitcher } from './ThemeSwitcher'
import { LanguageSwitcher } from './LanguageSwitcher'
import { MagneticButton } from './MagneticButton'
import { useLang } from '../context/LanguageContext'

const SECTIONS = ['about', 'products', 'craft', 'contact'] as const

export function Navbar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      // active section
      let current = ''
      for (const id of SECTIONS) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) current = id
      }
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const navLinks = [
    { id: 'about', label: t.nav_about },
    { id: 'products', label: t.nav_products },
    { id: 'craft', label: t.nav_craft },
    { id: 'contact', label: t.nav_contact },
  ]

  return (
    <>
      <motion.header
        className={`fixed top-0 w-full z-[500] transition-all duration-500 ${
          scrolled
            ? 'border-b border-[--border] dark:bg-[#07070D]/85 bg-white/90 backdrop-blur-[18px] backdrop-saturate-150'
            : 'border-b border-transparent'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-[1440px] mx-auto px-[5vw] h-[72px] flex items-center justify-between">
          {/* Brand */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col gap-[2px] focus-visible:outline-2 focus-visible:outline-[--accent] focus-visible:outline-offset-2 rounded"
          >
            <span className="font-display font-bold text-[1rem] tracking-[0.02em] dark:text-white text-[#0C0E15]">Jagannath</span>
            <span className="text-[0.56rem] tracking-[0.18em] text-[--text-dim] font-body font-semibold uppercase">ஜகந்நாத் கலர் மேட்ச் வொர்க்ஸ்</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-[2.2rem] items-center" aria-label="Main navigation">
            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative text-[0.74rem] font-bold font-body tracking-[0.15em] uppercase transition-colors duration-300 py-1 group
                  ${activeSection === link.id ? 'text-[--text]' : 'text-[--text-dim] hover:text-[--text]'}`}
              >
                {link.label}
                <span className={`absolute -bottom-0.5 left-0 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[--accent] to-transparent transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
                  ${activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </button>
            ))}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <MagneticButton
              size="sm"
              className="hidden md:inline-flex"
              onClick={() => scrollTo('contact')}
            >
              {t.nav_order}
            </MagneticButton>
            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-[5px] p-2 bg-white/5 border border-[--border] rounded-xl"
              onClick={() => setMobileOpen(o => !o)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <span className={`block w-5 h-[1.5px] bg-[--text] rounded transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
              <span className={`block w-5 h-[1.5px] bg-[--text] rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-[1.5px] bg-[--text] rounded transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[72px] inset-x-0 z-[490] dark:bg-[#07070D]/95 bg-white/95 backdrop-blur-xl border-b border-[--border] px-[5vw] pb-5 pt-2"
            style={{ pointerEvents: mobileOpen ? 'auto' : 'none', visibility: mobileOpen ? 'visible' : 'hidden' }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => scrollTo(link.id)}
                className="block w-full text-left py-3.5 text-sm font-bold tracking-[0.15em] uppercase text-[--text-mid] border-b border-[--border] hover:text-[--text] transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <MagneticButton className="mt-4 w-full justify-center" onClick={() => scrollTo('contact')}>
              {t.nav_order}
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
