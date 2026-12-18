import { Opening } from '../components/blocks/Opening'
import { Portfolio } from '../components/blocks/Portfolio'
import { ServiceGrid, Steps } from '../components/blocks/Steps'
import { TextSection } from '../components/blocks/TextSection'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { FooterCta } from '../components/layout/Footer'
import { Box } from '../components/ui/Box'
import { Media } from '../components/ui/Media'
import { SectionHead } from '../components/ui/SectionHead'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { events } from '../data/pages/events'

const SERVICE = 'Events'

/** Events: Opening / About / Selected events / Services / Process / Team / Enquiry. */
export default function Events() {
  const { openEnquiry } = useEnquiry()
  const { opening, team } = events

  return (
    <>
      <Seo />
      <Opening
        light
        identity={opening.identity}
        headline={opening.headline}
        intro={opening.intro}
        actions={[
          { label: 'Plan an event', onClick: () => openEnquiry({ service: SERVICE }) },
          { label: 'Explore our events', href: '#work', ghost: true },
        ]}
      >
        <div className="wrap pb-[clamp(56px,7vw,96px)]">
          <ul className="g3" aria-label="Event highlights">
            {assets.events.highlights.map((h) => (
              <li key={h.src} className="art rv">
                <Media {...h} />
              </li>
            ))}
          </ul>
        </div>
      </Opening>

      <TextSection id="about-events" {...events.about} />
      <Portfolio {...events.portfolio} service={SERVICE} />
      <ServiceGrid
        id="ev-services"
        {...events.services}
        onPick={(s) => openEnquiry({ service: SERVICE, message: `Enquiry about ${s.t}.` })}
      />
      <Steps id="ev-process" {...events.process} />

      <section className="sec" aria-labelledby="ev-team-title">
        <div className="wrap">
          <SectionHead id="ev-team-title" tag={team.tag} title={team.title} lead={team.lead} />
          <ul className="g3">
            {team.people.map((p, i) => (
              <li key={p.name} className="flex">
                <Box className="rv w-full p-4!" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="art zoom aspect-square!">
                    <Media {...assets.events.team[i]} alt={`${p.name}, ${p.role}`} />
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

      <FooterCta {...events.footerCta} />
    </>
  )
}
