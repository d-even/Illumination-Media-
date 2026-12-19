export const careers = {
  hero: {
    tag: 'Careers',
    lines: ['Which part', 'was yours?'],
    lead: 'Send us one piece of work you’re proud of. Tell us what the brief was, what you did and the decision you’d make again.',
  },

  culture: {
    tag: 'Culture',
    title: 'How we work.',
    lead: 'We ask questions before we start, share work while there’s still time to change it and give credit to the people who made it.',
    items: [
      { t: 'Ask first', d: 'We ask questions before we start, so the brief is clear before the work begins.' },
      { t: 'Share early', d: 'We share work while there’s still time to change it.' },
      { t: 'Give credit', d: 'We give credit to the people who made the work.' },
      { t: 'One brief', d: 'Strategists, writers, designers, filmmakers and producers work from the same brief.' },
    ],
  },

  roles: {
    tag: 'Open roles',
    title: 'No current listings.',
    lead: 'There are no open roles listed today. If you’d like us to consider you for future work, send an open application.',
    // Publish approved vacancies only, e.g.
    // { t: 'Video Editor', team: 'Media', loc: 'Dubai', type: 'Full-time', d: 'One line on the work.' }
    items: [],
  },

  apply: {
    tag: 'Application',
    title: 'Tell us what you made.',
    lead: 'Send an open application, or pick a role above.',
  },
}
