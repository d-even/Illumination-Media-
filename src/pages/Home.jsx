import { FooterCta } from '../components/layout/Footer'
import { ClientMarquee } from '../components/home/ClientMarquee'
import { Gallery } from '../components/home/Gallery'
import { GroupCards } from '../components/home/GroupCards'
import { HomeHero } from '../components/home/HomeHero'
import { Marquee } from '../components/home/Marquee'
import { Showreel } from '../components/home/Showreel'
import { WorkScroller } from '../components/home/WorkScroller'
import { Seo } from '../components/ui/Seo'
import { home } from '../data/pages/home'

export default function Home() {
  return (
    <>
      <Seo {...home.seo} />
      <HomeHero />
      <Marquee items={home.marquee} items2={home.marquee2} />
      <GroupCards {...home.group} />
      <Showreel {...home.showreel} />
      <Gallery {...home.gallery} />
      <ClientMarquee {...home.clients} />
      <WorkScroller {...home.work} />
      <FooterCta {...home.footerCta} />
    </>
  )
}
