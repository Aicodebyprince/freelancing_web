# WebTurner AI — Kree8-style Studio Site (React + Vite)

A full multi-page recreation of the **kree8.studio** experience, rebuilt as a
modern **React + Vite** SPA and filled with **WebTurner AI** content.

## Stack

- **React 18** + **Vite 5** + **react-router-dom** (client-side routing)
- Original compiled Tailwind CSS (from kree8.studio) for pixel-perfect fidelity
- Self-hosted fonts (Inter, Caveat, Phudu, Nanum Brush Script) — no CDN
- No UI libraries — all interactions hand-rolled

## Run it

```bash
npm install
npm run dev        # → http://localhost:5173
```

Production build + preview:

```bash
npm run build      # → dist/
npm run preview    # → http://localhost:4173
```

> The app uses client-side routing, so it must be served from the root of a
> domain (any static host with SPA fallback — `vite preview`, Netlify, Vercel).
> A `public/_redirects` file is included for Netlify.

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero + font toolbar, story, polaroids, services, showcase, pricing, testimonials, WebTurner AI section, team, finale |
| `/projects/:category` | Projects — filter chips + full-width work (websites, mobile-apps, web-apps, branding, app-store-screenshots) |
| `/playground` | Playground — draggable polaroid collage on a dotted canvas |
| `/pricing` | Pricing — interactive plan cards (tabs, add-development toggle, retainer stepper) |
| `*` | 404 page |

## Source layout

| File | Purpose |
|---|---|
| `src/App.jsx` | Router + per-route titles + scroll reset |
| `src/pages/HomePage.jsx` | Home composition |
| `src/pages/ProjectsPage.jsx` | Category chips, work stacks, app-store phone strips, CTA |
| `src/pages/PlaygroundPage.jsx` | Draggable 33-tile polaroid collage (original layout data) |
| `src/pages/PricingPage.jsx` | Standalone pricing |
| `src/components/Layout.jsx` | Route-aware sidebar (active states), mobile header, shared footer |
| `src/components/Hero.jsx` | Hero headline + live font toolbar |
| `src/components/Sections.jsx` | Home story/polaroids/services/pricing/testimonials/team/finale |
| `src/components/WebTurner.jsx` | Built by WebTurner AI — services, FAQ accordion, contact |
| `src/data.js` | All content: nav, services, pricing, work items, app-store apps, animation videos, playground layout |
| `public/` | Images, videos, fonts, compiled Tailwind CSS |

## Features

- **Font toolbar** — family / weight / align / size on the hero headline (live)
- **Pricing** — tabs, "Add Development" toggle updates the price live, retainer task stepper recalculates
- **Testimonials** — quote cards with client avatars and logos
- **Projects** — 5 categories, ~90 real work images
- **Playground** — drag-to-pan collage, exactly matching the original layout (33 images, rotations, row offsets)
- **FAQ** — accessible accordion
- Scroll reveals, `prefers-reduced-motion` support, SEO meta + JSON-LD

## Contact wiring

- Email: `hello@webturnerai.tech` · WhatsApp: `+91 93215 42484`
- Socials: LinkedIn / Instagram / GitHub (WebTurner AI)
