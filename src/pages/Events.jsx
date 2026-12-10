import { PageHero } from '../components/blocks/PageHero'
import { Portfolio } from '../components/blocks/Portfolio'
import { ServiceGrid, Steps } from '../components/blocks/Steps'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { FooterCta } from '../components/layout/Footer'
import { Box } from '../components/ui/Box'
import { Button } from '../components/ui/Button'
import { Media } from '../components/ui/Media'
import { SectionHead } from '../components/ui/SectionHead'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { events } from '../data/pages/events'
import eventsLogo from '../assets/brand/events-logo-light.png'

export default function Events() {
  const { openEnquiry } = useEnquiry()
  const { about, stats, experience, team } = events
  const service = events.footerCta.service

  return (
    <>
      <Seo {...events.seo} />
      <PageHero lines={events.hero.lines} lead={events.hero.lead} background={assets.events.background}>
        <Button onClick={() => openEnquiry({ service })}>Plan your event</Button>
        <Button href="#work" ghost arrow={false}>
          View portfolio
        </Button>
      </PageHero>
      <div className="wrap -mt-6 mb-10">
        <img src={eventsLogo} alt="Illumination Events & Exhibitions" className="fade h-14 w-auto opacity-80" />
      </div>

      <section className="wrap" aria-label="Event highlights">
        <ul className="g3">
          {assets.events.highlights.map((h) => (
            <li key={h.src} className="art rv">
              <Media {...h} />
            </li>
          ))}
        </ul>
      </section>

      {/* About + numbers */}
      <section className="sec" aria-labelledby="ev-about-title">
        <div className="wrap grid gap-[clamp(32px,5vw,80px)] lg:grid-cols-2">
          <div className="rv">
            <p className="tag red">{about.tag}</p>
            <h2 id="ev-about-title" className="mt-3.5">
              {about.title}
            </h2>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="muted mt-5">
                {p}
              </p>
            ))}
          </div>
          <ul className="grid content-start gap-4">
            {stats.map((s, i) => (
              <li key={s.n} className="rv flex items-baseline gap-6 border-b border-ivory/12 pb-5" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="font-display text-[clamp(44px,5vw,72px)] leading-none font-bold tracking-[-0.04em] text-ember">{s.n}</span>
                <span className="muted">{s.t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServiceGrid
        id="ev-services"
        {...events.services}
        onPick={(s) => openEnquiry({ service, message: `I'm interested in ${s.t.toLowerCase()}.` })}
      />
      <Steps id="ev-process" {...events.process} />
      <Portfolio {...events.portfolio} service={service} />

      {/* Experience list */}
      <section className="ivy sec" aria-labelledby="ev-exp-title">
        <div className="wrap">
          <SectionHead id="ev-exp-title" tag={experience.tag} title={experience.title} lead={experience.lead} />
          <ul className="grid gap-x-10 md:grid-cols-2">
            {experience.items.map((e) => (
              <li key={e} className="rv flex gap-4 border-b border-ink/15 py-4 text-[17px]">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ember" />
                {e}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core team */}
      <section className="sec" aria-labelledby="ev-team-title">
        <div className="wrap">
          <SectionHead id="ev-team-title" tag={team.tag} title={team.title} lead={team.lead} />
          <ul className="g3">
            {team.people.map((p, i) => (
              <li key={p.name} className="flex">
                <Box arc={false} className="rv w-full p-4!" style={{ transitionDelay: `${i * 80}ms` }}>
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
