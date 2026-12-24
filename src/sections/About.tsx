import { useEffect, useRef, useState, memo } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { fadeUp, staggerContainer } from '../animations/variants'
import { useLang } from '../context/LanguageContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

function useCounter(target: number, duration = 1400) {
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)
  const reduced = useReducedMotion()

  const run = () => {
    if (done) return
    setDone(true)
    if (reduced || target === 0) { setCount(target); return }
    const startTime = performance.now()
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      setCount(Math.round(easeOut(progress) * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  return { count, run }
}

const StatCounter = memo(function StatCounter({ value, label, suffix = '+' }: { value: number | string; label: string; suffix?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const isInf = value === '∞' || value === Infinity
  const { count, run } = useCounter(isInf ? 0 : Number(value))
  const reduced = useReducedMotion()
  const ran = useRef(false)

  useEffect(() => {
    if (inView && !ran.current) {
      ran.current = true
      if (!isInf) run()
    }
  }, [inView, isInf, run])

  return (
    <motion.div ref={ref} variants={reduced ? undefined : fadeUp} initial={reduced ? false : 'hidden'}
      animate={inView ? 'visible' : 'hidden'}
      className="dark:bg-white/[0.025] bg-white border border-[--border] rounded-2xl p-5 text-center hover:border-[--border-hover] transition-all duration-300 hover:-translate-y-1">
      <div className="font-display font-bold text-[2.2rem] leading-none dark:text-white text-[#0C0E15] mb-2">
        {isInf ? '∞' : `${count}${suffix}`}
      </div>
      <div className="text-[0.6rem] font-bold tracking-[0.2em] uppercase text-[--text-dim]">{label}</div>
    </motion.div>
  )
})

const galleryImages = [
  { src: '/imgs/sony_mega.jpg', alt: 'Sony Mega' },
  { src: '/imgs/gem_ultra.jpg', alt: 'Gem Ultra' },
  { src: '/imgs/hunter_king.jpg', alt: 'Hunter King' },
]

export const About = memo(function About() {
  const { t } = useLang()
  const galleryRef = useRef(null)
  const galleryInView = useInView(galleryRef, { once: true, margin: '-40px' })

  return (
    <section id="about" className="relative z-[3] px-[7vw] py-[8.5rem] dark:bg-[#07070D] bg-[#FBFBFD]">
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-[1.05fr_1fr] gap-24 items-center">
        <div>
          <SectionHeading eyebrow={t.about_eyebrow} heading={t.about_h} />
          <Reveal delay={0.1}><p className="text-[0.94rem] text-[--text-dim] leading-[1.95] mt-6">{t.about_p1}</p></Reveal>
          <Reveal delay={0.2}><p className="text-[0.94rem] text-[--text-dim] leading-[1.95] mt-4">{t.about_p2}</p></Reveal>
          <motion.div className="grid grid-cols-3 gap-3 mt-10 pt-8 border-t border-[--border]"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <StatCounter value={25} label={t.stat1_label} />
            <StatCounter value={50} label={t.stat2_label} />
            <StatCounter value="∞" label={t.stat3_label} />
          </motion.div>
        </div>

        <div ref={galleryRef} className="relative hidden md:block h-[500px]">
          <div className="absolute inset-0 border border-[--border] rounded-[20px] overflow-hidden dark:bg-[#0F1019] bg-white grid grid-cols-2 grid-rows-2 gap-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
            {galleryImages.map((img, i) => (
              <motion.div key={img.src}
                className={`overflow-hidden relative dark:bg-[#0A0B12] bg-gray-100 ${i === 0 ? 'row-span-2' : ''}`}
                initial={{ clipPath: 'inset(12%)' }}
                animate={galleryInView ? { clipPath: 'inset(0%)' } : {}}
                transition={{ duration: 1.05, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}>
                <picture>
                  <source srcSet={img.src.replace(/\.(jpg|jpeg|png)$/i, '.webp')} type="image/webp" />
                  <img src={img.src} alt={img.alt} decoding="async"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ transform: galleryInView ? 'scale(1)' : 'scale(1.12)' }} />
                </picture>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }} animate={galleryInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.6, type: 'spring', stiffness: 280, damping: 22 }}
            className="absolute -bottom-5 -right-5 w-24 h-24 rounded-full dark:bg-[#0F1019] bg-white border border-[--border-hover] flex flex-col items-center justify-center text-[0.55rem] font-bold tracking-[0.15em] uppercase text-[--accent] text-center shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            <span>Made</span><span>in</span><span>Sivakasi</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
})
