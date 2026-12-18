import { useMemo, useState } from 'react'
import { projectImage } from '../../data/assets'
import { useEnquiry } from '../enquiry/enquiryContext'
import { Box } from '../ui/Box'
import { Button } from '../ui/Button'
import { Media } from '../ui/Media'
import { CloseButton, Modal } from '../ui/Modal'
import { SectionHead } from '../ui/SectionHead'

/**
 * Filterable project grid (Demo "Gallery"). Each card opens a detail pop-up
 * with the brief, our approach, the result (when confirmed) and a link to discuss a similar project.
 */
export function Portfolio({ id = 'work', tag, title, lead, items, service }) {
  const cats = useMemo(() => ['All', ...new Set(items.map((p) => p.cat))], [items])
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const { openEnquiry } = useEnquiry()
  const shown = cat === 'All' ? items : items.filter((p) => p.cat === cat)

  return (
    <section id={id} className="sec" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <SectionHead id={`${id}-title`} tag={tag} title={title} lead={lead} />

        <div className="chips rv mb-8" role="group" aria-label="Filter projects">
          {cats.map((c) => (
            <button key={c} type="button" className={`chip ${c === cat ? 'on' : ''}`} aria-pressed={c === cat} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <ul className="g3">
          {shown.map((p) => {
            const img = projectImage(p.key, p.cat)
            return (
              <li key={p.key} className="flex">
                <Box onClick={() => setOpen(p)} go className="rv w-full p-4!" aria-label={`Open project: ${p.t}`}>
                  <div className="art zoom">
                    <Media {...img} alt={img.alt || p.t} />
                  </div>
                  <div className="flex flex-col gap-2 px-2 pb-2">
                    <p className="tag red">
                      {p.cat} · {p.loc}
                    </p>
                    <h3 className="text-[22px]!">{p.t}</h3>
                  </div>
                </Box>
              </li>
            )
          })}
        </ul>
      </div>

      {open && (
        <Modal label={open.t} onClose={() => setOpen(null)} className="mbox relative w-[min(1000px,100%)]! md:grid-cols-2!">
          <div className="relative min-h-[260px] bg-ink">
            <Media {...projectImage(open.key, open.cat)} alt={open.t} />
          </div>
          <div className="relative flex flex-col gap-5 p-7 md:p-10">
            <CloseButton onClick={() => setOpen(null)} className="absolute top-4 right-4" />
            <p className="tag red pr-12">
              {[open.cat, open.loc, open.year].filter(Boolean).join(' · ')}
            </p>
            <h2 className="text-[clamp(28px,3vw,40px)]!">{open.t}</h2>
            {open.client && <p className="muted text-base">Client: {open.client}</p>}
            <div>
              <p className="tag mb-2">The brief</p>
              <p>{open.brief}</p>
            </div>
            <div>
              <p className="tag mb-2">Our approach</p>
              <ul className="flex flex-col gap-1.5">
                {open.did.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ember" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            {/* Shown only once the result is confirmed */}
            {open.result && (
              <div>
                <p className="tag mb-2">The result</p>
                <p>{open.result}</p>
              </div>
            )}
            <Button
              className="mt-auto self-start"
              onClick={() => {
                setOpen(null)
                openEnquiry({ service, message: `I'd like to discuss a project similar to ${open.t}.` })
              }}
            >
              Discuss a similar project
            </Button>
          </div>
        </Modal>
      )}
    </section>
  )
}
