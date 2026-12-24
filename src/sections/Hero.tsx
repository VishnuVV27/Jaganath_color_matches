import { useEffect, useRef, useState, memo } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { MagneticButton } from '../components/MagneticButton'
import { useLang } from '../context/LanguageContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

const Rings = memo(function Rings() {
  return (
    <svg className="absolute inset-0 m-auto w-[min(880px,120vw)] h-[min(880px,120vw)] opacity-40 pointer-events-none" viewBox="0 0 820 820" aria-hidden="true">
      <circle cx="410" cy="410" r="395" fill="none" stroke="#9DD6FF" strokeWidth="1" strokeDasharray="1 11" opacity="0.28"/>
      <circle cx="410" cy="410" r="310" fill="none" stroke="#9DD6FF" strokeWidth="1" strokeDasharray="1 9" opacity="0.20"/>
      <circle cx="410" cy="410" r="225" fill="none" stroke="#9DD6FF" strokeWidth="1" strokeDasharray="1 7" opacity="0.14"/>
      <circle cx="410" cy="410" r="140" fill="none" stroke="#9DD6FF" strokeWidth="0.8" opacity="0.10"/>
    </svg>
  )
})

const HeroArc = memo(function HeroArc() {
  return (
    <svg className="absolute left-0 right-0 bottom-[8%] w-full h-[44%] pointer-events-none"
      viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true"
      style={{ filter: 'drop-shadow(0 0 18px rgba(157,214,255,0.5)) drop-shadow(0 0 40px rgba(157,214,255,0.18))' }}>
      <defs>
        <linearGradient id="arcG" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9DD6FF" stopOpacity="0"/>
          <stop offset="45%" stopColor="#9DD6FF"/>
          <stop offset="100%" stopColor="#9DD6FF" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <motion.path d="M-20,308 C380,296 660,128 1460,64" fill="none"
        stroke="url(#arcG)" strokeWidth="1.5" strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 0.61, 0.21, 1], delay: 1.1 }} />
    </svg>
  )
})

// Simplified particles — no window.innerHeight, use CSS vh
const Particles = memo(function Particles() {
  const particles = [
    { l: '8%', d: 14 }, { l: '22%', d: 18, s: 2 }, { l: '37%', d: 11 },
    { l: '54%', d: 16, del: 4 }, { l: '68%', d: 12, s: 2 }, { l: '83%', d: 19, del: 3 },
  ]
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((p, i) => (
        <motion.div key={i} className="absolute bottom-0 rounded-full bg-[--accent]"
          style={{ left: p.l, width: `${(p as any).s ?? 3}px`, height: `${(p as any).s ?? 3}px`, boxShadow: '0 0 6px rgba(157,214,255,0.45)' }}
          animate={{ y: [0, '-100vh'], opacity: [0, 0.7, 0.4, 0] }}
          transition={{ duration: p.d, delay: (p as any).del ?? 0, repeat: Infinity, ease: 'linear' }} />
      ))}
    </div>
  )
})

