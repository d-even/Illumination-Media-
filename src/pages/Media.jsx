import studioLogo from '../assets/brand/creative-studio-light.png'
import { PageHero } from '../components/blocks/PageHero'
import { Portfolio } from '../components/blocks/Portfolio'
import { ServiceGrid } from '../components/blocks/Steps'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { Showreel } from '../components/home/Showreel'
import { FooterCta } from '../components/layout/Footer'
import { Box } from '../components/ui/Box'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { media } from '../data/pages/media'

export default function MediaPage() {
  const { openEnquiry } = useEnquiry()
  const service = media.footerCta.service
  const teaser = media.studioTeaser

  return (
    <>
      <Seo {...media.seo} />
      <PageHero tag={media.hero.tag} title={media.hero.title} lead={media.hero.lead}>
        <Button onClick={() => openEnquiry({ service })}>Start a project</Button>
        <Button href="#work" ghost arrow={false}>
          View portfolio
        </Button>
      </PageHero>
      <Showreel tag="Media showreel" title="Ideas in motion" video={assets.media.reelVideo} poster={assets.media.reelPoster} />
      <ServiceGrid
        id="md-capabilities"
        {...media.capabilities}
        onPick={(s) => openEnquiry({ service, message: `I'm interested in ${s.t.toLowerCase()}.` })}
      />
      <Portfolio {...media.portfolio} service={service} />

      <section className="wrap" aria-label={teaser.title}>
        <Box to="/studio" star ring go className="rv min-h-[280px] justify-between lg:flex-row! lg:items-end">
          <div className="max-w-[640px]">
            <p className="tag red">{teaser.tag}</p>
            <img src={studioLogo} alt={teaser.title} className="mt-5 h-14 w-auto" />
            <p className="lead muted mt-5">{teaser.text}</p>
          </div>
        </Box>
      </section>

      <FooterCta {...media.footerCta} />
    </>
  )
}
