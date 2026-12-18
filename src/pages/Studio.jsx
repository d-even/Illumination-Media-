import { Opening } from '../components/blocks/Opening'
import { Portfolio } from '../components/blocks/Portfolio'
import { ServiceGrid } from '../components/blocks/Steps'
import { TextSection } from '../components/blocks/TextSection'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { FooterCta } from '../components/layout/Footer'
import { Seo } from '../components/ui/Seo'
import { studio } from '../data/pages/studio'

const SERVICE = 'Branding'

/** Studio: Opening / Services / Process / Selected identities / Enquiry. */
export default function Studio() {
  const { openEnquiry } = useEnquiry()
  const { opening } = studio

  return (
    <>
      <Seo />
      <Opening
        light
        identity={opening.identity}
        headline={opening.headline}
        intro={opening.intro}
        actions={[
          { label: 'Start a brand project', onClick: () => openEnquiry({ service: SERVICE }) },
          { label: 'Explore Studio work', href: '#work', ghost: true },
        ]}
      />
      <ServiceGrid
        id="st-services"
        {...studio.services}
        light={false}
        onPick={(s) => openEnquiry({ service: SERVICE, message: `Enquiry about ${s.t}.` })}
      />
      <TextSection id="st-process" {...studio.process} light />
      <Portfolio {...studio.portfolio} service={SERVICE} />
      <FooterCta {...studio.footerCta} />
    </>
  )
}
