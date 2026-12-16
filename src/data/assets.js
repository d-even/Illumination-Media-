/**
 * Every photo and video slot on the site.
 *
 * `src: null` shows a labelled placeholder (or, for page backgrounds, nothing).
 * To add a real file:
 *   1. drop it in src/assets/photos (or src/assets/videos)
 *   2. import it here:   import homeHero from '../assets/photos/home-hero-16x9.jpg'
 *   3. set the slot:     src: homeHero
 *
 * Ratios and sizes follow "Website Photos, Videos & Content Required.pdf".
 */

import homeBg from '../assets/Background/Homebg.jpg'
import careersBg from '../assets/Background/carrer.jpg'
import alchemyMotion from '../assets/work/alchemy-motion.jpg'
import alchemyRed from '../assets/work/alchemy-red.jpg'
import alchemyTherapy from '../assets/work/alchemy-therapy.jpg'
import bombayChat from '../assets/work/bombay-chat.jpg'
import bombayCloche from '../assets/work/bombay-cloche.jpg'
import bombayFlame from '../assets/work/bombay-flame.jpg'
import bombayKitchen from '../assets/work/bombay-kitchen.jpg'
import bombayUnwind from '../assets/work/bombay-unwind.jpg'
import facetteBeforeAfter from '../assets/work/facette-before-after.jpg'
import facetteDerma from '../assets/work/facette-dermaplaning.jpg'
import facetteProduct from '../assets/work/facette-product.jpg'
import facetteStore from '../assets/work/facette-store.jpg'
import lumenCard from '../assets/work/lumen-card.jpg'
import lumenPoster from '../assets/work/lumen-poster.jpg'
import lumenSystem from '../assets/work/lumen-system.jpg'
import market from '../assets/work/market.jpg'
import moodHair from '../assets/work/moodboard-hair.jpg'
import moodInteriors from '../assets/work/moodboard-interiors.jpg'
import perspective from '../assets/work/perspective.jpg'
import spaceChill from '../assets/work/space-chill.jpg'
import spaceReminder from '../assets/work/space-reminder.jpg'
import spaceWhy from '../assets/work/space-why.jpg'
import teamGroup from '../assets/work/team-group.jpg'
import aviationTour from '../assets/events/aviation-tour.jpg'
import aviationVip from '../assets/events/aviation-vip.jpg'
import atlasStand from '../assets/events/atlas-stand.jpg'
import axaStand from '../assets/events/axa-stand.jpg'
import citytecStand from '../assets/events/citytec-stand.jpg'
import conferenceVip from '../assets/events/conference-vip.jpg'
import educationDesk from '../assets/events/education-desk.jpg'
import educationPanel from '../assets/events/education-panel.jpg'
import expoCrowd from '../assets/events/expo-crowd.jpg'
import expoHall from '../assets/events/expo-hall.jpg'
import expoTeam from '../assets/events/expo-team.jpg'
import nakheelStand from '../assets/events/nakheel-stand.jpg'
import realtyExpo from '../assets/events/realty-expo.jpg'
import retailCrowd from '../assets/events/retail-crowd.jpg'
import retailStalls from '../assets/events/retail-stalls.jpg'
import retailTents from '../assets/events/retail-tents.jpg'
import sapStand from '../assets/events/sap-stand.jpg'
import stcStand from '../assets/events/stc-stand.jpg'
import thurayaStand from '../assets/events/thuraya-stand.jpg'
import ehson from '../assets/team/ehson-shaikh.jpg'
import ilhaj from '../assets/team/ilhaj-mohsin.jpg'
import neel from '../assets/team/neel-patne.jpg'

/** Client logos cut from the company profile, in the order they appear there. */
const clientFiles = import.meta.glob('../assets/clients/*.png', { eager: true, import: 'default' })
export const clientLogos = Object.keys(clientFiles)
  .sort()
  .map((k) => clientFiles[k])

const slot = (label, hint, alt = '') => ({ src: null, label, hint, alt })
const img = (src, alt) => ({ src, alt, label: '', hint: '' })

