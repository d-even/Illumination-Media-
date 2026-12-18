import studioLogo from '../assets/brand/creative-studio-light.png'
import { CapabilitiesBento } from '../components/blocks/CapabilitiesBento'
import { Opening } from '../components/blocks/Opening'
import { Steps } from '../components/blocks/Steps'
import { TextSection } from '../components/blocks/TextSection'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { ClientMarquee } from '../components/home/ClientMarquee'
import { Showreel } from '../components/home/Showreel'
import { WorkScroller } from '../components/home/WorkScroller'
import { FooterCta } from '../components/layout/Footer'
import { Box } from '../components/ui/Box'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { media } from '../data/pages/media'

const SERVICE = 'Media'

/** Media: Opening / Selected work / Capabilities / About / Process / Studio / Enquiry. */
export default function MediaPage() {
  const { openEnquiry } = useEnquiry()
  const { reelVideo, reelPoster, reelStills } = assets.media
  const { opening, studio } = media

  return (
    <>
      <Seo />
      <Opening
        identity={opening.identity}
        headline={opening.headline}
        intro={opening.intro}
        actions={[
          { label: 'Explore our work', href: '#work' },
          { label: 'Brief Media', ghost: true, onClick: () => openEnquiry({ service: SERVICE }) },
        ]}
      >
        {/* The montage sits under the copy, so the headline shows before the reel loads */}
        <Showreel video={reelVideo} poster={reelPoster} stills={reelStills} className="h-[min(80svh,760px)]" />
      </Opening>

      <WorkScroller {...media.work} service={SERVICE} />
      <ClientMarquee {...media.clients} />
      <CapabilitiesBento
        {...media.capabilities}
        onPick={(c) => openEnquiry({ service: SERVICE, message: `Enquiry about ${c.t}.` })}
      />
      <TextSection id="about-media" {...media.about} />
      <Steps id="media-process" {...media.process} />

      {/* Studio by Illumination, the branding team inside Media */}
      <section className="pb-[clamp(24px,3vw,40px)]" aria-labelledby="media-studio-title">
        <div className="wrap">
          <Box sig={false} className="static rv gap-6! md:flex-row! md:items-end md:justify-between">
            <div className="max-w-[675px]">
              <img src={studioLogo} alt="" aria-hidden="true" className="mb-6 h-10 w-auto" />
              <p id="media-studio-title" className="tag red">
                {studio.label}
              </p>
              <p className="lead mt-4">{studio.text}</p>
            </div>
            <Button to="/studio" className="shrink-0">
              {studio.button}
            </Button>
          </Box>
        </div>
      </section>

      <FooterCta {...media.footerCta} />
    </>
  )
}
