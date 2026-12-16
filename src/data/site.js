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

export const socials = [
  { name: 'Instagram', href: 'https://instagram.com/illuminationmediadxb' },
  { name: 'LinkedIn', href: 'https://linkedin.com/' }, // [REPLACE]
  { name: 'YouTube', href: 'https://youtube.com/' }, // [REPLACE]
  { name: 'Facebook', href: 'https://facebook.com/' }, // [REPLACE]
]

/** Group tagline, revealed on scroll on Home and Media. *Starred* words use the accent style. */
export const tagline = 'Luminating businesses with *opportunities.*'

/** Main navigation. `children` renders as a dropdown; Contact opens the enquiry pop-up. */
export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Events', to: '/events' },
  {
    label: 'Media',
    to: '/media',
    children: [
      { label: 'Media', to: '/media', note: 'Film, video and photography' },
      { label: 'StudioByIllumination', to: '/studio', note: 'Our branding company, part of Media', accent: true },
    ],
  },
  { label: 'Careers', to: '/careers' },
]

/** Options for the "Service" field in the enquiry form. */
export const services = ['Events', 'Media', 'Branding', 'General enquiry']
export const budgets = ['Under AED 20K', 'AED 20K–75K', 'AED 75K–250K', 'AED 250K+']
