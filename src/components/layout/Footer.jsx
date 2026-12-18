import { Link } from 'react-router'
import iconLogo from '../../assets/brand/icon-light.png'
import { contact, footerLine, footerLinks, socials } from '../../data/site'
import { whatsappLink } from '../../lib/submit'
import { useEnquiry } from '../enquiry/enquiryContext'
import { Box, GoArrow } from '../ui/Box'
import { SocialIcon } from '../ui/Icons'
import ring from '../../assets/brand/icon-light.png'

const YEAR = new Date().getFullYear()

/**
 * Closing enquiry card above the footer: opens the enquiry panel with this page's team.
 * `button` is the visible action label; `title` may carry one *accent* phrase.
 */
export function FooterCta({ label, title, text, service, button = 'Send a brief' }) {
  const { openEnquiry } = useEnquiry()
  return (
    <section className="wrap pt-[clamp(56px,7vw,96px)]" aria-label={label}>
      <Box
        onClick={() => openEnquiry({ service })}
        className="solid rv min-h-[340px] w-full justify-between p-[clamp(32px,4vw,64px)]!"
        aria-label={`${button}: ${title.replaceAll('*', '')}`}
      >
        <img src={ring} alt="" aria-hidden="true" className="absolute top-7 right-[3%] -z-10 w-[150px] opacity-90 max-md:hidden" />
        <span className="tag flex items-center">
          <span className="dot" />
          {label}
        </span>
        <span className="flex flex-wrap items-end justify-between gap-7">
          <span className="max-w-[860px]">
            <span className="block font-display text-[clamp(34px,3.9vw,56px)] leading-[1.08] font-bold tracking-[-0.055em] text-balance">
              {title}
            </span>
            {text && <span className="lead mt-4 block max-w-[675px]">{text}</span>}
          </span>
          <span className="inline-flex items-center gap-4 font-display text-[16px] font-bold">
            {button}
            <GoArrow size={26} className="size-[76px]! border-ivory!" />
          </span>
        </span>
      </Box>
    </section>
  )
}

export function Footer() {
  const { openEnquiry } = useEnquiry()

  return (
    <footer className="wrap pt-[clamp(56px,6vw,88px)] pb-8">
      <div className="flex flex-wrap justify-between gap-12">
        <div className="flex max-w-[360px] flex-col gap-5">
          <img src={iconLogo} alt="Illumination Group" className="h-auto w-[96px]" />
          <p className="font-display text-[20px] leading-snug font-bold tracking-[-0.02em]">{footerLine}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-12">
          <div className="flex flex-col gap-2.5 text-base">
            <p className="tag muted mb-1.5">Explore</p>
            {footerLinks.map((l) => (
              <Link key={l.to + l.label} to={l.to} className="hover:text-ember">
                {l.label}
              </Link>
            ))}
            <button type="button" onClick={() => openEnquiry()} className="text-left hover:text-ember">
              Contact
            </button>
          </div>
          <div className="flex flex-col gap-2.5 text-base">
            <p className="tag muted mb-1.5">Reach us</p>
            <a href={contact.phoneHref} className="hover:text-ember">
              Call {contact.phoneDisplay}
            </a>
            <a href={whatsappLink(contact.whatsappNumber)} target="_blank" rel="noreferrer" className="hover:text-ember">
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-ember">
              Email {contact.email}
            </a>
            <a href={contact.mapsLink} target="_blank" rel="noreferrer" className="hover:text-ember">
              Directions
              <span className="muted mt-0.5 block max-w-[280px] text-[15px]">{contact.address}</span>
            </a>
          </div>
        </nav>

        <div className="flex flex-col gap-4">
          <p className="tag muted">Follow us</p>
          <ul className="flex flex-wrap gap-2.5">
            {socials.map((s) => (
              <li key={s.name}>
                <Box
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${s.name} (opens in a new tab)`}
                  sig={false}
                  className="grid! size-14 place-items-center rounded-2xl! p-0!"
                >
                  <SocialIcon name={s.name} size={22} />
                </Box>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-ivory/10 pt-5 text-sm text-mute">
        <p>© {YEAR} Illumination Media. All rights reserved.</p>
        <p className="pal text-lg text-ivory">Make it matter.</p>
      </div>
    </footer>
  )
}
