/** Illumination Events & Exhibitions copy, from "Illumination Group Website Copy and Developer Guide" (pp. 10–13). */
export const events = {
  opening: {
    identity: 'Illumination Events & Exhibitions',
    headline: 'One introduction\ncan make *the show.*',
    intro: 'We plan and produce exhibitions, conferences and brand activations across the Middle East. The first question we ask is who needs to meet whom.',
  },

  about: {
    label: 'About Illumination Events & Exhibitions',
    paragraphs: [
      'An exhibitor has a product to demonstrate. A buyer has forty minutes between meetings. Where should they meet? That question shapes the floor plan, the programme and the way we run the day.',
    ],
  },

  /**
   * [CONFIRM] credits and permissions for each entry. Remove any entry that can't be verified;
   * its filter disappears automatically when no entry uses it.
   */
  portfolio: {
    tag: 'Selected events',
    title: 'On the *show floor.*',
    lead: 'See how a student finds a university, a buyer meets a developer and a product gets its own stage.',
    items: [
      { key: 'ev-malaysia', t: 'Malaysian Education Expo', cat: 'Exhibitions', loc: 'UAE', brief: 'We planned the hall, panels and counselling desks so families could meet university advisers face to face.', did: ['Exhibition concept and floor plan', 'Panels', 'Counselling desks'] },
      { key: 'ev-bmi', t: 'BMI Global Education Fair', cat: 'Exhibitions', loc: 'UAE', brief: 'We coordinated the venue, exhibitors and visitor campaign so prospective students could meet international institutions in one place.', did: ['Venue coordination', 'Exhibitor management', 'Visitor campaign'] },
      { key: 'ev-aviation', t: 'Kingdom Airports, Aviation & Logistics Exhibition and Conference', cat: 'Conferences', loc: 'Saudi Arabia', brief: 'The conference and exhibition shared a schedule. We coordinated the hall build, speaker programme and VIP arrivals across both.', did: ['Hall build', 'Speaker programme', 'VIP arrivals'] },
      { key: 'ev-realty', t: 'Indian Real Estate Exhibition', cat: 'Exhibitions', loc: 'Dubai', brief: 'We built stands and coordinated the opening for Indian developers meeting property buyers in Dubai.', did: ['Stand build', 'Opening coordination'] },
      { key: 'ev-citibank', t: 'Citibank Property Exhibition', cat: 'Exhibitions', loc: 'Dubai', brief: 'We placed the property search and the financing conversation on the same floor, planning how visitors moved between the two.', did: ['Floor plan', 'Visitor flow'] },
      { key: 'ev-credai', t: 'CREDAI Property Show', cat: 'Exhibitions', loc: 'Dubai', brief: 'We brought developers together under one show identity, coordinating stand production, promotion and operations on the day.', did: ['Show identity', 'Stand production', 'Promotion', 'Operations on the day'] },
      { key: 'ev-stands', t: 'Custom exhibition stands', cat: 'Stands', loc: 'UAE & KSA', brief: 'We combined bespoke joinery, screens, lighting and graphics to give each exhibitor a clear place to demonstrate a product.', did: ['Bespoke joinery', 'Screens and lighting', 'Graphics'] },
      { key: 'ev-retail', t: 'Outdoor retail exhibitions', cat: 'Retail', loc: 'Dubai', brief: 'We planned the tents, vendor spaces and family attractions around the way visitors move through an open-air market.', did: ['Tents and vendor spaces', 'Family attractions', 'Visitor routes'] },
    ],
  },

  services: {
    tag: 'Services',
    title: 'What we *produce.*',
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
    title: 'Before the *doors open.*',
    steps: [
      { t: 'The first call', d: 'Who should be there, and what should happen when they meet? We agree on dates, location, budget and the purpose of the event.' },
      { t: 'The floor plan', d: 'We map the guest journey, choose the format and show how the programme, design and itemised costs fit together.' },
      { t: 'The build', d: 'We coordinate fabrication, venue approvals and technical production. Then we walk the route a guest will take and rehearse the show.' },
      { t: 'The live event', d: 'Our team runs registration, the exhibition floor and the stage. One lead keeps your team informed as the day unfolds.' },
    ],
  },

  /** [CONFIRM] Keep verified names and roles only. */
  team: {
    tag: 'Our team',
    title: 'Who runs *the floor?*',
    lead: 'Meet the people behind the programme, the build and the show itself.',
    people: [
      { name: 'Ehson Shaikh', role: 'Operations Director' },
      { name: 'Md. Ilhaj Mohsin', role: 'Exhibition Director' },
      { name: 'Neel Patne', role: 'Creative Director' },
    ],
  },

  footerCta: {
    label: 'Enquiry / Plan an event',
    title: 'Who would you like in the room?',
    text: 'Share your city, dates and guest numbers. If you’re still deciding on the format, start with the people you want to meet.',
    service: 'Events',
    button: 'Plan an event',
  },
}
