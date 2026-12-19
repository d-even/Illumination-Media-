import eventsDark from '../../assets/Logo EVENT/2.png'
import eventsLight from '../../assets/brand/events-logo-light.png'
import iLogo from '../../assets/brand/icon-light.png'
import mediaLight from '../../assets/brand/wordmark-light.png'
import mediaDark from '../../assets/LogoMedia/2.png'
import { useState } from 'react'
import { Box } from '../ui/Box'

const divisions = [
  { to: '/events', name: 'Illumination Events & Exhibitions', text: 'Event design and production', dark: eventsDark, light: eventsLight },
  { to: '/media', name: 'Illumination Media', text: 'Film, video and photography', dark: mediaDark, light: mediaLight },
]

const vLine = 'h-10 w-0.5 transition-colors duration-300'
/** Red at rest; ivory along the path to the card under the pointer (or keyboard focus). */
const tint = (on) => (on ? 'bg-ivory' : 'bg-ember')

/**
 * Group on top, Events and Media below, joined by red lines. Each division links to its page.
 * `onPhoto` switches to glass cards and light logos; sizes are the same everywhere.
 * `studio` adds the Studio by Illumination box under Media.
 * Hovering a card turns the lines leading to it ivory.
 */
export function OrgChart({ onPhoto = false, studio = false, className = 'rv', ...rest }) {
  const [active, setActive] = useState(null) // '/events' | '/media' | '/studio' | null
  const toMedia = active === '/media' || active === '/studio'
  const lit = { '/events': active === '/events', '/media': toMedia }
  const track = (to) => ({
    onMouseEnter: () => setActive(to),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(to),
    onBlur: () => setActive(null),
  })
  const glass = onPhoto ? 'border-ivory/25! bg-ink/60! backdrop-blur-md' : ''

  return (
    <div className={`flex flex-col items-center ${className}`} {...rest}>
      <Box ring className={`w-[min(420px,100%)] items-center text-center text-ivory ${onPhoto ? glass : 'border-ink! bg-ink!'}`}>
        <img src={iLogo} alt="" aria-hidden="true" className="h-auto w-[72px]" />
        <h3>Illumination Group</h3>
      </Box>
      <div aria-hidden="true" className={`${vLine} ${tint(active)}`} />
      {/* Spans the centres of the two columns (half the width plus half the gap), in two halves so each side can light up */}
      <div aria-hidden="true" className="flex w-[calc(50%+10px)] max-md:hidden">
        <span className={`h-0.5 flex-1 transition-colors duration-300 ${tint(lit['/events'])}`} />
        <span className={`h-0.5 flex-1 transition-colors duration-300 ${tint(lit['/media'])}`} />
      </div>
      <div className="grid w-full items-start gap-5 md:grid-cols-2">
        {divisions.map((d) => (
          <div key={d.to} className="flex flex-col items-center">
            <div aria-hidden="true" className={`${vLine} ${tint(lit[d.to])} max-md:hidden`} />
            <Box to={d.to} {...track(d.to)} className={`w-[min(380px,100%)] items-center text-center ${glass}`}>
              <p className={`tag ${onPhoto ? '' : 'red'}`}>Division</p>
              <h3>
                <img src={onPhoto ? d.light : d.dark} alt={d.name} className="mx-auto h-auto w-[min(260px,100%)]" />
              </h3>
              <p className="muted text-base">{d.text}</p>
            </Box>
            {studio && d.to === '/media' && (
              <>
                <div aria-hidden="true" className={`${vLine} ${tint(active === '/studio')}`} />
                <Box to="/studio" {...track('/studio')} className="solid w-[min(380px,100%)] items-center text-center">
                  <p className="tag">Branding company, under Media</p>
                  <h3>Studio by Illumination</h3>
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
