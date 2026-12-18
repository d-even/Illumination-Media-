/** Group homepage copy, from "Illumination Group Website Copy and Developer Guide" (pp. 4–5). */
export const home = {
  opening: {
    identity: 'Illumination Group',
    // "Loud." in lime Palatino italic, moved to line two on phones only
    headline: 'Out and\n*Loud.*',
    intro: 'We design the exhibition stand you walk into, the launch you talk about and the campaign you send to a friend.',
    actions: [
      { label: 'Illumination Events', to: '/events' },
      { label: 'Illumination Media', to: '/media' },
    ],
  },

  story: {
    label: '01 / Our story',
    title: 'It started *in a room.*',
    paragraphs: [
      'Our parent company, Illumination Events & Exhibitions, brings people together at trade shows and conferences. Media takes those conversations beyond the exhibition floor.',
      'We formed Illumination Media in 2021 and began operating in 2023. Today, the two teams work side by side on everything from the invitation to the campaign that follows.',
    ],
  },

  together: {
    label: '02 / Working together',
    title: 'Take a *product launch.*',
    paragraphs: [
      'Events maps the route from the entrance to the first demonstration. Media turns the question everyone asks at the demo into the opening line of the next campaign.',
    ],
  },

  footerCta: {
    label: '03 / Shared enquiry',
    title: 'Planning something that needs both teams?',
    text: "Send one brief. We'll bring the right people to the first conversation.",
    service: 'Both teams',
    button: 'Brief both teams',
  },
}
