import eventsDark from '../../assets/Logo EVENT/2.png'
import eventsLight from '../../assets/brand/events-logo-light.png'
import iLogo from '../../assets/brand/icon-light.png'
import mediaLight from '../../assets/brand/wordmark-light.png'
import mediaDark from '../../assets/LogoMedia/2.png'
import { Box } from '../ui/Box'

const divisions = [
  { to: '/events', name: 'Illumination Events & Exhibitions', text: 'Event design and production', dark: eventsDark, light: eventsLight },
  { to: '/media', name: 'Illumination Media', text: 'Film, video and photography', dark: mediaDark, light: mediaLight },
]

const vLine = 'h-10 w-0.5 bg-ember'

/**
 * Group on top, Events and Media below, joined by red lines. Each division links to its page.
 * `onPhoto` switches to glass cards and light logos; sizes are the same everywhere.
 * `studio` adds the StudioByIllumination box under Media.
 */
export function OrgChart({ onPhoto = false, studio = false, className = 'rv', ...rest }) {
  const glass = onPhoto ? 'border-ivory/25! bg-ink/60! backdrop-blur-md' : ''

  return (
    <div className={`flex flex-col items-center ${className}`} {...rest}>
      <Box ring className={`w-[min(420px,100%)] items-center text-center text-ivory ${onPhoto ? glass : 'border-ink! bg-ink!'}`}>
        <img src={iLogo} alt="" aria-hidden="true" className="h-auto w-[72px]" />
        <h3>Illumination Group</h3>
      </Box>
      <div aria-hidden="true" className={vLine} />
      {/* Spans the centres of the two columns (half the width plus half the gap) */}
      <div aria-hidden="true" className="h-0.5 w-[calc(50%+10px)] bg-ember max-md:hidden" />
      <div className="grid w-full items-start gap-5 md:grid-cols-2">
        {divisions.map((d) => (
          <div key={d.to} className="flex flex-col items-center">
            <div aria-hidden="true" className={`${vLine} max-md:hidden`} />
            <Box to={d.to} className={`w-[min(380px,100%)] items-center text-center ${glass}`}>
              <p className={`tag ${onPhoto ? '' : 'red'}`}>Division</p>
              <h3>
                <img src={onPhoto ? d.light : d.dark} alt={d.name} className="mx-auto h-auto w-[min(260px,100%)]" />
              </h3>
              <p className="muted text-base">{d.text}</p>
            </Box>
            {studio && d.to === '/media' && (
              <>
                <div aria-hidden="true" className={vLine} />
                <Box to="/studio" className="solid w-[min(380px,100%)] items-center text-center">
                  <p className="tag">Branding company, under Media</p>
                  <h3>StudioByIllumination</h3>
                  <p className="text-base">Strategy, identity, packaging, social</p>
                </Box>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
