import { useRef, type ElementType } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { FlaskConical, Factory, Microscope, Package } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { useLang } from '../context/LanguageContext'
import { useReducedMotion } from '../hooks/useReducedMotion'

const STEP_ICONS = [FlaskConical, Factory, Microscope, Package]

interface StepCardProps {
  num: string
  icon: ElementType
  title: string
  desc: string
  index: number
}

function StepCard({ num, icon, title, desc, index }: StepCardProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-15% 0px' })
  const reduced = useReducedMotion()

  return (
    <motion.div
      ref={ref}
      initial={reduced ? false : { opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{
        borderColor: inView && !reduced ? 'rgba(157,214,255,0.5)' : undefined,
        boxShadow: inView && !reduced ? `0 0 36px rgba(157,214,255,0.1)` : undefined,
      }}
      className="relative pl-20 py-6 pr-7 dark:bg-[#0F1019] bg-white border border-[--border] rounded-[18px] text-left transition-all duration-700"
    >
      {/* Number dot */}
      <div
        className="absolute left-7 top-6 w-10 h-10 rounded-full dark:bg-[#07070D] bg-[#F3F4F8] border border-[--border-hover] flex items-center justify-center text-xs font-bold text-[--accent]"
      >
        {num}
      </div>
      {(() => { const Icon = icon; return <Icon size={22} className="text-[--accent] mb-3" strokeWidth={1.5} /> })()}
      <h3 className="font-display font-bold text-base mb-1.5 dark:text-white text-[#0C0E15]">{title}</h3>
      <p className="text-[0.78rem] text-[--text-dim] leading-[1.75]">{desc}</p>
    </motion.div>
  )
}

export function Process() {
  const { t } = useLang()
  const reduced = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const steps = [
    { num: '01', icon: STEP_ICONS[0], title: t.step1_title, desc: t.step1_desc },
    { num: '02', icon: STEP_ICONS[1], title: t.step2_title, desc: t.step2_desc },
    { num: '03', icon: STEP_ICONS[2], title: t.step3_title, desc: t.step3_desc },
    { num: '04', icon: STEP_ICONS[3], title: t.step4_title, desc: t.step4_desc },
  ]

  return (
    <section id="craft" className="relative z-[3] px-[7vw] py-[8.5rem] dark:bg-[#07070D] bg-[#FBFBFD]">
      <div className="max-w-[1440px] mx-auto">
        {/* Mobile: stacked */}
        <div className="md:hidden">
          <SectionHeading eyebrow={t.craft_eyebrow} heading={t.craft_h} />
          <div className="flex flex-col gap-4 mt-10">
            {steps.map((step, i) => (
              <StepCard key={step.num} {...step} index={i} />
            ))}
          </div>
        </div>

        {/* Desktop: sticky storytelling */}
        <div ref={containerRef} className="hidden md:grid grid-cols-[0.85fr_1.35fr] gap-[5.5rem]">
          {/* Left: sticky heading */}
          <div className="relative">
            <div className="sticky top-[128px]">
              <SectionHeading eyebrow={t.craft_eyebrow} heading={t.craft_h} />
              <Reveal delay={0.2}>
                <p className="text-[0.88rem] text-[--text-dim] leading-[1.85] mt-5 max-w-[340px]">
                  Every product passes through four uncompromising stages before it reaches you.
                </p>
              </Reveal>

              {/* Scroll progress rail */}
              <div className="relative mt-12 h-[180px] w-[2px] ml-1">
                <div className="absolute inset-0 dark:bg-white/8 bg-black/10 rounded-full" />
                <motion.div
                  className="absolute top-0 w-full bg-[--accent] rounded-full origin-top"
                  style={{ scaleY: reduced ? 1 : scrollYProgress }}
                />
              </div>
            </div>
          </div>

          {/* Right: steps */}
          <div className="flex flex-col gap-4 py-4 relative">
            {/* Connecting line */}
            <div className="absolute left-[calc(1.45rem+20px)] top-[34px] bottom-[34px] w-px bg-gradient-to-b from-transparent via-[--accent]/30 to-transparent" />
            {steps.map((step, i) => (
              <StepCard key={step.num} {...step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
