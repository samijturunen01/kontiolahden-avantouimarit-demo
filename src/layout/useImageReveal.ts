/**
 * Scroll reveal for decorative photo frames (.reveal-img) only – never text. Frames below the
 * fold start slightly clipped from the top (the gable line) and open when they scroll in.
 * Positions come only from IntersectionObserver entries (no layout reads at start-up).
 * Reduced motion: nothing is clipped.
 */
import { useEffect } from 'react'
import { prefersReducedMotion } from '../core/motion/reduced-motion'

export function useImageReveal(key: string) {
  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return
    const els = [...document.querySelectorAll<HTMLElement>('.reveal-img')]
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement
          if (!seen.has(el)) {
            seen.add(el)
            // First report: frames already on screen stay as they are.
            if (e.isIntersecting) {
              io.unobserve(el)
              continue
            }
            el.dataset.reveal = 'pending'
            continue
          }
          if (e.isIntersecting) {
            el.dataset.reveal = 'done'
            io.unobserve(el)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      els.forEach((el) => delete el.dataset.reveal)
    }
  }, [key])
}
