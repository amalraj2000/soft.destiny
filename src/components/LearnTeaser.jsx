import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import { internshipPlans, techs, rupees } from '../data/learning.js'

export default function LearnTeaser() {
  return (
    <section className="bg-tint py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="For students" title="Internships & academic projects" text="Learn by building, or get a complete project for your college submission." />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal className="flex flex-col rounded-xl bg-plum p-7 text-white sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[.16em] text-lime">Internships</p>
            <h3 className="mt-3 text-4xl font-black leading-none !text-white sm:text-5xl">1, 2 or 3 months</h3>
            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {internshipPlans.map((p) => (
                <div key={p.id} className="rounded-lg border border-white/10 bg-white/5 px-1 py-3 text-center sm:px-3">
                  <p className="font-display text-[1.65rem] font-black leading-none text-lime sm:text-4xl">{rupees(p.price)}</p>
                  <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#c9bbc4]">{p.label}</p>
                </div>
              ))}
            </div>
            <ul className="mt-6 flex flex-1 flex-wrap content-start gap-2">{techs.map((t) => <li key={t.id} className="rounded-sm bg-white/10 px-2 py-1 font-mono text-[11px] text-[#e6d8e1]">{t.name}</li>)}</ul>
            <Link to="/internships" className="mt-7 inline-flex items-center gap-1 font-semibold text-lime hover:underline">See internship plans <ArrowRight size={16} /></Link>
          </Reveal>
          <Reveal delay={120} className="flex flex-col rounded-xl border border-plum/10 bg-white p-7 shadow-[0_20px_40px_#2b142614] sm:p-9">
            <p className="font-mono text-xs uppercase tracking-[.16em] text-brand-600">Academic projects</p>
            <h3 className="mt-3 text-4xl font-black leading-none sm:text-5xl">Mini &amp; main projects for college</h3>
            <ul className="mt-6 flex-1 space-y-2 text-[15px] text-slate-700">
              <li>• Complete project with the full idea</li>
              <li>• An online class explaining how it works</li>
              <li>• Python Django, MERN, Next.js, PHP Laravel</li>
              <li>• Delivered online in 1 week</li>
            </ul>
            <Link to="/projects" className="mt-7 inline-flex items-center gap-1 font-semibold text-brand-600 hover:underline">Preview projects <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
