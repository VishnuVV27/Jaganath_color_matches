import { lazy, Suspense, useEffect, useState } from 'react'
import { motion, useScroll } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import { CartProvider } from './context/CartContext'
import { ToastProvider } from './context/ToastContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { EnquiryCart } from './components/EnquiryCart'
import { CommandPalette } from './components/CommandPalette'
import { ProductModal } from './components/ProductModal'
// Above-fold sections — eager
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Products } from './sections/Products'
// Below-fold sections — lazy loaded
const Process       = lazy(() => import('./sections/Process').then(m => ({ default: m.Process })))
const Testimonials  = lazy(() => import('./sections/Testimonials').then(m => ({ default: m.Testimonials })))
const Pricing       = lazy(() => import('./sections/Pricing').then(m => ({ default: m.Pricing })))
const BulkCalculator = lazy(() => import('./sections/BulkCalculator').then(m => ({ default: m.BulkCalculator })))
const DealerSection = lazy(() => import('./sections/DealerSection').then(m => ({ default: m.DealerSection })))
const Contact       = lazy(() => import('./sections/Contact').then(m => ({ default: m.Contact })))
import type { Product } from './components/ProductCard'
import bannerData from './data/banner.json'

function SectionFallback() {
  return <div style={{ minHeight: '32rem' }} aria-hidden="true" />
}

// Feature 1: Seasonal banner config
const SEASONAL_BANNERS = [
  { start: '10-01', end: '11-15', bg: '#8B0000', message: '🎆 Diwali Special — Flat 10% Off on all orders above ₹5000!', sub: 'Use code DIWALI10 at checkout. Valid till stocks last.', cta: 'Order Now' },
  { start: '01-10', end: '01-20', bg: '#1a4a2e', message: '🌾 Pongal Special — Free delivery on orders above ₹3000!', sub: 'Use code PONGAL25 at checkout. Limited period offer.', cta: 'Order Now' },
  { start: '04-10', end: '04-20', bg: '#4a1a6e', message: '🎊 Tamil New Year — Special rates on all bulk orders!', sub: 'Puthuvarusham Vazthukal! Use code NEWYEAR at checkout.', cta: 'Get Offer' },
  { start: '01-01', end: '01-05', bg: '#0a2a4a', message: '🎉 New Year Special — 15% Off on wholesale orders!', sub: 'Wishing you a joyful year. Use code NEWYEAR15.', cta: 'Shop Now' },
]

function getSeasonalBanner() {
  const now = new Date()
  const mmdd = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  return SEASONAL_BANNERS.find(b => mmdd >= b.start && mmdd <= b.end) ?? null
}

const CHIPS = ['100% Sivakasi Made', 'Safety Certified', 'Wholesale Available', 'Pan India Shipping', 'GST Billing', '25+ Years Experience']

