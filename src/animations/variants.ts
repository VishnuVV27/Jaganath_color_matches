import type { Variants } from 'framer-motion'

// Apple-style spring
export const spring = { type: 'spring', stiffness: 300, damping: 30, mass: 0.8 }
export const springGentle = { type: 'spring', stiffness: 200, damping: 28, mass: 1 }

// Fade up — generic reveal
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.21, 0.86, 0.36, 1] } },
}

// Mask reveal — text clips up from baseline
export const maskReveal: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)', y: 20, opacity: 0 },
  visible: { clipPath: 'inset(0 0 0% 0)', y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
}

// Stagger container
export const staggerContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}

// Card hover
export const cardHover = {
  rest: { y: 0, scale: 1, boxShadow: '0 0px 0px rgba(157,214,255,0)' },
  hover: { y: -7, scale: 1.01, boxShadow: '0 24px 60px rgba(0,0,0,0.5), 0 0 40px rgba(157,214,255,0.08)', transition: { duration: 0.3, ease: [0.22, 0.61, 0.21, 1] } },
}

// Section transition
export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 0.61, 0.21, 1] } },
}

// Scale in (for modals/overlays)
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 12 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, scale: 0.96, y: 8, transition: { duration: 0.25, ease: [0.22, 0.61, 0.21, 1] } },
}

// Slide from left
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}
