import { useState } from 'react'
import { assets } from '../../data/assets'
import { ArrowRight } from '../ui/Icons'
import { CloseButton, Modal } from '../ui/Modal'
import { SectionHead } from '../ui/SectionHead'

/**
 * Photo gallery under the showreel. A blurred, darkened copy of the photos sits behind the
 * section; tiles open a lightbox with previous / next.
 */
export function Gallery({ tag, title, lead, images = assets.home.gallery }) {
  const [open, setOpen] = useState(-1)
  const go = (d) => setOpen((i) => (i + d + images.length) % images.length)
  const current = images[open]

  return (
    <section className="relative isolate overflow-hidden py-[clamp(72px,9vw,128px)]" aria-labelledby="gallery-title">
      {/* Blurred backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-[-10%] grid grid-cols-3 opacity-60 blur-[70px] saturate-150">
          {images.slice(0, 6).map((im) => (
            <img key={im.src} src={im.src} alt="" className="h-full w-full object-cover" />
          ))}
        </div>
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="wrap">
        <SectionHead id="gallery-title" tag={tag} title={title} lead={lead} />
        <ul className="columns-2 gap-3 md:columns-3 md:gap-5 lg:columns-4">
          {images.map((im, i) => (
            <li key={im.src} className="rv mb-3 break-inside-avoid md:mb-5">
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full overflow-hidden rounded-[18px] border border-ivory/12 bg-ink-2"
                aria-label={`Open photo: ${im.alt}`}
              >
                <img
                  src={im.src}
                  alt={im.alt}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-1000 ease-out group-hover:scale-105"
                />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && (
        <Modal label={current.alt} onClose={() => setOpen(-1)} className="relative flex w-[min(1100px,100%)] flex-col items-center">
          <CloseButton onClick={() => setOpen(-1)} className="absolute -top-14 right-0" />
          <img src={current.src} alt={current.alt} className="max-h-[78vh] w-auto max-w-full rounded-[18px] object-contain" />
          <div className="mt-5 flex w-full items-center justify-between gap-4">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-12 place-items-center rounded-full border border-ivory/25 hover:border-ember">
              <ArrowRight size={18} className="rotate-180" />
            </button>
            <p className="muted text-center text-[15px]">
              {current.alt} · {open + 1} / {images.length}
            </p>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid size-12 place-items-center rounded-full border border-ivory/25 hover:border-ember">
              <ArrowRight size={18} />
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
