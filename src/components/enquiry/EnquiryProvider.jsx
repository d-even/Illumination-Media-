import { useCallback, useMemo, useState } from 'react'
import blocks from '../../assets/brand/blocks.png'
import { contact, socials } from '../../data/site'
import { Mail, MapPin, Phone, WhatsApp } from '../ui/Icons'
import { CloseButton, Modal } from '../ui/Modal'
import { EnquiryContext } from './enquiryContext'
import { EnquiryForm } from './EnquiryForm'

const channels = [
  { label: 'Call', value: contact.phoneDisplay, href: contact.phoneHref, Icon: Phone },
  { label: 'WhatsApp', value: contact.phoneDisplay, href: `https://wa.me/${contact.whatsappNumber}`, Icon: WhatsApp, external: true },
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, Icon: Mail },
  { label: 'Studio', value: contact.address, href: contact.mapsLink, Icon: MapPin, external: true },
]

/** Holds the contact pop-up and lets any component open it via useEnquiry(). */
export function EnquiryProvider({ children }) {
  const [prefill, setPrefill] = useState(null) // null = closed

  const openEnquiry = useCallback((options = {}) => setPrefill(options), [])
  const close = useCallback(() => setPrefill(null), [])
  const value = useMemo(() => ({ openEnquiry }), [openEnquiry])

  return (
    <EnquiryContext.Provider value={value}>
      {children}
      {prefill && (
        <Modal label="Enquiry" onClose={close} className="mbox relative w-[min(1100px,100%)]! lg:grid-cols-[0.8fr_1.2fr]!">
          {/* Left: direct channels */}
          <aside className="relative flex flex-col gap-8 overflow-hidden bg-ink p-7 text-ivory md:p-10">
            <div>
              <p className="tag flex items-center">
                <span className="dot" />
                Contact
              </p>
              <h2 className="mt-5 text-[clamp(34px,3.6vw,52px)] leading-[1.02] tracking-[-0.035em]">
                Let's make <span className="pal red block">it matter.</span>
              </h2>
              <p className="muted mt-4">Events, media or branding: tell us what you're planning. We reply within one working day.</p>
            </div>

            <ul className="flex flex-col gap-2">
              {channels.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-ivory/10 p-3.5 transition-colors hover:border-ember"
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ivory/5 text-volt transition-colors group-hover:bg-ember group-hover:text-ivory">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="tag block text-mute">{label}</span>
                      <span className="block truncate font-display font-semibold">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="mt-auto flex flex-wrap gap-x-4 gap-y-2 text-sm text-mute">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="hover:text-ivory">
                  {s.name}
                </a>
              ))}
            </p>
          </aside>

          {/* Right: the form */}
          <div className="on-light relative p-7 md:p-10">
            <img src={blocks} alt="" aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-36 -scale-x-100" />
            <div className="relative mb-7 flex items-start justify-between gap-4">
              <div>
                <p className="tag red">Enquiry</p>
                <h3 className="mt-3 text-[clamp(24px,2.2vw,32px)]">Tell us about your project.</h3>
              </div>
              <CloseButton onClick={close} label="Close enquiry" className="relative z-10 border-ivory! bg-ink" />
            </div>
            <EnquiryForm prefill={prefill} />
          </div>
        </Modal>
      )}
    </EnquiryContext.Provider>
  )
}
