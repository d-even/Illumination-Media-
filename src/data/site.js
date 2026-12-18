/**
 * Site-wide details: contact info, social links, navigation.
 * Values in [SQUARE BRACKETS] are placeholders waiting on the client.
 */

export const contact = {
  phoneDisplay: '+971 50 713 7808',
  phoneHref: 'tel:+971507137808',
  whatsappNumber: '971507137808', // used for wa.me links
  email: 'info@illumination.ae',
  address: '1302, City Tower 2, Sheikh Zayed Road, Trade Centre First, Dubai, UAE',
  mapsLink: 'https://maps.google.com/?q=City+Tower+2+Sheikh+Zayed+Road+Dubai',
}

/** Only real profiles. Add LinkedIn, YouTube or Facebook here once their URLs are confirmed. */
export const socials = [{ name: 'Instagram', href: 'https://instagram.com/illuminationmediadxb' }]

/** One WhatsApp greeting for the whole site. */
export const whatsappGreeting = "Hi Illumination, I'd like to discuss a project."

/** Footer line under the logo. */
export const footerLine = 'Live events, brand identities and campaigns from the UAE.'

/** Group tagline, revealed on scroll on Home and Media. *Starred* words use the accent style. */
export const tagline = 'Luminating businesses with *opportunities.*'

/** Main navigation. Contact (added by the navbar) opens the shared enquiry panel. */
export const nav = [
  { label: 'Group', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Media', to: '/media' },
  { label: 'Careers', to: '/careers' },
]

/** Footer links: Studio is reached from Media and here. */
export const footerLinks = [
  { label: 'Group', to: '/' },
  { label: 'Events', to: '/events' },
  { label: 'Media', to: '/media' },
  { label: 'Studio by Illumination', to: '/studio' },
  { label: 'Careers', to: '/careers' },
]

/** "What do you need?" in the enquiry form. */
export const HELP = 'Help me choose'
export const services = ['Events', 'Media', 'Branding', 'Both teams', HELP]

/** Team preselected when Contact is opened from each page. */
export const contactDefault = (pathname) => {
  const section = pathname.split('/')[1]
  return { events: 'Events', media: 'Media', studio: 'Branding' }[section] ?? HELP
}

/** Brief prompt for each team. */
export const briefPrompts = {
  Events: 'Which city, what dates and roughly how many guests?',
  Media: 'Who do you want to reach, and what should they do next?',
  Branding: "What's changing about your brand, and what should stay familiar?",
  'Both teams': 'What are you launching and when do you want people to hear about it?',
  default: 'What are you planning, who is it for and when should it happen?',
}

export const budgets = ['Still deciding', 'Under AED 20K', 'AED 20K–75K', 'AED 75K–250K', 'AED 250K+']
/** Media only: is the budget a monthly retainer or a one-off spend? */
export const spendTypes = ['Monthly', 'One-off']
