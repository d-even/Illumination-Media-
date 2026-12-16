import { Box } from '../ui/Box'
import { SectionHead } from '../ui/SectionHead'

/** Numbered company values. */
export function Values({ title, lead, items }) {
  return (
    <section className="ivy sec" aria-labelledby="values-title">
      <div className="wrap">
        <SectionHead id="values-title" title={title} lead={lead} />
        <ul className="g4">
          {items.map((v, i) => (
            <li key={v.title} className="flex">
              <Box star className="rv w-full" style={{ transitionDelay: `${i * 80}ms` }}>
                <p className="font-display text-[15px] font-semibold text-ember">0{i + 1}</p>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </Box>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
