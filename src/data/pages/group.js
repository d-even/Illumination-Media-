/** Company content shared by Home (vision, values, milestones) and Media (statement). */
export const group = {
  // Revealed word by word on scroll. *Starred* words use the red italic accent.
  statement:
    'We help brands find a voice people *recognise,* then put it to work across social media, film and paid campaigns.',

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

  milestones: {
    tag: 'Our evolution',
    title: 'How we got here.',
    lead: 'Two teams, side by side.',
    // [CONFIRM] Events' own start date, years and show count before adding them here
    items: [
      { year: 'Events', title: 'Events & exhibitions', text: 'Illumination Events & Exhibitions brings people together at trade shows and conferences.' },
      { year: '2021', title: 'Illumination Media formed', text: 'We formed Illumination Media to take those conversations beyond the exhibition floor.' },
      { year: '2023', title: 'Media begins operating', text: 'The two teams start working side by side, from the invitation to the campaign that follows.' },
      { year: 'Now', title: 'Take a product launch', text: 'Events maps the route from the entrance to the first demonstration. Media turns the question everyone asks at the demo into the opening line of the next campaign.' },
    ],
  },
}
