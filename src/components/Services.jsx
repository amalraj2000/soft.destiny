import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import { services } from '../data/content.js'

export default function Services() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="What we build" title="Affordable websites for your business"
          text="We build quality websites and web apps at a fair price, and deploy them fast so you can focus on running your business." />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="article" delay={i * 110} key={s.title} className="group flex flex-col rounded-xl border border-plum/10 bg-white p-6 shadow-[0_20px_40px_#2b142614] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_#2b142630]">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-7 items-center rounded-sm bg-brand-600 px-2.5 font-mono text-[13px] font-medium text-white">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-brand-600 transition group-hover:rotate-6 group-hover:scale-110"><Icon name={s.icon} size={26} /></span>
              </div>
              <h3 className="mt-8 text-3xl font-black leading-none">{s.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
