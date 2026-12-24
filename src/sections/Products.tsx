import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, MessageCircle } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { ProductCard, type Product } from '../components/ProductCard'
import { ProductModal } from '../components/ProductModal'
import { useLang } from '../context/LanguageContext'
import productsData from '../data/products.json'

type Category = 'all' | 'sparklers' | 'bengal' | 'matches' | 'combo'

export function Products() {
  const { t } = useLang()
  const [category, setCategory] = useState<Category>('all')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)

  const filters: { key: Category; label: string }[] = [
    { key: 'all', label: t.filter_all },
    { key: 'sparklers', label: t.filter_sparklers },
    { key: 'bengal', label: t.filter_bengal },
    { key: 'matches', label: t.filter_matches },
    { key: 'combo', label: t.filter_combo },
  ]

  const products = useMemo(() => {
    return (productsData.products as Product[]).filter(p => {
      const matchCat = category === 'all' || p.category === category
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())
      return matchCat && matchSearch
    })
  }, [category, search])

  return (
    <section id="products" className="relative z-[3] px-[7vw] py-[8.5rem] dark:bg-[#0A0B12] bg-[#F3F4F8] border-t border-[--border]">
      {/* Dot grid texture */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(rgba(157,214,255,0.025) 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }} />

      <div className="relative max-w-[1440px] mx-auto">
        <div className="text-center mb-12">
          <SectionHeading eyebrow={t.prod_eyebrow} heading={t.prod_h} center />
        </div>

        {/* Filter + Search bar */}
        <div className="flex flex-wrap gap-3 justify-center items-center mb-10">
          {/* Search */}
          <div className="relative">
            <input
              type="search"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2.5 rounded-full border border-[--border] dark:bg-white/5 bg-white/80 text-[--text] text-sm font-body placeholder:text-[--text-dim] focus:border-[--border-hover] focus:outline-none transition-colors duration-300 backdrop-blur-sm min-w-[180px]"
              aria-label="Search products"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[--text-dim]" size={14} strokeWidth={2.5} />
          </div>

          {/* Filter buttons */}
          {filters.map(f => (
            <motion.button
              key={f.key}
              onClick={() => setCategory(f.key)}
              className={`px-5 py-2.5 rounded-full border text-[0.68rem] font-bold tracking-[0.15em] uppercase min-h-[44px] min-w-[80px] transition-all duration-300
                ${category === f.key
                  ? 'bg-[--accent] text-white border-transparent shadow-[0_8px_28px_rgba(157,214,255,0.35)]'
                  : 'border-[--border] dark:bg-white/5 bg-white/80 text-[--text-mid] hover:border-[--border-hover] hover:text-[--text]'}`}
              whileHover={{ y: category === f.key ? 0 : -2 }}
              whileTap={{ scale: 0.96 }}
            >
              {f.label}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          {products.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 text-[--text-dim] text-sm tracking-[0.2em] uppercase font-bold"
            >
              No products found
            </motion.div>
          ) : (
            <motion.div
              key={`${category}-${search}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {products.map((product, i) => (
                <div key={product.id} className={`${(product as any).full_row ? 'lg:col-span-3' : ''} ${product.featured ? 'lg:col-span-2' : ''}`}>
                  <ProductCard product={product} delay={i} onClick={setSelected} />
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* WA CTA */}
        <div className="mt-16 text-center">
          <p className="text-[--text-dim] text-sm mb-5">Looking for wholesale quantities or custom orders?</p>
          <a
            href={`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE}?text=Hi, I want to place a bulk order. Please send me the full catalogue.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#22B95F] text-white font-bold text-sm tracking-[0.12em] uppercase
              hover:-translate-y-1 hover:shadow-[0_14px_40px_rgba(34,185,95,0.4)] active:scale-[0.98] transition-all duration-300"
          >
            <MessageCircle size={18} strokeWidth={2} /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
