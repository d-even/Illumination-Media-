import { PageHero } from '../components/blocks/PageHero'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | Illumination Media" description="This page doesn't exist. Head back to the Illumination Media home page." />
      <PageHero tag="404" lines={['This page took', 'an early exit.']} lead="The link may be old or mistyped. Everything else is where you left it.">
        <Button to="/">Back to home</Button>
      </PageHero>
    </>
  )
}
