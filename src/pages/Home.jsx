import { Opening } from '../components/blocks/Opening'
import { TextSection } from '../components/blocks/TextSection'
import { FooterCta } from '../components/layout/Footer'
import { Seo } from '../components/ui/Seo'
import { assets } from '../data/assets'
import { home } from '../data/pages/home'

/** Group: Opening / Our story / Product launch example / Shared enquiry / Footer. */
export default function Home() {
  const { opening } = home
  return (
    <>
      <Seo />
      <Opening
        size="group"
        identity={opening.identity}
        headline={opening.headline}
        breakOn="phone"
        intro={opening.intro}
        actions={opening.actions.map((a) => ({ ...a, ghost: true }))}
        background={assets.home.heroDesktop.src}
      />
      <TextSection id="story" {...home.story} image={assets.about.story} light />
      <TextSection id="together" {...home.together} />
      <FooterCta {...home.footerCta} />
    </>
  )
}
