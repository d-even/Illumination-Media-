import { Accent } from '../ui/Accent'
import { Media } from '../ui/Media'

/** Numbered text section: "01 / Our story", a heading with one accent phrase (optional), paragraphs and an optional photo. */
export function TextSection({ id, label, title, paragraphs, image, light = false, className = '' }) {
  return (
    <section id={id} className={`sec ${light ? 'ivy' : ''} ${className}`} aria-labelledby={`${id}-title`}>
      <div className={`wrap grid gap-[clamp(32px,5vw,80px)] ${image ? 'items-center lg:grid-cols-2' : ''}`}>
        <div className="rv max-w-[860px]">
          {title ? (
            <>
              <p className="tag red">{label}</p>
              <h2 id={`${id}-title`} className="mt-4">
                <Accent text={title} />
              </h2>
            </>
          ) : (
            <h2 id={`${id}-title`} className="tag red">
              {label}
            </h2>
          )}
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className={`lead intro mt-6 ${light ? 'text-stone-dark' : 'text-stone'}`}>
              {p}
            </p>
          ))}
        </div>
        {image && (
          <div className="art rv aspect-[4/3]! rounded-[22px]!">
            <Media {...image} />
          </div>
        )}
      </div>
    </section>
  )
}
