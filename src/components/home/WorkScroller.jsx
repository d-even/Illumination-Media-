import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { assets, projectImage } from '../../data/assets'
import { gsap, MQ, ScrollTrigger, useGSAP } from '../../lib/motion'
import { Box } from '../ui/Box'
import { Button } from '../ui/Button'
import { ChevronDown } from '../ui/Icons'
import { Media } from '../ui/Media'
import { CloseButton, Modal } from '../ui/Modal'
import { SectionHead } from '../ui/SectionHead'

/**
 * Selected work. On desktop the section pins (sized to exactly one screen, so nothing is cut off)
 * and the wide cards slide sideways as you scroll down;
 * on touch screens it's a native swipeable row. The button on each card opens a small menu:
 * what we delivered for that brand, or Studio by Illumination.
 * Cards are headed by sector (e.g. Dining & experience); the brand's name only shows in the pop-up.
 */
export function WorkScroller({ tag, title, lead, items, button }) {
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
    <section id="work" ref={ref} className="ivy overflow-hidden py-[clamp(72px,9vw,120px)] [--work-h:clamp(420px,calc(100svh-290px),540px)] lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-10" aria-labelledby="work-title">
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
                  {p.stats && (
                    <ul className="mt-1 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-ink/15 pt-3">
                      {p.stats.map((st) => (
                        <li key={st.t} className="text-[13px] leading-snug">
                          <span className="block font-display text-[19px] font-bold tracking-[-0.02em]">{st.n}</span>
                          {st.t}
                        </li>
                      ))}
                    </ul>
                  )}
                  <BrandMenu label={button} title={p.category} onDelivered={() => setOpen(p)} />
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

      {open && <Delivered project={open} heading={button} onClose={close} />}
    </section>
  )
}

/** "Brands we've delivered" button with a menu that opens upward (the card clips anything below it). */
function BrandMenu({ label, title, onDelivered }) {
  const [menu, setMenu] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!menu) return
    const onDown = (e) => !ref.current?.contains(e.target) && setMenu(false)
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [menu])

  const item = 'block w-full rounded-[12px] px-4 py-3.5 text-left transition-colors hover:bg-ink hover:text-ivory'

  return (
    <div ref={ref} className="relative mt-auto self-start" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMenu(false)}>
      {menu && (
        <div className="dd absolute bottom-full left-0 z-10 mb-2.5 w-[min(280px,70vw)]!">
          <button
            type="button"
            className={item}
            onClick={() => {
              setMenu(false)
              onDelivered()
            }}
          >
            <span className="tag block">The brief and the work</span>
            <span className="mt-1 block text-[15px]">See the brand and the work</span>
          </button>
          <Link to="/studio" className={item}>
            <span className="tag red block">Studio by Illumination</span>
            <span className="mt-1 block text-[15px]">Our branding company</span>
          </Link>
        </div>
      )}
      <Button
        onClick={() => setMenu((m) => !m)}
        arrow={false}
        className="min-h-[46px]! px-5! text-[15px]!"
        aria-expanded={menu}
        aria-haspopup="true"
        aria-label={`${label}: ${title}`}
      >
        {label}
        <ChevronDown size={16} className={`transition-transform duration-300 ${menu ? '' : 'rotate-180'}`} />
      </Button>
    </div>
  )
}

/** Pop-up with everything we made for one brand. */
function Delivered({ project, heading, onClose }) {
  return (
    <Modal label={`${heading}: ${project.title}`} onClose={onClose} className="ivy relative w-[min(1100px,100%)] rounded-[24px] p-6 md:p-10">
      <CloseButton dark onClick={onClose} className="absolute top-5 right-5" />
      <p className="tag red pr-14">{project.category}</p>
      <h2 className="mt-3 pr-14">{project.title}</h2>
      <p className="muted mt-3 max-w-[640px]">{project.brief}</p>
      {project.stats && (
        <ul className="mt-6 grid grid-cols-2 gap-4 border-y border-ink/15 py-5 md:grid-cols-4">
          {project.stats.map((s) => (
            <li key={s.t} className="text-[15px] leading-snug">
              <span className="block font-display text-[28px] font-bold tracking-[-0.03em] text-ember">{s.n}</span>
              {s.t}
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-6 flex flex-wrap justify-center gap-3 md:gap-4">
        {(assets.deliveries[project.key] ?? []).map((im) => (
          <li key={im.src} className="art aspect-[4/5]! w-[calc(50%-6px)] md:flex-1">
            <Media {...im} />
          </li>
        ))}
      </ul>
    </Modal>
  )
}
