export const home = {
  /** Hero from the copy guide: the slogan and two buttons. "Loud." moves to line two on phones. */
  opening: {
    headline: 'Out and\n*Loud.*',
    actions: [
      { label: 'Illumination Events', to: '/events' },
      { label: 'Illumination Media', to: '/media' },
    ],
  },

  hero: {
    tag: "How we're organised",
    lines: ['One group,', 'three specialists.'],
    lead: 'Studio by Illumination sits inside Media, so brand, film and photography are planned together.',
    // Small line under the tagline in the mobile hero
    sub: 'We design the exhibition stand you walk into, the launch you talk about and the campaign you send to a friend.',
  },

  marquee: ['Brand positioning', 'Creative strategy', 'Photography & video', 'Social media', 'Paid media', 'Exhibitions', 'Brand activations', 'Identity systems'],

  marquee2: ['Events & exhibitions', 'Content & social', 'Brand building', 'Made in the UAE', 'Lead generation'],

  group: {
    tag: 'Our story',
    title: 'It started in a room.',
    lead: 'Our parent company, Illumination Events & Exhibitions, brings people together at trade shows and conferences. Media takes those conversations beyond the exhibition floor.',
    items: [
      {
        to: '/events',
        tag: 'Events',
        title: 'Illumination Events & Exhibitions',
        logo: true,
        text: 'We plan and produce exhibitions, conferences and brand activations across the Middle East. The first question we ask is who needs to meet whom.',
        list: ['Exhibitions', 'Conferences', 'Activations'],
      },
      {
        to: '/media',
        tag: 'Media',
        title: 'Illumination Media',
        text: 'We help brands find a voice people recognise, then put it to work across social media, film and paid campaigns.',
        list: ['Content', 'Social', 'Paid media'],
      },
    ],
  },

  footerCta: {
    label: 'Shared enquiry',
    title: 'Planning something that needs both teams?',
    text: "Send one brief. We'll bring the right people to the first conversation.",
    service: 'Both teams',
  },
}
