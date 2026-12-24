import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BadgePercent, PackageCheck, Truck } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { MagneticButton } from '../components/MagneticButton'
import { Reveal } from '../components/Reveal'
import { useLang } from '../context/LanguageContext'
import { useToast } from '../context/ToastContext'

const PERKS = [
  { icon: BadgePercent, title: 'Attractive Margins', desc: 'Up to 25% below MRP on bulk orders. Better rates for higher volumes.' },
  { icon: PackageCheck, title: 'Priority Stock', desc: 'Registered dealers get priority allocation during peak festival seasons.' },
  { icon: Truck, title: 'Pan India Delivery', desc: 'Direct delivery to your warehouse with full GST documentation and proper packing.' },
]

type FormKey = 'name' | 'biz' | 'phone' | 'city' | 'state' | 'volume'
type Errors = Partial<Record<FormKey, string>>

function validate(form: Record<FormKey, string>): Errors {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = 'Required'
  if (!form.biz.trim()) errors.biz = 'Required'
  if (!form.phone.trim()) errors.phone = 'Required'
  else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) errors.phone = 'Invalid number'
  if (!form.city.trim()) errors.city = 'Required'
  if (!form.state.trim()) errors.state = 'Required'
  return errors
}

function FieldError({ error }: { error?: string }) {
  return (
    <AnimatePresence>
      {error && (
        <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
          className="text-red-400 text-xs font-medium mt-1 ml-1" role="alert">
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export function DealerSection() {
  const { t } = useLang()
  const { toast } = useToast()
  const [form, setForm] = useState<Record<FormKey, string>>({ name: '', biz: '', phone: '', city: '', state: '', volume: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<FormKey, boolean>>>({})

  const fieldCls = (key: FormKey) =>
    `w-full dark:bg-white/5 bg-black/5 border rounded-[13px] px-4 py-[14px] text-[--text] font-body font-medium text-[0.88rem] focus:outline-none transition-all duration-300 placeholder:text-[--text-dim]
    ${errors[key] && touched[key] ? 'border-red-400/70 focus:border-red-400' : 'border-[--border] focus:border-[--border-hover]'}`

  const field = (key: FormKey, label: string, autocomplete?: string) => (
    <div>
      <label htmlFor={`dealer-${key}`} className="field-label">
        {label}{key !== 'volume' && <span className="required" aria-hidden="true">*</span>}
      </label>
      <input
        id={`dealer-${key}`}
        name={key}
        autoComplete={autocomplete}
        value={form[key]}
        onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); if (touched[key]) setErrors(validate({ ...form, [key]: e.target.value })) }}
        onBlur={() => { setTouched(t => ({ ...t, [key]: true })); setErrors(validate(form)) }}
        aria-describedby={errors[key] && touched[key] ? `dealer-${key}-err` : undefined}
        className={fieldCls(key)}
      />
      <FieldError error={touched[key] ? errors[key] : undefined} />
    </div>
  )

  const submit = () => {
    const allTouched = Object.fromEntries((Object.keys(form) as FormKey[]).map(k => [k, true]))
    setTouched(allTouched as Record<FormKey, boolean>)
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) { toast('Please fill all required fields', 'error'); return }
    const { name, biz, phone, city, state, volume } = form
    const msg = encodeURIComponent(`Hi, I'd like to become a dealer:\n\nName: ${name}\nBusiness: ${biz}\nPhone: ${phone}\nCity: ${city}\nState: ${state}\nExpected Volume: ${volume} boxes/month`)
    toast('Opening WhatsApp with your application...', 'success')
    window.open(`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE}?text=${msg}`, '_blank')
    setForm({ name: '', biz: '', phone: '', city: '', state: '', volume: '' })
    setTouched({})
    setErrors({})
  }

  return (
    <section id="dealer" className="relative z-[3] px-[7vw] py-[7.5rem] dark:bg-[#0A0B12] bg-[#F3F4F8] border-t border-[--border]">
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-[1fr_1.35fr] gap-16 items-start">
        <div>
          <SectionHeading eyebrow={t.dealer_eyebrow} heading={t.dealer_h} />
          <Reveal delay={0.1}><p className="text-[0.9rem] text-[--text-dim] leading-[1.9] mt-5">{t.dealer_p}</p></Reveal>
          <div className="flex flex-col gap-3 mt-8">
            {PERKS.map((perk, i) => (
              <Reveal key={perk.title} delay={i * 0.08}>
                <motion.div whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="flex items-start gap-4 dark:bg-white/[0.025] bg-white border border-[--border] rounded-[15px] p-5 hover:border-[--border-hover] transition-all duration-300">
                  {(() => { const Icon = perk.icon; return <Icon size={20} className="text-[--accent] flex-shrink-0 mt-0.5" strokeWidth={1.75} /> })()}
                  <div>
                    <div className="font-display font-bold text-[0.9rem] dark:text-white text-[#0C0E15] mb-1">{perk.title}</div>
                    <div className="text-[0.78rem] text-[--text-dim] leading-[1.68]">{perk.desc}</div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {field('name', t.dealer_name, 'name')}
            {field('biz', t.dealer_business, 'organization')}
            {field('phone', t.dealer_phone, 'tel')}
            {field('city', t.dealer_city, 'address-level2')}
            {field('state', t.dealer_state, 'address-level1')}
            {field('volume', t.dealer_volume)}
            <div className="sm:col-span-2">
              <MagneticButton className="w-full justify-center" size="lg" onClick={submit}>{t.dealer_btn}</MagneticButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
