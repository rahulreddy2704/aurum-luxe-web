# Section spec — Aurum & Co.

Build top to bottom. One component per row in `src/components/`. Content comes from `src/data/site.ts`.

| # | Component | What it must do |
|---|-----------|-----------------|
| — | `Nav.astro` | Floating glass pill, centred, fixed: monogram · links · wishlist button with count · "Book a viewing". Mobile: pill with Menu that opens a full-screen pearl overlay with large Cormorant links; Esc/link closes; focus trapped. |
| 000 | `Hero.astro` | Split editorial layout: left copy (eyebrow, two-line serif headline with italic second line, body, two CTAs); right tall image (`hero-signature.jpg`) in a rounded panel with slow parallax and a caption chip "The Signature Edit". Headline lines rise in on load. Concept badge bottom-left. |
| — | `TrustMarquee.astro` | Thin champagne band with `trust` items looping slowly, separated by small gold ✦. Pauses on hover; static row under reduced motion. |
| 001 | `Statement.astro` | Eyebrow `001 • Our philosophy`. Large serif statement with word-by-word reveal. Three stat counters, caption "Figures are illustrative". |
| 002 | `Collections.astro` + `PieceCard.astro` + `QuickView.astro` | Eyebrow `002 • Collections`. Category chips with an animated underline. Grid 3/2/1 columns (consider one tall feature card in the grid). Card: image with slow zoom on hover, tag pill, wishlist heart (toggles, animated), name, metal · approx weight, "Price on request". Click opens **QuickView** `<dialog>`: image + gallery thumbnails, description, metal, stones, approx weight, occasion, `priceNote`, buttons "Enquire on WhatsApp" (message prefilled with piece name) and "Add to wishlist". Esc closes, scroll locked. |
| — | `WishlistDrawer.astro` | Slide-in drawer from the nav button. Lists saved pieces (stored in localStorage, wrapped in try/catch), remove buttons, and "Send my wishlist on WhatsApp" which builds a message with all names. Empty state. |
| 003 | `Craft.astro` | Eyebrow `003 • The craft`. Desktop: pinned section where the `craft-detail.jpg` image stays fixed while the 4 `craft` steps scroll past and a thin gold progress line fills. Mobile: simple stacked steps. |
| 004 | `Bridal.astro` | Eyebrow `004 • Bridal`. Full-bleed `bridal-feature.jpg` with dark gradient, serif headline, three points with gold ticks, CTA that scrolls to the appointment form and preselects "Wedding / bridal". |
| 005 | `CareGuide.astro` | Eyebrow `005 • Caring for your pieces`. Accessible tabs (Gold / Diamonds / Pearls & polki), each with three tips in rounded cards. Arrow-key navigation between tabs. |
| 006 | `Testimonials.astro` | Eyebrow `006 • Kind words`. One large italic quote at a time with crossfade, prev/next, auto-advance paused on hover/focus. Label "Illustrative client stories". |
| 007 | `Faq.astro` | Eyebrow `007 • Questions`. Numbered accordion with `<details>`, smooth height animation. |
| 008 | `Appointment.astro` | Eyebrow `008 • Visit the showroom`. Split: left `appointment-showroom.jpg` + address, hours, map link, phone; right form (name, phone +91, email, preferred date — no past dates or Mondays, time slot chips, occasion select, budget select, message, consent). Inline validation. Submit via `fetch` to `PUBLIC_FORM_ENDPOINT` if set, else open WhatsApp with the details. Success/error states. |
| — | `Footer.astro` | Large "Aurum & Co." wordmark in Cormorant, links, contact, Instagram, concept note, "Website by Smanv Info Tech", © year. |

## Quality bar
- Mobile first; test at 360, 390, 768, 1024, 1280, 1440
- No text under 12px; body 16px+; AA contrast (`text-gold-dark` for gold text on pearl)
- Every image via `astro:assets` `<Image>` with width/height and alt; hero eager + `fetchpriority="high"`, rest lazy
- Keyboard-usable dialog, drawer, tabs, accordion, carousel, menu with correct ARIA
- Motion slow and silky (700–1100ms), never blocking reading; off under reduced motion
- Lighthouse mobile ≥ 90 in all four categories
