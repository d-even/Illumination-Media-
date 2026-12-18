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
              <Box sig={false} className="static rv w-full" style={{ transitionDelay: `${i * 80}ms` }}>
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

/**
 * Service / capability cards: category tag, title, description, arrow. Clicking opens the enquiry.
 * `square`: heading on the left, square cards in a 2 × 2 grid on the right. Each card is at least as tall as it is wide
 * (100cqw = its own width) and grows if the text needs more room.
 */
export function ServiceGrid({ id, tag, title, lead, items, onPick, light = true, square = false }) {
  const head = <SectionHead id={id} tag={tag} title={title} lead={lead} className={square ? 'flex-col! items-start!' : ''} />
  const list = (
    // Four cards sit in one row of four rather than three plus one
    <ul className={square ? 'grid gap-5 sm:grid-cols-2' : items.length === 4 ? 'g4' : 'g3'}>
      {items.map((s) => (
        <li key={s.t} className={`flex ${square ? '@container' : ''}`}>
          <Box onClick={() => onPick(s)} star go className={`rv w-full ${square ? 'min-h-[100cqw]' : ''}`} aria-label={`Enquire about ${s.t}`}>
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
  )

  return (
    <section className={`${light ? 'ivy' : ''} sec`} aria-labelledby={id}>
      {square ? (
        <div className="wrap grid items-start gap-x-[clamp(32px,5vw,80px)] lg:grid-cols-[0.6fr_1.4fr]">
          <div className="lg:sticky lg:top-28">{head}</div>
          {list}
        </div>
      ) : (
        <div className="wrap">
          {head}
          {list}
        </div>
      )}
    </section>
  )
}
