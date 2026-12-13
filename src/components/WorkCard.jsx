import { ArrowUpRight } from 'lucide-react'

export default function WorkCard({ work, onOpen, showMedia = true }) {
  return (
    <button onClick={() => onOpen(work)} className="group flex flex-col overflow-hidden rounded-xl border border-plum/10 bg-white text-left shadow-[0_20px_40px_#2b142633] transition duration-500 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime">
      {showMedia && <div className={`work-media relative flex h-48 items-center justify-center bg-gradient-to-br ${work.gradient} p-5`}>
        {work.image
          ? <img src={work.image} alt={`${work.title} logo`} className={work.imageShape === 'wide' ? 'max-h-full w-auto max-w-full object-contain' : `h-full w-auto ${work.imageShape === 'square' ? 'rounded-2xl' : 'rounded-full'} shadow-md`} loading="lazy" />
          : <span className="text-2xl font-extrabold text-white drop-shadow">{work.title}</span>}
        <ArrowUpRight className="absolute right-4 top-4 text-white opacity-0 transition group-hover:opacity-100" />
      </div>}
      <div className="relative flex flex-1 flex-col p-5">
        {!showMedia && <>
          <h3 className="pr-8 text-3xl font-black leading-none">{work.title}</h3>
          <ArrowUpRight size={20} className="absolute right-5 top-5 text-brand-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </>}
        {showMedia && <h3 className="text-xl font-black leading-tight">{work.title}</h3>}
        <p className={`${showMedia ? 'mt-1 ' : 'mt-3 '}font-mono text-[11px] font-medium uppercase tracking-[.14em] text-brand-600`}>{work.type}</p>
        <p className="mt-2 flex-1 text-sm text-slate-600">{work.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {work.tech.map((t) => <li key={t} className="rounded-sm bg-tint px-2 py-1 font-mono text-[11px] text-plum">{t}</li>)}
        </ul>
      </div>
    </button>
  )
}
