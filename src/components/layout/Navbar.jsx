import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import eventsLogo from '../../assets/brand/events-logo-light.png'
import iconLogo from '../../assets/brand/icon-light.png'
import mediaLogo from '../../assets/brand/wordmark-light.png'
import eventsDark from '../../assets/Logo EVENT/2.png'
import mediaDark from '../../assets/LogoMedia/2.png'
import { nav } from '../../data/site'
import { setScrollLocked } from '../../lib/smoothScroll'
import { useEnquiry } from '../enquiry/enquiryContext'
import { ChevronDown, Close, Menu } from '../ui/Icons'

const WIDE = 'h-auto w-[200px] max-sm:w-[170px]'

/** Events and Media (with its Studio) show their own logo; every other page shows the Group "I" icon. */
function Logo({ dark = false }) {
  const { pathname } = useLocation()
  const section = pathname.split('/')[1]
  if (section === 'events') return <img src={dark ? eventsDark : eventsLogo} alt="Illumination Events & Exhibitions" className={WIDE} />
  if (section === 'media' || section === 'studio') return <img src={dark ? mediaDark : mediaLogo} alt="Illumination Media" className={WIDE} />
  return <img src={iconLogo} alt="Illumination Group" className="h-12 w-auto" />
}

/** Demo navbar: transparent at the top, glass once scrolled. The logo follows the section you are in. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { openEnquiry } = useEnquiry()
  const { pathname } = useLocation()
  // Events and Studio open on ivory: dark text and logos until the bar turns to glass
  const light = !scrolled && ['events', 'studio'].includes(pathname.split('/')[1])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 30)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header className={`nav ${scrolled ? 's' : ''} ${light ? 'lt' : ''}`}>
        <div className="wrap flex items-center justify-between gap-5">
          <Link to="/" aria-label="Illumination Group home" className="block shrink-0">
            <Logo dark={light} />
          </Link>

          <nav className="nl max-lg:hidden!" aria-label="Main">
            {nav.map((item) => (item.children ? <Dropdown key={item.label} item={item} /> : <NavItem key={item.to} item={item} />))}
            <button type="button" className="nl-item" onClick={() => openEnquiry()}>
              Contact
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className={`grid size-12 place-items-center rounded-full border lg:hidden ${light ? 'border-ink/30 text-ink' : 'border-ivory/25'}`}
          >
            <Menu />
          </button>
        </div>
      </header>

      {menuOpen && (
        <MobileMenu
          onClose={() => setMenuOpen(false)}
          onContact={() => {
            setMenuOpen(false)
            openEnquiry()
          }}
        />
      )}
    </>
  )
}

function NavItem({ item }) {
  return (
    <NavLink to={item.to} end className={({ isActive }) => `nl-item ${isActive ? 'active' : ''}`}>
      {item.label}
    </NavLink>
  )
}

function Dropdown({ item }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const active = item.children.some((c) => c.to === pathname)

  // Close when the route changes (adjusting state during render, not in an effect)
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        className={`nl-item ${active ? 'active' : ''}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        {item.label}
        <ChevronDown size={14} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 pt-2.5">
          <div className="dd">
            {item.children.map((c) => (
              <Link key={c.to} to={c.to}>
                <span className={`tag block ${c.accent ? 'red' : ''}`}>{c.label}</span>
                <span className="mt-1 block text-[15px]">{c.note}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function MobileMenu({ onClose, onContact }) {
  useEffect(() => {
    setScrollLocked(true)
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setScrollLocked(false)
    }
  }, [onClose])

  const big = 'block font-display text-[34px] leading-[1.5] font-bold'
  const links = nav.flatMap((item) => (item.children ? item.children : [item]))

  return (
    <div role="dialog" aria-modal="true" aria-label="Menu" className="fade fixed inset-0 z-[130] flex flex-col overflow-y-auto bg-ink px-[max(5vw,20px)] py-6">
      <div className="mb-7 flex items-center justify-between">
        <Logo />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          autoFocus
          className="grid size-12 place-items-center rounded-full border border-ivory/25"
        >
          <Close />
        </button>
      </div>
      <nav aria-label="Mobile" className="flex flex-col">
        {links.map((l) =>
          l.accent ? (
            <Link key={l.to} to={l.to} onClick={onClose} className="border-l-2 border-ember pl-5 text-[22px] leading-[1.6] text-stone">
              {l.label}
            </Link>
          ) : (
            <Link key={l.to} to={l.to} onClick={onClose} className={big}>
              {l.label}
            </Link>
          ),
        )}
        <button type="button" onClick={onContact} className={`${big} text-left text-ember`}>
          Contact
        </button>
      </nav>
    </div>
  )
}
