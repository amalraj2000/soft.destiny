export default function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="relative overflow-hidden bg-plum py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[.18em] text-lime"><span className="h-1.5 w-1.5 rounded-full bg-lime" />{eyebrow}</p>
        <h1 className="mt-4 animate-fade-up text-5xl font-black leading-[.92] !text-white sm:text-7xl">{title}</h1>
        <p style={{ animationDelay: '150ms' }} className="mx-auto mt-6 max-w-2xl animate-fade-up text-base text-[#c9bbc4] sm:text-lg">{text}</p>
      </div>
    </section>
  )
}
