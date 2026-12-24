import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { maskReveal } from '../animations/variants'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface SectionHeadingProps {
  eyebrow?: string
  heading: string
  center?: boolean
  className?: string
}

function RawHtml({ html, className }: { html: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}

export function SectionHeading({ eyebrow, heading, center = false, className }: SectionHeadingProps) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px 0px' })
  const reduced = useReducedMotion()

  return (
    <div ref={ref} className={`${center ? 'text-center' : ''} ${className ?? ''}`}>
      {eyebrow && (
        <motion.div
          className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="flex-1 max-w-[2.5rem] h-px bg-[--accent] opacity-60" aria-hidden="true" />
          <span className="text-[--accent] font-body text-[0.65rem] font-bold tracking-[0.3em] uppercase whitespace-nowrap">
            {eyebrow}
          </span>
          <span className="flex-1 max-w-[2.5rem] h-px bg-[--accent] opacity-60" aria-hidden="true" />
        </motion.div>
      )}
      <motion.h2
        className={`font-display font-bold leading-[1.06] tracking-[-0.02em] overflow-hidden
          text-[clamp(2rem,4.4vw,3.6rem)]
          dark:text-[#F2F4F8] text-[#0C0E15]`}
        variants={reduced ? undefined : maskReveal}
        initial={reduced ? false : 'hidden'}
        animate={inView ? 'visible' : 'hidden'}
        transition={{ delay: eyebrow ? 0.15 : 0 }}
      >
        <RawHtml
          html={heading.replace(/<em>(.*?)<\/em>/g, '<em class="not-italic text-[--accent]">$1</em>')}
        />
      </motion.h2>
    </div>
  )
}
