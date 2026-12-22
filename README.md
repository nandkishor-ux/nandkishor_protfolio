# Nand Kishor Kumar — Portfolio

A spatial AI-engineering portfolio built with React, Three.js and Vite. The original miniature NK AI Lab guides visitors through six scroll-driven chapters with a procedural 3D robot and laboratory stations, a warm teal-and-amber palette, and accessible project case studies.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| 3D Engine | Three.js + React Three Fiber + Drei |
| Postprocessing | Bloom, AdaptiveDpr |
| Animation | CSS + custom reveal hooks |
| Build | Vite 8 |
| Deployment | Vercel |

## Features

- **3D Lab** — Original procedural models, lights, shadows and six interpolated camera checkpoints tied to real section positions.
- **Hero** — Editorial introduction, original 3D lab, portrait, clear résumé and project links.
- **Performance** — Immediate readable content; desktop-only lazy 3D lab, pause/enable control, static fallback for mobile, reduced motion or unavailable WebGL.
- **Tilt Cards** — 3D perspective rotate on mouse hover (projects, skills, about facts, contact links)
- **Section Pages** — Standalone pages via `?section=` query param (About, Skills, Projects, Resume, Contact)
- **Project Detail** — Standalone pages via `?project=` query param with full description, tags, links, screenshots
- **Data Caching** — Deduplicated in-memory fetches with HTTP revalidation
- **Resume** — On-page summary with direct PDF open and download
- **Scroll Reveal** — Staggered entry animations for sections and cards
- **Responsive** — Full mobile/tablet/desktop layout

## Getting Started

```bash
npm ci --legacy-peer-deps
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── canvas/          # Three.js scene components
│   ├── CameraController.jsx
│   ├── Environment3D.jsx
│   ├── Lighting.jsx
│   ├── Particles.jsx
│   ├── Scene.jsx
│   └── SectionObjects.jsx
├── components/      # React UI components
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── CustomCursor.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── HeroVideo.jsx
│   ├── LoadingScreen.jsx
│   ├── MagneticButton.jsx
│   ├── ProjectDetail.jsx
│   ├── Projects.jsx
│   ├── Prologue.jsx
│   ├── Resume.jsx
│   ├── ScrollSection.jsx
│   ├── SectionPage.jsx
│   ├── Skills.jsx
│   ├── SplitText.jsx
│   ├── TextReveal.jsx
│   └── TiltCard.jsx
├── context/         # Theme context
├── hooks/           # Custom hooks (scroll, mouse, reveal)
├── styles/          # CSS files (variables, base, layout, components)
├── utils/           # Data cache utility
└── main.jsx         # Entry point
```

## Deployment

Auto-deploys to Vercel on push to `main`.

Live: [https://protfoliome.vercel.app](https://protfoliome.vercel.app)

## Checks

`npm run build && node scripts/check-portfolio.mjs` validates the production build and project data. GitHub Actions runs these checks on changes.
