import { PageHero } from '../components/blocks/PageHero'
import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function NotFound() {
  return (
    <>
      <Seo notFound />
      <PageHero tag="404" lines={['This page has moved', 'or no longer exists.']}>
        <Button to="/">Back to Illumination Group</Button>
        <Button to="/events" ghost arrow={false}>
          Explore Events
        </Button>
        <Button to="/media" ghost arrow={false}>
          Explore Media
        </Button>
      </PageHero>
    </>
  )
}
