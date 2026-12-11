// Generated artwork for project previews: a small browser window whose layout varies per project.
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)

export default function MockScreen({ id, accent, title, compact = false }) {
  const h = hash(id)
  const layout = h % 3 // 0 sidebar dashboard, 1 hero + cards, 2 table
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-deep shadow-float" aria-hidden>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="mx-auto max-w-[60%] truncate rounded-sm bg-white/5 px-3 py-0.5 font-mono text-[9px] text-[#c9bbc4]">{title}</span>
      </div>
      <div className={`grid gap-2 p-3 ${compact ? 'h-36' : 'h-52 sm:h-64 sm:p-4'}`} style={{ gridTemplateColumns: layout === 0 ? '28% 1fr' : '1fr' }}>
        {layout === 0 && (
          <div className="space-y-2 rounded-md bg-white/5 p-2">
            <div className="h-2 w-8 rounded-full" style={{ background: accent }} />
            {[0, 1, 2, 3].map((i) => <div key={i} className="h-1.5 rounded-full bg-white/15" style={{ width: `${90 - i * 12}%` }} />)}
          </div>
        )}
        <div className="flex min-w-0 flex-col gap-2">
          {layout === 1 && (
            <div className="rounded-md p-3" style={{ background: `linear-gradient(135deg, ${accent}55, transparent)` }}>
              <div className="h-2.5 w-2/3 rounded-full bg-white/70" /><div className="mt-2 h-1.5 w-1/2 rounded-full bg-white/30" />
              <div className="mt-3 h-4 w-14 rounded-sm" style={{ background: accent }} />
            </div>
          )}
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-md bg-white/5 p-2">
                <div className="h-1.5 w-8 rounded-full bg-white/20" />
                <div className="mt-2 h-3 rounded-sm" style={{ background: accent, opacity: 0.35 + ((h >> i) % 4) * 0.15, width: `${40 + ((h >> (i + 2)) % 5) * 12}%` }} />
              </div>
            ))}
          </div>
          <div className="flex-1 space-y-1.5 rounded-md bg-white/5 p-2">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                <span className="h-1.5 rounded-full bg-white/15" style={{ width: `${85 - ((h >> i) % 5) * 11}%` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
