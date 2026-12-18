/** Illumination Media copy, from "Illumination Group Website Copy and Developer Guide" (pp. 6–9). */
export const media = {
  opening: {
    identity: 'Illumination Media',
    headline: 'Cover the logo.\nIs it still *you?*',
    intro: 'We help brands find a voice people recognise, then put it to work across social media, film and paid campaigns.',
  },

  /**
   * Selected work. Cards are headed by sector; the brand's name shows in the pop-up.
   * [CONFIRM] Check each story against the work and obtain client clearance before publishing.
   * Add `result` to a project only once its evidence is confirmed; without it the result is hidden.
   */
  work: {
    tag: 'Selected work',
    title: 'The brief behind the frame.',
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

  clients: {
    tag: 'In good company',
    title: 'Brands we work with.',
  },

  /** Bento grid: each key ties a capability to its tile in CapabilitiesBento.jsx */
  capabilities: {
    tag: 'What we do',
    lead: 'Some briefs start with a blank page. Others start with a campaign that has stopped working. Here’s where we come in.',
    items: {
      strategy: { k: 'Think', t: 'Strategy & research', d: 'We speak to your team, study the category and find the reason someone would choose you. That gives the creative team a brief it can act on.' },
      art: { k: 'Make', t: 'Art direction & copy', d: 'We decide what belongs in the frame, what the first line should say and what to leave out. Then we carry that idea through every format.' },
      content: { k: 'Make', t: 'Film & photography', d: 'We shoot product photography and write, direct and edit films and short social series. Each cut has a job, from a first look to a closer demonstration.' },
      social: { k: 'Make', t: 'Social media management', d: 'We plan the calendar, publish the work and respond to your community. A good question in the comments can become next week’s story.' },
      paid: { k: 'Move', t: 'Paid media & creators', d: 'We match the idea to the right audience, choose creators with a reason to care and test which ads bring in relevant enquiries.' },
      analytics: { k: 'Move', t: 'Reporting & optimisation', d: 'We look at what people watched, what they asked and what they booked. You see which creative to keep, which to change and what to test next.' },
    },
  },

  about: {
    label: 'About Illumination Media',
    title: 'A point of view *comes first.*',
    paragraphs: [
      'We’re a UAE creative agency for brands finding their voice or ready to change it. Our strategists, writers, designers, filmmakers and media buyers work from the same brief. Before anyone picks up a camera, we agree on what the audience should do next.',
    ],
  },

  process: {
    tag: 'Process',
    title: 'From first brief to next move.',
    steps: [
      { t: 'Find the question', d: 'What would make someone book, visit or get in touch? We agree on the audience and the action worth measuring.' },
      { t: 'Make the work', d: 'We develop the idea, write the scripts and plan the shoot around the places people will see the work.' },
      { t: 'Follow the response', d: 'We publish, run the ads and review the enquiries with you. What we learn shapes the next brief.' },
    ],
  },

  studio: {
    label: 'Branding / Studio by Illumination',
    text: 'Need a new identity first? Our branding team shapes the voice, visual identity and packaging your campaign will use.',
    button: 'Explore Studio',
  },

  footerCta: {
    label: 'Brief Media',
    title: 'What do you want people to do next?',
    text: 'Tell us about your brand, the audience you want to reach and the change you’d like to see.',
    service: 'Media',
    button: 'Brief Media',
  },
}