function FestBand() {
  return (
    <div className="relative z-[3] overflow-hidden px-[7vw] py-20 dark:bg-[#07070D] bg-[#FBFBFD] border-t border-[--border]"
      style={{ background: 'radial-gradient(120% 160% at 12% 0%, rgba(157,214,255,0.07), transparent 52%), radial-gradient(120% 160% at 88% 100%, rgba(138,160,255,0.05), transparent 52%)' }}>
      <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-8">
        <div>
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.4rem)] dark:text-white text-[#0C0E15] leading-[1.1] tracking-[-0.015em] mb-3">
            Lighting up India,<br />one festival at a time
          </h2>
          <p className="text-[0.9rem] text-[--text-dim] max-w-[440px] leading-[1.85]">
            From Diwali to weddings, temple festivals to New Year — our crackers have been part of every joyful moment.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 max-w-[520px]">
          {CHIPS.map(chip => (
            <motion.div key={chip} whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className="flex items-center gap-2 dark:bg-white/[0.04] bg-black/[0.04] border border-[--border] px-4 py-2.5 rounded-full text-[0.72rem] font-semibold text-[--text-mid] hover:border-[--border-hover] hover:text-[--text] transition-all duration-300 cursor-default">
              <span className="w-[5px] h-[5px] rounded-full bg-[--accent]" />
              {chip}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function OfferBanner() {
  const [visible, setVisible] = useState(false)
  const seasonal = getSeasonalBanner()
  const data = seasonal ?? bannerData

  useEffect(() => {
    if (!bannerData.enabled && !seasonal) return
    const now = new Date()
    if (!seasonal) {
      const start = new Date(bannerData.start)
      const end = new Date(bannerData.end + 'T23:59:59')
      if (now >= start && now <= end) setVisible(true)
    } else {
      setVisible(true)
    }
  }, [seasonal])

  if (!visible) return null

  return (
    <div className="relative z-[501] flex items-center justify-between flex-wrap gap-3 px-[5vw] py-[10px] border-b border-[--border]"
      style={{ background: 'bg' in data ? data.bg : bannerData.bg }}>
      <motion.div className="absolute inset-0 pointer-events-none"
        animate={{ x: ['-60%', '130%'] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ background: 'linear-gradient(105deg, transparent, rgba(255,215,0,0.14), transparent)', transform: 'skewX(-18deg)', width: '35%' }} />
      <div className="flex-1">
        <p className="text-white text-[0.85rem] font-bold">{data.message}</p>
        <p className="text-white/72 text-[0.7rem] mt-0.5">{data.sub}</p>
      </div>
      <button className="px-5 py-2 bg-white text-[#101218] text-[0.66rem] font-extrabold tracking-[0.12em] uppercase rounded-full hover:-translate-y-0.5 transition-transform active:scale-[0.98]">
        {data.cta}
      </button>
      <button onClick={() => setVisible(false)} className="text-white/75 text-[1.1rem] leading-none ml-2 hover:text-white transition-colors" aria-label="Dismiss banner">✕</button>
    </div>
  )
}

function WABar() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => { if (!dismissed) setVisible(true) }, 4000)
    return () => clearTimeout(timer)
  }, [dismissed])
  if (dismissed) return null
  return (
    <motion.div initial={{ y: '100%' }} animate={{ y: visible ? 0 : '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed bottom-0 left-0 right-0 z-[399] flex items-center justify-between flex-wrap gap-2 px-[5vw] py-[10px] dark:bg-[#07070D]/92 bg-white/95 border-t border-[--border] backdrop-blur-[16px]">
      <p className="text-sm font-semibold text-[--text-mid] flex items-center gap-2"><MessageCircle size={16} className="text-[#34D177] flex-shrink-0" /> Chat with us for <strong className="text-[#34D177]">bulk orders & wholesale pricing</strong></p>
      <a href={`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE}`} target="_blank" rel="noopener noreferrer">
        <button className="px-6 py-2.5 bg-[#22B95F] text-white text-[0.7rem] font-extrabold tracking-[0.14em] uppercase rounded-full hover:-translate-y-0.5 transition-transform">WhatsApp Now</button>
      </a>
      <button onClick={() => { setVisible(false); setDismissed(true) }} className="text-[--text-dim] text-xl leading-none hover:text-[--text] transition-colors" aria-label="Dismiss">✕</button>
    </motion.div>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return <motion.div id="scroll-progress" style={{ scaleX: scrollYProgress, width: '100%' }} />
}

function BTT() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const fn = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  return (
    <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0.8, y: show ? 0 : 10 }}
      transition={{ duration: 0.3 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-20 right-5 z-[600] w-11 h-11 rounded-full dark:bg-white/10 bg-black/10 border border-[--border] text-[--text] text-sm font-bold hover:border-[--border-hover] hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm flex items-center justify-center"
      aria-label="Back to top" style={{ pointerEvents: show ? 'auto' : 'none' }}>↑</motion.button>
  )
}

function InnerApp() {
  const [cmdOpen, setCmdOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

  // Feature 7: Cmd+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCmdOpen(o => !o)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      {/* Skip-to-content: visually hidden until focused by keyboard */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:z-[9999] focus:top-3 focus:left-3 focus:px-5 focus:py-2.5 focus:rounded-full focus:text-[0.78rem] focus:font-bold focus:tracking-wide focus:bg-[--accent] focus:text-[#07070D] focus:shadow-lg focus:outline-none"
      >
        Skip to main content
      </a>
      <ScrollProgress />
      <OfferBanner />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Products />
        <FestBand />
        <Suspense fallback={<SectionFallback />}><Process /></Suspense>
        <Suspense fallback={<SectionFallback />}><Testimonials /></Suspense>
        <Suspense fallback={<SectionFallback />}><Pricing /></Suspense>
        <Suspense fallback={<SectionFallback />}><BulkCalculator /></Suspense>
        <Suspense fallback={<SectionFallback />}><DealerSection /></Suspense>
        <Suspense fallback={<SectionFallback />}><Contact /></Suspense>
      </main>
      <Footer />
      <WABar />
      <BTT />
      <EnquiryCart />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onProductSelect={(p) => { setSelectedProduct(p); setCmdOpen(false) }}
      />
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      {/* Cmd+K hint — shown once */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.5 }}
        className="fixed bottom-[5.5rem] right-4 z-[500] hidden md:flex items-center gap-2 px-3 py-2 rounded-full dark:bg-white/5 bg-black/5 border border-[--border] text-[0.62rem] font-bold text-[--text-dim] tracking-wide backdrop-blur-sm"
        style={{ pointerEvents: 'none' }}
      >
        <kbd className="dark:bg-white/10 bg-black/10 px-1.5 py-0.5 rounded text-[0.6rem]">⌘K</kbd>
        <span>Quick search</span>
      </motion.div>
    </>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <CartProvider>
          <ToastProvider>
            <InnerApp />
          </ToastProvider>
        </CartProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}
