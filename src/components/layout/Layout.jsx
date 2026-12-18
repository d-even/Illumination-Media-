import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useCardSpotlight, useReveal } from '../../hooks/usePageEffects'
import { ScrollTrigger } from '../../lib/motion'
import { initSmoothScroll, resetScroll, scrollToTarget } from '../../lib/smoothScroll'
import { EnquiryProvider } from '../enquiry/EnquiryProvider'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import { WhatsAppButton } from './WhatsAppButton'

/** Shared frame for every page: navbar, page content, footer, enquiry pop-up. */
export function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => initSmoothScroll(), [])
  useReveal()
  useCardSpotlight()
  useInPageAnchors()

  // New page: start at the top (or at #section when the link has one) and re-measure scroll animations
  useEffect(() => {
    resetScroll()
    let timer
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      // Lazy pages may still be loading: look for the target for up to 2 seconds
      if (!hash) return
      const started = Date.now()
      const seek = () => {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)))
        if (target) scrollToTarget(target)
        else if (Date.now() - started < 2000) timer = setTimeout(seek, 100)
      }
      seek()
    })
    return () => {
      cancelAnimationFrame(id)
      clearTimeout(timer)
    }
  }, [pathname, hash])

  return (
    <EnquiryProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[400] focus:rounded-full focus:bg-volt focus:px-5 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </EnquiryProvider>
  )
}

/** Same-page "#section" links scroll smoothly instead of jumping. */
function useInPageAnchors() {
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const hash = e.target.closest?.('a[href^="#"]')?.getAttribute('href')
      if (!hash || hash.length < 2) return
      const target = document.querySelector(hash)
      if (!target) return
      e.preventDefault()
      scrollToTarget(target)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
