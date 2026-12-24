import { useLang } from '../context/LanguageContext'
import productsData from '../data/products.json'

export function Footer() {
  const { t } = useLang()

  return (
    <footer className="relative z-10 dark:bg-[#05060A] bg-[#0C0E15] text-white">
      <div className="max-w-[1440px] mx-auto">
        {/* Top gradient line */}
        <div className="h-px bg-gradient-to-r from-transparent via-[--accent]/50 to-transparent" />

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr] gap-8 px-[7vw] py-16">
          {/* Brand */}
          <div>
            <span className="block font-display font-bold text-lg uppercase text-white mb-1">Jagannath Colour Match Works</span>
            <span className="block text-[0.6rem] tracking-[0.18em] text-white/40 font-semibold mb-4">ஜகந்நாத் கலர் மேட்ச் வொர்க்ஸ் · Sivakasi</span>
            <p className="text-[0.8rem] text-white/50 leading-[1.85] max-w-[270px]">{t.footer_desc}</p>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-[0.58rem] tracking-[0.26em] uppercase text-white/90 font-bold mb-4">{t.footer_products}</h4>
            <ul className="flex flex-col gap-2.5">
              {productsData.products.slice(0, 5).map(p => (
                <li key={p.id}>
                  <a href="#products" className="text-[0.82rem] text-white/50 hover:text-white font-medium transition-all duration-200 hover:pl-1.5">{p.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[0.58rem] tracking-[0.26em] uppercase text-white/90 font-bold mb-4">{t.footer_company}</h4>
            <ul className="flex flex-col gap-2.5">
              {[
                { href: '#about', label: t.footer_about },
                { href: '#craft', label: t.footer_craft },
                { href: '#rates', label: t.footer_safety },
                { href: '#dealer', label: t.footer_wholesale },
                { href: '#contact', label: t.footer_contact },
              ].map(l => (
                <li key={l.href}>
                  <a href={l.href} className="text-[0.82rem] text-white/50 hover:text-white font-medium transition-all duration-200 hover:pl-1.5">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Occasions */}
          <div>
            <h4 className="text-[0.58rem] tracking-[0.26em] uppercase text-white/90 font-bold mb-4">{t.footer_occasions}</h4>
            <ul className="flex flex-col gap-2.5">
              {[t.footer_diwali, t.footer_wedding, t.footer_newyear, t.footer_temple, t.footer_bulk].map(label => (
                <li key={label}>
                  <a href="#products" className="text-[0.82rem] text-white/50 hover:text-white font-medium transition-all duration-200 hover:pl-1.5">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/8 px-[7vw] py-5 flex flex-wrap justify-between items-center gap-2">
          <span className="text-[0.67rem] text-white/35 tracking-wide font-medium">
            © 2024 Jagannath Colour Match Works, Sivakasi · Exp. Permission No. G-12(6)8/123
          </span>
          <span className="text-[0.67rem] text-white/35 font-medium flex items-center gap-1.5">
            Made with
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-label="fire" className="text-[#9DD6FF] inline-block">
              <path d="M12 2C12 2 9 7 9 10.5C9 12.43 10.57 14 12.5 14C14.43 14 16 12.43 16 10.5C16 8.5 14 6 14 6C14 6 18 9 18 14C18 17.31 15.31 20 12 20C8.69 20 6 17.31 6 14C6 9 12 2 12 2Z" fill="currentColor"/>
            </svg>
            in Tamil Nadu
          </span>
        </div>
      </div>
    </footer>
  )
}
