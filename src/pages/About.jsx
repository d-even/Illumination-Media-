import eventsLogo from '../assets/Logo EVENT/2.png'
import iLogo from '../assets/brand/icon-light.png'
import mediaLogo from '../assets/LogoMedia/2.png'
import { PageHero } from '../components/blocks/PageHero'
import { WordReveal } from '../components/blocks/WordReveal'
import { FooterCta } from '../components/layout/Footer'
import { Box } from '../components/ui/Box'
import { Media } from '../components/ui/Media'
import { SectionHead } from '../components/ui/SectionHead'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { about } from '../data/pages/about'

export default function About() {
  const { story, values, structure, team, milestones } = about
  return (
    <>
      <Seo {...about.seo} />
      <PageHero tag={about.hero.tag} lines={about.hero.lines} background={assets.about.background} />

      <WordReveal text={about.statement} label="What we believe" />

      {/* Our story: photo left, text right */}
      <section className="sec" aria-labelledby="story-title">
        <div className="wrap grid items-center gap-[clamp(32px,5vw,80px)] lg:grid-cols-2">
          <div className="art rv aspect-[4/3]! rounded-[22px]!">
            <Media {...assets.about.story} />
          </div>
          <div className="rv">
            <p className="tag red">{story.tag}</p>
            <h2 id="story-title" className="mt-3.5">
              {story.title}
            </h2>
            {story.paragraphs.map((p) => (
              <p key={p.slice(0, 20)} className="muted mt-5">
                {p}
              </p>
            ))}
            <p className="pal acc mt-8">{story.signoff}</p>
          </div>
        </div>
      </section>

      {/* Vision & mission (from the Demo): red solid card + dark card */}
      <section className="sec" aria-labelledby="vm-title">
        <div className="wrap">
          <h2 id="vm-title" className="rv mb-10">
            Vision and mission
          </h2>
          <div className="g2">
            <Box arc={false} className="solid rv min-h-[320px] justify-between">
              <p className="tag">Vision</p>
              <p className="pal acc">{about.vision}</p>
            </Box>
            <Box className="rv min-h-[320px] justify-between" style={{ transitionDelay: '100ms' }}>
              <p className="tag text-volt">Mission</p>
              <p className="pal acc">{about.mission}</p>
            </Box>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="sec" aria-labelledby="values-title">
        <div className="wrap">
          <SectionHead id="values-title" title={values.title} lead={values.lead} />
          <ul className="g4">
            {values.items.map((v, i) => (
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

      {/* Org chart (from the Demo): group > Events + Media > Studio */}
      <section className="bge sec" aria-labelledby="structure-title">
        <div className="wrap">
          <SectionHead id="structure-title" tag={structure.tag} title={structure.title} lead={structure.lead} />
          <OrgChart />
        </div>
      </section>

      {/* Team */}
      <section className="ivy sec" aria-labelledby="team-title">
        <div className="wrap">
          <SectionHead id="team-title" tag={team.tag} title={team.title} lead={team.lead} />
          <ul className="g4 max-sm:grid-cols-2! max-sm:gap-3!">
            {team.people.map((p, i) => (
              <li key={p.role} className="flex">
                <Box arc={false} className="rv w-full p-4!" style={{ transitionDelay: `${i * 80}ms` }}>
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

      {/* Milestones */}
      <section className="sec" aria-labelledby="milestones-title">
        <div className="wrap">
          <SectionHead id="milestones-title" tag={milestones.tag} title={milestones.title} lead={milestones.lead} />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-5">
            <span aria-hidden="true" className="absolute top-[11px] right-0 left-0 hidden h-px bg-ivory/15 md:block" />
            {milestones.items.map((m, i) => (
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

      <FooterCta {...about.footerCta} />
    </>
  )
}

const vLine = 'h-10 w-0.5 bg-ember'

/** Tree from the Demo: the group on top, Events and Media below, Studio under Media. Red connector lines. */
function OrgChart() {
  return (
    <div className="rv flex flex-col items-center">
      <Box ring className="w-[min(420px,100%)] items-center border-ink! bg-ink! text-center text-ivory">
        <img src={iLogo} alt="" aria-hidden="true" className="h-auto w-[72px]" />
        <p className="tag text-volt">Parent group</p>
        <h3>Illumination Media</h3>
      </Box>
      <div aria-hidden="true" className={vLine} />
      <div aria-hidden="true" className="h-0.5 w-1/2 bg-ember max-md:hidden" />
      <div className="grid w-full items-start gap-5 md:grid-cols-2">
        <div className="flex flex-col items-center">
          <div aria-hidden="true" className={`${vLine} max-md:hidden`} />
          <Box to="/events" className="w-[min(380px,100%)] items-center text-center">
            <p className="tag red">Division</p>
            <h3>
              <img src={eventsLogo} alt="Illumination Events & Exhibitions" className="mx-auto h-auto w-[min(260px,100%)]" />
            </h3>
            <p className="muted text-base">Event design and production</p>
          </Box>
        </div>
        <div className="flex flex-col items-center">
          <div aria-hidden="true" className={`${vLine} max-md:hidden`} />
          <Box to="/media" className="w-[min(380px,100%)] items-center text-center">
            <p className="tag red">Division</p>
            <h3>
              <img src={mediaLogo} alt="Illumination Media" className="mx-auto h-auto w-[min(260px,100%)]" />
            </h3>
            <p className="muted text-base">Film, video and photography</p>
          </Box>
          <div aria-hidden="true" className={vLine} />
          <Box to="/studio" className="solid w-[min(380px,100%)] items-center text-center [&_.arc]:brightness-0">
            <p className="tag">Branding company, under Media</p>
            <h3>StudioByIllumination</h3>
            <p className="text-base">Strategy, identity, packaging, social</p>
          </Box>
        </div>
      </div>
    </div>
  )
}
