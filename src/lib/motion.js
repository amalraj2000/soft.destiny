import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

export const EASE = 'expo.out'
export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ---- Intro gate: the hero waits for the loader curtain before it plays. ----
let introDone = false
try { introDone = reduced() || sessionStorage.getItem('sd-intro') === '1' } catch { /* ignore */ }
const waiting = []
export const introIsDone = () => introDone
export function onIntroDone(cb) { introDone ? cb() : waiting.push(cb) }
export function finishIntro() {
  if (introDone) return
  introDone = true
  try { sessionStorage.setItem('sd-intro', '1') } catch { /* ignore */ }
  waiting.splice(0).forEach((cb) => cb())
}

// ---- Split an element's text into words, keeping inline markup (<em>, shimmer span…). ----
// mask: wrap each word in an overflow-hidden box so it can slide up from below (.wm > .w).
// Otherwise each word becomes a plain span.sw (used for the scroll-scrubbed colour reveal).
export function splitWords(el, { mask = true } = {}) {
  const original = el.innerHTML
  const words = []
  const walk = (node) => {
    ;[...node.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment()
        c.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return }
          const w = document.createElement('span')
          w.className = mask ? 'w' : 'sw'
          w.textContent = part
          // background-clip:text can't survive child transforms, so move the shimmer onto each word.
          if (node.classList?.contains('text-shimmer')) w.classList.add('text-shimmer')
          if (mask) {
            const wm = document.createElement('span')
            wm.className = 'wm'
            wm.appendChild(w)
            frag.appendChild(wm)
          } else frag.appendChild(w)
          words.push(w)
        })
        c.replaceWith(frag)
      } else if (c.nodeType === 1) walk(c)
    })
  }
  walk(el)
  el.querySelectorAll('.text-shimmer:not(.w)').forEach((n) => n.classList.remove('text-shimmer'))
  return { words, restore: () => { el.innerHTML = original } }
}
