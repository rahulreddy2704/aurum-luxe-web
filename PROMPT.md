# Prompts for Claude Code (VS Code)

Paste **Prompt 1** into Claude Code first. It reads `CLAUDE.md` automatically.

---

## Prompt 1 — Kick-off (paste this first)

```
You are building the Aurum & Co. landing page in this repo. Read CLAUDE.md, docs/section-spec.md, docs/design-direction.md and docs/audit.md, and skim reference/original-draft/ and src/data/site.ts before doing anything.

Goal: a premium, market-ready fine jewellery landing page that Smanv Info Tech can show prospective clients as portfolio work, at the craft level of https://getsync.si (floating pill nav, numbered eyebrows, word-by-word statement reveal, big rounded cards, bento grid, smooth scroll, restrained motion) but in Aurum & Co.'s own pearl, champagne, espresso and soft gold identity. It must deploy to Vercel as a static Astro site.

Work in this order and stop for my review after step 2:
1. Setup: run `npm install`, then `npm run images`. For any image that fails, find a replacement Unsplash photo of the same subject (verify the URL returns an image), update src/data/images.json, and rerun until all succeed. Run `npm run build` and confirm it passes.
2. Plan: give me a short build plan (components, shared helpers, interactions, anything you think the spec gets wrong). Wait for my "go".
3. Build every section in docs/section-spec.md as its own component in src/components/, all content from src/data/site.ts, all styling from the tokens in src/styles/global.css. Replace the starter src/pages/index.astro. Commit after each section.
4. Polish: Open Graph image (1200×630, static file in public/ or generated at build), JSON-LD JewelryStore in Base.astro, sitemap (@astrojs/sitemap), a styled 404 page, robots.txt.
5. Verify: extend tests/smoke.spec.ts to cover nav + mobile menu, collection filters, quick-view open/close with Esc, wishlist add/remove and that it survives a reload, the WhatsApp enquiry link containing the product name, care-guide tabs, FAQ accordion, and appointment-form validation. Run `npm run build` and `npm test` until both pass with no warnings. Check 390px and 1440px widths and fix anything that looks off.

Non-negotiables: keep every "illustrative"/concept label visible; no text under 12px; AA contrast; works with keyboard; motion off under prefers-reduced-motion; each photo used once; no new UI framework; no secrets in git.

When done, tell me what you built, what you could not do, and anything I should replace before showing a client.
```

---

## Phase prompts (optional, after Prompt 1)

**Visual review pass**
```
Run the dev server and review the page at 390, 768 and 1440px. Compare against getsync.si's level of polish: spacing rhythm, type scale, alignment, hover and scroll motion. List the 10 weakest spots, then fix them one by one.
```

**Performance pass**
```
Build, start `npm run preview`, and run Lighthouse on http://localhost:4321 twice: mobile (default) and `--preset=desktop`. Get all four scores to 90+. Report before/after numbers.
```

**Deploy prep**
```
Prepare for Vercel: confirm vercel.json, build output and env vars (PUBLIC_SITE_URL, PUBLIC_WHATSAPP_NUMBER, PUBLIC_FORM_ENDPOINT). Then initialise git if needed, commit, and show me the exact commands to create a public GitHub repo with `gh repo create aurum-luxe-web --public --source . --push`. Don't push until I confirm.
```
