import { useRef } from 'react'
import { gsap, MQ, useGSAP } from '../../lib/motion'

/**
 * Centred statement that lights up word by word as you scroll through it.
 * `*word*` marks the red italic accent words.
 */
export function WordReveal({ text, label }) {
  const ref = useRef(null)
  const words = text.split(' ').map((w) => ({ accent: w.includes('*'), w: w.replaceAll('*', '') }))

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          '.w',
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top 78%', end: 'bottom 45%', scrub: true },
          },
        )
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section className="sec" aria-label={label}>
      <div className="wrap">
        <p
          ref={ref}
          className="mx-auto max-w-[1100px] text-center font-display text-[clamp(30px,4.2vw,60px)] leading-[1.12] font-semibold tracking-[-0.03em]"
        >
          {words.map(({ w, accent }, i) => (
            <span key={i} className={`w ${accent ? 'pal red font-normal' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
