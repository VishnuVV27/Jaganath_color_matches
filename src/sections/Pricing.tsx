import { useState } from 'react'
import { motion } from 'framer-motion'
import { Printer } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { Reveal } from '../components/Reveal'
import { useLang } from '../context/LanguageContext'
import { useToast } from '../context/ToastContext'
import { triggerPrintRateCard } from '../components/PrintRateCard'
import productsData from '../data/products.json'
import type { Product } from '../components/ProductCard'

type SortKey = 'name' | 'mrp' | 'wholesale'

export function Pricing() {
  const { t } = useLang()
  const { toast } = useToast()
  const [sortKey, setSortKey] = useState<SortKey>('name')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')

  const products = [...(productsData.products as Product[])].sort((a, b) => {
    const av = sortKey === 'name' ? a.name : a[sortKey]
    const bv = sortKey === 'name' ? b.name : b[sortKey]
    if (av < bv) return sortDir === 'asc' ? -1 : 1
    if (av > bv) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const handlePrint = () => {
    toast('Preparing rate card for print/download...', 'info')
    setTimeout(triggerPrintRateCard, 400)
  }

  const indicator = (key: SortKey) => sortKey === key ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''

  return (
    <section id="rates" className="relative z-[3] px-[7vw] py-[7.5rem] dark:bg-[#0A0B12] bg-[#F3F4F8] border-t border-[--border]">
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(157,214,255,0.025) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <div className="relative max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <SectionHeading eyebrow={t.rates_eyebrow} heading={t.rates_h} />
          <button
            onClick={handlePrint}
            className="flex items-center gap-2.5 px-5 py-3 rounded-full border border-[--border] dark:bg-white/5 bg-white text-[--text-mid] text-xs font-bold tracking-[0.12em] uppercase hover:border-[--border-hover] hover:text-[--text] transition-all duration-300 flex-shrink-0"
          >
            <Printer size={15} strokeWidth={2} /> Download Rate Card
          </button>
        </div>

        <Reveal delay={0.15} className="hidden md:block">
          <div className="border border-[--border] rounded-[18px] dark:bg-[#0F1019] bg-white overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.45)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.45)] shadow-black/10">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr>
                  {[{ key: 'name' as SortKey, label: t.rates_product }, { key: null, label: t.rates_pack }, { key: 'mrp' as SortKey, label: t.rates_mrp }, { key: 'wholesale' as SortKey, label: t.rates_wholesale }, { key: null, label: '' }].map((col, i) => (
                    <th key={i} onClick={() => col.key && handleSort(col.key)}
                      className={`px-5 py-4 text-left text-[0.58rem] font-bold tracking-[0.24em] uppercase text-[--accent] dark:bg-white/5 bg-black/4 border-b border-[--border] ${col.key ? 'cursor-pointer hover:text-white select-none' : ''}`}>
                      {col.label}{col.key ? indicator(col.key) : ''}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map((p, i) => (
                  <motion.tr key={p.id} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                    className="border-b border-[--border] last:border-none hover:dark:bg-white/[0.02] hover:bg-black/[0.02] transition-colors">
                    <td className="px-5 py-4 font-medium dark:text-white text-[#0C0E15]">{p.name}</td>
                    <td className="px-5 py-4 text-[--text-dim]">{p.pack_size}</td>
                    <td className="px-5 py-4 text-[--text-dim] line-through text-[0.8rem]">₹{p.mrp.toLocaleString('en-IN')}</td>
                    <td className="px-5 py-4 font-bold text-[--accent] text-[0.92rem]">₹{p.wholesale.toLocaleString('en-IN')}</td>
                    <td className="px-5 py-4">{p.badge && <span className="text-[0.54rem] font-bold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full dark:bg-white/8 bg-black/8 border border-[--border] text-[--text-mid]">{p.badge}</span>}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <div className="md:hidden mt-10 flex flex-col gap-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <div className="dark:bg-[#0F1019] bg-white border border-[--border] rounded-2xl p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-display font-bold text-base dark:text-white text-[#0C0E15]">{p.name}</div>
                    <div className="text-[0.7rem] text-[--text-dim] mt-0.5">{p.pack_size}</div>
                  </div>
                  {p.badge && <span className="text-[0.54rem] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full dark:bg-white/8 bg-black/8 border border-[--border] text-[--text-mid]">{p.badge}</span>}
                </div>
                <div className="flex items-center gap-4 mt-3 pt-3 border-t border-[--border]">
                  <div><div className="text-[0.56rem] uppercase tracking-wide text-[--text-dim] mb-0.5">MRP</div><div className="text-sm line-through text-[--text-dim]">₹{p.mrp.toLocaleString('en-IN')}</div></div>
                  <div><div className="text-[0.56rem] uppercase tracking-wide text-[--accent] mb-0.5">Wholesale</div><div className="text-lg font-bold text-[--accent]">₹{p.wholesale.toLocaleString('en-IN')}</div></div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-6">
          <p className="text-[0.75rem] text-[--text-dim] italic">{t.rates_note}</p>
        </Reveal>
      </div>
    </section>
  )
}
