import { assets } from '../../data/assets'
import { Box } from '../ui/Box'
import { Media } from '../ui/Media'
import { SectionHead } from '../ui/SectionHead'

/** Leadership portraits (photos come from assets.about.team, in the same order). */
export function TeamGrid({ tag, title, lead, people }) {
  return (
    <section className="ivy sec" aria-labelledby="team-title">
      <div className="wrap">
        <SectionHead id="team-title" tag={tag} title={title} lead={lead} />
        <ul className="g4 max-sm:grid-cols-2! max-sm:gap-3!">
          {people.map((p, i) => (
            <li key={p.role} className="flex">
              <Box className="rv w-full p-4!" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="art zoom aspect-[4/5]!">
                  <Media {...assets.about.team[i]} alt={`${p.name}, ${p.role}`} />
                </div>
                <div className="px-2 pb-2">
                  <h3 className="text-[22px]!">{p.name}</h3>
                  <p className="muted mt-1 text-[15px]">{p.role}</p>
                </div>
              </Box>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
