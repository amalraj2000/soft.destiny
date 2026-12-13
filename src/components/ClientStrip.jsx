import { works } from '../data/works.js'

// Running banner: logo + name of every project we've shipped (from data/works.js).
export default function ClientStrip() {
  return (
    <section aria-label="Recently shipped" className="overflow-hidden border-y border-plum/10 bg-tint py-8">
      <p className="mb-5 text-center font-mono text-xs uppercase tracking-[.18em] text-slate-600">Recently shipped</p>
      <div className="marquee" aria-hidden>
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center">
            {[0, 1].flatMap((r) => works.map((w) => (
              <li key={`${r}-${w.id}`} className="flex items-center gap-4 pr-12 sm:gap-5 sm:pr-16">
                <img src={w.image} alt="" width="56" height="56" loading="lazy" decoding="async"
                  className="h-12 w-12 shrink-0 rounded-xl bg-[#fff] object-contain p-1 shadow-sm ring-1 ring-plum/10 dark:ring-white/20 sm:h-14 sm:w-14" />
                <span className="font-display text-3xl font-black text-plum/80 dark:text-white/90 sm:text-4xl">{w.title}</span>
                <span className="ml-8 h-2 w-2 rotate-45 bg-brand-600 sm:ml-12" />
              </li>
            )))}
          </ul>
        ))}
      </div>
    </section>
  )
}
