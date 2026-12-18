import { CapabilitiesBento } from '../components/blocks/CapabilitiesBento'
import { ServiceGrid, Steps } from '../components/blocks/Steps'
import { WordReveal } from '../components/blocks/WordReveal'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { ClientMarquee } from '../components/home/ClientMarquee'
import { Showreel } from '../components/home/Showreel'
import { WorkScroller } from '../components/home/WorkScroller'
import { FooterCta } from '../components/layout/Footer'
import { Media } from '../components/ui/Media'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { group } from '../data/pages/group'
import { media } from '../data/pages/media'
import { studio } from '../data/pages/studio'
import { tagline } from '../data/site'

export default function MediaPage() {
  const { openEnquiry } = useEnquiry()
  const { reelVideo, reelPoster, reelStills } = assets.media
  const { story } = media

  return (
    <>
      <Seo {...media.seo} />
      <h1 className="sr-only">
        {media.hero.tag}: {media.hero.title}
      </h1>
      <Showreel video={reelVideo} poster={reelPoster} stills={reelStills} />
      <WordReveal big text={tagline} label="Our tagline" />
      <WordReveal text={group.statement} label="What we believe" />

      {/* Team photo left, story right (from the old About page) */}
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

      <WorkScroller {...media.work} />
      <ServiceGrid
        id="studio-services"
        {...studio.services}
        tag="StudioByIllumination · What we do"
        light={false}
        square
        onPick={(s) => openEnquiry({ service: 'Branding', message: `I'm interested in ${s.t.toLowerCase()}.` })}
      />
      <ClientMarquee {...media.clients} />
      <CapabilitiesBento
        {...media.capabilities}
        onPick={(c) => openEnquiry({ service: 'Media', message: `I'm interested in ${c.t.toLowerCase()}.` })}
      />
      <Steps id="media-process" {...studio.process} />
      <FooterCta {...media.footerCta} />
    </>
  )
}
