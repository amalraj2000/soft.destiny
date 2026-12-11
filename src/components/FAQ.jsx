import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, EASE, reduced } from '../lib/motion.js'
import SectionHeading from './SectionHeading.jsx'
import { faqs } from '../data/content.js'
import { Plus } from 'lucide-react'

// Accordion on <details>/<summary> (works without JS); GSAP animates the open/close height.
export default function FAQ() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reduced()) return
    const items = [...root.current.querySelectorAll('details')]
    const handlers = []
    const close = (d) => {
      const body = d.querySelector('[data-body]')
      d.dataset.closing = '1'
      gsap.to(body, { height: 0, duration: 0.45, ease: 'power3.inOut', overwrite: true, onComplete: () => {
        d.open = false; delete d.dataset.closing; gsap.set(body, { clearProps: 'height' }); ScrollTrigger.refresh()
      } })
    }
    items.forEach((d) => {
      const summary = d.querySelector('summary')
      const body = d.querySelector('[data-body]')
      const onClick = (e) => {
        e.preventDefault()
        if (d.open && !d.dataset.closing) return close(d)
        items.forEach((o) => { if (o !== d && o.open && !o.dataset.closing) close(o) })
        delete d.dataset.closing
        d.open = true
        gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: 0.55, ease: EASE, overwrite: true, onComplete: () => ScrollTrigger.refresh() })
        gsap.from(body.firstElementChild, { y: 12, autoAlpha: 0, duration: 0.5, ease: EASE })
      }
      summary.addEventListener('click', onClick)
      handlers.push(() => summary.removeEventListener('click', onClick))
    })
    const ctx = gsap.context(() => {
      gsap.from('[data-faq-item]', { y: 32, autoAlpha: 0, duration: 0.9, stagger: 0.07, ease: EASE, scrollTrigger: { trigger: root.current, start: 'top 80%', once: true } })
    }, root)
    return () => { handlers.forEach((h) => h()); ctx.revert() }
  }, [])

  return (
    <section id="faq" ref={root} className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-12 divide-y divide-plum/10 rounded-xl border border-plum/10 bg-white">
          {faqs.map((f) => (
            <details key={f.q} data-faq-item className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left font-display text-2xl font-extrabold leading-tight text-plum marker:hidden [&::-webkit-details-marker]:hidden sm:px-7 sm:text-3xl">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-tint text-brand-600 transition duration-300 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white"><Plus size={18} /></span>
              </summary>
              <div data-body className="overflow-hidden"><p className="px-5 pb-6 text-[15px] leading-relaxed text-slate-600 sm:px-7">{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
