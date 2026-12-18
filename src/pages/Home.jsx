import { Milestones } from '../components/blocks/Milestones'
import { Values } from '../components/blocks/Values'
import { VisionMission } from '../components/blocks/VisionMission'
import { WordReveal } from '../components/blocks/WordReveal'
import { GroupCards } from '../components/home/GroupCards'
import { HomeHero } from '../components/home/HomeHero'
import { Marquee } from '../components/home/Marquee'
import { FooterCta } from '../components/layout/Footer'
import { Seo } from '../components/ui/Seo'
import { group } from '../data/pages/group'
import { home } from '../data/pages/home'
import { tagline } from '../data/site'

export default function Home() {
  return (
    <>
      <Seo {...home.seo} />
      <HomeHero />
      {/* Large screens: the tagline grows in as you scroll. On phones it is already in the hero. */}
      <div className="max-lg:hidden">
        <WordReveal big text={tagline} label="Our tagline" />
      </div>
      <Marquee items={home.marquee} items2={home.marquee2} />
      <GroupCards {...home.group} />
      <VisionMission vision={group.vision} mission={group.mission} />
      <Values {...group.values} />
      <Milestones {...group.milestones} />
      <FooterCta {...home.footerCta} />
    </>
  )
}
