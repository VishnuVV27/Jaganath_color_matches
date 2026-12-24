import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionHeading } from '../components/SectionHeading'
import { MagneticButton } from '../components/MagneticButton'
import { Reveal } from '../components/Reveal'
import { useLang } from '../context/LanguageContext'
import { useToast } from '../context/ToastContext'
import { useCart } from '../context/CartContext'
import productsData from '../data/products.json'
import type { Product } from '../components/ProductCard'

export function BulkCalculator() {
  const { t } = useLang()
  const { toast } = useToast()
  const { addItem } = useCart()
  const products = productsData.products as Product[]

  const [selectedId, setSelectedId] = useState('')
  const [qty, setQty] = useState('')
  const [orderType, setOrderType] = useState<'retail' | 'wholesale'>('wholesale')
  const [result, setResult] = useState<null | { total: number; pricePerBox: number; product: Product; qty: number }>(null)

  const selectedProduct = products.find(p => p.id === selectedId)

  const validate = () => {
    if (!selectedProduct) { toast('Please select a product', 'error'); return false }
    if (!qty || isNaN(Number(qty)) || Number(qty) <= 0) { toast('Please enter a valid quantity', 'error'); return false }
    return true
  }

  const calculate = () => {
    if (!validate()) return
    const n = parseInt(qty)
    const pricePerBox = orderType === 'wholesale' ? selectedProduct!.wholesale : selectedProduct!.mrp
    const total = pricePerBox * n
    setResult({ total: total * 1.12, pricePerBox, product: selectedProduct!, qty: n })
    toast('Quote calculated! ✓', 'success')
  }

  // NEW: Quick add to enquiry — no need to calculate first
  const quickAddToEnquiry = () => {
    if (!validate()) return
    addItem(selectedProduct!, parseInt(qty), orderType)
    toast(`${selectedProduct!.name} × ${qty} boxes added to enquiry cart`, 'success')
  }

  const sendWhatsApp = () => {
    if (!result) return
    const { product, qty, pricePerBox, total } = result
    const msg = encodeURIComponent(
      `Hi, I'd like to place a bulk order:\n\nProduct: ${product.name}\nPack size: ${product.pack_size}\nQuantity: ${qty} boxes\nOrder type: ${orderType === 'wholesale' ? 'Wholesale' : 'Retail'}\nPrice/box: ₹${pricePerBox}\nEstimated total (incl. 12% GST): ₹${total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}\n\nPlease confirm availability and dispatch timeline.`
    )
    toast('Opening WhatsApp...', 'success')
    window.open(`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE}?text=${msg}`, '_blank')
  }

  const addResultToEnquiry = () => {
    if (!result) return
    addItem(result.product, result.qty, orderType)
    toast(`${result.product.name} × ${result.qty} added to enquiry cart`, 'success')
  }

  const selectCls = "w-full dark:bg-white/5 bg-black/5 border border-[--border] rounded-[13px] px-4 py-[14px] text-[--text] font-body font-medium text-[0.9rem] focus:border-[--border-hover] focus:outline-none transition-colors duration-300"
  const inputCls = "w-full dark:bg-white/5 bg-black/5 border border-[--border] rounded-[13px] px-4 py-[14px] text-[--text] font-body font-medium text-[0.9rem] focus:border-[--border-hover] focus:outline-none transition-colors duration-300 placeholder:text-[--text-dim]"

  return (
    <section id="calculator" className="relative z-[3] px-[7vw] py-[7.5rem] dark:bg-[#07070D] bg-[#FBFBFD]">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeading eyebrow={t.calc_eyebrow} heading={t.calc_h} />

        <div className="grid md:grid-cols-2 gap-10 mt-10 items-start">
          {/* Left: form */}
          <Reveal delay={0.1} className="flex flex-col gap-4">
            {/* Product */}
            <select value={selectedId} onChange={e => setSelectedId(e.target.value)}
              aria-label={t.calc_product} className={`${selectCls} appearance-none`}>
              <option value="">{t.calc_product}</option>
              {products.map(p => (
                <option key={p.id} value={p.id} className="dark:bg-[#0F1019] bg-white">
                  {p.name} ({p.pack_size} · MRP ₹{p.mrp})
                </option>
              ))}
            </select>

            {/* Qty */}
            <input type="number" min={1} placeholder={t.calc_qty} value={qty}
              onChange={e => setQty(e.target.value)} aria-label={t.calc_qty} className={inputCls} />

            {/* Order type */}
            <div className="flex gap-3">
              {(['retail', 'wholesale'] as const).map(type => (
                <button key={type} onClick={() => setOrderType(type)}
                  className={`flex-1 py-3 rounded-xl border text-[0.74rem] font-bold tracking-wide uppercase transition-all duration-300
                    ${orderType === type
                      ? 'bg-[--accent] text-white border-transparent shadow-[0_6px_22px_rgba(157,214,255,0.3)]'
                      : 'border-[--border] dark:bg-white/5 bg-black/5 text-[--text-dim] hover:border-[--border-hover]'}`}>
                  {type === 'retail' ? t.calc_retail : t.calc_wholesale}
                </button>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-3">
              {/* Primary: Calculate */}
              <MagneticButton size="lg" className="w-full justify-center" onClick={calculate}>
                {t.calc_btn}
              </MagneticButton>

              {/* Secondary: Quick Add to Enquiry — no calculation needed */}
              <button
                onClick={quickAddToEnquiry}
                className="w-full py-4 rounded-full border-2 border-[--accent] text-[--accent] font-bold text-sm tracking-[0.12em] uppercase
                  hover:bg-[--accent] hover:text-white dark:hover:text-[#07070D] active:scale-[0.98]
                  transition-all duration-300 flex items-center justify-center gap-2"
              >
                <span>🛒</span> Add to Enquiry Cart
              </button>
            </div>

            {/* Helper text */}
            <p className="text-xs text-[--text-dim] text-center leading-relaxed">
              "Calculate" shows full GST breakdown · "Add to Cart" adds directly to your multi-product enquiry
            </p>
          </Reveal>

          {/* Right: result */}
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div key="result" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative dark:bg-[#0F1019] bg-white border border-[--border] rounded-[18px] p-8 flex flex-col gap-4 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
                <div className="absolute top-0 left-[8%] right-[8%] h-px bg-gradient-to-r from-transparent via-[--accent] to-transparent opacity-70" />
                <div className="text-[0.58rem] font-bold tracking-[0.3em] uppercase text-[--accent]">{t.calc_total}</div>
                <div className="font-display font-bold text-[3rem] leading-none dark:text-white text-[#0C0E15] tracking-[-0.02em]">
                  ₹{result.total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </div>
                <div className="text-[0.82rem] text-[--text-dim] leading-[1.8] dark:bg-white/5 bg-black/5 rounded-xl p-3">
                  <div className="font-semibold dark:text-white text-[#0C0E15] mb-1">{result.product.name} · {result.product.pack_size}</div>
                  <div>{result.qty} boxes × ₹{result.pricePerBox} = ₹{(result.qty * result.pricePerBox).toLocaleString('en-IN')}</div>
                  <div>+ 12% GST = ₹{(result.qty * result.pricePerBox * 0.12).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</div>
                </div>
                <button onClick={sendWhatsApp}
                  className="w-full py-4 rounded-full bg-[#22B95F] text-white font-bold text-sm tracking-[0.12em] uppercase hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(34,185,95,0.4)] active:scale-[0.98] transition-all duration-300">
                  💬 {t.calc_wa}
                </button>
                <button onClick={addResultToEnquiry}
                  className="w-full py-3 rounded-full border-2 border-[--accent] text-[--accent] font-bold text-xs tracking-[0.12em] uppercase
                    hover:bg-[--accent] hover:text-white dark:hover:text-[#07070D] transition-all duration-300 flex items-center justify-center gap-2">
                  <span>🛒</span> Add to Enquiry Cart
                </button>
              </motion.div>
            ) : (
              <Reveal delay={0.15}>
                <div className="dark:bg-white/[0.02] bg-black/[0.02] border border-dashed border-[--border] rounded-[18px] p-10 flex flex-col items-center justify-center gap-4 text-center min-h-[280px]">
                  <span className="text-4xl">🧮</span>
                  <div>
                    <p className="text-[--text-dim] text-sm font-semibold mb-1">Calculate your order total</p>
                    <p className="text-[--text-dim] text-xs leading-relaxed max-w-[220px]">Select product, enter quantity, then calculate or add directly to enquiry.</p>
                  </div>
                </div>
              </Reveal>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
