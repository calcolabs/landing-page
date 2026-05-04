# Calcolabs

Calcolabs adalah software house yang bantu founder dan early-stage builder bangun project Web2, Web3, dan AI.

**Tagline:** "Tell us your problem. We build the solution."

## Tech Stack

- [Astro](https://astro.build) (static site generator)
- [Tailwind CSS](https://tailwindcss.com) (utility-first styling)
- [GSAP](https://gsap.com) + ScrollTrigger (scroll animations)
- [Lenis](https://github.com/studio-freight/lenis) (smooth scroll)
- [SplitType](https://github.com/lukePeavey/SplitType) (typography reveal)
- TypeScript (strict mode)
- Deployed on Netlify

## Project Structure

```
src/
├── components/
│   ├── Loader.astro
│   ├── Navbar.astro
│   ├── Hero.astro
│   ├── Problem.astro
│   ├── Solution.astro
│   ├── Process.astro
│   ├── CTA.astro
│   └── Footer.astro
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro
├── scripts/
│   ├── lenis.ts
│   ├── animations.ts
│   └── cursor.ts
├── styles/
│   └── global.css
└── lib/
    └── constants.ts

public/
├── fonts/       (self-hosted woff2 font files)
├── favicon.svg
└── robots.txt
```

## Prerequisites

- Node.js 20+
- pnpm 9+

## Getting Started

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev
# Opens at http://localhost:4321

# Build production
pnpm build

# Preview production build locally
pnpm preview
```

## Available Scripts

- `pnpm dev` — start dev server
- `pnpm build` — build production
- `pnpm preview` — preview production build
- `pnpm astro check` — TypeScript & content check

## Design System

Project pakai design system custom Calcolabs. Tokens (warna, typography, spacing) didefinisikan di:

- `src/styles/global.css` — CSS variables
- `tailwind.config.mjs` — Tailwind extend

**Brand colors:**
- Cobalt: `#0052CC` (primary)
- Ink: `#0D1117` (background)
- Card: `#141B2D` (surface)

**Fonts (self-hosted di `public/fonts/`):**
- Cabinet Grotesk (display — 700, 800, 900)
- Switzer (body — 400, 500, 600, 700)

> Currently using Fontshare CDN fallback. To self-host, download `.woff2` files
> from Fontshare and add `@font-face` declarations in `global.css`.

## Deployment

### Netlify (production)

Auto-deploy dari main branch:

- Build command: `pnpm build`
- Publish directory: `dist`
- Node version: 20 (set via `.nvmrc`)

### Custom Domain

- Production: calcolabs.tech
- SSL via Let's Encrypt (auto via Netlify)

### DNS Records (GoDaddy → Netlify)

```
A     @    75.2.60.5
CNAME www  [project-name].netlify.app
```

## Contact & Links

- Website: https://calcolabs.tech
- Email: hello@calcolabs.tech
- X: https://x.com/calcolabs
- Instagram: https://www.instagram.com/calcolabs/

## License

TBD
