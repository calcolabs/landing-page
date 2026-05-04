# Calcolabs Landing Page — Claude Context

## Project Overview

Landing page Calcolabs—software house yang bantu founder bangun project Web2, Web3, AI.

- **Tagline:** "Tell us your problem. We build the solution."
- **Audience:** founder/early-stage builder yang punya ide tapi ga punya tim teknis.
- **Tone:** premium, founder-friendly, technically capable, dark theme, interactive (GSAP scroll animations).

## Tech Stack & Conventions

### Stack
- Astro 6.x (static output)
- Tailwind CSS 3.x + CSS variables
- TypeScript strict mode
- GSAP 3 + ScrollTrigger for animations
- Lenis (`@studio-freight/lenis`) for smooth scroll
- pnpm package manager

### Conventions
- Component file extension: `.astro`
- Component naming: PascalCase (`Hero.astro`, `ServiceCard.astro`)
- Style: Tailwind utility classes + CSS variables for tokens
- Animations: GSAP ScrollTrigger functions exported from `src/scripts/animations.ts`
- Constants: `src/lib/constants.ts` (no hardcoded URLs/strings)
- TypeScript: strict mode, no `any` types
- Imports: relative paths from component location

## Design System

### Color Tokens (CSS variables in `src/styles/global.css`)

```
--cobalt: #0052CC        (primary brand)
--cobalt-deep: #003580   (hover)
--cobalt-bright: #2966FF (highlight/glow)
--bg-ink: #0D1117        (main background)
--bg-card: #141B2D       (card surface)
--bg-elevated: #1B2331   (elevated surface)
--fg-primary: #FFFFFF
--fg-secondary: #94A3B8
--fg-muted: #64748B
```

### Category Colors
- AI: `#0052CC` (cobalt)
- Web3: `#8B5CF6` (purple)
- Web2: `#10B981` (emerald)

### Typography
- Display font: Cabinet Grotesk (weights 700, 800, 900)
- Body font: Switzer (weights 400, 500, 600, 700)
- Mono font: JetBrains Mono (400, 500)
- Currently using Fontshare CDN — to self-host, download `.woff2` to `public/fonts/`

### Spacing Scale (4px base)
4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160, 192

### Radius Scale
- Tiny: 4px · Small: 6px · Medium: 12px · Large: 20px · XLarge: 32px · Full: 9999px

## Architecture

### Page Flow
1. Loader (GSAP intro, 1.5s)
2. Navbar (sticky + blur)
3. Hero (split word reveal + 3D cubes with per-cube parallax)
4. Problem (pinned scroll, 4 kinetic typography frames)
5. Solution (horizontal scroll, 6 service cards)
6. Process (sticky timeline, 4 steps)
7. CTA (magnetic buttons)
8. Footer (kinetic infinite scroll + 3-col links)

### Component Hierarchy
```
index.astro
└── BaseLayout.astro  (SEO meta, global CSS)
    ├── Loader.astro
    ├── Navbar.astro
    ├── Hero.astro
    ├── Problem.astro
    ├── Solution.astro
    ├── Process.astro
    ├── CTA.astro
    └── Footer.astro
```

### Animation Strategy
All scroll animations are exported functions in `src/scripts/animations.ts`:
- `initLoader()` — GSAP loader sequence
- `initHeroCubes()` — per-cube 3D parallax (desktop only)
- `initProblemSection()` — pinned scroll + kinetic typography
- `initServicesScroll()` — GSAP horizontal scroll pin (desktop only)
- `initProcessTimeline()` — ScrollTrigger for step highlights
- `initMagneticButtons()` — magnetic button effect (desktop only)
- `initKineticFooter()` — infinite footer scroll

Mobile (`max-width: 1023px`): pinned/horizontal sections become normal vertical scroll. No custom cursor, no magnetic buttons.

## Common Tasks

### Updating contact info
Edit `src/lib/constants.ts` — all links and contact info are centralized here.

### Adding a new service card
1. Edit `src/components/Solution.astro`
2. Add `<article class="service-card" ...>` following the existing pattern
3. Tag must be one of: `ai`, `web3`, `web2`
4. Update counter in `.services-counter` from `06` to new count

### Updating colors
Edit CSS variables in `src/styles/global.css`. Tailwind config auto-uses these colors via `tailwind.config.mjs`.

### Adding a new page section
1. Create `src/components/NewSection.astro`
2. Import and add to `src/pages/index.astro`
3. Add scroll animation in `src/scripts/animations.ts` if needed
4. Test on desktop + mobile breakpoints

### Self-hosting fonts
1. Download `.woff2` files from Fontshare for Cabinet Grotesk and Switzer
2. Place in `public/fonts/`
3. Replace the `@import url(...)` in `src/styles/global.css` with `@font-face` declarations
4. Update preload `<link>` tags in `src/layouts/BaseLayout.astro`

## Deployment

### Netlify
- Config: `netlify.toml` at project root
- Build: `pnpm build` → `dist/`
- Node version: locked via `.nvmrc` (20)
- Auto-deploy from main branch

## Performance Targets
- Lighthouse Performance: ≥85
- Lighthouse Accessibility: ≥95
- Lighthouse Best Practices: ≥95
- Lighthouse SEO: ≥95

## Known Constraints
- GSAP SplitText (premium) not used — using custom DOM splitting in `initProblemSection()`
- 3D cubes use CSS 3D transforms, not Three.js (lighter)
- `@astrojs/tailwind@6.0.2` has a peer dep warning against Astro 6.x — it works fine but the warning is expected
- Pinned sections disabled on mobile for UX reasons

## Future TODOs
- [ ] Add real WhatsApp + Telegram links (currently placeholder)
- [ ] Add OG image (1200×630) to `public/og-image.png`
- [ ] Self-host fonts (replace CDN import in `global.css`)
- [ ] Add analytics (Plausible or Netlify Analytics)
- [ ] Add Netlify Forms contact form
- [ ] Add real case studies / portfolio section

## Useful Commands
```bash
pnpm dev              # local development (http://localhost:4321)
pnpm build            # production build → dist/
pnpm preview          # preview production build locally
pnpm astro check      # TypeScript check (0 errors expected)
```
