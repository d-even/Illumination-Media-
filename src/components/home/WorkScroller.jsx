import { useRef } from 'react'
import { projectImage } from '../../data/assets'
import { gsap, MQ, useGSAP } from '../../lib/motion'
import { Box } from '../ui/Box'
import { Media } from '../ui/Media'
import { SectionHead } from '../ui/SectionHead'

/**
 * Selected work. On desktop the section pins and the cards slide sideways as you scroll down;
 * on touch screens it's a native swipeable row.
 */
export function WorkScroller({ tag, title, lead, items }) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(`${MQ.desktop} and ${MQ.motion}`, () => {
        const track = ref.current.querySelector('.track')
        const distance = () => track.scrollWidth - window.innerWidth + 80
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        gsap.to('.work-bar', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id="work" ref={ref} className="ivy overflow-hidden py-[clamp(72px,9vw,120px)] lg:py-16 lg:flex lg:min-h-screen lg:flex-col lg:justify-center" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead id="work-title" tag={tag} title={title} lead={lead} className="mb-10!" />
      </div>
      <ul className="track flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(5vw,20px)] pb-4 lg:overflow-visible lg:pb-0 [scrollbar-width:none]">
        {items.map((p, i) => {
          const img = projectImage(p.key, p.category.split(' · ')[0])
          return (
            <li key={p.key} className="flex w-[min(84vw,460px)] shrink-0 snap-start lg:w-[380px]">
              <Box to={p.to} arc={false} go className="w-full p-4!">
                <div className="art zoom">
                  <Media {...img} alt={img.alt || p.title} />
                </div>
                <div className="flex flex-col gap-3 px-2 pb-2">
                  <p className="tag red">
                    {String(i + 1).padStart(2, '0')} · {p.category}
                  </p>
                  <h3 className="text-[24px]!">{p.title}</h3>
                  <p className="muted text-base">{p.brief}</p>
                  <ul className="flex flex-col gap-1 text-[15px]">
                    {p.did.map((d) => (
                      <li key={d} className="flex gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ember" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  {p.stats && (
                    <ul className="mt-1 grid grid-cols-2 gap-2 border-t border-ink/15 pt-3">
                      {p.stats.map((st) => (
                        <li key={st.t} className="text-[14px] leading-snug">
                          <span className="block font-display text-[20px] font-bold tracking-[-0.02em] text-ember">{st.n}</span>
                          {st.t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Box>
            </li>
          )
        })}
      </ul>
      <div className="wrap mt-10 hidden lg:block" aria-hidden="true">
        <div className="h-px bg-ink/15">
          <div className="work-bar h-px origin-left scale-x-0 bg-ember" />
        </div>
      </div>
    </section>
  )
}
