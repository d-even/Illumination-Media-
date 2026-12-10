import { useEffect } from 'react'
import { MQ } from '../lib/motion'

/**
 * Scroll reveal (Demo behaviour): `.rv` elements fade up the first time they enter the viewport.
 * Watches for new elements, so it keeps working across page changes and filters.
 */
export function useReveal() {
  useEffect(() => {
    if (window.matchMedia(MQ.reduce).matches || !('IntersectionObserver' in window)) return

    const root = document.documentElement
    root.classList.add('js-reveal')
    const seen = new WeakSet()

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('in')
          io.unobserve(e.target)
        }),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )
    const scan = () =>
      document.querySelectorAll('.rv:not(.in)').forEach((el) => {
        if (seen.has(el)) return
        seen.add(el)
        io.observe(el)
      })

    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
      root.classList.remove('js-reveal')
    }
  }, [])
}

/** Feeds the pointer position to `.bx` cards so their red spotlight follows the mouse. */
export function useCardSpotlight() {
  useEffect(() => {
    if (!window.matchMedia(MQ.finePointer).matches) return
    const onMove = (e) => {
      const card = e.target.closest?.('.bx')
      if (!card) return
      const r = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - r.left}px`)
      card.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}
