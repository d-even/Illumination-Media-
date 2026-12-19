import { CapabilitiesBento } from '../components/blocks/CapabilitiesBento'
import { Opening } from '../components/blocks/Opening'
import { ServiceGrid, Steps } from '../components/blocks/Steps'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { ClientMarquee } from '../components/home/ClientMarquee'
import { Showreel } from '../components/home/Showreel'
import { WorkScroller } from '../components/home/WorkScroller'
import { FooterCta } from '../components/layout/Footer'
import { Media } from '../components/ui/Media'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { media } from '../data/pages/media'
import { studio } from '../data/pages/studio'

export default function MediaPage() {
  const { openEnquiry } = useEnquiry()
  const { reelVideo, reelPoster, reelStills } = assets.media
  const { story } = media

  return (
    <>
      <Seo />
      <Opening
        identity={media.hero.tag}
        headline={media.hero.headline}
        intro={media.hero.lead}
        actions={[
          { label: 'Explore our work', href: '#work' },
          { label: 'Brief Media', ghost: true, onClick: () => openEnquiry({ service: 'Media' }) },
        ]}
      >
        {/* The montage sits under the copy, so the headline shows before the reel loads */}
        <Showreel video={reelVideo} poster={reelPoster} stills={reelStills} className="h-[min(80svh,760px)]" />
      </Opening>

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
      <CapabilitiesBento
        {...media.capabilities}
        onPick={(c) => openEnquiry({ service: 'Media', message: `Enquiry about ${c.t}.` })}
      />
      <ServiceGrid
        id="studio-services"
        {...studio.services}
        tag="Studio by Illumination · What we do"
        light={false}
        square
        onPick={(s) => openEnquiry({ service: 'Branding', message: `I'm interested in ${s.t.toLowerCase()}.` })}
      />
      <ClientMarquee {...media.clients} />
      <Steps id="media-process" {...media.process} />
      <FooterCta {...media.footerCta} />
    </>
  )
}
