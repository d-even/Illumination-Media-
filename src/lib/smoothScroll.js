import Lenis from 'lenis'
import { gsap, prefersReducedMotion, ScrollTrigger } from './motion'

/** Single Lenis instance shared by the whole page (null when motion is reduced). */
let lenis = null

export function initSmoothScroll() {
  if (prefersReducedMotion()) return () => {}

  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })

  // Keep ScrollTrigger in sync and drive Lenis from GSAP's ticker (one RAF loop)
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

/** Smoothly scroll to a selector, element or pixel value. Moves focus for keyboard users. */
export function scrollToTarget(target, { offset = 0 } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (el == null && typeof target !== 'number') return

  if (lenis) {
    // Measure from the live DOM (not Lenis's cached position) and honour CSS scroll-margin
    const y = el
      ? el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
      : target
    lenis.scrollTo(y + offset, { duration: 1.6 })
  } else if (el instanceof Element) {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  } else {
    window.scrollTo({ top: target })
  }

  if (el instanceof HTMLElement) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
  }
}

/** Pause or resume page scrolling (preloader, menus, modals). */
export function setScrollLocked(locked) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

/** Jump to the top instantly (used on page change). */
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