export const assets = {
  home: {
    heroDesktop: { ...slot('Hero background', '16:9, dark and atmospheric, min 2560 × 1440', 'Stage lights over a full audience'), src: homeBg },
    heroMobile: slot('Hero background (mobile)', '9:16, subject centred, min 1080 × 1920', 'Stage lights over a full audience'),
    /** Photo gallery under the showreel */
    gallery: [
      img(bombayUnwind, 'Guests with cocktails at Bombay House'),
      img(expoHall, 'Visitors at an exhibition hall'),
      img(facetteStore, 'Facette facial bar interior'),
      img(lumenPoster, 'Studio Lumen interior poster'),
      img(thurayaStand, 'Thuraya exhibition stand'),
      img(alchemyRed, 'Red light therapy visual for Alchemy'),
      img(bombayKitchen, 'Open kitchen at Bombay House'),
      img(nakheelStand, 'Nakheel exhibition stand'),
      img(facetteProduct, 'Facette skincare product shot'),
      img(spaceReminder, 'Space Manager social post'),
      img(moodInteriors, 'Interiors moodboard'),
      img(retailTents, 'Outdoor retail exhibition'),
    ],
  },

  about: {
    background: slot('About background', '16:9, dark venue, stage or city at night'),
    story: img(teamGroup, 'The Illumination Media team'),
    market: img(market, 'Desert architecture'),
    perspective: img(perspective, 'Editorial fashion spread'),
    team: [
      slot('Portrait', 'Founder, 4:5, plain or dark background'),
      slot('Portrait', 'Head of Events, 4:5'),
      slot('Portrait', 'Head of Media, 4:5'),
      slot('Portrait', 'Creative Director, 4:5'),
    ],
  },

  events: {
    background: img(expoHall, ''),
    highlights: [img(thurayaStand, 'Thuraya exhibition stand'), img(aviationVip, 'Guests at an aviation conference'), img(retailTents, 'Outdoor retail exhibition')],
    team: [img(ehson, 'Ehson Shaikh'), img(ilhaj, 'Md. Ilhaj Mohsin'), img(neel, 'Neel Patne')],
  },

  media: {
    reelVideo: null, // MP4 showreel, 16:9. Until it is added, the stills below play as a loop
    reelPoster: img(alchemyMotion, 'Alchemy campaign still'),
    /** Stand-in reel: one list per panel (phones show the first panel only) */
    reelStills: [
      [img(alchemyMotion, ''), img(facetteStore, ''), img(bombayCloche, '')],
      [img(bombayFlame, ''), img(alchemyTherapy, ''), img(lumenPoster, '')],
      [img(bombayKitchen, ''), img(alchemyRed, ''), img(bombayUnwind, '')],
    ],
    capabilities: {
      content: img(bombayFlame, 'Chef flambéing a pan for Bombay House'),
      art: img(moodHair, 'Black and white hair direction moodboard'),
      social: img(bombayChat, 'Bombay House social post'),
      paid: img(facetteStore, 'Facette facial bar interior'),
      video: null, // MP4 for the moving tile, 4:3. Until then these stills loop
      videoStills: [img(alchemyRed, ''), img(alchemyTherapy, ''), img(alchemyMotion, '')],
    },
  },

  careers: {
    background: { ...slot('Careers background', '16:9, the crew at work'), src: careersBg },
    crew: img(teamGroup, 'The Illumination Media team'),
  },

  /** "Brands we've delivered" pop-up on Media, keyed by the `key` of each selected-work project */
  deliveries: {
    'bombay-house': [img(bombayCloche, 'Bombay House cloche and invitation'), img(bombayKitchen, 'Open kitchen at Bombay House'), img(bombayUnwind, 'Guests with cocktails at Bombay House'), img(bombayChat, 'Bombay House social post')],
    'studio-lumen': [img(lumenCard, 'Studio Lumen brand card'), img(lumenPoster, 'Studio Lumen interior poster'), img(lumenSystem, 'Studio Lumen visual system')],
    facette: [img(facetteStore, 'Facette facial bar interior'), img(facetteProduct, 'Facette skincare product shot'), img(facetteBeforeAfter, 'Facette before and after post'), img(facetteDerma, 'Facette dermaplaning post')],
    'space-manager': [img(spaceReminder, 'Space Manager appointment reminder post'), img(spaceWhy, 'Space Manager "Why choose us" post'), img(spaceChill, 'Space Manager air conditioning post')],
    alchemy: [img(alchemyMotion, 'Alchemy biohacking visual'), img(alchemyRed, 'Alchemy wellness technology visual'), img(alchemyTherapy, 'Alchemy red light therapy visual')],
  },

  /** Project images, keyed by the `key` of each project in the page data files */
  projects: {
    'bombay-house': img(bombayFlame, 'Bombay House'),
    'studio-lumen': img(lumenCard, 'Studio Lumen'),
    facette: img(facetteStore, 'Facette facial bar'),
    'space-manager': img(spaceReminder, 'Space Manager'),
    alchemy: img(alchemyMotion, 'Alchemy'),
    'bombay-house-social': img(bombayCloche, 'Bombay House'),
    'facette-social': img(facetteBeforeAfter, 'Facette'),
    'space-manager-social': img(spaceWhy, 'Space Manager'),
    'alchemy-social': img(alchemyTherapy, 'Alchemy'),
    'lumen-system': img(lumenSystem, 'Studio Lumen'),
    'bombay-brand': img(bombayChat, 'Bombay House'),
    'facette-brand': img(facetteDerma, 'Facette'),
    'space-brand': img(spaceChill, 'Space Manager'),
    'hair-direction': img(moodHair, 'Hair direction moodboard'),
    'ev-malaysia': img(educationPanel, 'Malaysian Education Expo panel'),
    'ev-bmi': img(educationDesk, 'Education fair visitors'),
    'ev-aviation': img(aviationTour, 'Kingdom Airports exhibition'),
    'ev-realty': img(realtyExpo, 'India Realty Expo opening'),
    'ev-citibank': img(expoCrowd, 'Property exhibition'),
    'ev-credai': img(expoTeam, 'Property show team'),
    'ev-stands': img(stcStand, 'STC exhibition stand'),
    'ev-stands-2': img(sapStand, 'SAP exhibition stand'),
    'ev-stands-3': img(axaStand, 'AXA Power exhibition stand'),
    'ev-stands-4': img(atlasStand, 'Atlas exhibition stand'),
    'ev-stands-5': img(citytecStand, 'Citytec exhibition stand'),
    'ev-retail': img(retailCrowd, 'Retail exhibition'),
    'ev-retail-2': img(retailStalls, 'Retail exhibition stalls'),
    'ev-conference': img(conferenceVip, 'Conference opening'),
  },
}

/** Image for a project, or a placeholder slot describing what is needed. */
export const projectImage = (key, category) =>
  assets.projects[key] ?? slot('Project image', `${category} photo, 4:3`)
