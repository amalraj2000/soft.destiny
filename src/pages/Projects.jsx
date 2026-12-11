import { useCallback, useMemo, useState } from 'react'
import { MessageCircle, PackageCheck, Lightbulb, MonitorPlay, Timer } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import ProjectPreview from '../components/ProjectPreview.jsx'
import ContactBanner from '../components/ContactBanner.jsx'
import { techs, projects } from '../data/learning.js'
import { waLink } from '../data/site.js'

const gets = [
  [PackageCheck, 'The complete project', 'A finished, working project ready to run and submit.'],
  [Lightbulb, 'The full project idea', 'You get the whole idea, flow and structure behind it.'],
  [MonitorPlay, 'An online class', 'A class that explains how the project works, so you can present it with confidence.'],
  [Timer, 'Ready in 1 week', 'Delivered online within one week.'],
]

const pill = (on) => `rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${on ? 'bg-brand-600 text-white shadow-sm' : 'border border-slate-300 bg-white text-slate-700 hover:border-brand-600 hover:text-brand-700'}`

export default function Projects() {
  const [active, setActive] = useState(null)
  const [tech, setTech] = useState('all')
  const [kind, setKind] = useState('all')
  const close = useCallback(() => setActive(null), [])
  const list = useMemo(() => projects.filter((p) => p.kind !== 'internship' && (tech === 'all' || p.tech === tech) && (kind === 'all' || p.kind === kind)), [tech, kind])

  return (
    <>
      <PageHeader eyebrow="Student projects" title="Academic projects for college students"
        text="Mini projects and main projects in Python Django, MERN stack, Next.js and PHP Laravel. Delivered online in 1 week." />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="What you get" title="Everything you need to submit" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {gets.map(([Ico, t, d], i) => (
              <Reveal as="article" delay={i * 100} key={t} className="rounded-xl border border-plum/10 bg-white p-6 shadow-[0_20px_40px_#2b142614]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-7 items-center rounded-sm bg-brand-600 px-2.5 font-mono text-[13px] font-medium text-white">{String(i + 1).padStart(2, '0')}</span>
                  <Ico size={26} className="text-brand-600" />
                </div>
                <h3 className="mt-8 text-3xl font-black leading-none">{t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-tint py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Preview projects" title="Browse project ideas" text="Mini projects and main projects across all our technologies. Tap one to preview it." />

          <div className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by technology">
            <button className={pill(tech === 'all')} aria-pressed={tech === 'all'} onClick={() => setTech('all')}>All technologies</button>
            {techs.map((t) => <button key={t.id} className={pill(tech === t.id)} aria-pressed={tech === t.id} onClick={() => setTech(t.id)}>{t.name}</button>)}
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by type">
            {[['all', 'Mini & main'], ['mini', 'Mini projects'], ['main', 'Main projects']].map(([k, l]) => <button key={k} className={pill(kind === k)} aria-pressed={kind === k} onClick={() => setKind(k)}>{l}</button>)}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <div key={p.id} className="flex"><ProjectCard project={p} onOpen={setActive} /></div>)}
          </div>
          {list.length === 0 && <p className="mt-10 text-center text-slate-600">No projects match that filter.</p>}

          <div className="mt-14 rounded-xl bg-plum p-8 text-center sm:p-12">
            <h3 className="text-3xl font-black !text-white sm:text-5xl">Need a different topic?</h3>
            <p className="mx-auto mt-3 max-w-xl text-[#c9bbc4]">Tell us your technology and idea, or ask for a quote on any project. We reply within one business day.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Button as="a" href={waLink("Hi softDestiny, I'm a college student looking for an academic project.")} target="_blank" rel="noopener noreferrer" variant="lime"><MessageCircle size={16} /> Message us on WhatsApp</Button>
              <Button to="/contact?type=Academic%20project" variant="outlineLight">Send an enquiry</Button>
            </div>
          </div>
        </div>
      </section>

      <ProjectPreview project={active} onClose={close} />
      <ContactBanner />
    </>
  )
}
