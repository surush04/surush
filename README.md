# Surushi Qalandar — Portfolio

Angular 21 (standalone, zoneless, signals) · Three.js · GSAP · Lucide Angular · SCSS

```bash
npm install
npm start          # dev server → http://localhost:4200
npm run build      # production build → dist/portfolio/browser
```

## Add your photograph

Save your portrait as **`public/images/surushi.jpg`** (a portrait crop ~1200×1500 works best).
The Hero, About and Contact sections pick it up automatically, each with its own framing.
Until the file exists, a styled placeholder is shown.

To use another file name or format (e.g. `.webp`), change `PROFILE.photo` in `src/app/data/portfolio.data.ts`.

## Where things live

| What | File |
| --- | --- |
| Personal data, projects, skills, experience | `src/app/data/portfolio.data.ts` |
| All visible text (EN / RU / TJ) | `src/app/data/translations.ts` |
| Theme / language / motion state (signals) | `src/app/core/services/` |
| Scroll reveal, magnetic buttons, 3D tilt | `src/app/core/directives/` |
| WebGL background (lazy-loads three.js) | `src/app/shared/components/three-scene/` |
| Sections | `src/app/features/*` |
| Design tokens (colors, fonts, light theme) | `src/styles.scss` |

## Contact form

No backend or email service is configured. The form validates input and then opens the
visitor's own email app with the message pre-filled (`mailto:`); the page never claims a
message was sent. To send messages directly, connect a service (e.g. Formspree, EmailJS
or your own API) in `ContactComponent.submit()`.
