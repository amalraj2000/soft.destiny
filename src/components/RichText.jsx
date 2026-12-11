import { Link } from 'react-router-dom'

// Renders text with [label](/path) or [label](https://...) links.
export default function RichText({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return parts.map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!m) return p
    const [, label, href] = m
    const cls = 'font-semibold text-brand-600 underline decoration-brand-600/30 underline-offset-2 hover:decoration-brand-600'
    return href.startsWith('/')
      ? <Link key={i} to={href} className={cls}>{label}</Link>
      : <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
  })
}
