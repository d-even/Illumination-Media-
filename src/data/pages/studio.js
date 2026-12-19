export const studio = {
  hero: {
    lines: ['From a bottle cap', 'to a billboard.'],
    lead: 'Studio is the branding practice at Illumination Media. We shape how a brand looks, sounds and feels wherever people meet it.',
  },

  services: {
    tag: 'What we do',
    title: 'An identity in use.',
    lead: 'Four services, from a position to the artwork for print.',
    items: [
      { k: 'Strategy', t: 'Brand strategy', d: 'We decide who the brand is for, what it should stand for and how it should sound. You leave with a position and a voice your team can write in.', out: ['Position', 'Voice'] },
      { k: 'Identity', t: 'Visual identity', d: 'We design the logo, typography, colour palette and graphic elements, then show your team how to use them together.', out: ['Logo', 'Typography', 'Colour'] },
      { k: 'Packaging', t: 'Packaging', d: 'We decide what someone needs to see first on the shelf and what they’ll discover when they open the pack. Then we prepare the artwork for print.', out: ['Shelf', 'Unboxing', 'Print artwork'] },
      { k: 'Social', t: 'Social identity', d: 'We translate the identity into layouts, templates and editorial rules for everything from a launch campaign to a daily Story.', out: ['Layouts', 'Templates', 'Editorial rules'] },
    ],
  },

  process: {
    tag: 'How we work',
    title: 'Define. Design. Apply.',
    lead: 'You get the working files and guidelines for the agreed formats.',
    steps: [
      { t: 'Define', d: 'First we agree on a position.' },
      { t: 'Design', d: 'Then we explore a visual direction and test it on real applications.' },
      { t: 'Apply', d: 'You get the working files and guidelines for the agreed formats.' },
    ],
  },

  // [CONFIRM] project credits before publishing
  portfolio: {
    tag: 'Selected identities',
    title: 'Branding work',
    lead: 'Open any project for the brief and our approach.',
    items: [
      { key: 'lumen-system', t: 'Studio Lumen', cat: 'Identity', client: 'Studio Lumen', loc: 'UAE', year: '', brief: 'An interiors identity built around light, space and material.', did: ['Brand system', 'Creative direction', 'Content styling'] },
      { key: 'bombay-brand', t: 'Bombay House', cat: 'Voice', client: 'Bombay House', loc: 'UAE', year: '', brief: 'A house voice for dining stories and social captions.', did: ['Brand storytelling', 'Tone of voice', 'Visual direction'] },
      { key: 'facette-brand', t: 'Facette Facial Bar', cat: 'Social', client: 'Facette Facial Bar', loc: 'UAE', year: '', brief: 'Social layouts that give treatments room to breathe.', did: ['Social templates', 'Art direction', 'Copy'] },
    ],
  },

  footerCta: {
    label: 'Start a brand project',
    title: 'What should people recognise first?',
    text: 'Tell us what’s changing about your brand, and what should stay familiar.',
    service: 'Branding',
  },
}
