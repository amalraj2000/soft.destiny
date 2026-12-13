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
import ClientStrip from '../components/ClientStrip.jsx'
import Testimonials from '../components/Testimonials.jsx'
import FAQ from '../components/FAQ.jsx'
import LearnTeaser from '../components/LearnTeaser.jsx'
import BlogTeaser from '../components/BlogTeaser.jsx'

export default function Home() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])
  const featured = works.slice(0, 6)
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
      <section data-hero className="relative overflow-hidden bg-plum text-[#f4eef2]">
        <Parallax aria-hidden speed={0.25} className="pointer-events-none absolute -top-40 left-1/2 h-[26rem] w-[52rem] -translate-x-1/2"><div className="h-full w-full rounded-full bg-brand-600/35 blur-3xl" /></Parallax>
        <Parallax aria-hidden speed={0.5} className="pointer-events-none absolute right-0 top-48 h-64 w-64"><div className="h-full w-full rounded-full bg-lime/10 blur-3xl" /></Parallax>
        <div data-hero-copy className="relative mx-auto max-w-5xl px-4 pt-16 text-center sm:px-6 sm:pt-24">
          <p data-tag className="mx-auto inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[.16em] text-[#e6d8e1]">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Web development · Kozhikode, Kerala
          </p>
          <h1 data-hero-title className="mt-7 text-[clamp(3rem,7.4vw,6.75rem)] font-black leading-[.88] tracking-tight !text-white">
            Affordable websites for <em className="font-serif text-lime">your business</em>, deployed fast
          </h1>
          <p data-hero-fade className="mx-auto mt-7 max-w-2xl text-base text-[#c9bbc4] sm:text-lg">
            We build modern websites, online stores and web apps at a price that works for you, and deploy them fast so you can start running your business online.
          </p>
          <div data-hero-fade className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/contact" variant="lime" className="w-full sm:w-auto">Contact Us <ArrowRight size={16} /></Button>
            <Button to="/works" variant="outlineLight" className="w-full sm:w-auto">View Our Works</Button>
          </div>
        </div>

        <div data-hero-fade className="relative mx-auto mt-16 max-w-4xl px-4 sm:px-6">
          <div className="absolute -top-5 left-6 z-10 hidden animate-float rounded-sm bg-lime px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-plum shadow-float sm:block">Mobile friendly</div>
          <div style={{ animationDelay: '1.5s' }} className="absolute -right-0 top-24 z-10 hidden animate-float rounded-sm bg-white px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-plum shadow-float md:block">SEO ready</div>
          <div className="overflow-hidden rounded-t-xl border border-white/10 border-b-0 bg-[#351c30] shadow-[0_-20px_60px_#14081266]">
            <div className="flex items-center gap-2 border-b border-white/10 bg-deep px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              <span className="mx-auto flex items-center gap-2 rounded-sm bg-white/5 px-4 py-1 font-mono text-[11px] text-[#c9bbc4]"><span className="h-1.5 w-1.5 rounded-full bg-lime" /> yourbusiness.in</span>
            </div>
            <div className="grid gap-6 p-6 text-left sm:grid-cols-5 sm:p-10">
              <div className="sm:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[.16em] text-lime">Live · deployed</p>
                <p className="mt-3 font-display text-4xl font-black leading-[.95] text-white sm:text-5xl">Your brand,<br />online <em className="font-serif text-[#e08bc4]">today</em>.</p>
                <div className="mt-6 space-y-2.5"><div className="h-2.5 w-11/12 rounded-full bg-white/10" /><div className="h-2.5 w-9/12 rounded-full bg-white/10" /><div className="h-2.5 w-7/12 rounded-full bg-white/10" /></div>
                <span className="mt-7 inline-flex rounded-md bg-lime px-4 py-2 text-sm font-semibold text-plum">Get started</span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:col-span-2">
                {['Home', 'Shop', 'Blog', 'Contact'].map((t, i) => (
                  <div key={t} className="rounded-lg border border-white/10 bg-white/5 p-3">
                    <div className={`h-12 rounded-md ${i % 2 ? 'bg-brand-600/60' : 'bg-white/10'}`} />
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-[#c9bbc4]">{t}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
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

      <section className="bg-plum py-16 sm:py-24">
        <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
          <SectionHeading onDark eyebrow="Our works" title="Our latest work" text="Real projects we have built and launched." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((w) => <div key={w.id} data-card className="flex"><WorkCard work={w} onOpen={setActive} showMedia={false} /></div>)}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="/works" className="inline-flex items-center gap-1 font-semibold text-lime hover:underline">See all projects <ArrowRight size={16} /></Link>
          </Reveal>
        </div>
      </section>
      <WorkModal work={active} onClose={close} />
      <LearnTeaser />
      <ClientStrip />
      <Testimonials />
      <BlogTeaser />
      <FAQ />
      <ContactBanner />
    </div>
  )
}
