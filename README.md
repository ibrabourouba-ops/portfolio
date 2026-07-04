# Portfolio — Ibra Bourouba

A production-ready personal portfolio built with React, Vite, and Tailwind CSS.

**Sections:** Hero · About · Skills · Projects · Experience · Education · Certifications · Services · Testimonials · Blog · Contact

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 19 + Vite |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion, GSAP-ready |
| 3D | React Three Fiber + Drei (lazy-loaded) |
| Routing | React Router |
| Forms | React Hook Form + Zod |
| Data fetching | TanStack Query + Axios |
| Primitives | Radix UI (Dialog, Tabs) |
| Icons | Lucide React + React Icons |
| Carousel | Swiper |

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

```bash
npm run build      # production build to /dist
npm run preview    # preview the production build locally
npm run lint        # oxlint
```

## Folder structure

```
src/
├── assets/              static images/fonts
├── components/
│   ├── ui/              Button, Card, Badge, Dialog, Tabs, ProgressBar, Skeleton
│   ├── layout/          Navbar, Footer, CommandPalette, LoadingScreen, ScrollProgressBar
│   ├── animations/      Reveal, StaggerGroup, HeroScene (3D), CustomCursor
│   ├── cards/           ProjectCard, TestimonialCard, ServiceCard, BlogCard, TimelineItem
│   ├── buttons/         ThemeToggle, ScrollToTopButton
│   ├── forms/           ContactForm
│   ├── sections/        One component per landing-page section
│   └── ErrorBoundary.jsx
├── hooks/               useActiveSection, useScrollProgress, useInView
├── context/             ThemeContext (dark/light mode)
├── services/            blogService.js (swap for a real API/CMS)
├── data/                Edit these files with your real content
├── constants/           Site config + nav links
├── pages/               Home, NotFound
└── App.jsx
```

## Editing your content

Everything text-based lives in `src/data/` and `src/constants/index.js` — no need to touch components:

- `constants/index.js` — your name, role, tagline, contact info, resume path
- `data/socials.js` — social links
- `data/skills.js` — skill categories and levels
- `data/projects.js` — project cards + modal content
- `data/experience.js` — experience, education, certifications, services, testimonials, blog posts, stats

Replace `public/favicon.svg` and add `public/resume.pdf` + `public/og-image.png` for the download-CV button and social share previews.

## Wiring the contact form

`src/components/forms/ContactForm.jsx` currently simulates a network request. To send real emails, either:

1. **EmailJS** — install `@emailjs/browser` and call `emailjs.send(...)` inside `onSubmit`.
2. **Your own API** — point it at a serverless function (Vercel/Netlify Functions), using the `axios` instance in `src/services/blogService.js` as a template.

## Deployment

### Vercel
```bash
npm i -g vercel
vercel
```
Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.

### Netlify
```bash
npm i -g netlify-cli
netlify deploy --build
```
Build command: `npm run build`. Publish directory: `dist`.

## Accessibility & performance notes

- Respects `prefers-reduced-motion` (animations and the custom cursor disable automatically).
- Keyboard-navigable nav, command palette (`⌘K` / `Ctrl+K`), and modals (Radix handles focus trapping).
- The 3D hero scene and Swiper carousel are code-split into separate chunks and lazy-loaded.
- `robots.txt` and `sitemap.xml` are in `public/` — update the domain before going live.
