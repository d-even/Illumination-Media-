import { useEffect, useState } from 'react'
import { contact } from '../../data/site'
import { whatsappLink } from '../../lib/submit'
import { WhatsApp } from '../ui/Icons'

const href = whatsappLink(contact.whatsappNumber, ["Hi Illumination Media, I'd like to plan something with you."])

/** Floating WhatsApp shortcut, the fastest route to an enquiry on mobile. Appears once the visitor scrolls. */
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      tabIndex={visible ? 0 : -1}
      className={[
        'fixed right-5 bottom-5 z-[95] grid size-14 place-items-center rounded-full bg-volt text-ink shadow-[0_20px_40px_-12px_rgb(216_255_54/0.45)]',
        'transition-all duration-500 hover:scale-110 md:right-8 md:bottom-8',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0',
      ].join(' ')}
    >
      <WhatsApp size={26} />
    </a>
  )
}
