import { useEffect } from 'react'

// Pieces inside each [data-reveal] section that rise into view one after another.
const TARGETS = [
  '.section__head',
  '.section__title',
  '.about__body p',
  '.editorial > div',
  '.editorial__list li',
  '.story',
  '.project',
  '.skills__title',
  '.tags li',
  '.edu li',
  '.contact__inner > *',
  '.contact__links li',
].join(', ')

const STEP_MS = 80
const MAX_STEPS = 8

// Reveals content as it scrolls into view. Skipped for people who prefer reduced motion.
export function useReveal(dep) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const els = [...document.querySelectorAll('[data-reveal]')].flatMap((section) => [
      ...section.querySelectorAll(TARGETS),
    ])
    // Nested matches (e.g. a title inside a section head) would animate twice; keep the outermost.
    const targets = els.filter((el) => !els.some((other) => other !== el && other.contains(el)))

    const io = new IntersectionObserver(
      (entries) => {
        // Everything that arrives together is staggered top-to-bottom, left-to-right.
        const arriving = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left)
        arriving.forEach((e, i) => {
          e.target.style.setProperty('--reveal-delay', `${Math.min(i, MAX_STEPS) * STEP_MS}ms`)
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )

    targets.forEach((el) => {
      el.classList.add('reveal')
      io.observe(el)
    })
    return () => io.disconnect()
  }, [dep])
}
