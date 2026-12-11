import Reveal from './Reveal.jsx'
import SplitText from './SplitText.jsx'

export default function SectionHeading({ eyebrow, title, text, center = true }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Reveal><p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p></Reveal>}
      <SplitText as="h2" className="mt-2 text-2xl font-bold sm:text-4xl">{title}</SplitText>
      {text && <Reveal delay={150}><p className="mt-4 text-base text-slate-600 sm:text-lg">{text}</p></Reveal>}
    </div>
  )
}
