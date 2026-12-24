import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { scaleIn } from '../animations/variants'
import type { Product } from './ProductCard'
import { useLang } from '../context/LanguageContext'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const { t } = useLang()

  const handleEscape = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }, [onClose])

  useEffect(() => {
    if (product) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [product, handleEscape])

  const openWhatsApp = (p: Product) => {
    const msg = encodeURIComponent(
      `Hi, I'm interested in ${p.name} (${p.pack_size}). Wholesale price ₹${p.wholesale}. Please send details.`
    )
    window.open(`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE}?text=${msg}`, '_blank')
  }

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[800] flex items-center justify-center p-4 bg-[#04050a]/80 backdrop-blur-[16px]"
          onClick={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} details`}
        >
          <motion.div
            key="modal-content"
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-[860px] max-h-[90vh] rounded-[22px] overflow-hidden
              dark:bg-[#0F1019] bg-white border border-[--border] shadow-[0_40px_110px_rgba(0,0,0,0.6)]
              grid grid-cols-1 md:grid-cols-2"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full
                dark:bg-white/8 bg-black/8 border border-[--border]
                flex items-center justify-center text-[--text] text-sm font-bold
                hover:rotate-90 transition-all duration-300"
            >
              ✕
            </button>

            {/* Image */}
            <div className="relative overflow-hidden dark:bg-[#0A0B12] bg-gray-50 aspect-square md:aspect-auto">
              <picture>
                <source srcSet={product.image.replace(/\.(jpg|jpeg|png)$/i, '.webp')} type="image/webp" />
                <img src={product.image} alt={product.name} decoding="async" className="w-full h-full object-cover" />
              </picture>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-4 p-6 overflow-y-auto">
              <div className="text-[0.58rem] font-bold tracking-[0.28em] uppercase text-[--accent]">
                {product.category} · {product.pack_size}
              </div>
              <h2 className="font-display font-bold text-[1.9rem] leading-[1.1] tracking-[-0.015em] dark:text-white text-[#0C0E15]">
                {product.name}
              </h2>
              <p className="text-[0.88rem] text-[--text-dim] leading-[1.85]">
                {product.description}
              </p>

              {/* Tag */}
              <div
                className="inline-block text-[0.58rem] font-bold tracking-[0.18em] uppercase px-3 py-1.5 rounded-full border w-fit"
                style={{ color: product.tag_color, borderColor: `${product.tag_color}55` }}
              >
                {product.badge}
              </div>

              {/* Pricing */}
              <div className="flex gap-5 mt-1">
                <div>
                  <div className="text-[0.58rem] font-bold tracking-[0.22em] uppercase text-[--text-dim] mb-1">MRP</div>
                  <div className="text-base line-through text-[--text-dim]">₹{product.mrp.toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div className="text-[0.58rem] font-bold tracking-[0.22em] uppercase text-[--accent] mb-1">Wholesale</div>
                  <div className="text-[1.6rem] font-bold text-[--accent] tracking-[-0.02em]">₹{product.wholesale.toLocaleString('en-IN')}</div>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => openWhatsApp(product)}
                className="mt-auto w-full py-4 rounded-full bg-[#22B95F] text-white font-bold text-sm tracking-[0.12em] uppercase
                  hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(34,185,95,0.4)] active:scale-[0.98]
                  transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#22B95F] focus-visible:outline-offset-2"
              >
                {t.lb_wa}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
