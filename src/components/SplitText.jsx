import { useLayoutEffect, useRef } from 'react'
import { gsap, EASE, reduced, splitWords } from '../lib/motion.js'

// Heading whose words slide up out of a mask when it scrolls into view.
// Children must be static text / inline markup.
export default function SplitText({ as: Tag = 'h2', className = '', children, ...props }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (reduced()) return
    const el = ref.current
    const { words, restore } = splitWords(el)
    const tween = gsap.from(words, {
      yPercent: 110, duration: 1, stagger: 0.035, ease: EASE,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
    return () => { tween.scrollTrigger?.kill(); tween.kill(); restore() }
  }, [])
  return <Tag ref={ref} className={className} {...props}>{children}</Tag>
}
