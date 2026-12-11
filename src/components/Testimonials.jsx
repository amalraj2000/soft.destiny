import Reveal from './Reveal.jsx'
import SectionHeading from './SectionHeading.jsx'
import { testimonials } from '../data/testimonials.js'

export default function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Kind words" title="What clients say" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="figure" delay={i * 100} key={t.name} className="flex flex-col rounded-xl border border-plum/10 bg-white p-7 shadow-[0_20px_40px_#2b142614]">
              <blockquote className="flex-1 font-serif text-2xl leading-snug text-plum">“{t.quote}”</blockquote>
              <figcaption className="mt-6 border-t border-plum/10 pt-4">
                <p className="font-semibold text-plum">{t.name}</p>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-500">{t.role}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
