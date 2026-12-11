import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Button from '../components/Button.jsx'
import { reduced } from '../lib/motion.js'

// What the "terminal" types: cmd lines are typed key by key, out lines appear after a beat.
const script = (path) => [
  { t: 'cmd', s: `curl -I softdestiny.com${path}` },
  { t: 'out', s: 'HTTP/2 404 Not Found', c: 'text-red-300' },
  { t: 'cmd', s: `grep -r "${path}" ./src/pages` },
  { t: 'out', s: 'grep: no matching route found', c: 'text-[#a794a1]' },
  { t: 'cmd', s: 'git checkout home' },
  { t: 'out', s: "Switched to page 'home' ✓  (click the button below)", c: 'text-lime' },
]

function useTerminal(lines) {
  const [shown, setShown] = useState([])   // finished lines
  const [typing, setTyping] = useState('')  // current cmd, partially typed
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (reduced()) { setShown(lines); setDone(true); return }
    let dead = false
    const wait = (ms) => new Promise((r) => setTimeout(r, ms))
    ;(async () => {
      await wait(500)
      for (const line of lines) {
        if (dead) return
        if (line.t === 'cmd') {
          for (let i = 1; i <= line.s.length; i++) {
            if (dead) return
            setTyping(line.s.slice(0, i))
            await wait(28 + Math.random() * 45)
          }
          await wait(280)
          setTyping('')
        } else await wait(220)
        if (dead) return
        setShown((s) => [...s, line])
      }
      if (!dead) setDone(true)
    })()
    return () => { dead = true }
  }, [lines])

  return { shown, typing, done }
}

export default function NotFound() {
  const { pathname } = useLocation()
  const path = pathname.length > 38 ? `${pathname.slice(0, 37)}…` : pathname
  const [lines] = useState(() => script(path))
  const { shown, typing, done } = useTerminal(lines)

  return (
    <section className="relative grid min-h-[78vh] place-items-center overflow-hidden bg-plum px-4 py-20 text-center">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-600/30 blur-3xl" />
      <div className="relative w-full max-w-2xl">
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[.18em] text-lime"><span className="h-1.5 w-1.5 rounded-full bg-lime" />Error 404</p>
        <h1 className="mt-4 text-5xl font-black leading-[.92] !text-white sm:text-7xl">This page <em className="font-serif text-lime">wandered off</em>.</h1>

        <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-deep text-left shadow-float" role="img" aria-label={`Terminal: the page ${pathname} was not found`}>
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-yellow-300/70" /><span className="h-2.5 w-2.5 rounded-full bg-lime/70" />
            <span className="mx-auto font-mono text-[11px] text-[#a794a1]">~/softdestiny — zsh</span>
          </div>
          <div className="min-h-[15rem] space-y-1.5 p-5 font-mono text-[13px] leading-relaxed sm:text-sm" aria-hidden>
            {shown.map((l, i) => (
              l.t === 'cmd'
                ? <p key={i} className="break-all text-white"><span className="text-lime">➜ </span><span className="text-[#e08bc4]">~ </span>{l.s}</p>
                : <p key={i} className={`break-words ${l.c}`}>{l.s}</p>
            ))}
            <p className="break-all text-white">
              <span className="text-lime">➜ </span><span className="text-[#e08bc4]">~ </span>{typing}
              <span className="ml-0.5 inline-block h-[1.05em] w-[.55em] translate-y-[.15em] animate-pulse bg-lime" />
            </p>
          </div>
        </div>

        <div className={`mt-9 flex flex-col justify-center gap-3 transition duration-700 sm:flex-row ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-40'}`}>
          <Button to="/" variant="lime">Back to Home <ArrowRight size={16} /></Button>
          <Button to="/contact" variant="outlineLight">Contact us</Button>
        </div>
      </div>
    </section>
  )
}
