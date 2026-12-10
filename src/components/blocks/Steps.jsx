import { Box } from '../ui/Box'
import { SectionHead } from '../ui/SectionHead'

/** Numbered process cards ("How it works"). */
export function Steps({ id, tag, title, lead, steps }) {
  return (
    <section className="sec" aria-labelledby={id}>
      <div className="wrap">
        <SectionHead id={id} tag={tag} title={title} lead={lead} tagClass="" />
        <ol className={steps.length === 3 ? 'g3' : 'g4'}>
          {steps.map((s, i) => (
            <li key={s.t} className="flex">
              <Box arc={false} sig={false} className="static rv w-full" style={{ transitionDelay: `${i * 80}ms` }}>
                <p className="font-display text-[56px] leading-none font-bold text-ember">{String(i + 1).padStart(2, '0')}</p>
                <h3>{s.t}</h3>
                <p className="muted">{s.d}</p>
              </Box>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Service / capability cards: category tag, title, description, arrow. Clicking opens the enquiry. */
export function ServiceGrid({ id, tag, title, lead, items, onPick, light = true }) {
  return (
    <section className={`${light ? 'ivy' : ''} sec`} aria-labelledby={id}>
      <div className="wrap">
        <SectionHead id={id} tag={tag} title={title} lead={lead} />
        <ul className="g3">
          {items.map((s) => (
            <li key={s.t} className="flex">
              <Box onClick={() => onPick(s)} star go className="rv w-full" aria-label={`Enquire about ${s.t}`}>
                <p className="tag red">{s.k}</p>
                <h3>{s.t}</h3>
                <p className="muted">{s.d}</p>
                {s.out && (
                  <ul className="mt-auto flex flex-wrap gap-2">
                    {s.out.map((o) => (
                      <li key={o} className="rounded-full border border-current/20 px-3 py-1 text-sm">
                        {o}
                      </li>
                    ))}
                  </ul>
                )}
              </Box>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
