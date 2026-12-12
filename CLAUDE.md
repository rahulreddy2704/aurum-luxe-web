# Aurum & Co. — project memory for Claude Code

## What this is
A fine-jewellery boutique landing page for Aurum & Co., a fictional Hyderabad jeweller (gold, diamonds, bridal). It is a concept (fictional brand) that **Smanv Info Tech** shows prospective clients as portfolio work, so it must look and feel premium and market-ready. Deployed as a static site on Vercel.

## Stack (already installed and building — do not swap)
- Astro 7 (static output) · Tailwind CSS 4 via `@tailwindcss/vite` · TypeScript
- GSAP 3 + ScrollTrigger and Lenis for motion (`src/scripts/motion.ts`: `data-reveal`, `data-reveal-words`, `data-count`)
- Self-hosted fonts: Cormorant Garamond Variable (display) + Jost Variable (UI) via Fontsource
- Images: `astro:assets` `<Image>` from `src/assets/images/` (sharp)
- Tests: Playwright (`tests/`)
- No backend, database, login or payments. Do not add a UI framework (React/Vue) unless a component truly needs it; vanilla TS in `<script>` tags is preferred.

## Commands
- `npm install` · `npm run dev` (http://localhost:4321) · `npm run build` · `npm run preview`
- `npm run images` downloads photos listed in `src/data/images.json`
- `npm run test:install` once, then `npm test`

## Where things live
- `src/data/site.ts` — ALL copy and structured content. Never hard-code content in components.
- `src/data/images.json` — image manifest (Unsplash IDs → local file names)
- `src/styles/global.css` — design tokens in `@theme`. Use token classes; no raw hex in components.
- `src/components/` — one `.astro` component per section (see `docs/section-spec.md`)
- `src/layouts/Base.astro` — head, SEO, global script
- `docs/` — section spec, design direction, audit of the original draft
- `reference/original-draft/` — the ChatGPT version. Reference only; never import from it.

## Design direction
Benchmark for craft: https://getsync.si (Framer site): floating glass pill nav, numbered eyebrows (`001 • Our story`), oversized serif statements with word-by-word reveal, big rounded cards, bento grids, generous white space, smooth scroll, restrained motion. Do NOT copy its monochrome palette, 3D object, copy or assets.
Here: quiet luxury. Large editorial photography, lots of pearl-white space, Cormorant Garamond italics for emphasis, thin gold rules, slow, silky motion (longer durations, gentle parallax on product imagery). Think high-end maison lookbook, not a discount catalogue.

## Rules
1. **Honesty:** brand, products, weights, prices, stats and testimonials are illustrative. Keep visible labels (concept badge in hero and footer, "illustrative" on prices, figures and quotes). Never invent awards, press logos, certifications or real partner names.
2. **Claims:** never state hallmarking, certification (BIS, GIA, IGI), buy-back or exchange terms as facts about this brand. The FAQ may explain what a BIS hallmark/HUID is in general terms, and must say the business would confirm its own policies.
3. **Prices:** jewellery prices depend on the daily gold rate. Show 'Price on request' with approximate weight and purity; never show a fake live gold-rate ticker.
4. **Accessibility:** WCAG 2.1 AA. No text < 12px. Gold text on pearl uses `text-gold-dark`. Keyboard access and visible focus everywhere. Respect `prefers-reduced-motion`.
5. **Performance:** Lighthouse mobile ≥ 90 on all four. Hero image eager + `fetchpriority="high"`, everything else lazy. No layout shift. Ship minimal JS.
6. **Images:** each photo used once on the page (galleries/quick-views may reuse). Alt text from `images.json`.
7. **Verify before saying done:** `npm run build` with zero errors/warnings, `npm test` passing, and look at the page at 390px and 1440px.
8. **Git:** small commits per section with clear messages. Never commit `.env`.
