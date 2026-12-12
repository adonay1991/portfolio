<div align="center">

# Adonay Rodríguez

**Full-stack software engineer · SaaS platforms and applied AI**

A personal portfolio built as a navigable 3D room: each project is an object made of particles.

[**adonayrodriguez.vercel.app**](https://adonayrodriguez.vercel.app) · [LinkedIn](https://www.linkedin.com/in/adonay-rodriguez91/) · [Leer en español](./README.es.md)

![Next.js](https://img.shields.io/badge/Next.js-16.5-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-149eca?logo=react&logoColor=white)
![three.js](https://img.shields.io/badge/three.js-0.187-000?logo=threedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38bdf8?logo=tailwindcss&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-runtime-fbf0df?logo=bun&logoColor=000)

<br />

<img src="./docs/index.webp" alt="Project index: a concrete room with a particle object in the centre and the project title on the right" width="100%" />

</div>

## The idea

Most portfolios are a list of cards. This one is a place. You walk into a dim concrete room, and the projects are not described first: each one appears as an object built from tens of thousands of particles that rearrange themselves when you move to the next project. Only then do you read about it.

Everything in the scene is generated in code. There are no 3D models, textures or images to download: the room, the materials and the nine project shapes are produced at runtime, so the page stays light, and each shape comes from a seed, so it is identical on every visit.

The site is bilingual (Spanish and English), keeps working without WebGL and respects reduced motion.

## A tour

| | |
|---|---|
| <img src="./docs/project.webp" alt="Project page with the description on the left and section panels on the right, over the blurred room" /> | <img src="./docs/about.webp" alt="About page with the layered particle figure next to the headline and contact links" /> |
| **Project pages.** The room blurs and rests behind the text, while four panels walk through the project, one section at a time. | **About.** The figure is a stack from the database to the interface: a data cylinder, a mesh of services and a screen, joined by flows. |

<p align="center">
  <img src="./docs/mobile.webp" alt="The index on a phone: the particle helix above, the project title and touch controls below" width="300" />
  <br />
  <sub>On phones the layout moves the title and the controls to the bottom, within reach of the thumb.</sub>
</p>

## The objects

Each project has its own shape, chosen to say something about the work before any text does.

| Project | Shape | What it represents |
|---|---|---|
| Voice agents | `wave` | A sphere wrapped in bands, like a sound wave around a core |
| B2B collections | `stack` | Stacked discs: a ledger seen as a database |
| Travel gateway | `funnel` | Streams spiralling down into one ring: many providers, one API |
| Yndika · Triniom | `portfolio` | A radial chart of a customer portfolio: one column per customer, a few with alerts lit, an arc of credit insurance and a ring where the money flows |
| HYROX Coach | `pulse` | A watch ring crossed by a heartbeat |
| Decision log | `helix` | A double helix with nodes: decisions along a timeline |
| Agent automations | `graph` | A network of connected nodes: agents and the steps of a workflow |
| AI reels | `frame` | A vertical 9:16 frame with a rippling surface inside |
| Agent harness | `shield` | An icosahedron of edges around a core: the cage that keeps agents in bounds |
| *About* | `layers` | From the database to the interface |

When you change project, every particle travels from its current position to its place in the next shape, scattering midway and coming back together.

## Features

- **Procedural 3D room.** A concrete atrium with a suspended slab over a pool, warm floor lights, dust and a light shaft, rendered with three.js through React Three Fiber.
- **Particle morphing in a shader.** Up to 26,000 particles per shape (14,000 on phones), animated on the GPU with a custom vertex shader.
- **Post-processing.** Bloom, film grain, vignette and a slight chromatic aberration at the edges.
- **Automatic intro.** The room draws itself in lines and lights up in about two seconds. Any key, click or tap skips it, and it only plays on the first visit of the session.
- **Navigation that fits the device.** Arrow keys, mouse wheel or trackpad (one project per gesture), on-screen arrows, and touch controls on phones.
- **A guide line** that links the project title to the real edge of the object's silhouette, recalculated on every frame as it turns.
- **Seamless language switch.** Moving between `/es` and `/en` keeps the camera, the rotation and the current project exactly where they were.
- **Graceful fallbacks.** Without WebGL the room is replaced by a backdrop and the site keeps working. Behind a project page the scene stops rendering once it has settled.

## Stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) App Router, static generation, `proxy.ts` for locale routing |
| UI | [React 19](https://react.dev), Server Components by default, client components only for the interactive layer (scene, HUD and intro) |
| 3D | [three.js](https://threejs.org) + [React Three Fiber](https://r3f.docs.pmnd.rs), custom GLSL shaders, `EffectComposer` passes |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) with a CSS-first theme and a custom `wide` variant for the desktop layout |
| Language | TypeScript in strict mode |
| Tooling | [Bun](https://bun.sh) for installing, running and testing |
| Hosting | [Vercel](https://vercel.com), deployed on every push to `main` |

## Getting started

Requirements: [Bun](https://bun.sh).

```bash
bun install
bun run dev        # http://localhost:3000
```

| Command | What it does |
|---|---|
| `bun run dev` | Development server |
| `bun run build` | Production build (static pages for both languages) |
| `bun run start` | Serve the production build |
| `bun run typecheck` | TypeScript check |
| `bun test` | Unit tests |

## Project structure

```text
src/
├── app/
│   ├── [lang]/                  # Root layout and pages for /es and /en
│   │   ├── page.tsx             # Project index
│   │   ├── work/[slug]/page.tsx # Project pages
│   │   ├── about/page.tsx       # About
│   │   └── opengraph-image.tsx  # Social image, generated per language
│   ├── global-not-found.tsx     # 404 in the visitor's language
│   ├── sitemap.ts · robots.ts
│   └── globals.css              # Theme tokens, the `wide` variant, intro and HUD styles
├── content/                     # Every text on the site, in Spanish and English
│   ├── projects.ts              # The nine projects
│   ├── site.ts                  # Interface copy, About, person and links
│   ├── seo.ts · locale.ts       # Metadata, hreflang and language detection
│   └── *.test.ts
├── lab/                         # The experience
│   ├── LabProvider.tsx          # Shared state: view, active project, intro
│   ├── Gate.tsx                 # Automatic intro
│   ├── Hud.tsx · IndexView.tsx  # Interface over the scene and index navigation
│   ├── Stage.tsx                # Loads the scene, with a WebGL fallback
│   ├── shapes.ts                # The ten particle shapes and the silhouette edge
│   ├── shapes.test.ts
│   └── scene/                   # Room, particles, camera direction and post-processing
└── proxy.ts                     # Redirects to the visitor's preferred language
```

## How it works

**Routing and languages.** Every page lives under `/[lang]`. The proxy reads `Accept-Language` (respecting `q` weights) and redirects `/` and any path without a language to `/es` or `/en`. Pages are pre-rendered for both languages, each with its own metadata, `hreflang` alternates and sitemap entry, plus one Open Graph image per language. URLs from the previous version of the site redirect permanently to their new place.

**One state for the whole experience.** `LabProvider` keeps the current view (`gate`, `index`, `detail`, `about`) and the active project. Values that change every frame, such as the pointer, the intro progress and the anchor of the guide line, live in a plain object outside React so the scene never triggers re-renders at 60 fps.

**The scene.** `Scene.tsx` creates the canvas and a director that moves the camera to a framing for each view and adapts it to the aspect ratio. `Particles.tsx` keeps two position buffers, *from* and *to*, and the vertex shader blends them with a per-particle delay, which produces the scatter-and-gather transition. Shapes are generated on first use with a seeded random generator and then cached, so they are identical on every load.

**Copy as data.** All the text sits in `src/content`, typed so that every string exists in both languages. To add a project, add an entry to `projects.ts` and pick a shape.

## Quality

- **Accessibility.** Content stays inert and out of reach of screen readers until the intro ends, focus then moves to the main content, the scene is marked as decorative, and `prefers-reduced-motion` shortens the intro and calms the animation.
- **Performance.** Fewer particles and a lower pixel ratio on phones, a scene that stops rendering behind project pages, and three.js loaded only on the client, after the content.
- **Tests.** Shapes are checked for finite, bounded points, determinism and the silhouette edge; language detection and the language redirect are tested; the content tests require unique URL-safe slugs, four sections per project, no empty text in either language, the same interface keys in both languages, and no names of private products.

## Deployment

The site is hosted on Vercel and deploys automatically on every push to `main`. It needs no environment variables.

## Contact

**Adonay Rodríguez**, Madrid · [adonaydaniel16@gmail.com](mailto:adonaydaniel16@gmail.com) · [LinkedIn](https://www.linkedin.com/in/adonay-rodriguez91/)

<sub>© 2026 Adonay Rodríguez.</sub>
