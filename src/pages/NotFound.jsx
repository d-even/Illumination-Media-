import { Button } from '../components/ui/Button'
import { Seo } from '../components/ui/Seo'

export default function NotFound() {
  return (
    <>
      <Seo notFound />
      <header className="wrap pt-[clamp(140px,16vw,180px)] pb-[clamp(64px,8vw,110px)]">
        <p className="tag fade">404</p>
        <h1 className="fade mt-6 max-w-[900px]">
          This page has moved or <span className="accent">no longer exists.</span>
        </h1>
        <div className="actions fade mt-10" style={{ animationDelay: '0.3s' }}>
          <Button to="/">Back to Illumination Group</Button>
          <Button to="/events" ghost>
            Explore Events
          </Button>
          <Button to="/media" ghost>
            Explore Media
          </Button>
        </div>
      </header>
    </>
  )
}
