import studioLogo from '../assets/brand/creative-studio-light.png'
import { PageHero } from '../components/blocks/PageHero'
import { Portfolio } from '../components/blocks/Portfolio'
import { ServiceGrid, Steps } from '../components/blocks/Steps'
import { useEnquiry } from '../components/enquiry/enquiryContext'
import { FooterCta } from '../components/layout/Footer'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'
import { studio } from '../data/pages/studio'

export default function Studio() {
  const { openEnquiry } = useEnquiry()
  const service = studio.footerCta.service

  return (
    <>
      <Seo {...studio.seo} />
      <PageHero lines={studio.hero.lines} lead={studio.hero.lead}>
        <Button onClick={() => openEnquiry({ service })}>Build your brand</Button>
        <Button href="#work" ghost arrow={false}>
          View portfolio
        </Button>
      </PageHero>
      <div className="wrap -mt-6 mb-4">
        <img src={studioLogo} alt="StudioByIllumination" className="fade h-14 w-auto opacity-80" />
      </div>
      <ServiceGrid
        id="st-services"
        {...studio.services}
        onPick={(s) => openEnquiry({ service, message: `I'm interested in ${s.t.toLowerCase()}.` })}
      />
      <Steps id="st-process" {...studio.process} />
      <Portfolio {...studio.portfolio} service={service} />
      <FooterCta {...studio.footerCta} />
    </>
  )
}
