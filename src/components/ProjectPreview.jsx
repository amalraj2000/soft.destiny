import { useEffect, useRef } from 'react'
import { X, Check, MessageCircle } from 'lucide-react'
import MockScreen from './MockScreen.jsx'
import Button from './Button.jsx'
import { techs, kindLabel } from '../data/learning.js'
import { waLink } from '../data/site.js'

export default function ProjectPreview({ project, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    if (!project) return
    const prev = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); prev?.focus?.() }
  }, [project, onClose])

  if (!project) return null
  const tech = techs.find((t) => t.id === project.tech)
  const isIntern = project.kind === 'internship'
  const enquiry = `Hi softDestiny, I'm interested in the "${project.title}" (${tech.name}) ${isIntern ? 'internship project' : kindLabel[project.kind].toLowerCase()}.`
  const formType = isIntern ? 'Internship' : 'Academic project'
  const gets = isIntern
    ? ['Build this project during your internship', 'Guided by us in your chosen technology']
    : ['The complete project, ready to run', 'The full project idea and documentation', 'An online class explaining how it works', 'Delivered online in 1 week']

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="proj-title">
      <div className="absolute inset-0 animate-fade-up bg-black/60" onClick={onClose} />
      <div data-lenis-prevent className="relative max-h-[92dvh] w-full max-w-3xl animate-fade-up overflow-y-auto rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl">
        <div className="bg-plum p-5 pt-12 sm:p-8 sm:pt-12"><MockScreen id={project.id} accent={tech.accent} title={project.title} /></div>
        <button ref={closeRef} onClick={onClose} aria-label="Close" className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-plum hover:bg-white"><X size={18} /></button>
        <div className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[.14em] text-brand-600">{kindLabel[project.kind]} · {tech.name}</p>
          <h2 id="proj-title" className="mt-2 text-4xl font-black leading-none">{project.title}</h2>
          <p className="mt-3 text-slate-600">{project.summary}</p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[.16em] text-plum">What it does</h3>
              <ul className="mt-3 space-y-2">{project.features.map((f) => <li key={f} className="flex gap-2 text-sm text-slate-700"><Check size={18} className="mt-0.5 shrink-0 text-brand-600" />{f}</li>)}</ul>
            </div>
            <div>
              <h3 className="font-mono text-xs font-medium uppercase tracking-[.16em] text-plum">{isIntern ? 'What you do' : 'What you get'}</h3>
              <ul className="mt-3 space-y-2">{gets.map((f) => <li key={f} className="flex gap-2 text-sm text-slate-700"><Check size={18} className="mt-0.5 shrink-0 text-brand-600" />{f}</li>)}</ul>
              <h3 className="mt-5 font-mono text-xs font-medium uppercase tracking-[.16em] text-plum">Tech stack</h3>
              <ul className="mt-3 flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="rounded-sm bg-tint px-2 py-1 font-mono text-[11px] text-plum">{s}</li>)}</ul>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button as="a" href={waLink(enquiry)} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto"><MessageCircle size={16} /> Enquire on WhatsApp</Button>
            <Button to={`/contact?type=${encodeURIComponent(formType)}&msg=${encodeURIComponent(enquiry)}`} variant="secondary" className="w-full sm:w-auto" onClick={onClose}>Send an enquiry</Button>
          </div>
          <p className="mt-4 text-xs text-slate-500">This is a sample project idea. We agree the final scope with you.</p>
        </div>
      </div>
    </div>
  )
}
