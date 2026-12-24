import { motion } from 'framer-motion'
import { Leaf, Trophy, Baby, Recycle, BadgeCheck, Truck } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { useLang } from '../context/LanguageContext'

const TESTIMONIALS = [
  { stars: 5, text: '"Been buying Sony Mega sparklers for Diwali every year for the past 8 years. Never disappointed — the quality and colour output is consistently brilliant."', author: 'Ramesh K.', loc: 'Chennai, Tamil Nadu' },
  { stars: 5, text: '"We ordered 500 gift boxes for our daughter\'s wedding. Jagannath delivered on time with perfect packaging. Our guests loved every product."', author: 'Suresh M.', loc: 'Coimbatore, Tamil Nadu' },
  { stars: 5, text: '"Best wholesale crackers dealer in Sivakasi. GST billing, proper packaging, and the Hunter King 6-in-1 is our top selling product every Diwali season."', author: 'Vijay Traders', loc: 'Madurai, Tamil Nadu' },
]

const CERTS = [
  { icon: Leaf, label: 'cert_green' },
  { icon: Trophy, label: 'cert_export' },
  { icon: Baby, label: 'cert_child' },
  { icon: Recycle, label: 'cert_eco' },
  { icon: BadgeCheck, label: 'cert_ncle' },
  { icon: Truck, label: 'cert_delivery' },
] as const

export function Testimonials() {
  const { t } = useLang()

  return (
    <>
      <section className="relative z-[3] px-[7vw] py-[7.5rem] dark:bg-[#07070D] bg-[#FBFBFD] text-center">
        <SectionHeading eyebrow={t.testi_eyebrow} heading={t.testi_h} center />

        <div className="grid md:grid-cols-3 gap-5 mt-12 text-left">
          {TESTIMONIALS.map((item, i) => (
            <motion.div
              key={item.author}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="relative dark:bg-white/[0.025] bg-white border border-[--border] rounded-[18px] p-7
                hover:border-[--border-hover] transition-all duration-300
                hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)] dark:hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            >
              {/* Big quote */}
              <div
                className="absolute top-3 right-5 font-display font-bold text-[4rem] leading-none text-[--accent] opacity-[0.14] pointer-events-none select-none"
                aria-hidden
              >"</div>

              <div className="text-[--accent] text-sm mb-3 tracking-[0.3em]">
                {'★'.repeat(item.stars)}
              </div>
              <p className="text-[0.95rem] leading-[1.82] text-[--text-mid] mb-5">{item.text}</p>
              <div className="text-[0.72rem] font-bold tracking-[0.14em] uppercase text-[--accent]">{item.author}</div>
              <div className="text-[0.7rem] text-[--text-dim] mt-0.5 font-medium">{item.loc}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cert strip */}
      <div className="relative z-[3] px-[7vw] py-12 dark:bg-[#0A0B12] bg-[#F3F4F8] border-t border-[--border]" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="flex items-center justify-center flex-wrap gap-10 max-w-[1440px] mx-auto">
          {CERTS.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-[58px] h-[58px] rounded-full dark:bg-white/[0.025] bg-white border border-[--border] flex items-center justify-center group-hover:border-[--border-hover] group-hover:shadow-[0_0_26px_rgba(157,214,255,0.2)] transition-all duration-300">
                {(() => { const Icon = c.icon; return <Icon size={22} className="text-[--accent]" strokeWidth={1.5} /> })()}
              </div>
              <span className="text-[0.58rem] font-bold tracking-[0.14em] uppercase text-[--text-dim] text-center max-w-[92px]">
                {t[c.label as keyof typeof t] as string}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  )
}
