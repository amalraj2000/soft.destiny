import { Link } from 'react-router-dom'

// Always drawn for dark backgrounds (nav, drawer, footer).
export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="softDestiny home">
      <img src="/logo-mark.webp" alt="" width="46" height="40" className="h-9 w-auto" />
      <span className="font-display text-[1.65rem] font-extrabold leading-none tracking-tight">
        <span className="text-lime">soft</span><span className="text-white">Destiny</span>
      </span>
    </Link>
  )
}
