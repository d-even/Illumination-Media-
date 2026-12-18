export const media = {
  seo: {
    title: 'Media | Film, Video & Photography by Illumination Media',
    description:
      'Brand films, event films, social video and photography, written, shot and finished in-house by Illumination Media.',
  },

  hero: {
    tag: 'Illumination Media',
    title: 'Ideas in motion.',
    lead: 'Brand films, event films, social video and photography, written, shot and finished in-house, with the same strategy that drives the rest of the group.',
  },

  /** Team photo and text (from the old About page) */
  story: {
    tag: 'Our story',
    title: 'The market has shaped us.',
    paragraphs: [
      'Our story began in the UAE in 2015, with work across ATL, BTL, retail, hospitality, events and broader brand communications. In 2021 we moved into a more concentrated digital, social-first model.',
      'Today the group brings together Illumination Events & Exhibitions, Illumination Media for content, social and performance, and StudioByIllumination, our branding company. A UAE-grown perspective means we understand the expectations behind the brief: local behaviour, cultural context, commercial ambition and the details that make a brand feel at home here.',
      'We work with no more than two active companies from the same industry at any one time, so we can guard ideas and give every partnership the thinking it deserves.',
    ],
    signoff: 'Locally fluent. Globally exacting.',
  },

  /** Bento grid: `id` ties each capability to its tile in CapabilitiesBento.jsx */
  capabilities: {
    items: {
      strategy: { k: 'Think', t: 'Strategy & research', d: 'Brand positioning, audience and market research, creative strategy and campaign concepts.' },
      content: { k: 'Make', t: 'Photography & video', d: 'Short- and long-form content, shot and finished in-house.' },
      art: { k: 'Make', t: 'Art direction & copy', d: 'Visual direction and words that make the work feel like one brand.' },
      social: { k: 'Make', t: 'Social media management', d: 'Calendars, community and daily publishing, plus websites and brand collateral.' },
      paid: { k: 'Move', t: 'Paid media & influencers', d: 'Paid campaigns and influencer collaborations built to generate qualified leads.' },
      analytics: { k: 'Move', t: 'Analytics & optimisation', d: 'Community engagement, reporting and digital performance, improved month on month.', stat: { n: '745K', t: 'views from month 2, Bombay House' } },
    },
  },

  clients: {
    tag: 'In good company',
    title: 'Brands we work with.',
    },

  work: {
    button: "Brands we've delivered",
    tag: 'Selected work',
    title: 'Our projects',
    lead: 'A few recent partnerships by sector, with what we were asked for, what we did and what it delivered.',
    items: [
      {
        key: 'bombay-house',
        category: 'Dining & experience',
        title: 'Bombay House',
        brief: 'A taste of timeless tradition: a social-first expression of culture, warmth and culinary storytelling.',
        did: ['Brand storytelling', 'Content direction', 'Digital expression', 'Lead generation'],
        stats: [{ n: '745K', t: 'views from month 2' }, { n: '400K', t: 'non-follower views' }, { n: '750', t: 'qualified inquiries' }, { n: 'AED 9K', t: 'ad spend in 2 months' }],
      },
      {
        key: 'studio-lumen',
        category: 'Design & interiors',
        title: 'Studio Lumen',
        brief: 'Space has a language: an architectural visual direction that lets materials, form and atmosphere carry the story.',
        did: ['Brand system', 'Creative direction', 'Content styling'],
      },
      {
        key: 'facette',
        category: 'Beauty & wellness',
        title: 'Facette facial bar',
        brief: 'The art of feeling confident: a refined digital presence shaped around skin aesthetics, self-care and modern beauty.',
        did: ['Visual storytelling', 'Content direction', 'Digital expression', 'Lead generation'],
        stats: [{ n: '330K', t: 'views from month 2' }, { n: '94.5%', t: 'non-follower views' }, { n: '249', t: 'qualified inquiries' }, { n: 'AED 8.2K', t: 'ad spend in 2 months' }],
      },
      {
        key: 'space-manager',
        category: 'Property & facility management',
        title: 'Space Manager',
        brief: 'Every space deserves better care: a modern digital presence built around reliability, precision and professional property care.',
        did: ['Brand storytelling', 'Content direction', 'Digital expression', 'Lead generation'],
        stats: [{ n: '122K', t: 'views from month 2' }, { n: '116K', t: 'non-follower views' }, { n: '268', t: 'qualified inquiries' }, { n: 'AED 5.9K', t: 'ad spend in 2 months' }],
      },
      {
        key: 'alchemy',
        category: 'Wellness & visual storytelling',
        title: 'Alchemy',
        brief: 'One vision, many experiences: a bold visual direction for red light therapy and recovery technology.',
        did: ['Creative direction', 'Social media', 'Visual storytelling', 'Digital content'],
      },
    ],
  },

  portfolio: {
    tag: 'Portfolio',
    title: 'Film, video and photography',
    lead: 'Recent partnerships with the results they delivered. Open any project for details.',
    items: [
      { key: 'bombay-house-social', t: 'Bombay House: a taste of timeless tradition', cat: 'Social & content', client: 'Bombay House (@bombayhouse.uae)', loc: 'UAE', year: '', brief: 'Bring the spirit of Bombay to life through rich flavours, inviting visuals and a distinctive dining experience. Results from month 2: 745K views, 400K non-follower views, 500+ followers and 750 qualified inquiries on AED 9K ad spend over two months.', did: ['Brand storytelling', 'Content direction', 'Digital expression', 'Lead generation'] },
      { key: 'facette-social', t: 'Facette: the art of feeling confident', cat: 'Social & content', client: 'Facette facial bar (@facettefacialbar)', loc: 'UAE', year: '', brief: 'A refined digital presence shaped around skin aesthetics, self-care and modern beauty. Results from month 2: 330K views, 94.5% non-follower views, 220 followers and 249 qualified inquiries on AED 8.2K ad spend over two months.', did: ['Visual storytelling', 'Content direction', 'Digital expression', 'Lead generation'] },
      { key: 'space-manager-social', t: 'Space Manager: every space deserves better care', cat: 'Performance', client: 'Space Manager (@spacemanagerae)', loc: 'UAE', year: '', brief: 'A modern digital presence built around reliability, precision and professional property care. Results from month 2: 122K views, 116K non-follower views, 125 followers and 268 qualified inquiries on AED 5.9K ad spend over two months.', did: ['Brand storytelling', 'Content direction', 'Paid campaigns', 'Lead generation'] },
      { key: 'alchemy-social', t: 'Alchemy: one vision, many experiences', cat: 'Photography & video', client: 'Alchemy', loc: 'UAE', year: '', brief: 'From red light therapy to recovery technology, a distinctive visual direction that captures Alchemy’s approach to modern wellbeing through bold imagery and immersive colour.', did: ['Creative direction', 'Social media', 'Visual storytelling', 'Digital content'] },
    ],
  },

  studioTeaser: {
    tag: 'Part of Media',
    title: 'StudioByIllumination',
    text: 'Our branding company: strategy, identity, packaging and social branding that our film and photo teams bring to life.',
  },

  footerCta: {
    label: 'Start a project',
    title: 'Building a brand?',
    text: 'Tell us where your brand is today and where it needs to go. We reply within one working day.',
    service: 'Branding',
  },
}
