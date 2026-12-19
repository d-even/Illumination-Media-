import { SectionHead } from '../ui/SectionHead'

/** "Our evolution" timeline. */
export function Milestones({ tag, title, lead, items }) {
  return (
    <section className="sec" aria-labelledby="milestones-title">
      <div className="wrap">
        <SectionHead id="milestones-title" tag={tag} title={title} lead={lead} />
        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-5">
          <span aria-hidden="true" className="absolute top-[11px] right-0 left-0 hidden h-px bg-ivory/15 md:block" />
          {items.map((m, i) => (
            <li key={m.title} className="rv relative pl-8 md:pl-0" style={{ transitionDelay: `${i * 100}ms` }}>
              <span aria-hidden="true" className="absolute top-1 left-0 grid size-[22px] place-items-center rounded-full border border-ember bg-ink md:relative md:top-0 md:mb-6">
                <span className="size-2 rounded-full bg-ember" />
              </span>
              <p className="font-display text-[clamp(32px,3vw,44px)] leading-none font-bold tracking-[-0.03em]">{m.year}</p>
              <h3 className="mt-3 text-[22px]!">{m.title}</h3>
              <p className="muted mt-2 text-base">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
