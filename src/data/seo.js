/**
 * Page titles and descriptions, used twice:
 *   - by <Seo> while the app runs
 *   - by the build (vite.config.js), which writes one HTML file per route so each page
 *     already has its own title, description and share preview before JavaScript runs.
 * Keep this file free of imports so the build can read it.
 */

// [CONFIRM] the final domain. Canonical and share URLs are built from it.
export const SITE_URL = 'https://illumination.ae'

export const pages = {
  '/': {
    title: 'Illumination Group | Events & Media in the UAE',
    description:
      'Explore Illumination Events & Exhibitions and Illumination Media for trade shows, conferences, brand strategy, social content and paid campaigns.',
  },
  '/media': {
    title: 'Illumination Media | Creative & Social Media Agency, UAE',
    description:
      'Meet the UAE team behind brand strategy, social media management, photography, film, creator collaborations and paid advertising.',
  },
  '/events': {
    title: 'Illumination Events & Exhibitions | Trade Shows & Conferences',
    description:
      'Plan a trade fair, exhibition stand, conference or brand activation in the Middle East, from the first floor plan to production on the day.',
  },
  '/studio': {
    title: 'Studio by Illumination | Brand Strategy, Identity & Packaging',
    description:
      'Explore the branding practice at Illumination Media. Build a distinctive voice, visual identity, packaging and social design system.',
  },
  '/careers': {
    title: 'Careers at Illumination Group | Events, Media & Branding',
    description:
      'Get to know the teams behind Illumination Group’s events, campaigns and brand identities, and find out how to share your work.',
  },
  notFound: {
    title: 'Page not found | Illumination Group',
    description: 'This page has moved or no longer exists.',
  },
}
