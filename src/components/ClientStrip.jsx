import { works } from '../data/works.js'

// Scrolling strip of the real projects we've shipped (names only, taken from data/works.js).
export default function ClientStrip() {
  const items = [...works, ...works, ...works, ...works]
  return (
    <section aria-label="Recently shipped" className="overflow-hidden border-y border-plum/10 bg-tint py-8">
      <p className="mb-5 text-center font-mono text-xs uppercase tracking-[.18em] text-slate-600">Recently shipped</p>
      <div className="marquee" aria-hidden>
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center">
            {items.map((w, i) => (
              <li key={i} className="flex items-center gap-10 pr-10 font-display text-4xl font-black text-plum/80 sm:text-5xl">
                {w.title}<span className="h-2 w-2 rotate-45 bg-brand-600" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
