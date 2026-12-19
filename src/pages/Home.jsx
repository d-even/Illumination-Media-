import { Milestones } from '../components/blocks/Milestones'
import { Opening } from '../components/blocks/Opening'
import { Values } from '../components/blocks/Values'
import { VisionMission } from '../components/blocks/VisionMission'
import { GroupCards } from '../components/home/GroupCards'
import { Marquee } from '../components/home/Marquee'
import { FooterCta } from '../components/layout/Footer'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { group } from '../data/pages/group'
import { home } from '../data/pages/home'

export default function Home() {
  return (
    <>
      <Seo />
      <Opening
        size="group"
        headline={home.opening.headline}
        breakOn="phone"
        actions={home.opening.actions.map((a) => ({ ...a, ghost: true }))}
        background={assets.home.heroDesktop.src}
      />
      <Marquee items={home.marquee} items2={home.marquee2} />
      <GroupCards {...home.group} />
      <VisionMission vision={group.vision} mission={group.mission} />
      <Values {...group.values} />
      <Milestones {...group.milestones} />
      <FooterCta {...home.footerCta} />
    </>
  )
}
