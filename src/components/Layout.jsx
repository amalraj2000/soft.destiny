import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import Lenis from 'lenis'
import Loader from './Loader.jsx'
import { setMeta } from '../lib/meta.js'
import RouteLoader from './RouteLoader.jsx'
import Cursor from './Cursor.jsx'
import WhatsAppButton from './WhatsAppButton.jsx'
import { gsap, ScrollTrigger, reduced, onIntroDone, introIsDone } from '../lib/motion.js'
import ScrollProgress from './ScrollProgress.jsx'

const PAGE_META = {
  '/': ['softDestiny | Web Development Company in Kozhikode, Kerala', 'softDestiny builds fast, affordable websites, online stores and web apps for businesses in Kerala. We also offer student internships and academic projects.'],
  '/about': ['About | softDestiny', 'Learn about softDestiny, a web development company in Kozhikode, Kerala building practical, affordable web solutions.'],
  '/works': ['Our Works | softDestiny', 'Websites and web apps built and launched by softDestiny.'],
  '/internships': ['Internships | softDestiny', '1, 2 and 3 month internships in Python Django, MERN stack, Next.js and PHP Laravel at ₹5,000, ₹10,000 and ₹15,000.'],
  '/projects': ['Academic Projects for College Students | softDestiny', 'Mini and main projects in Python Django, MERN, Next.js and PHP Laravel, delivered online in 1 week with the full idea and an online class.'],
  '/tools': ['Free Tools | softDestiny', 'Free website cost calculator, word counter, mockup preview, name ideas and password generator.'],
  '/contact': ['Contact Us | softDestiny', 'Contact softDestiny in Kozhikode, Kerala by phone, WhatsApp, email or the enquiry form.'],
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    if (pathname.startsWith('/blog')) return // blog pages set their own title
    const m = PAGE_META[pathname.replace(/\/$/, '') || '/']
    if (m) setMeta(m[0], m[1])
  }, [pathname])

  // Smooth, eased scrolling (skipped for users who prefer reduced motion).
  useEffect(() => {
    if (reduced()) return
    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    // Hold scrolling while the loader curtain is up.
    if (!introIsDone()) { lenis.stop(); onIntroDone(() => lenis.start()) }
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => { window.removeEventListener('load', refresh); gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null }
  }, [])
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
      <Loader />
      <Cursor />
      <WhatsAppButton />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="flex-1"><Suspense fallback={<RouteLoader />}><Outlet /></Suspense></main>
      <Footer />
    </div>
  )
}
