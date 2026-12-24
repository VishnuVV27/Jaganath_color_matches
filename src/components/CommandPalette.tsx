import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import productsData from '../data/products.json'
import type { Product } from './ProductCard'

const SECTIONS = [
  { id: 'home', label: 'Hero — Home', icon: '🏠' },
  { id: 'about', label: 'About — Our Story', icon: '📖' },
  { id: 'products', label: 'Products — Catalogue', icon: '🎆' },
  { id: 'craft', label: 'Craft — How We Work', icon: '⚗️' },
  { id: 'rates', label: 'Pricing — Rate Card', icon: '💰' },
  { id: 'calculator', label: 'Bulk Order Calculator', icon: '🧮' },
  { id: 'dealer', label: 'Become a Dealer', icon: '🤝' },
  { id: 'contact', label: 'Contact Us', icon: '📞' },
]

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onProductSelect: (p: Product) => void
}

export function CommandPalette({ open, onClose, onProductSelect }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const products = productsData.products as Product[]

  const allItems = query.trim() === '' ? [
    ...SECTIONS.map(s => ({ type: 'section' as const, ...s })),
    ...products.map(p => ({ type: 'product' as const, id: p.id, label: p.name, icon: '🎇', product: p })),
  ] : [
    ...SECTIONS.filter(s => s.label.toLowerCase().includes(query.toLowerCase())).map(s => ({ type: 'section' as const, ...s })),
    ...products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
      .map(p => ({ type: 'product' as const, id: p.id, label: p.name, icon: '🎇', product: p })),
  ]

  const handleSelect = useCallback((item: typeof allItems[0]) => {
    if (item.type === 'section') {
      const el = document.getElementById(item.id)
      el?.scrollIntoView({ behavior: 'smooth' })
    } else if (item.type === 'product' && 'product' in item) {
      onProductSelect(item.product as Product)
    }
    onClose()
    setQuery('')
    setSelected(0)
  }, [onClose, onProductSelect])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery('')
      setSelected(0)
    }
  }, [open])

  useEffect(() => {
    setSelected(0)
  }, [query])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'ArrowDown') { e.preventDefault(); setSelected(s => Math.min(s + 1, allItems.length - 1)) }
      if (e.key === 'ArrowUp') { e.preventDefault(); setSelected(s => Math.max(s - 1, 0)) }
      if (e.key === 'Enter' && allItems[selected]) { e.preventDefault(); handleSelect(allItems[selected]) }
      if (e.key === 'Escape') { onClose(); setQuery('') }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, allItems, selected, handleSelect, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={e => e.target === e.currentTarget && onClose()}
          className="fixed inset-0 z-[900] flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-md"
          role="dialog"
          aria-label="Command palette"
          aria-modal="true"
        >
          <motion.div
            initial={{ scale: 0.95, y: -16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: -12, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="w-full max-w-[580px] dark:bg-[#0A0B12]/98 bg-white/98 rounded-2xl border border-[--border] shadow-[0_40px_100px_rgba(0,0,0,0.7)] overflow-hidden"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[--border]">
              <span className="text-[--text-dim] text-base">🔍</span>
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Jump to section or search products..."
                className="flex-1 bg-transparent text-[--text] text-sm font-medium placeholder:text-[--text-dim] focus:outline-none"
                aria-label="Search"
              />
              <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-md dark:bg-white/8 bg-black/8 border border-[--border] text-[0.6rem] font-bold text-[--text-dim] tracking-wide">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[360px] overflow-y-auto py-2" role="listbox">
              {allItems.length === 0 ? (
                <div className="px-5 py-8 text-center text-[--text-dim] text-sm">No results for "{query}"</div>
              ) : (
                allItems.map((item, i) => (
                  <button
                    key={`${item.type}-${item.id}`}
                    role="option"
                    aria-selected={i === selected}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelected(i)}
                    className={`w-full flex items-center gap-3.5 px-5 py-3 text-left transition-colors duration-100 min-h-[44px]
                      ${i === selected ? 'dark:bg-white/8 bg-black/8' : ''}`}
                  >
                    <span className="text-lg w-6 text-center flex-shrink-0">{item.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-semibold dark:text-white text-[#0C0E15] truncate">{item.label}</div>
                      <div className="text-xs text-[--text-dim]">{item.type === 'section' ? 'Navigate to section' : 'View product'}</div>
                    </div>
                    {i === selected && (
                      <kbd className="text-[0.6rem] font-bold text-[--text-dim] border border-[--border] px-2 py-0.5 rounded-md dark:bg-white/8 bg-black/8">
                        ↵
                      </kbd>
                    )}
                  </button>
                ))
              )}
            </div>

            {/* Footer hint */}
            <div className="px-5 py-2.5 border-t border-[--border] flex items-center gap-4 text-[0.62rem] text-[--text-dim] font-medium">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span>esc close</span>
              <span className="ml-auto">⌘K to open</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
