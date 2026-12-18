/** Careers copy, from "Illumination Group Website Copy and Developer Guide" (p. 16). */
export const careers = {
  opening: {
    identity: 'Careers at Illumination Group',
    headline: 'Which part\n*was yours?*',
    intro: 'Send us one piece of work you’re proud of. Tell us what the brief was, what you did and the decision you’d make again.',
  },

  culture: {
    label: 'Culture / How we work',
    paragraphs: ['We ask questions before we start, share work while there’s still time to change it and give credit to the people who made it.'],
  },

  roles: {
    tag: 'Open roles',
    title: 'Join the team.',
    /**
     * Publish approved vacancies only, e.g.
     * { t: 'Video Editor', team: 'Media', loc: 'Dubai', type: 'Full-time', d: 'One line on the work.' }
     * While the list is empty, "See open roles" is hidden and the empty state shows.
     */
    items: [],
    empty: {
      tag: 'No current listings',
      text: 'There are no open roles listed today. If you’d like us to consider you for future work, send an open application.',
    },
  },

  apply: {
    tag: 'Application',
    title: 'Tell us *what you made.*',
  },
}
