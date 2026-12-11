import Reveal from './Reveal.jsx'
import SplitText from './SplitText.jsx'

export default function SectionHeading({ eyebrow, title, text, center = true, onDark = false }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <Reveal>
          <p className={`inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[.18em] ${onDark ? 'text-lime' : 'text-brand-600'}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${onDark ? 'bg-lime' : 'bg-brand-600'}`} />{eyebrow}
          </p>
        </Reveal>
      )}
      <SplitText as="h2" className={`mt-3 text-4xl font-black leading-[.95] sm:text-6xl ${onDark ? '!text-white' : ''}`}>{title}</SplitText>
      {text && <Reveal delay={150}><p className={`mt-5 text-base sm:text-lg ${onDark ? 'text-[#c9bbc4]' : 'text-slate-600'}`}>{text}</p></Reveal>}
    </div>
  )
}
