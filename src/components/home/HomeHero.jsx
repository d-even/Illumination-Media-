import { useRef } from 'react'
import { assets } from '../../data/assets'
import { home } from '../../data/pages/home'
import { tagline } from '../../data/site'
import { gsap, MQ, useGSAP } from '../../lib/motion'
import { OrgChart } from '../blocks/OrgChart'

const bg = assets.home.heroDesktop.src
const words = tagline.split(' ').map((w) => ({ accent: w.includes('*'), w: w.replaceAll('*', '') }))

/**
 * Home hero, full-screen photo behind.
 * Large screens: the group chart linking to each division (the tagline follows in its own section on Home).
 * Phones and tablets: the tagline set big at the bottom left, with a scroll cue.
 */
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
    <header ref={ref} className="relative isolate flex min-h-svh items-end overflow-hidden pt-28 pb-28 lg:items-center lg:pb-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <img src={bg} alt="" fetchPriority="high" className="hero-bg h-full w-full scale-[1.18] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/35 to-ink/90 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/60 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
      </div>

      <div className="wrap w-full">
        <h1 className="sr-only max-lg:hidden">{tagline.replaceAll('*', '')}</h1>
        {/* Large screens only. 780px = two 380px cards plus the gap */}
        <OrgChart onPhoto className="fade max-w-[780px] max-lg:hidden" style={{ animationDelay: '0.3s' }} />

        {/* Phones and tablets: tagline between two short red rules */}
        <div className="fade lg:hidden" style={{ animationDelay: '0.3s' }}>
          <span aria-hidden="true" className="block h-0.5 w-14 bg-ember" />
          <h1 className="mt-7 font-display text-[clamp(30px,8.4vw,60px)] leading-[1.18] font-semibold tracking-[0.12em] text-ivory uppercase">
            {words.map(({ w, accent }, i) => (
              <span key={i} className={accent ? 'text-[#c10005]' : ''}>
                {w}{' '}
              </span>
            ))}
          </h1>
          <span aria-hidden="true" className="mt-7 block h-0.5 w-14 bg-ember" />
          <p className="mt-7 max-w-[320px] font-display text-[13px] leading-[1.9] font-medium tracking-[0.18em] text-stone uppercase">{home.hero.sub}</p>
        </div>
      </div>

      {/* Scroll cue, phones and tablets */}
      <div aria-hidden="true" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 lg:hidden">
        <span className="font-display text-[11px] font-semibold tracking-[0.25em] text-stone uppercase">Scroll</span>
        <span className="block h-12 w-px bg-ivory/70" />
      </div>
    </header>
  )
}
