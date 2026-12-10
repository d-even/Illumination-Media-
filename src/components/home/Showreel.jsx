import { useRef, useState } from 'react'
import { assets } from '../../data/assets'
import { gsap, MQ, useGSAP } from '../../lib/motion'
import { Play } from '../ui/Icons'
import { Media } from '../ui/Media'
import { CloseButton, Modal } from '../ui/Modal'

/**
 * Big showreel box. Grows to full width as it scrolls into view; clicking opens the reel
 * (or explains where to add it while the video is still a placeholder).
 */
export function Showreel({ tag, title, video = assets.home.showreelVideo, poster = assets.home.showreelPoster }) {
  const ref = useRef(null)
  const [open, setOpen] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          '.reel',
          { scale: 0.86, borderRadius: 40 },
          {
            scale: 1,
            borderRadius: 22,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top 90%', end: 'top 25%', scrub: true },
          },
        )
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="sec pt-0!" aria-label="Showreel">
      <div className="wrap">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="reel group relative block aspect-[4/5] w-full sm:aspect-video overflow-hidden rounded-[22px] border border-ivory/12 bg-ink-2 text-left"
          aria-label={`${title}: play showreel`}
        >
          <Media {...poster} alt={poster.alt || 'Showreel cover'} />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
          <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 p-[clamp(20px,3.5vw,48px)]">
            <span>
              <span className="tag red block">{tag}</span>
              <span className="mt-2 block font-display text-[clamp(30px,5vw,72px)] leading-none font-bold tracking-[-0.04em]">{title}</span>
            </span>
            <span className="grid size-[clamp(72px,8vw,112px)] place-items-center rounded-full bg-ember text-ivory transition-transform duration-500 group-hover:scale-110">
              <Play size={30} />
            </span>
          </span>
        </button>
      </div>

      {open && (
        <Modal label="Showreel" onClose={() => setOpen(false)} className="relative w-[min(1200px,100%)]">
          <CloseButton onClick={() => setOpen(false)} className="absolute -top-14 right-0" />
          <div className="relative aspect-video overflow-hidden rounded-[18px] bg-ink-2">
            {video ? (
              <video src={video} poster={poster.src ?? undefined} controls autoPlay playsInline className="h-full w-full" />
            ) : (
              <Media label="Showreel video" hint="Add an MP4 in src/data/assets.js (home.showreelVideo)" video />
            )}
          </div>
        </Modal>
      )}
    </section>
  )
}
