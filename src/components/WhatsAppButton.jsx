import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import { gsap, onIntroDone, reduced } from '../lib/motion.js'
import { site } from '../data/site.js'

const GREETING_DELAY = 8000 // ms after the page is ready
const SEEN_KEY = 'sd-greeting-dismissed'

const greetingFor = (path) => {
  if (path.startsWith('/internships')) return 'Need help choosing a plan?'
  if (path.startsWith('/projects')) return 'Need help choosing a project?'
  if (path.startsWith('/contact')) return 'Prefer to chat? Message us on WhatsApp.'
  return 'Need help choosing?'
}

// Floating "chat on WhatsApp" button with a small greeting bubble.
// Shows only when site.whatsapp is set (data/site.js).
export default function WhatsAppButton() {
  const ref = useRef(null)
  const { pathname } = useLocation()
  const number = (site.whatsapp || '').replace(/\D/g, '')
  const [greet, setGreet] = useState(false)

  useLayoutEffect(() => {
    if (!number || reduced()) return
    const el = ref.current
    gsap.set(el, { scale: 0, autoAlpha: 0 })
    onIntroDone(() => gsap.to(el, { scale: 1, autoAlpha: 1, duration: 0.7, delay: 0.6, ease: 'back.out(1.8)' }))
  }, [number])

  // Show the greeting once per session, a few seconds after the page is ready.
  useEffect(() => {
    if (!number) return
    try { if (sessionStorage.getItem(SEEN_KEY)) return } catch { /* ignore */ }
    let t
    onIntroDone(() => { t = setTimeout(() => setGreet(true), GREETING_DELAY) })
    return () => clearTimeout(t)
  }, [number])

  const dismiss = () => {
    setGreet(false)
    try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* ignore */ }
  }

  if (!number) return null
  const text = greetingFor(pathname)
  const href = `https://wa.me/${number}?text=${encodeURIComponent(`Hi ${site.name}, ${text.replace(/\?$/, '').replace(/^Need help/, 'I need help')}. I'd like to discuss a project.`)}`

  return (
    <>
      {greet && (
        <div role="status" className="fixed bottom-24 right-5 z-50 max-w-[16rem] animate-fade-up rounded-xl rounded-br-sm bg-white p-4 pr-9 text-sm text-plum shadow-float sm:right-6">
          <button onClick={dismiss} aria-label="Dismiss" className="absolute right-2 top-2 rounded p-1 text-slate-500 hover:bg-tint hover:text-plum focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"><X size={14} /></button>
          <p className="font-semibold">{text}</p>
          <p className="mt-1 text-slate-600">Chat with us on WhatsApp. We reply within one business day.</p>
          <a href={href} onClick={dismiss} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-brand-600 hover:underline">Start chat</a>
        </div>
      )}
      <a ref={ref} href={`https://wa.me/${number}?text=${encodeURIComponent(`Hi ${site.name}, I'd like to discuss a website project.`)}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp" onClick={dismiss}
        className="group fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-plum shadow-float transition hover:scale-105 sm:bottom-6 sm:right-6 sm:pr-5">
        <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]" />
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0 11.9 11.9 0 0 0 1.7 17.8L0 24l6.4-1.7A11.9 11.9 0 0 0 12 24a11.9 11.9 0 0 0 8.5-20.5ZM12 21.9a9.9 9.9 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4A9.9 9.9 0 1 1 12 21.9Zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-1 1.2c-.2.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.4 3.4 14.7 14.7 0 0 0 5.6 4.9c2.1.9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.6 2.7 2.7 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.3Z" /></svg>
        <span className="hidden text-sm font-semibold sm:inline">Chat with us</span>
      </a>
    </>
  )
}
