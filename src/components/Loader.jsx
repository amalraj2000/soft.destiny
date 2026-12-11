import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, finishIntro, introIsDone } from '../lib/motion.js'

// First-visit intro: logo pops in, a counter runs, then the curtain slides up.
export default function Loader() {
  const [show] = useState(() => !introIsDone())
  const root = useRef(null)

  useLayoutEffect(() => {
    if (!show) return
    const ctx = gsap.context(() => {
      const n = { v: 0 }
      gsap.timeline({ onComplete: () => { setTimeout(() => root.current?.remove(), 50); finishIntro() } })
        .from('.ld-mark', { scale: 0.6, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.7)' })
        .from('.ld-name > span', { yPercent: 110, duration: 0.7, stagger: 0.08, ease: 'expo.out' }, '-=0.4')
        .to(n, { v: 100, duration: 1, ease: 'power2.inOut', onUpdate: () => { const c = root.current?.querySelector('.ld-count'); if (c) c.textContent = Math.round(n.v) } }, 0.2)
        .to('.ld-inner', { autoAlpha: 0, scale: 0.9, duration: 0.45, ease: 'power3.in' }, '+=0.1')
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
    }, root)
    return () => ctx.revert()
  }, [show])

  if (!show) return null
  return (
    <div ref={root} aria-hidden className="fixed inset-0 z-[300] grid place-items-center bg-brand-900 text-white">
      <div className="ld-inner flex flex-col items-center gap-5">
        <img src="/logo-mark.png" alt="" className="ld-mark h-16 w-auto" />
        <p className="ld-name flex overflow-hidden pb-1 text-3xl font-semibold tracking-tight">
          <span className="text-sky-300">soft</span><span className="font-bold">Destiny</span>
        </p>
        <p className="ld-count font-mono text-sm tabular-nums text-brand-100/70">0</p>
      </div>
    </div>
  )
}
