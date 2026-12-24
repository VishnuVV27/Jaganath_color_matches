import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { MagneticButton } from '../components/MagneticButton'
import { Reveal } from '../components/Reveal'
import { useLang } from '../context/LanguageContext'
import { useToast } from '../context/ToastContext'

type FormKey = 'name' | 'phone' | 'email' | 'city' | 'msg'
type Errors = Partial<Record<FormKey, string>>

function validate(form: Record<FormKey, string>): Errors {
  const errors: Errors = {}
  if (!form.name.trim()) errors.name = 'Name is required'
  if (!form.phone.trim()) errors.phone = 'Phone number is required'
  else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) errors.phone = 'Enter a valid 10-digit number'
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Enter a valid email'
  if (!form.msg.trim()) errors.msg = 'Please tell us what you need'
  return errors
}

function FieldError({ error }: { error?: string }) {
  return (
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -6, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          className="text-red-400 text-xs font-medium mt-1 ml-1"
          role="alert"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export function Contact() {
  const { t } = useLang()
  const { toast } = useToast()
  const [form, setForm] = useState<Record<FormKey, string>>({ name: '', phone: '', email: '', city: '', msg: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<FormKey, boolean>>>({})

  const fieldCls = (key: FormKey) =>
    `w-full dark:bg-white/5 bg-black/5 border rounded-[13px] px-4 py-[14px] text-[--text] font-body font-medium text-[0.88rem] focus:outline-none transition-all duration-300 placeholder:text-[--text-dim]
    ${errors[key] && touched[key] ? 'border-red-400/70 focus:border-red-400' : 'border-[--border] focus:border-[--border-hover]'}`

  const field = (key: FormKey, label: string, type = 'text', textarea = false, autocomplete?: string, required = true) => {
    const id = `contact-${key}`
    const sharedProps = {
      id,
      name: key,
      autoComplete: autocomplete,
      value: form[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(f => ({ ...f, [key]: e.target.value }))
        if (touched[key]) setErrors(validate({ ...form, [key]: e.target.value }))
      },
      onBlur: () => {
        setTouched(t => ({ ...t, [key]: true }))
        setErrors(validate(form))
      },
      'aria-describedby': errors[key] && touched[key] ? `${id}-err` : undefined,
      className: fieldCls(key),
    }
    return (
      <div>
        <label htmlFor={id} className="field-label">
          {label}{required && <span className="required" aria-hidden="true">*</span>}
        </label>
        {textarea
          ? <textarea {...sharedProps} rows={4} className={`${fieldCls(key)} resize-y`} />
          : <input {...sharedProps} type={type} />}
        <FieldError error={touched[key] ? errors[key] : undefined} />
      </div>
    )
  }

  const submit = () => {
    const allTouched = Object.fromEntries((Object.keys(form) as FormKey[]).map(k => [k, true]))
    setTouched(allTouched as Record<FormKey, boolean>)
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length > 0) {
      toast('Please fix the errors before submitting', 'error')
      return
    }
    const { name, phone, email, city, msg } = form
    const text = encodeURIComponent(`Hi, Enquiry from website:\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nCity: ${city}\n\nMessage:\n${msg}`)
    toast('Opening WhatsApp...', 'success')
    window.open(`https://wa.me/${import.meta.env.VITE_CONTACT_PHONE}?text=${text}`, '_blank')
    setForm({ name: '', phone: '', email: '', city: '', msg: '' })
    setTouched({})
    setErrors({})
  }

  const infoItems = [
    { icon: MapPin, label: t.contact_address, val: t.contact_address_val },
    { icon: Phone, label: t.contact_phone, val: `${import.meta.env.VITE_CONTACT_PHONE.slice(2, 7)} ${import.meta.env.VITE_CONTACT_PHONE.slice(7)}` },
    { icon: Mail, label: t.contact_email, val: import.meta.env.VITE_CONTACT_EMAIL },
    { icon: Clock, label: t.contact_hours, val: t.contact_hours_val },
  ]

  return (
    <section id="contact" className="relative z-[3] px-[7vw] py-[8.5rem] dark:bg-[#07070D] bg-[#FBFBFD]">
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <SectionHeading eyebrow={t.contact_eyebrow} heading={t.contact_h} />
          <Reveal delay={0.1}>
            <p className="text-[0.92rem] text-[--text-dim] leading-[1.9] mt-5 mb-8">{t.contact_p}</p>
          </Reveal>
          <div className="flex flex-col gap-3">
            {infoItems.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.07}>
                <motion.div whileHover={{ x: 4 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  className="flex items-start gap-4 dark:bg-white/[0.025] bg-white border border-[--border] rounded-[15px] p-4 hover:border-[--border-hover] transition-all duration-300">
                  {(() => { const Icon = item.icon; return <Icon size={18} className="text-[--accent] flex-shrink-0 mt-0.5" strokeWidth={1.75} /> })()}
                  <div>
                    <div className="text-[0.56rem] font-bold tracking-[0.22em] uppercase text-[--accent] mb-1">{item.label}</div>
                    <div className="text-[0.9rem] font-medium dark:text-white text-[#0C0E15]">{item.val}</div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            {field('name', t.form_name, 'text', false, 'name')}
            {field('phone', t.form_phone, 'tel', false, 'tel')}
          </div>
          {field('email', t.form_email, 'email', false, 'email', false)}
          {field('city', t.form_city, 'text', false, 'address-level2', false)}
          {field('msg', t.form_msg, 'text', true)}
          <MagneticButton size="lg" className="mt-2 self-start" onClick={submit}>{t.form_btn}</MagneticButton>
        </Reveal>
      </div>
    </section>
  )
}
