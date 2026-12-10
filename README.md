# Illumination Media website

The website for Illumination Media, a creative group covering events, media and branding (StudioByIllumination). It's a multi-page React site. The design follows the Demo folder and the hand-drawn wireframes. Its main job is to get enquiries.

Built with **React 19**, **Vite**, **Tailwind CSS v4**, **React Router**, **GSAP + ScrollTrigger** and **Lenis** smooth scroll.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the build locally
npm run lint
```

## Pages

| Route      | Page                 | What's on it |
| ---------- | -------------------- | ------------ |
| `/`        | Home | • Hero with a red spotlight that follows the mouse<br>• Marquee<br>• "The group" cards<br>• Showreel<br>• Selected work: slides sideways as you scroll on desktop, swipes on mobile |
| `/about`   | About | • Centred statement that lights up word by word<br>• Our story<br>• Vision and mission<br>• Values<br>• Org chart<br>• Team<br>• Milestones |
| `/events`  | Events | • Highlights<br>• Services<br>• How it works<br>• Filterable portfolio with project pop-ups |
| `/media`   | Media | • Showreel<br>• Capabilities<br>• Portfolio<br>• StudioByIllumination teaser |
| `/studio`  | StudioByIllumination | • Services<br>• Process<br>• Portfolio |
| `/careers` | Careers | • Hero<br>• Culture (crew banner and 4 cards)<br>• Open roles<br>• Application form with CV upload |

The Contact form is not a separate page. It is a **pop-up** that opens from these places:

- the navbar "Contact" link
- every "Let's work together" button
- the red call-to-action card above each footer
- the service cards
- "Plan something similar" in a project pop-up

The pop-up fills in the service and message from wherever it was opened. A floating WhatsApp button appears once the visitor scrolls.

## Where things live

```
src/
  data/
    site.js          contact details, social links, navigation
    assets.js        every photo/video slot (see "Adding photos and videos")
    pages/*.js       all page copy: one file per page
  pages/             one component per route
  components/
    layout/          Layout, Navbar, Footer (+ FooterCta), WhatsAppButton
    enquiry/         contact pop-up and form
    home/            Home-only sections
    blocks/          shared sections: PageHero, Portfolio, Steps/ServiceGrid, WordReveal
    ui/              Box (signature card), Button, Media (image or placeholder), Modal, Seo, Icons
  hooks/             scroll reveal and card spotlight
  lib/               motion setup, smooth scroll, form submission
  index.css          design tokens and the Demo's CSS (.bx, .btn, .tag, .head, .g3 …)
```

To change any text, edit the matching file in `src/data/pages/`. Anything in `[SQUARE BRACKETS]` is a placeholder that is waiting on real details.

## Adding photos and videos

Until a real file is supplied, each image shows a labelled placeholder that says what is needed and at what ratio.

To add a real photo:

1. Put the file in `src/assets/photos/`. Videos go in `src/assets/videos/`.
2. Import it in `src/data/assets.js` and set the slot's `src`:

```js
import homeHero from '../assets/photos/home-hero.jpg'
// …
heroDesktop: { ...slot('Hero background', '16:9'), src: homeHero },
```

To add a project image, add an entry to `assets.projects`, keyed by the project's `key` in the page data:

```js
projects: { 'ev-summit': { src: summitJpg, alt: 'Keynote stage at the leadership summit' } }
```

The home hero uses a generated stand-in, `src/assets/generated/stage-beams.svg`, until `home.heroDesktop` is set.

**Placeholder checklist:**

- **Home:** hero photo (desktop and mobile), showreel video and cover, project images.
- **About:** background, team photo, 4 portraits.
- **Events:** background, 3 highlight photos.
- **Media:** reel video and cover.
- **Careers:** background, crew banner (16:6).
- **`site.js`:** phone, WhatsApp number, email, address, Maps link, social links.
- **Page data:** team names, milestone years, client names, open roles.

## Forms

Both forms run in **demo mode** until an endpoint is set. In demo mode they validate the input, wait briefly and show the success message, but nothing is sent. To send real submissions, copy `.env.example` to `.env` and set:

```
VITE_ENQUIRY_ENDPOINT=https://…      # receives JSON
VITE_APPLICATION_ENDPOINT=https://…  # receives multipart form data, including the CV
```

Any service that accepts a POST will work, for example Formspree, Getform, a serverless function or a CRM webhook. After someone sends an enquiry, they can also forward the same details on WhatsApp.

## Motion

- **Smooth scrolling:** Lenis.
- **Section reveals:** sections fade up as they enter the screen (`.rv`).
- **Headlines:** hero headlines rise into view line by line.
- **Signature cards (`.bx`):**
  - a red light follows the pointer
  - the brand arc, star and signature line animate in
- **Home hero:** the photo turns red inside a circle around the mouse.
- **About statement:** lights up word by word as you scroll.
- **Home "Selected work":** the section pins and the cards slide sideways (desktop only).
- **Showreel:** the box grows as it scrolls into view.

Every effect is turned off for visitors who prefer reduced motion. The pointer effects are off on touch screens.

## SEO and accessibility

Each page sets its own title and meta description; see `seo` in its data file. `index.html` also has:

- Open Graph and Twitter tags
- the share image `public/og-image.png`
- `EventPlanner` structured data

Other details:

- One `h1` per page.
- Meaningful alt text on images.
- A skip link.
- A visible focus ring.
- Keyboard-friendly pop-ups: Escape closes them and focus returns to where it was.

Before launch, replace `https://example.com` in `index.html` with the real domain.

## Hosting

This is a single-page app, so every route must serve `index.html`:

- **Netlify:** `public/_redirects` is included.
- **Vercel:** `vercel.json` is included.
- **Other hosts:** add a rewrite from `/*` to `/index.html`.
# Illumination-Media-
