import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CircleCheck, Loader2, Mail, Send } from 'lucide-react'
import { site, mailLink, waLink } from '../config/site'
import { serviceOptions } from '../data/services'
import { WhatsAppIcon } from './Icons'

const empty = { name: '', phone: '', email: '', service: '', location: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = v.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) e.phone = 'Please enter a valid phone number.'
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (!v.service) e.service = 'Please choose a service.'
  return e
}

function FieldError({ id, errors }) {
  if (!errors[id]) return null
  return (
    <p id={`e-${id}`} className="mt-1.5 text-xs font-medium text-red-600">
      {errors[id]}
    </p>
  )
}

function toText(v) {
  return [
    'New enquiry from the Arohi Developers website',
    '',
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    v.email && `Email: ${v.email}`,
    `Service required: ${v.service}`,
    v.location && `Project location: ${v.location}`,
    v.message && `Message: ${v.message}`,
  ]
    .filter(Boolean)
    .join('\n')
}

/**
 * Enquiry form.
 * - With a Web3Forms key (src/config/site.js) it emails the enquiry directly.
 * - Without one, it opens WhatsApp with the enquiry pre-filled (email fallback offered).
 */
export default function ContactForm() {
  const [params] = useSearchParams()
  const preset = params.get('service') || ''
  const options = useMemo(() => (preset && !serviceOptions.includes(preset) ? [preset, ...serviceOptions] : serviceOptions), [preset])

  const [values, setValues] = useState({ ...empty, service: preset })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | handoff
  const [lastText, setLastText] = useState('')

  const update = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    const text = toText(values)
    setLastText(text)

    if (!site.web3formsKey) {
      window.open(waLink(text), '_blank', 'noopener')
      setStatus('handoff')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `Website enquiry: ${values.service} – ${values.name}`,
          from_name: 'Arohi Developers Website',
          ...values,
        }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.message)
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent' || status === 'handoff') {
    return (
      <div className="rounded-2xl bg-white p-8 text-center ring-1 ring-charcoal-900/8 sm:p-12" role="status">
        <CircleCheck size={56} className="mx-auto text-gold-500" />
        <h3 className="mt-5 text-2xl font-extrabold text-charcoal-900 uppercase">
          {status === 'sent' ? 'Thank you! Enquiry received.' : 'Almost done!'}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-charcoal-600">
          {status === 'sent'
            ? 'Our team will contact you shortly to discuss your project.'
            : 'WhatsApp has opened with your enquiry filled in. Just press send there. Prefer email or WhatsApp did not open? Use a button below.'}
        </p>
        {status === 'handoff' && (
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href={waLink(lastText)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <WhatsAppIcon size={18} /> Open WhatsApp
            </a>
            <a href={mailLink(`Website enquiry – ${values.service}`, lastText)} className="btn-dark">
              <Mail size={16} /> Send by Email
            </a>
          </div>
        )}
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm font-semibold text-gold-600 underline-offset-4 hover:underline">
          Send another enquiry
        </button>
      </div>
    )
  }

  const field =
    'peer w-full rounded-lg border bg-white px-4 pt-6 pb-2.5 text-[0.95rem] text-charcoal-900 outline-none transition-all duration-200 placeholder-transparent focus:border-gold-500 focus:ring-4 focus:ring-yellow-brand/15'
  const label =
    'pointer-events-none absolute top-2 left-4 text-[0.7rem] font-semibold tracking-wider text-charcoal-400 uppercase transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-[0.7rem] peer-focus:font-semibold peer-focus:tracking-wider peer-focus:uppercase peer-focus:text-gold-600'
  const border = (k) => (errors[k] ? 'border-red-500' : 'border-charcoal-900/15')

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-white p-6 shadow-[0_40px_80px_-40px_rgba(23,25,28,0.35)] ring-1 ring-charcoal-900/8 sm:p-10">
      <h3 className="text-2xl font-extrabold text-charcoal-900 uppercase">Request an Excavation Quote</h3>
      <p className="mt-2 text-sm text-charcoal-600">Fill in the details below and we will get back to you. Fields marked * are required.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="relative">
          <input id="f-name" type="text" autoComplete="name" placeholder="Name" value={values.name} onChange={update('name')} className={`${field} ${border('name')}`} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
          <label htmlFor="f-name" className={label}>Name *</label>
          <FieldError id="name" errors={errors} />
        </div>
        <div className="relative">
          <input id="f-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="Phone" value={values.phone} onChange={update('phone')} className={`${field} ${border('phone')}`} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} />
          <label htmlFor="f-phone" className={label}>Phone number *</label>
          <FieldError id="phone" errors={errors} />
        </div>
        <div className="relative">
          <input id="f-email" type="email" autoComplete="email" placeholder="Email" value={values.email} onChange={update('email')} className={`${field} ${border('email')}`} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'e-email' : undefined} />
          <label htmlFor="f-email" className={label}>Email</label>
          <FieldError id="email" errors={errors} />
        </div>
        <div className="relative">
          <select id="f-service" value={values.service} onChange={update('service')} className={`${field} ${border('service')} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%2214%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23B8882A%22 stroke-width=%223%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10 ${values.service ? '' : 'text-charcoal-400'}`} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'e-service' : undefined}>
            <option value="">Select a service</option>
            {options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <label htmlFor="f-service" className="pointer-events-none absolute top-2 left-4 text-[0.7rem] font-semibold tracking-wider text-charcoal-400 uppercase">
            Service required *
          </label>
          <FieldError id="service" errors={errors} />
        </div>
        <div className="relative sm:col-span-2">
          <input id="f-location" type="text" placeholder="Location" value={values.location} onChange={update('location')} className={`${field} ${border('location')}`} />
          <label htmlFor="f-location" className={label}>Project location (area / village, Pune)</label>
        </div>
        <div className="relative sm:col-span-2">
          <textarea id="f-message" rows={5} placeholder="Message" value={values.message} onChange={update('message')} className={`${field} ${border('message')} resize-y`} />
          <label htmlFor="f-message" className={label}>Tell us about your project</label>
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
          Sorry, the enquiry could not be sent. Please try again, or contact us on WhatsApp or by phone.
        </p>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={status === 'sending'} className="btn-primary w-full sm:w-auto disabled:opacity-70">
          {status === 'sending' ? <Loader2 size={18} className="animate-spin" /> : <Send size={16} />}
          {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
        </button>
        <p className="text-xs text-charcoal-400">
          {site.web3formsKey ? 'Your enquiry is sent directly to our team.' : 'Your enquiry opens in WhatsApp, ready to send.'}
        </p>
      </div>
    </form>
  )
}
