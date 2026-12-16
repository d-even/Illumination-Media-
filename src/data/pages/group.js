/** Company content shared by Home (vision, values, milestones) and Media (statement, team). */
export const group = {
  // Revealed word by word on scroll. *Starred* words use the red italic accent.
  statement:
    'Built to stand apart. *Market* intelligence, creative *distinction* and commercial purpose, from first impression to commercial impact.',

  vision: 'To illuminate brands through meaningful ideas, craft and communication.',
  mission: 'Distinctive creative thinking, grounded in strategy and execution, delivered by one team.',

  values: {
    title: 'What we value',
    lead: 'Four words we hire for, brief with and check our work against.',
    items: [
      { title: 'Bold', text: 'We say the brave thing in the room and stay unafraid to experiment.' },
      { title: 'Curious', text: 'We ask why before how, and learn your audience before we design for them.' },
      { title: 'Sharp', text: 'Clear thinking, tight craft and timings you can set a watch by.' },
      { title: 'Human', text: 'Smart, not self-important. We work with people, not tickets.' },
    ],
  },

  team: {
    tag: 'Leadership',
    title: 'The people behind the work.',
    lead: 'A small senior team that stays on your project from first call to final delivery.',
    // [REPLACE] names; portraits go in src/data/assets.js (about.team)
    people: [
      { name: '[Name]', role: 'Founder and Managing Director' },
      { name: '[Name]', role: 'Head of Events' },
      { name: '[Name]', role: 'Head of Media' },
      { name: '[Name]', role: 'Creative Director, StudioByIllumination' },
    ],
  },

  milestones: {
    tag: 'Our evolution',
    title: 'How we got here.',
    lead: 'UAE-rooted. Market-led.',
    items: [
      { year: '2003', title: 'Events & exhibitions', text: 'Illumination Events runs its first exhibitions, going on to deliver over 75 expos across the Middle East.' },
      { year: '2015', title: 'Broad marketing roots', text: 'Illumination Media starts in the UAE across ATL, BTL, retail, hospitality and brand communications.' },
      { year: '2021', title: 'Digital evolution', text: 'A move to a concentrated digital, social-first model with content, social and paid media in-house.' },
      { year: 'Now', title: 'Integrated direction', text: 'Think, make, move: strategy, craft and momentum from one connected team.' },
    ],
  },
}
