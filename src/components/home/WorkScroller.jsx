import { useCallback, useRef, useState } from 'react'
import { assets, projectImage } from '../../data/assets'
import { gsap, MQ, ScrollTrigger, useGSAP } from '../../lib/motion'
import { Box } from '../ui/Box'
import { Button } from '../ui/Button'
import { useEnquiry } from '../enquiry/enquiryContext'
import { Media } from '../ui/Media'
import { CloseButton, Modal } from '../ui/Modal'
import { SectionHead } from '../ui/SectionHead'

/**
 * Selected work. On desktop the section pins (sized to exactly one screen, so nothing is cut off)
 * and the wide cards slide sideways as you scroll down;
 * on touch screens it's a native swipeable row. "View project" opens the brief, our approach
 * and (only when there is evidence) the result, with a link to discuss a similar project.
 * Cards are headed by sector (e.g. Dining & experience); the brand's name only shows in the pop-up.
 */
export function WorkScroller({ id = 'work', tag, title, lead, items, button = 'View project', service }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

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
            // Lenis already smooths the scroll; a second scrub delay makes it feel floaty
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        gsap.to('.work-bar', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: ref.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
        })
      })
      // Re-measure once the card images have loaded so the scroll distance is exact
      const imgs = [...ref.current.querySelectorAll('img')]
      let pending = imgs.filter((im) => !im.complete).length
      const done = () => --pending === 0 && ScrollTrigger.refresh()
      imgs.forEach((im) => !im.complete && im.addEventListener('load', done, { once: true }))
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section id={id} ref={ref} className="ivy overflow-hidden py-[clamp(72px,9vw,120px)] [--work-h:clamp(420px,calc(100svh-290px),540px)] lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-10" aria-labelledby="work-title">
      <div className="wrap w-full">
        <SectionHead id="work-title" tag={tag} title={title} lead={lead} className="mb-8!" />
      </div>
      <ul className="track flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(5vw,20px)] pb-4 will-change-transform lg:snap-none lg:overflow-visible lg:pb-0 [scrollbar-width:none]">
        {items.map((p, i) => {
          const img = projectImage(p.key, p.category.split(' · ')[0])
          return (
            <li key={p.key} className="flex w-[min(84vw,460px)] shrink-0 snap-start lg:h-[var(--work-h)] lg:w-[min(760px,62vw)]">
              <Box className="w-full p-4! lg:flex-row! lg:gap-7!">
                <div className="art zoom shrink-0 lg:aspect-auto! lg:h-full lg:w-[42%]">
                  <Media {...img} alt={`${p.category} project`} loading="eager" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-3 px-2 pb-2 lg:px-0 lg:py-3 lg:pr-3">
                  <p className="tag red">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-[clamp(22px,2vw,28px)]!">{p.category}</h3>
                  <p className="muted text-[15px] leading-relaxed">{p.brief}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {p.did.map((d) => (
                      <li key={d} className="rounded-full border border-ink/15 px-2.5 py-0.5 text-[13px]">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <Button onClick={() => setOpen(p)} className="mt-auto min-h-[46px]! self-start px-5! text-[15px]!" aria-label={`${button}: ${p.category}`}>
                    {button}
                  </Button>
                </div>
              </Box>
            </li>
          )
        })}
      </ul>
      <div className="wrap mt-8 hidden lg:block" aria-hidden="true">
        <div className="h-px bg-ink/15">
          <div className="work-bar h-px origin-left scale-x-0 bg-ember" />
        </div>
      </div>

      {open && <Project project={open} service={service} onClose={close} />}
    </section>
  )
}

/** Project pop-up: the brief, our approach, the result (hidden without evidence), the work, and a next step. */
function Project({ project, service, onClose }) {
  const { openEnquiry } = useEnquiry()
  const block = (label, body) => (
    <div>
      <p className="tag red mb-2">{label}</p>
      {body}
    </div>
  )

  return (
    <Modal label={project.title} onClose={onClose} className="ivy relative w-[min(1100px,100%)] rounded-[24px] p-6 md:p-10">
      <CloseButton dark onClick={onClose} className="absolute top-5 right-5" />
      <p className="tag pr-14">{project.category}</p>
      <h2 className="mt-3 pr-14">{project.title}</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {block('The brief', <p className="text-stone-dark">{project.brief}</p>)}
        {block('Our approach', <p className="text-stone-dark">{project.did.join(' / ')}</p>)}
        {project.result && block('The result', <p className="text-stone-dark">{project.result}</p>)}
      </div>
      <ul className="mt-8 flex flex-wrap justify-center gap-3 md:gap-4">
        {(assets.deliveries[project.key] ?? []).map((im) => (
          <li key={im.src} className="art aspect-[4/5]! w-[calc(50%-6px)] md:flex-1">
            <Media {...im} />
          </li>
        ))}
      </ul>
      <Button
        className="mt-8"
        onClick={() => {
          onClose()
          openEnquiry({ service, message: `I'd like to discuss a project similar to ${project.title}.` })
        }}
      >
        Discuss a similar project
      </Button>
    </Modal>
  )
}
