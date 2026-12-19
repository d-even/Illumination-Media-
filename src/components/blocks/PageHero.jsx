import { Backdrop } from '../ui/Media'
import { HeroTitle } from '../ui/SectionHead'

/**
 * Inner-page hero from the Demo: tag, rising headline, lead, buttons.
 * Shows the page background photo once one is supplied.
 */
export function PageHero({ tag, lines, title, lead, background, children }) {
  return (
    <header className="relative isolate overflow-hidden pt-[clamp(140px,16vw,180px)] pb-[clamp(64px,8vw,110px)]">
      <Backdrop slot={background} />
      <div className="wrap">
        {tag && (
          <p className="tag fade flex items-center">
            <span className="dot" />
            {tag}
          </p>
        )}
        {lines ? <HeroTitle lines={lines} className="mt-6 max-w-[1000px]" /> : <h1 className="fade mt-6">{title}</h1>}
        {lead && (
          <p className="lead muted fade mt-7 max-w-[640px]" style={{ animationDelay: '0.5s' }}>
            {lead}
          </p>
        )}
        {children && (
          <div className="fade mt-10 flex flex-wrap gap-3" style={{ animationDelay: '0.65s' }}>
            {children}
          </div>
        )}
      </div>
    </header>
  )
}
