/** Content from "Illumination Events Business Profile.pdf". */
export const events = {
  /** Hero from the copy guide (ivory). "the show." is the red italic accent. */
  hero: {
    identity: 'Illumination Events & Exhibitions',
    headline: 'One introduction\ncan make *the show.*',
    lead: 'We plan and produce exhibitions, conferences and brand activations across the Middle East. The first question we ask is who needs to meet whom.',
  },

  about: {
    tag: 'About Illumination Events & Exhibitions',
    title: 'An exhibitor has a product to demonstrate.',
    paragraphs: [
      'A buyer has forty minutes between meetings. Where should they meet? That question shapes the floor plan, the programme and the way we run the day.',
    ],
  },

  // [CONFIRM] Counters (years, show count, first show) stay hidden until Events confirms them
  stats: [],

  services: {
    tag: 'What we offer',
    title: 'What we produce.',
    lead: 'From the first floor plan to the last guest out of the hall.',
    items: [
      { k: 'Exhibitions', t: 'Exhibitions & trade fairs', d: 'We shape the show around the people you want to bring together. We plan the hall, support exhibitor sales and manage the floor from build to breakdown.' },
      { k: 'Conferences', t: 'Conferences & symposiums', d: 'We build the programme, coordinate speakers and rehearse stage cues. We also protect the time between sessions, when delegates can meet.' },
      { k: 'Stands', t: 'Exhibition stands', d: 'We design and build stands around the product. A clear sightline draws people in. A well-placed demonstration gives them a reason to stay.' },
      { k: 'Activations', t: 'Brand activations', d: 'We give guests something to try, taste or take part in, then make the next step easy, whether that’s a sample, a sign-up or a sales conversation.' },
      { k: 'Corporate', t: 'Corporate events & incentives', d: 'We plan launches, company gatherings and incentive programmes, from the first arrival to the final transfer.' },
      { k: 'Production', t: 'Show production & liaison', d: 'We coordinate staging, lighting, sound, graphics and suppliers. We map out venue requirements and the approvals each team needs before the doors open.' },
    ],
  },

  process: {
    tag: 'How we work',
    title: 'Before the doors open.',
    lead: 'Four stages, from the first call to the live event.',
    steps: [
      { t: 'The first call', d: 'Who should be there, and what should happen when they meet? We agree on dates, location, budget and the purpose of the event.' },
      { t: 'The floor plan', d: 'We map the guest journey, choose the format and show how the programme, design and itemised costs fit together.' },
      { t: 'The build', d: 'We coordinate fabrication, venue approvals and technical production. Then we walk the route a guest will take and rehearse the show.' },
      { t: 'The live event', d: 'Our team runs registration, the exhibition floor and the stage. One lead keeps your team informed as the day unfolds.' },
    ],
  },

  portfolio: {
    tag: 'Selected events',
    title: 'On the show floor.',
    lead: 'See how a student finds a university, a buyer meets a developer and a product gets its own stage.',
    items: [
      { key: 'ev-malaysia', t: 'Malaysian Education Expo', cat: 'Exhibitions', client: 'Education Malaysia', loc: 'UAE', year: '2011–2019', brief: 'We planned the hall, panels and counselling desks so families could meet university advisers face to face.', did: ['Exhibition concept and floor plan', 'Press conference and panels', 'Visitor registration and counselling desks'] },
      { key: 'ev-bmi', t: 'BMI Global Education Fair', cat: 'Exhibitions', client: 'BMI', loc: 'UAE', year: '2014–2021', brief: 'We coordinated the venue, exhibitors and visitor campaign so prospective students could meet international institutions in one place.', did: ['Venue and exhibitor management', 'Marketing and visitor campaigns', 'On-site operations'] },
      { key: 'ev-aviation', t: 'Kingdom Airports, Aviation & Logistics Exhibition and Conference', cat: 'Conferences', client: 'Kingdom Airports', loc: 'Saudi Arabia', year: '2012–2016', brief: 'The conference and exhibition shared a schedule. We coordinated the hall build, speaker programme and VIP arrivals across both.', did: ['Conference programme and VIP protocol', 'Exhibition hall build', 'Government liaison'] },
      { key: 'ev-realty', t: 'Indian Real Estate Exhibition', cat: 'Exhibitions', client: 'Multiple developers', loc: 'Dubai', year: '', brief: 'We built stands and coordinated the opening for Indian developers meeting property buyers in Dubai.', did: ['Exhibitor sales support', 'Shell scheme and custom stands', 'Opening ceremony'] },
      { key: 'ev-citibank', t: 'Citibank Property Exhibition', cat: 'Exhibitions', client: 'Citibank', loc: 'Dubai', year: '2010–2015', brief: 'We placed the property search and the financing conversation on the same floor, planning how visitors moved between the two.', did: ['Exhibition design', 'Visitor flow', 'On-site management'] },
      { key: 'ev-credai', t: 'CREDAI Property Show', cat: 'Exhibitions', client: 'CREDAI', loc: 'Dubai', year: '2008–2012', brief: 'We brought developers together under one show identity, coordinating stand production, promotion and operations on the day.', did: ['Show organisation', 'Stand fabrication', 'Marketing campaign'] },
      { key: 'ev-stands', t: 'Custom exhibition stands', cat: 'Stands', client: 'Various', loc: 'UAE & KSA', year: '', brief: 'We combined bespoke joinery, screens, lighting and graphics to give each exhibitor a clear place to demonstrate a product.', did: ['Custom wooden fabrication', 'Lighting and screens', 'Digital and print graphics'] },
      { key: 'ev-retail', t: 'Outdoor retail exhibitions', cat: 'Retail', client: 'Various', loc: 'Dubai', year: '', brief: 'We planned the tents, vendor spaces and family attractions around the way visitors move through an open-air market.', did: ['Site planning and tenting', 'Vendor management', 'Marketing during the event'] },
    ],
  },

  experience: {
    tag: 'Our experience',
    title: 'Shows we have organised.',
    lead: 'Real estate, education, marine, finance, aviation and more.',
    items: [
      'Malaysian Education Expo, 2011–2019',
      'BMI Global Education Fair, 2014–2021',
      'Kingdom Airports, Aviation & Logistics Exhibition and Conference, 2012–2016',
      'Indian Real Estate Exhibition',
      'Citibank Property Exhibition, 2010–2015',
      'CREDAI Property Show, 2008–2012',
      'Working Abroad, 2011–2014',
      'India Connect, 2016',
      'Tunisian Property Show, 2016',
      'Transport & Logistics Show, 2005',
      'Pakistan International Property Exhibition, 2005',
      'UAE Trade Exhibition, 2004',
    ],
  },

  team: {
    // [CONFIRM] Keep verified names and roles only
    tag: 'Our team',
    title: 'Who runs the floor?',
    lead: 'Meet the people behind the programme, the build and the show itself.',
    people: [
      { name: 'Ehson Shaikh', role: 'Operations Director' },
      { name: 'Md. Ilhaj Mohsin', role: 'Exhibition Director' },
      { name: 'Neel Patne', role: 'Creative Director' },
    ],
  },

  footerCta: {
    label: 'Plan an event',
    title: 'Who would you like in the room?',
    text: 'Share your city, dates and guest numbers. If you’re still deciding on the format, start with the people you want to meet.',
    service: 'Events',
  },
}
