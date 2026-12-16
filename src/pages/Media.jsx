import { CapabilitiesBento } from '../components/blocks/CapabilitiesBento'
import { TeamGrid } from '../components/blocks/TeamGrid'
import { WordReveal } from '../components/blocks/WordReveal'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { Showreel } from '../components/home/Showreel'
import { WorkScroller } from '../components/home/WorkScroller'
import { FooterCta } from '../components/layout/Footer'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { group } from '../data/pages/group'
import { media } from '../data/pages/media'
import { tagline } from '../data/site'

export default function MediaPage() {
  const { openEnquiry } = useEnquiry()
  const { reelVideo, reelPoster, reelStills } = assets.media

  return (
    <>
      <Seo {...media.seo} />
      <h1 className="sr-only">
        {media.hero.tag}: {media.hero.title}
      </h1>
      <Showreel video={reelVideo} poster={reelPoster} stills={reelStills} />
      <WordReveal big text={tagline} label="Our tagline" />
      <WordReveal text={group.statement} label="What we believe" />
      <TeamGrid {...group.team} />
      <WorkScroller {...media.work} />
      <CapabilitiesBento
        {...media.capabilities}
        onPick={(c) => openEnquiry({ service: 'Media', message: `I'm interested in ${c.t.toLowerCase()}.` })}
      />
      <FooterCta {...media.footerCta} />
    </>
  )
}
