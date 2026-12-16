import { useRef } from 'react'
import { assets } from '../../data/assets'
import { home } from '../../data/pages/home'
import { gsap, MQ, useGSAP } from '../../lib/motion'
import { OrgChart } from '../blocks/OrgChart'

const { hero } = home
const bg = assets.home.heroDesktop.src

/** Home hero: full-screen photo behind, and on the left how the group is organised, linking to each division. */
export function HomeHero() {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // The photo drifts slower than the page
      mm.add(MQ.motion, () => {
        gsap.to('.hero-bg', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <header ref={ref} className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src={bg} alt="" fetchPriority="high" className="hero-bg h-full w-full scale-[1.18] object-cover" />
        <div className="absolute inset-0 bg-ink/45 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/60 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="wrap w-full">
        <h1 className="sr-only">{hero.lines.join(' ')}</h1>
        {/* 780px = two 380px cards plus the gap */}
        <OrgChart onPhoto className="fade max-w-[780px]" style={{ animationDelay: '0.3s' }} />
      </div>
    </header>
  )
}
