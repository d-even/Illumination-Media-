import eventsLogo from '../../assets/brand/events-logo-light.png'
import studioLogo from '../../assets/brand/creative-studio-light.png'
import { Box } from '../ui/Box'
import { SectionHead } from '../ui/SectionHead'

/** "The group": one card per company, each linking to its page. */
export function GroupCards({ tag, title, lead, items }) {
  return (
    <section className="sec" aria-labelledby="group-title">
      <div className="wrap">
        <SectionHead id="group-title" tag={tag} title={title} lead={lead} />
        <ul className="g3">
          {items.map((g, i) => (
            <li key={g.to} className="flex">
              <Box to={g.to} star ring go className="rv min-h-[440px] w-full" style={{ transitionDelay: `${i * 90}ms` }}>
                <p className="tag red">{g.tag}</p>
                <div className="flex h-16 items-center">
                  {g.logo ? (
                    <img src={eventsLogo} alt={g.title} className="h-full w-auto max-w-[220px] object-contain object-left" />
                  ) : g.to === '/studio' ? (
                    <img src={studioLogo} alt={g.title} className="h-full w-auto max-w-[220px] object-contain object-left" />
                  ) : (
                    <h3 className="text-[26px]!">{g.title}</h3>
                  )}
                </div>
                <p className="muted">{g.text}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {g.list.map((l) => (
                    <li key={l} className="rounded-full border border-ivory/15 px-3 py-1 text-sm">
                      {l}
                    </li>
                  ))}
                </ul>
              </Box>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
