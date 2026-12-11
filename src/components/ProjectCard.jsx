import { ArrowUpRight } from 'lucide-react'
import MockScreen from './MockScreen.jsx'
import { techs, kindLabel } from '../data/learning.js'

export default function ProjectCard({ project, onOpen }) {
  const tech = techs.find((t) => t.id === project.tech)
  return (
    <button onClick={() => onOpen(project)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-plum/10 bg-white text-left shadow-[0_20px_40px_#2b142614] transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_#2b142630] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600">
      <div className="bg-plum p-4"><MockScreen id={project.id} accent={tech.accent} title={project.title} compact /></div>
      <div className="relative flex flex-1 flex-col p-5">
        <ArrowUpRight size={20} className="absolute right-5 top-5 text-brand-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        <p className="pr-7 font-mono text-[11px] font-medium uppercase tracking-[.14em] text-brand-600">{kindLabel[project.kind]} · {tech.short}</p>
        <h3 className="mt-2 pr-6 text-2xl font-black leading-none">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-slate-600">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => <li key={s} className="rounded-sm bg-tint px-2 py-1 font-mono text-[11px] text-plum">{s}</li>)}
        </ul>
      </div>
    </button>
  )
}
