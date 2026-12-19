import { useRef } from 'react'
import { gsap, MQ, useGSAP } from '../../lib/motion'

/**
 * Centred statement that lights up word by word as you scroll through it.
 * `*word*` marks the red italic accent words. `big` gives it a whole screen and
 * grows the text as it arrives (used for the tagline).
 */
export function WordReveal({ text, label, big = false }) {
  const ref = useRef(null)
  const words = text.split(' ').map((w) => ({ accent: w.includes('*'), w: w.replaceAll('*', '') }))

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: ref.current, start: big ? 'top 95%' : 'top 78%', end: big ? 'center 50%' : 'bottom 45%', scrub: true },
        })
        tl.fromTo('.w', { opacity: 0.14 }, { opacity: 1, duration: 0.5, stagger: 0.08 }, 0)
        if (big) tl.fromTo('.wr-text', { scale: 0.6 }, { scale: 1, duration: tl.duration() }, 0)
      })
      return () => mm.revert()
    },
    { scope: ref, dependencies: [big] },
  )

  return (
    <section ref={ref} className={big ? 'flex min-h-svh items-center overflow-hidden py-16' : 'sec'} aria-label={label}>
      <div className={big ? 'w-full px-[max(4vw,20px)]' : 'wrap'}>
        <p
          className={`mx-auto text-center font-display ${
            big
              ? 'wr-text max-w-[1500px] text-[clamp(42px,9vw,168px)] leading-[1] font-bold tracking-[-0.045em]'
              : 'max-w-[1100px] text-[clamp(30px,4.2vw,60px)] leading-[1.12] font-semibold tracking-[-0.03em]'
          }`}
        >
          {words.map(({ w, accent }, i) => (
            <span key={i} className={`w ${accent ? `pal font-normal ${big ? 'text-[#c10005]' : 'red'}` : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
