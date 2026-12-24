import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import type { JSX, ReactNode, CSSProperties } from 'react'
import { fadeUp, staggerContainer } from '../animations/variants'
import { useReducedMotion } from '../hooks/useReducedMotion'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  style?: CSSProperties
  stagger?: boolean
  as?: keyof JSX.IntrinsicElements
}

export function Reveal({ children, delay = 0, className, style, stagger = false, as: Tag = 'div' }: RevealProps) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const inView = useInView(ref, { once: true, margin: '-40px 0px' })

  const variants = stagger ? staggerContainer : fadeUp
  const animProps = reduced
    ? {}
    : { variants, initial: 'hidden', animate: inView ? 'visible' : 'hidden' }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={style}
      custom={delay}
      {...animProps}
      transition={reduced ? undefined : { delay }}
    >
      {children}
    </motion.div>
  )
}
