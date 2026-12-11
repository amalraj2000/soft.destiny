// Generated cover art (no stock photos): plum gradient, grid lines and the category as a big serif word.
const tone = { Business: ['#8a2468', '#2b1426'], Students: ['#3a6b1f', '#2b1426'] }

export default function PostCover({ category, className = '' }) {
  const [a, b] = tone[category] || ['#6f1c54', '#2b1426']
  return (
    <div aria-hidden className={`relative overflow-hidden ${className}`} style={{ background: `linear-gradient(135deg, ${a}, ${b} 70%)` }}>
      <div className="absolute inset-0 opacity-[.14]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
      <div className="absolute -right-6 -top-10 h-40 w-40 rounded-full bg-lime/20 blur-2xl" />
      <p className="absolute bottom-3 left-5 font-serif text-5xl leading-none text-white/90 sm:text-6xl">{category.toLowerCase()}</p>
      <span className="absolute right-4 top-4 rounded-sm bg-lime px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-plum">{category}</span>
    </div>
  )
}
