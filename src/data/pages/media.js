export const media = {
  hero: {
    tag: 'Illumination Media',
    title: 'Cover the logo. Is it still you?',
    // Revealed word by word under the reel. *Starred* words use the accent style.
    headline: 'Cover the logo. Is it still *you?*',
    lead: 'We help brands find a voice people recognise, then put it to work across social media, film and paid campaigns.',
  },

  /** Team photo and text */
  story: {
    tag: 'About Illumination Media',
    title: 'A point of view comes first.',
    paragraphs: [
      'We’re a UAE creative agency for brands finding their voice or ready to change it.',
      'Our strategists, writers, designers, filmmakers and media buyers work from the same brief. Before anyone picks up a camera, we agree on what the audience should do next.',
    ],
    signoff: 'Out and Loud.',
  },

  /** Bento grid: `id` ties each capability to its tile in CapabilitiesBento.jsx */
  capabilities: {
    items: {
      strategy: { k: 'Think', t: 'Strategy & research', d: 'We speak to your team, study the category and find the reason someone would choose you. That gives the creative team a brief it can act on.' },
      content: { k: 'Make', t: 'Film & photography', d: 'We shoot product photography and write, direct and edit films and short social series. Each cut has a job, from a first look to a closer demonstration.' },
      art: { k: 'Make', t: 'Art direction & copy', d: 'We decide what belongs in the frame, what the first line should say and what to leave out. Then we carry that idea through every format.' },
      social: { k: 'Make', t: 'Social media management', d: 'We plan the calendar, publish the work and respond to your community. A good question in the comments can become next week’s story.' },
      paid: { k: 'Move', t: 'Paid media & creators', d: 'We match the idea to the right audience, choose creators with a reason to care and test which ads bring in relevant enquiries.' },
      analytics: { k: 'Move', t: 'Reporting & optimisation', d: 'We look at what people watched, what they asked and what they booked. You see which creative to keep, which to change and what to test next.' },
    },
  },

  clients: {
    tag: 'In good company',
    title: 'Brands we work with.',
    },

  /** [CONFIRM] Check each story against the work and obtain client clearance before publishing. */
  work: {
    button: 'View project',
    tag: 'Selected work',
    title: 'The brief behind the frame.',
    lead: 'Some briefs start with a blank page. Others start with a campaign that has stopped working. Here’s where we come in.',
    items: [
      {
        key: 'bombay-house',
        category: 'Dining',
        title: 'Bombay House',
        brief: 'First, the crackle of the grill. Then, a hand lifts the lid. We built the story of a Sharjah dining room around the seconds before the first bite.',
        did: ['Food photography', 'Social films', 'Copywriting'],
      },
      {
        key: 'facette',
        category: 'Beauty',
        title: 'Facette Facial Bar',
        brief: '“What will my skin look like tomorrow?” We put real questions at the centre of Facette’s films, following a facial from the consultation to the days after.',
        did: ['Creative direction', 'Short films', 'Creator collaborations'],
      },
      {
        key: 'space-manager',
        category: 'Home maintenance',
        title: 'Space Manager',
        brief: 'What happens inside an AC unit during a service? We took the camera to the filter, the blower and the duct so homeowners could see what they were paying for.',
        did: ['Content strategy', 'Service explainers', 'Paid social'],
      },
      {
        key: 'alchemy',
        category: 'Wellness',
        title: 'Alchemy',
        brief: 'Red light gave us a colour palette and a way to tell the story. We used the glow of the equipment to lead the eye through a recovery session.',
        did: ['Art direction', 'Photography', 'Social content'],
      },
    ],
  },

  /** Media's own process (Studio keeps its own on /studio) */
  process: {
    tag: 'How we work',
    title: 'From first brief to next move.',
    lead: 'Before anyone picks up a camera, we agree on what the audience should do next.',
    steps: [
      { t: 'Find the question', d: 'What would make someone book, visit or get in touch? We agree on the audience and the action worth measuring.' },
      { t: 'Make the work', d: 'We develop the idea, write the scripts and plan the shoot around the places people will see the work.' },
      { t: 'Follow the response', d: 'We publish, run the ads and review the enquiries with you. What we learn shapes the next brief.' },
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
    tag: 'Branding / Studio by Illumination',
    title: 'Studio by Illumination',
    text: 'Need a new identity first? Our branding team shapes the voice, visual identity and packaging your campaign will use.',
  },

  footerCta: {
    label: 'Brief Media',
    title: 'What do you want people to do next?',
    text: 'Tell us about your brand, the audience you want to reach and the change you’d like to see.',
    service: 'Media',
  },
}
