import { useRef, useCallback } from 'react'
import { useReducedMotion } from './useReducedMotion'

export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLElement | null>(null)
  const reduced = useReducedMotion()

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (reduced) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = ((e.clientX - r.left - r.width / 2) * strength).toFixed(1)
    const y = ((e.clientY - r.top - r.height / 2) * strength).toFixed(1)
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }, [strength, reduced])

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.transform = ''
  }, [])

  return { ref, onMouseMove, onMouseLeave }
}
