import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export function ThemeSwitcher() {
  const { isDark, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative w-[52px] h-[27px] rounded-full border border-[--border] bg-white/5 hover:border-[--border-hover] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[--accent] focus-visible:outline-offset-2"
    >
      <motion.div
        className="absolute top-[3px] left-[3px] w-[19px] h-[19px] rounded-full bg-[--accent] flex items-center justify-center text-[11px] shadow-sm"
        animate={{ x: isDark ? 0 : 25 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      >
        {isDark ? '🌙' : '☀️'}
      </motion.div>
    </button>
  )
}
