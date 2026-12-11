import { useCallback, useState } from 'react'
import { Check, MessageCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectPreview from '../components/ProjectPreview.jsx'
import ContactBanner from '../components/ContactBanner.jsx'
import { internshipPlans, techs, projects, rupees } from '../data/learning.js'
import { waLink } from '../data/site.js'

const steps = [
  ['Pick a plan', 'Choose 1, 2 or 3 months, whatever fits your schedule.'],
  ['Choose your technology', 'Python Django, MERN stack, Next.js or PHP Laravel.'],
  ['Contact us', 'Message us on WhatsApp or send the form and we will confirm the details.'],
  ['Build a real project', 'Work on a project in your chosen technology with our guidance.'],
]

export default function Internships() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])
  const list = projects.filter((p) => p.kind === 'internship')

  return (
    <>
      <PageHeader eyebrow="Internships" title="Learn by building real projects"
        text="1, 2 or 3 month internships in Python Django, MERN stack, Next.js and PHP Laravel." />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Plans" title="Pick your duration" text="Simple pricing. The fee is for the whole internship." />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {internshipPlans.map((p, i) => (
              <Reveal as="article" delay={i * 110} key={p.id} className="flex flex-col rounded-xl border border-plum/10 bg-white p-7 shadow-[0_20px_40px_#2b142614]">
                <span className="inline-flex h-7 w-fit items-center rounded-sm bg-brand-600 px-2.5 font-mono text-[13px] font-medium text-white">{p.label}</span>
                <p className="mt-6 font-display text-7xl font-black leading-none text-plum">{rupees(p.price)}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-wider text-slate-500">for {p.months} {p.months > 1 ? 'months' : 'month'}</p>
                <p className="mt-5 text-[15px] text-slate-600">{p.blurb}</p>
                <ul className="mt-5 flex-1 space-y-2 text-sm text-slate-700">
                  <li className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-brand-600" />Choose your technology</li>
                  <li className="flex gap-2"><Check size={18} className="mt-0.5 shrink-0 text-brand-600" />Build a real project</li>
                </ul>
                <div className="mt-7 flex flex-col gap-2">
                  <Button as="a" href={waLink(`Hi softDestiny, I'd like to join the ${p.label} internship (${rupees(p.price)}).`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> Enquire on WhatsApp</Button>
                  <Button to={`/contact?type=Internship&msg=${encodeURIComponent(`I'd like to join the ${p.label} internship (${rupees(p.price)}). Technology: `)}`} variant="secondary">Send an enquiry</Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-plum py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading onDark eyebrow="Technologies" title="Choose your stack" text="Pick the technology you want to learn." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {techs.map((t, i) => (
              <Reveal delay={i * 100} key={t.id} className="rounded-xl border border-white/10 bg-raised p-6">
                <span className="block h-1.5 w-10 rounded-full" style={{ background: t.accent }} />
                <h3 className="mt-5 text-3xl font-black leading-none !text-white">{t.name}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">{t.tags.map((x) => <li key={x} className="rounded-sm bg-white/10 px-2 py-1 font-mono text-[11px] text-[#e6d8e1]">{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Internship projects" title="What you could build" text="Sample projects interns build. Tap one to preview what it does." />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((p, i) => <Reveal key={p.id} delay={i * 90} className="flex"><ProjectCard project={p} onOpen={setActive} /></Reveal>)}
          </div>
        </div>
      </section>

      <section className="bg-tint py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="How it works" title="Four simple steps" />
          <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <Reveal as="li" delay={i * 100} key={t} className="rounded-xl border border-plum/10 bg-white p-6">
                <span className="inline-flex h-7 items-center rounded-sm bg-brand-600 px-2.5 font-mono text-[13px] font-medium text-white">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-2xl font-black leading-none">{t}</h3>
                <p className="mt-2 text-sm text-slate-600">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ProjectPreview project={active} onClose={close} />
      <ContactBanner />
    </>
  )
}
