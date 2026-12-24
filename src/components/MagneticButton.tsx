import type { ReactNode, ButtonHTMLAttributes } from 'react'
import { useMagnetic } from '../hooks/useMagnetic'

interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

export function MagneticButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: MagneticButtonProps) {
  const { ref, onMouseMove, onMouseLeave } = useMagnetic(0.15)

  const base = 'relative inline-flex items-center justify-center font-body font-bold tracking-[0.12em] uppercase transition-all duration-300 rounded-full select-none focus-visible:outline-2 focus-visible:outline-[--accent] focus-visible:outline-offset-2'

  const sizes = {
    sm: 'text-xs px-5 py-2.5',
    md: 'text-sm px-8 py-4',
    lg: 'text-sm px-10 py-5',
  }

  const variants = {
    primary: 'bg-[#0C0E15] dark:bg-white text-white dark:text-[#0C0E15] hover:opacity-90 active:scale-[0.98]',
    secondary: 'bg-transparent text-[--text-mid] border border-[--border] hover:border-[--border-hover] hover:text-[--text] hover:bg-white/5 active:scale-[0.98]',
    ghost: 'bg-white/4 text-[--text-mid] hover:text-[--text] hover:bg-white/8 active:scale-[0.98]',
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      onMouseMove={onMouseMove as React.MouseEventHandler<HTMLButtonElement>}
      onMouseLeave={onMouseLeave}
      {...props}
    >
      {children}
    </button>
  )
}
