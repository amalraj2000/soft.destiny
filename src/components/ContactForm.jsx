import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, Send, AlertCircle } from 'lucide-react'
import { site } from '../data/site.js'
import { projectTypes } from '../data/content.js'

const empty = { name: '', company: '', contact: '', type: 'Business website', message: '', botcheck: '' }

// Web3Forms access key (free, https://web3forms.com): put it in .env as VITE_WEB3FORMS_KEY.
// Without a key the form falls back to opening the visitor's email app, pre-filled.
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY
const field = 'mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-3 text-base sm:text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20'

export default function ContactForm() {
  const [params] = useSearchParams()
  const [data, setData] = useState(() => {
    const t = params.get('type')
    return { ...empty, type: projectTypes.includes(t) ? t : empty.type, message: (params.get('msg') || '').slice(0, 500) }
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [failed, setFailed] = useState(false)
  const [viaEmail, setViaEmail] = useState(false)

  const set = (k) => (e) => setData((d) => ({ ...d, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!data.name.trim()) e.name = 'Please enter your name.'
    const c = data.contact.trim()
    if (!c) e.contact = 'Enter an email or phone number.'
    else if (!/^\S+@\S+\.\S+$/.test(c) && c.replace(/\D/g, '').length < 8) e.contact = 'Enter a valid email or phone number.'
    if (data.message.trim().length < 10) e.message = 'Tell us a little about your project (10+ characters).'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    if (data.botcheck) return // honeypot filled in: it's a bot
    setLoading(true)
    setFailed(false)
    const isEmail = /^\S+@\S+\.\S+$/.test(data.contact.trim())
    const body = `Name: ${data.name}\nCompany: ${data.company || '-'}\nContact: ${data.contact}\nProject type: ${data.type}\n\n${data.message}`

    if (!ACCESS_KEY) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`New enquiry from ${data.name}`)}&body=${encodeURIComponent(body)}`
      setViaEmail(true); setLoading(false); setSent(true)
      return
    }
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New enquiry from ${data.name} (${data.type})`,
          from_name: `${site.name} website`,
          name: data.name,
          ...(isEmail ? { email: data.contact.trim() } : {}),
          company: data.company,
          contact: data.contact,
          project_type: data.type,
          message: data.message,
          botcheck: data.botcheck,
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error(json.message || 'failed')
      setSent(true)
    } catch {
      setFailed(true)
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="grid place-items-center rounded-2xl border border-emerald-200 bg-emerald-50 p-10 text-center" role="status">
        <CheckCircle2 size={48} className="text-emerald-500" />
        <h3 className="mt-4 text-2xl font-bold">Thank you, {data.name.split(' ')[0]}!</h3>
        <p className="mt-2 max-w-sm text-slate-600">{viaEmail ? `Your email app should have opened with your message ready. Press send and it reaches ${site.email}; we reply within one business day.` : 'We have received your enquiry and will get back to you within one business day.'}</p>
        <button onClick={() => { setData({ ...empty }); setSent(false); setViaEmail(false) }} className="mt-6 text-sm font-semibold text-brand-700 hover:underline">Send another enquiry</button>
      </div>
    )
  }

  const err = (k) => errors[k] && <p id={`${k}-err`} className="mt-1 text-xs text-red-600">{errors[k]}</p>
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : undefined })

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-xl border border-plum/10 bg-white p-5 shadow-[0_20px_40px_#2b142614] sm:p-8">
      {/* Honeypot: hidden from people, bots fill it in */}
      <input type="text" name="botcheck" value={data.botcheck} onChange={set('botcheck')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-slate-800">Name *
          <input className={field} value={data.name} onChange={set('name')} autoComplete="name" {...aria('name')} />{err('name')}
        </label>
        <label className="block text-sm font-medium text-slate-800">Business / Company name
          <input className={field} value={data.company} onChange={set('company')} autoComplete="organization" />
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-800">Email or phone *
        <input className={field} value={data.contact} onChange={set('contact')} autoComplete="email" {...aria('contact')} />{err('contact')}
      </label>
      <fieldset>
        <legend className="text-sm font-medium text-slate-800">What do you need?</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {projectTypes.map((o) => (
            <label key={o} className={`cursor-pointer rounded-lg border px-3 py-2.5 text-center text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-500 ${data.type === o ? 'border-brand-600 bg-brand-50 text-brand-700' : 'border-slate-300 hover:border-slate-400'}`}>
              <input type="radio" name="type" value={o} checked={data.type === o} onChange={set('type')} className="sr-only" />{o}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block text-sm font-medium text-slate-800">Message *
        <textarea rows={5} className={field} value={data.message} onChange={set('message')} placeholder="What would you like to build?" {...aria('message')} />{err('message')}
      </label>
      {failed && (
        <p role="alert" className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <span>Sorry, we couldn't send that. Please try again, or email us directly at <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.</span>
        </p>
      )}
      <button disabled={loading} className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-plum px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 active:scale-[.985] disabled:opacity-60 sm:w-auto dark:bg-lime dark:text-plum">
        {loading ? 'Sending…' : <>Send enquiry <Send size={16} /></>}
      </button>
    </form>
  )
}
