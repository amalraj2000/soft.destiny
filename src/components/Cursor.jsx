import { useEffect, useMemo, useRef } from 'react'
import { gsap, reduced } from '../lib/motion.js'
import { SEASONS, currentSeason } from '../lib/season.js'

const INTERACTIVE = 'a, button, summary, [role="button"], label, select, input, textarea'

// King Mahabali (Maveli): crown, moustache, round belly and the traditional umbrella.
function Maveli() {
  return (
    <svg viewBox="0 0 48 52" width="38" height="41" aria-hidden="true">
      <path d="M4 14C4 5 14 1 24 1s20 4 20 13Z" fill="#c1272d" stroke="#e8b923" strokeWidth="1.5" />
      <path d="M24 1v-1M14 13c1-6 4-10 10-12M34 13c-1-6-4-10-10-12" stroke="#e8b923" strokeWidth="1" fill="none" />
      <path d="M24 14v8" stroke="#6b4a1e" strokeWidth="1.5" />
      <path d="M15 24l2-5 3 3 4-6 4 6 3-3 2 5Z" fill="#e8b923" stroke="#b8860b" strokeWidth=".8" />
      <circle cx="24" cy="29" r="7" fill="#c68642" />
      <circle cx="21.2" cy="27.8" r="1" fill="#2b1a0a" /><circle cx="26.8" cy="27.8" r="1" fill="#2b1a0a" />
      <path d="M16 31c3-3 6-1 8 0 2-1 5-3 8 0-2 4-6 3-8 1-2 2-6 3-8-1Z" fill="#fff" stroke="#d6d6d6" strokeWidth=".5" />
      <ellipse cx="24" cy="42" rx="9" ry="8" fill="#c68642" />
      <path d="M15 44c3 5 15 5 18 0v3c-3 4-15 4-18 0Z" fill="#fff8e1" stroke="#e8b923" strokeWidth="1" />
      <path d="M22 36h4v6h-4Z" fill="#e8b923" opacity=".7" />
    </svg>
  )
}

// Soft follower dot (desktop mouse only). During Christmas / Onam / Vishu it becomes a festive
// icon, and clicking sprinkles a few themed sparkles.
export default function Cursor() {
  const ref = useRef(null)
  const season = useMemo(() => SEASONS[currentSeason()] ?? null, [])

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reduced()) return
    const el = ref.current
    el.style.visibility = 'visible' // hidden by CSS until the follower is actually running
    // Festive icons sit just below-right of the pointer; the plain dot is centred on it.
    gsap.set(el, { xPercent: season ? 0 : -50, yPercent: season ? 0 : -50, scale: 0 })
    const qx = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' })
    const qy = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' })
    let visible = false, hover = false, down = false
    const apply = () => {
      gsap.to(el, { scale: visible ? (down ? 0.8 : 1) : 0, duration: 0.35, ease: 'power3.out', overwrite: 'auto' })
      el.dataset.hover = hover ? '1' : ''
    }
    const burst = (x, y) => {
      if (!season) return
      for (let i = 0; i < 8; i++) {
        const p = document.createElement('span')
        p.textContent = season.burst[i % season.burst.length]
        p.setAttribute('aria-hidden', 'true')
        p.className = 'cursor-spark'
        document.body.appendChild(p)
        const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.5
        const d = 36 + Math.random() * 44
        gsap.fromTo(p, { x, y, scale: 0.4, autoAlpha: 1, rotate: 0 }, {
          x: x + Math.cos(a) * d, y: y + Math.sin(a) * d - 10, scale: 0.9 + Math.random() * 0.5,
          rotate: (Math.random() - 0.5) * 120, duration: 0.5, ease: 'power3.out',
          onComplete: () => gsap.to(p, { autoAlpha: 0, y: '+=24', duration: 0.5, onComplete: () => p.remove() }),
        })
      }
    }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      if (!visible) { gsap.set(el, { x: e.clientX, y: e.clientY }); visible = true; apply() }
      qx(e.clientX); qy(e.clientY)
      const h = !!(e.target instanceof Element && e.target.closest(INTERACTIVE))
      if (h !== hover) { hover = h; apply() }
    }
    const leave = () => { visible = false; apply() }
    const dn = (e) => { down = true; apply(); if (e.pointerType === 'mouse') burst(e.clientX, e.clientY) }
    const up = () => { down = false; apply() }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', dn)
    window.addEventListener('pointerup', up)
    window.addEventListener('blur', leave)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', dn)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('blur', leave)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.querySelectorAll('.cursor-spark').forEach((n) => n.remove())
    }
  }, [season])

  return (
    <div ref={ref} aria-hidden className="cursor-dot" data-season={season ? season.name.toLowerCase() : undefined}>
      {season && <span className="cursor-ico">{season.icon === 'maveli' ? <Maveli /> : season.icon}</span>}
    </div>
  )
}