export const Hero = memo(function Hero() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const [heroH, setHeroH] = useState(800)

  useEffect(() => {
    const measure = () => setHeroH(heroRef.current?.offsetHeight ?? 800)
    measure()
    window.addEventListener('resize', measure, { passive: true })
    return () => window.removeEventListener('resize', measure)
  }, [])

  const { scrollY } = useScroll()
  const yRaw = useTransform(scrollY, [0, heroH], [0, heroH * 0.2])
  const opacityRaw = useTransform(scrollY, [0, heroH * 0.7], [1, 0])
  const scaleRaw = useTransform(scrollY, [0, heroH], [1, 0.97])
  const y = useSpring(yRaw, { stiffness: 100, damping: 28, mass: 1 })
  const opacity = useSpring(opacityRaw, { stiffness: 100, damping: 28, mass: 1 })
  const scale = useSpring(scaleRaw, { stiffness: 100, damping: 28, mass: 1 })

  const ease = [0.16, 1, 0.3, 1] as const

  return (
    <motion.section id="home" ref={heroRef}
      className="relative h-screen min-h-[660px] flex flex-col items-center justify-center text-center overflow-hidden z-[3] px-[5vw]"
      style={reduced ? undefined : { y, opacity, scale }}>

      {/* Aurora blobs — slow, GPU only */}
      {!reduced && (
        <>
          <motion.div className="absolute rounded-full pointer-events-none z-0"
            style={{ width: '52vw', minWidth: 480, aspectRatio: '1', top: '-14%', left: '-10%',
              background: 'radial-gradient(circle, rgba(157,214,255,0.11), transparent 62%)', filter: 'blur(70px)', willChange: 'transform' }}
            animate={{ x: ['0vw', '8vw', '0vw'], y: ['0vh', '7vh', '0vh'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="absolute rounded-full pointer-events-none z-0"
            style={{ width: '46vw', minWidth: 420, aspectRatio: '1', bottom: '-16%', right: '-8%',
              background: 'radial-gradient(circle, rgba(138,160,255,0.08), transparent 62%)', filter: 'blur(90px)', willChange: 'transform' }}
            animate={{ x: ['0vw', '-7vw', '0vw'], y: ['0vh', '-7vh', '0vh'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }} />
        </>
      )}

      {/* Rings */}
      <motion.div className="absolute inset-0 flex items-center justify-center z-[1]"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}>
        <Rings />
      </motion.div>

      {!reduced && <Particles />}
      {!reduced && <HeroArc />}

      {/* Content */}
      <div className="relative z-[3] flex flex-col items-center">
        <motion.div initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="inline-flex items-center gap-2.5 text-[0.64rem] font-bold tracking-[0.32em] uppercase text-[--accent] border border-[--border] rounded-full px-[22px] py-[10px] mb-8 dark:bg-white/4 bg-black/4 backdrop-blur-[10px]">
          <span className="w-[5px] h-[5px] rounded-full bg-[--accent] shadow-[0_0_8px_var(--accent)]" />
          {t.hero_tag}
          <span className="w-[5px] h-[5px] rounded-full bg-[--accent] shadow-[0_0_8px_var(--accent)]" />
        </motion.div>

        {/* Main brand name — full hierarchy */}
        <div className="flex flex-col items-center gap-1">
          {/* Line 1: JAGANNATH — the hero word */}
          <div className="overflow-hidden">
            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 48, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.1, delay: 0.1, ease }}
              className="font-display font-bold leading-[0.92] tracking-[-0.03em]"
              style={{
                fontSize: 'clamp(4.2rem,13vw,11.5rem)',
                background: 'linear-gradient(180deg, var(--text) 30%, color-mix(in srgb, var(--text) 52%, var(--accent)))',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>
              Jagannath
            </motion.h1>
          </div>

          {/* Line 2: Colour Match Works — supporting brand words */}
          <div className="overflow-hidden">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 28, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1, delay: 0.28, ease }}
              className="font-display font-semibold tracking-[0.1em] uppercase text-[--text-mid]"
              style={{ fontSize: 'clamp(1.1rem,3.2vw,2.6rem)', letterSpacing: '0.08em' }}>
              Colour Match Works
            </motion.p>
          </div>

          {/* Line 3: Sivakasi origin */}
          <div className="overflow-hidden">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.44, ease }}
              className="font-body font-medium text-[clamp(0.78rem,1.4vw,1rem)] tracking-[0.28em] uppercase text-[--text-dim] mt-1">
              Sivakasi, Tamil Nadu
            </motion.p>
          </div>
        </div>

        <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.62, ease }}
          className="flex items-center gap-3 my-8">
          <div className="w-[92px] h-px bg-gradient-to-r from-transparent to-[--accent]/60" />
          <span className="text-[--accent] text-xs opacity-90">✦</span>
          <div className="w-[92px] h-px bg-gradient-to-l from-transparent to-[--accent]/60" />
        </motion.div>

        <motion.p initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.76, ease }}
          className="font-body text-[clamp(0.98rem,1.8vw,1.15rem)] text-[--text-dim] max-w-[520px] leading-[1.85]">
          {t.hero_sub}
        </motion.p>

        <motion.div initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
          className="flex gap-3 mt-10 flex-wrap justify-center">
          <MagneticButton size="lg" onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>
            {t.hero_cta1}
          </MagneticButton>
          <MagneticButton variant="secondary" size="lg" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
            {t.hero_cta2}
          </MagneticButton>
        </motion.div>

        <motion.div initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 0.5 }}
          transition={{ duration: 0.9, delay: 1, ease }}
          className="absolute -bottom-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
          <span className="text-[0.58rem] font-bold tracking-[0.34em] uppercase text-[--text-dim]">{t.scroll}</span>
          <motion.div className="w-[1px] h-[42px] bg-gradient-to-b from-[--accent] to-transparent rounded-full"
            animate={{ scaleY: [0, 1, 0], opacity: [1, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: [0.22, 0.61, 0.21, 1] }}
            style={{ transformOrigin: 'top' }} />
        </motion.div>
      </div>
    </motion.section>
  )
})
