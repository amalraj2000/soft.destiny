import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'
import Button from './Button.jsx'
import SplitText from './SplitText.jsx'

export default function ContactBanner() {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-16">
      <Reveal dir="zoom" className="mx-auto max-w-6xl 2xl:max-w-7xl overflow-hidden rounded-2xl bg-plum px-5 py-14 text-center text-white sm:px-12 sm:py-20">
        <SplitText as="h2" className="mx-auto max-w-2xl text-4xl font-black leading-[.95] !text-white sm:text-6xl">Ready to build something that works for your business?</SplitText>
        <p className="mx-auto mt-5 max-w-xl text-[#c9bbc4]">Tell us about your idea. Get a tailored solution, a clear project estimate and a free consultation.</p>
        <div className="mt-8 flex justify-center">
          <Button to="/contact" variant="lime">Contact Us <ArrowRight size={16} /></Button>
        </div>
      </Reveal>
    </section>
  )
}
