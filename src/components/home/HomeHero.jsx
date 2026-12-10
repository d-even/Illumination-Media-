import { useRef } from 'react'
import arc from '../../assets/brand/arc.png'
import star from '../../assets/brand/star.png'
import { assets } from '../../data/assets'
import { home } from '../../data/pages/home'
import { gsap, MQ, useGSAP } from '../../lib/motion'
import { useEnquiry } from '../enquiry/enquiryContext'
import { Button } from '../ui/Button'
import { Media } from '../ui/Media'
import { HeroTitle } from '../ui/SectionHead'

const { hero } = home
const bg = assets.home.heroDesktop.src

/**
 * Home hero, laid out like the Demo's Main page: headline on the left,
 * the red brand arc sweeping in on the right and a 4:5 photo card with the spinning star.
 */
export function HomeHero() {
  const ref = useRef(null)
  const { openEnquiry } = useEnquiry()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      // Arc and photo card drift slower than the page
      mm.add(MQ.motion, () => {
        const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('.hero-arc', { yPercent: -12, ease: 'none', scrollTrigger: st })
        gsap.to('.hero-bg', { yPercent: 10, ease: 'none', scrollTrigger: st })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <header ref={ref} className="relative isolate flex min-h-[max(100svh,820px)] items-center overflow-hidden pt-[140px] pb-24 max-lg:min-h-[100svh]">
      {bg && (
        <div aria-hidden="true" className="hero-bg absolute inset-0 -z-20 scale-110">
          <img src={bg} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
        </div>
      )}

      <div aria-hidden="true" className="hero-arc pointer-events-none absolute top-[60px] right-[-3vw] -z-10 h-[min(980px,115%)]">
        <img src={arc} alt="" className="arc-in h-full w-auto drop-shadow-[0_0_46px_rgb(193_0_5/0.6)] max-lg:opacity-40" />
      </div>

      <div className="absolute top-[170px] right-[max(6vw,24px)] z-[1] hidden w-[min(430px,33vw)] lg:block">
        <div className="art fade aspect-[4/5]! rounded-[22px]!" style={{ animationDelay: '0.6s' }}>
          <Media {...assets.home.heroCard} />
        </div>
        <img src={star} alt="" aria-hidden="true" className="spin absolute -top-7 -right-7 w-[66px]" />
      </div>

      <div className="wrap relative w-full">
        <p className="tag fade flex items-center" style={{ animationDelay: '0.2s' }}>
          <span className="dot" />
          {hero.tag}
        </p>
        <HeroTitle lines={hero.lines} delay={0.25} className="mt-[26px] max-w-[12ch]" />
        <p className="pal acc red fade mt-[22px]" style={{ animationDelay: '0.8s' }}>
          {hero.accent}
        </p>
        <p className="lead muted fade mt-[22px] max-w-[560px]" style={{ animationDelay: '0.95s' }}>
          {hero.lead}
        </p>
        <div className="fade mt-9 flex flex-wrap gap-3" style={{ animationDelay: '1.1s' }}>
          <Button onClick={() => openEnquiry()}>Let's work together</Button>
          <Button href="#work" ghost arrow={false}>
            See selected work
          </Button>
        </div>
      </div>
    </header>
  )
}
