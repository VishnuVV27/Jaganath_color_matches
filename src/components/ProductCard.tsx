import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { fadeUp } from '../animations/variants'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export interface Product {
  id: string
  name: string
  category: string
  tag: string
  tag_color: string
  image: string
  pack_size: string
  mrp: number
  wholesale: number
  description: string
  featured?: boolean
  badge?: string
}

interface ProductCardProps {
  product: Product
  delay?: number
  onClick: (product: Product) => void
}

function BlurUpImage({ src, alt }: { src: string; alt: string }) {
  const [loaded, setLoaded] = useState(false)
  const webpSrc = src.replace(/\.(jpg|jpeg|png)$/i, '.webp')
  return (
    <div className="relative w-full h-full overflow-hidden">
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${loaded ? 'opacity-0' : 'opacity-100'}`}
        style={{ background: 'linear-gradient(135deg, rgba(157,214,255,0.12), rgba(138,160,255,0.08))' }}
      />
      <picture>
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={src} alt={alt} loading="lazy" decoding="async"
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,0.61,0.21,1)]
            ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'}`}
        />
      </picture>
    </div>
  )
}

export function ProductCard({ product, delay = 0, onClick }: ProductCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)
  const { addItem } = useCart()
  const { toast } = useToast()

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return
    const card = ref.current
    if (!card) return
    const r = card.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    card.style.transform = `perspective(1100px) rotateX(${(-py * 2.2).toFixed(2)}deg) rotateY(${(px * 3.2).toFixed(2)}deg) translateY(-7px)`
  }

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = ''
    setHovered(false)
  }

  const handleAddToEnquiry = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(product, 1, 'wholesale')
    toast(`${product.name} added to enquiry`, 'success')
  }

  return (
    <motion.div
      ref={ref}
      variants={reduced ? undefined : fadeUp}
      initial={reduced ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: delay * 0.08 }}
      onClick={() => onClick(product)}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onMouseLeave}
      className="relative cursor-pointer rounded-[18px] overflow-hidden
        border border-[--border] dark:bg-[#0F1019] bg-white
        transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,0.61,0.21,1)]
        hover:border-[--border-hover] will-change-transform"
      style={{ willChange: 'transform', boxShadow: '0 4px 18px rgba(12,14,21,0.05)' }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.name}`}
      onKeyDown={e => e.key === 'Enter' && onClick(product)}
    >
      {/* Image container */}
      <div className="relative aspect-[4/3] overflow-hidden dark:bg-[#0A0B12] bg-gray-100">
        <BlurUpImage src={product.image} alt={product.name} />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 right-3 text-[0.56rem] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10"
            style={{ color: product.tag_color }}>
            {product.badge}
          </div>
        )}
        {/* Add to Enquiry — slides up from bottom on hover using React state */}
        <div
          className="absolute left-0 right-0 bottom-0 px-3 pb-3 transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.21,1)]"
          style={{ transform: hovered ? 'translateY(0)' : 'translateY(110%)', pointerEvents: hovered ? 'auto' : 'none' }}
        >
          <button
            onClick={handleAddToEnquiry}
            aria-label={`Add ${product.name} to enquiry`}
            className="w-full py-2.5 rounded-full text-[0.64rem] font-extrabold tracking-[0.14em] uppercase
              bg-[--accent] text-[#07070D] dark:text-[#07070D]
              shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-sm
              hover:brightness-110 active:scale-[0.97] transition-all"
          >
            + Add to Enquiry
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-1.5">
        <div className="text-[0.56rem] font-bold tracking-[0.25em] uppercase text-[--accent]">
          {product.category} · {product.pack_size}
        </div>
        <h3 className="font-display font-bold text-[1.18rem] leading-[1.15] tracking-[-0.01em] dark:text-white text-[#0C0E15]">
          {product.name}
        </h3>
        <p className="text-[0.82rem] text-[--text-dim] leading-[1.7] line-clamp-2 mt-0.5">
          {product.description}
        </p>
        {/* Footer */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[--border]">
          <div>
            <div className="text-[0.6rem] text-[--text-dim] line-through tracking-wide">₹{product.mrp.toLocaleString('en-IN')}</div>
            <div className="text-[0.92rem] font-bold text-[--accent] tracking-[-0.02em]">₹{product.wholesale.toLocaleString('en-IN')}</div>
          </div>
          <div className={`w-[34px] h-[34px] rounded-full flex items-center justify-center text-sm font-bold
            transition-all duration-300 border border-[--border] dark:bg-white/5 bg-black/5
            ${hovered ? 'bg-[--accent] text-[#07070D] dark:text-[#07070D] rotate-45 border-transparent' : ''}`}>
            ↗
          </div>
        </div>
      </div>
    </motion.div>
  )
}
