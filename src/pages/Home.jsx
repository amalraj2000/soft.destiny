import { ArrowRight, MapPin } from 'lucide-react'
import Button from '../components/Button.jsx'
import Stats from '../components/Stats.jsx'
import Services from '../components/Services.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import WorkCard from '../components/WorkCard.jsx'
import WorkModal from '../components/WorkModal.jsx'
import ContactBanner from '../components/ContactBanner.jsx'
import { works } from '../data/works.js'
import { useState, useCallback, useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, EASE, reduced, splitWords, onIntroDone } from '../lib/motion.js'
import Reveal from '../components/Reveal.jsx'
import Parallax from '../components/Parallax.jsx'
import { Link } from 'react-router-dom'

export default function Home() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])
  const featured = works
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reduced()) return
    const restores = []
    const ctx = gsap.context(() => {
      // --- Hero intro: masked headline words, badge pop, then the rest fades up ---
      const h1 = root.current.querySelector('[data-hero-title]')
      const hero = splitWords(h1)
      restores.push(hero.restore)
      const intro = gsap.timeline({ paused: true, defaults: { ease: EASE } })
        .from(hero.words, { yPercent: 110, duration: 1.1, stagger: 0.06 })
        .from('[data-tag]', { y: -24, scale: 0.6, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.7)' }, 0.1)
        .from('[data-hero-fade]', { y: 16, autoAlpha: 0, duration: 0.7, stagger: 0.08 }, '-=0.7')
      onIntroDone(() => intro.play())

      // Hero copy drifts up and dims as you scroll away from it.
      gsap.to('[data-hero-copy]', { autoAlpha: 0.15, y: -60, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: '+=520', scrub: true } })

      // --- Statement: words light up one after another as you scroll ---
      const st = root.current.querySelector('[data-words]')
      const sw = splitWords(st, { mask: false })
      restores.push(sw.restore)
      gsap.to(sw.words, {
        '--p': 1, ease: 'none', duration: 1, stagger: 3 / sw.words.length,
        scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: 0.5 },
      })

      // --- Work cards rise in batches; their media settles from a zoom as they scroll ---
      gsap.set('[data-card]', { y: 56, autoAlpha: 0 })
      ScrollTrigger.batch('[data-card]', {
        start: 'top 88%', once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, ease: EASE, overwrite: true }),
      })
      gsap.utils.toArray('[data-card] .work-media > *:not(svg)').forEach((m) => {
        gsap.fromTo(m, { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: m.closest('[data-card]'), start: 'top bottom', end: 'center center', scrub: true } })
      })
    }, root)

    // Everything below depends on final layout; re-measure once fonts/images settle.
    const refresh = () => ScrollTrigger.refresh()
    const t = setTimeout(refresh, 150)
    document.fonts?.ready.then(refresh)
    return () => { clearTimeout(t); ctx.revert(); restores.forEach((r) => r()) }
  }, [])

  return (
    <div ref={root}>
      <section data-hero className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <Parallax aria-hidden speed={0.25} className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[48rem] -translate-x-1/2"><div className="h-full w-full animate-pulse rounded-full bg-brand-500/15 blur-3xl" /></Parallax>
        <Parallax aria-hidden speed={0.5} className="pointer-events-none absolute right-0 top-40 h-64 w-64"><div className="h-full w-full rounded-full bg-cyan-400/15 blur-3xl" /></Parallax>
        <Parallax aria-hidden speed={0.35} className="pointer-events-none absolute bottom-0 left-0 h-64 w-64"><div className="h-full w-full rounded-full bg-violet-400/15 blur-3xl" /></Parallax>
        <div data-hero-copy className="relative mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-28">
          <p data-tag className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-700">
            <MapPin size={14} /> Web development company in Kerala, India
          </p>
          <h1 data-hero-title className="mt-6 text-[2rem] font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Affordable websites for <span className="text-shimmer">your business</span>, deployed fast
          </h1>
          <p data-hero-fade className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-600">
            We build modern websites, online stores and web apps at a price that works for you — and deploy them fast, so you can start running your business online.
          </p>
          <div data-hero-fade className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/contact" className="w-full sm:w-auto">Contact Us <ArrowRight size={16} /></Button>
            <Button to="/works" variant="secondary" className="w-full sm:w-auto">View Our Works</Button>
          </div>
          <dl data-hero-fade className="mx-auto mt-10 sm:mt-14 grid max-w-md grid-cols-2 gap-4 text-center">
            {[['Affordable', 'Fair pricing'], ['Fast', 'Quick deployment']].map(([a, b]) => (
              <div key={a}><dt className="text-xl font-bold text-slate-900 sm:text-2xl">{a}</dt><dd className="text-xs text-slate-500">{b}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <Stats />

      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p data-words className="sw-text text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            We build <em>fast, affordable</em> websites and web apps for businesses across Kerala, so you can start <em>selling online</em> sooner.
          </p>
        </div>
      </section>
      <Services />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Our works" title="Our latest work" text="Real projects we have built and launched." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((w) => <div key={w.id} data-card className="flex"><WorkCard work={w} onOpen={setActive} showMedia={false} /></div>)}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/works" className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">See all projects <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
      <WorkModal work={active} onClose={close} />
      <ContactBanner />
    </div>
  )
}
