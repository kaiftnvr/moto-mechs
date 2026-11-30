# MotoMechs Car Care Website

Marketing and appointment-enquiry website for **MotoMechs Car Care**, an automotive care studio in Jajmau, Kanpur, Uttar Pradesh, India. The site presents paint protection film (PPF), coatings, detailing, washing and servicing, and turns visitors into WhatsApp appointment enquiries.

**Status:** concept build, ready for business confirmation of services, contact details and reviews.

## Features

- Branded tyre loading screen with reduced-motion support
- Sticky navigation with an animated full-screen mobile menu
- Cinematic hero, editorial About section and configurable service cards
- PPF showcase with an interactive before/after comparison slider
- Filterable gallery with full-screen lightbox, keyboard and swipe support
- Appointment enquiry form with field validation, delivered through WhatsApp
- Floating WhatsApp button, contact section and directions link
- Responsive, mobile-first layout; semantic HTML; keyboard and screen-reader support
- SEO and Open Graph metadata

## Tech stack

Plain HTML, CSS and JavaScript. No build step, no dependencies, no runtime secrets.

## Project structure

```
motomechs-car-care-website/
├── index.html
├── vercel.json
├── LICENSE
├── assets/
│   ├── css/styles.css
│   ├── js/
│   │   ├── config.js     # business details and content (edit this)
│   │   └── main.js       # interactions, gallery, form
│   └── images/
└── docs/
    └── CONTENT-CHECKLIST.md
```

## Configuration

All business details live in `assets/js/config.js`:

| Field | Purpose |
|---|---|
| `whatsapp` | Number with country code, digits only (for example `91XXXXXXXXXX`). Enables the form and floating button. |
| `phone` | Shown in the Contact section. |
| `hours` | Shown in the Contact section. |
| `mapsQuery` | Used for the Get Directions link. |
| `services` | Set `on:0` to hide a service. |
| `gallery` | Gallery items. |

## Run locally

Open `index.html` in a browser, or serve the folder:

```
npx serve .
```

## Deployment

Hosted on [Vercel](https://vercel.com) from this repository. Framework preset: **Other**. Leave build command and output directory empty. Every push to `main` redeploys.

## Content notes

Photographs are of the MotoMechs studio. The PPF comparison slider is an illustration, not a real project. See `docs/CONTENT-CHECKLIST.md` for what must be confirmed before launch.

## License

Proprietary. All rights reserved. See `LICENSE`.
