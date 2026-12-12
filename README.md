# Aurum & Co. — fine jewellery landing page

**This is a concept project by Smanv Info Tech**, built as portfolio work. Aurum & Co. is a fictional Hyderabad jeweller. Brand, pieces, weights, quotes, stats, showroom details and contact details are all illustrative. Prices are never shown: every piece is "Price on request".

Astro 7 + Tailwind 4 + GSAP/Lenis, static output, deployed on Vercel.

## Run it locally

```powershell
npm install
npm run images     # downloads the photos listed in src/data/images.json
npm run dev        # http://localhost:4321
```

## Commands

| Command | What it does |
|---|---|
| `npm run build` | Static build into `dist/` (must finish with zero warnings) |
| `npm run preview` | Serves the build for checks |
| `npm test` | Playwright suite (builds and serves its own copy on port 4398) |
| `npm run images` | Downloads any missing photos |
| `node scripts/make-og.mjs` | Regenerates `public/og-image.jpg` |

## Where things live

| Path | What it is |
|------|------------|
| `src/data/site.ts` | All copy, pieces, FAQ, care tips, showroom details |
| `src/data/images.json` | Photo list with Unsplash IDs and alt text |
| `src/styles/global.css` | Design tokens (pearl, champagne, espresso, gold) |
| `src/components/` | One component per section |
| `src/lib/` | Wishlist storage, WhatsApp links, appointment validation |
| `src/scripts/motion.ts` | Smooth scroll and reveals (off under reduced motion) |
| `tests/smoke.spec.ts` | Playwright checks |
| `CLAUDE.md`, `docs/` | Project rules and specs |
| `reference/original-draft/` | The original draft, for reference only |

## Deploy on Vercel (client account)

1. In Vercel, choose **Add New → Project**, then **Import Git Repository**, and pick this repo.
2. Framework preset: **Astro** (auto-detected). Build command `npm run build`, output `dist`.
3. Under **Environment Variables**, set:

| Key | Example | Notes |
|---|---|---|
| `PUBLIC_SITE_URL` | `https://aurum-luxe-web-zeta.vercel.app` | The live URL or a custom domain. Used for the sitemap and canonical links. |
| `PUBLIC_WHATSAPP_NUMBER` | `919XXXXXXXXX` | Digits only, with country code. Replace the placeholder. |
| `PUBLIC_FORM_ENDPOINT` | Formspree or Web3Forms URL | Optional. If empty, appointment requests open in WhatsApp. |

4. Click **Deploy**.

Vercel's Hobby plan is for personal, non-commercial use. A client's commercial site should be on Pro. Private repos only auto-deploy commits from the owning Vercel account, so either make the repo public or invite the owner to the client's team.

## Before showing a client

Replace the placeholders in `src/data/site.ts` (address, phone, email, Instagram, pieces, prices note, testimonials) with verified information. Keep the "illustrative" and concept labels unless the content is real. Do not add hallmark, certification, buy-back or exchange claims unless the business can substantiate them.

Photos: Unsplash (free licence).

## Client handoff checklist

**Placeholders still in the site** (file and line, as of this commit)

- `src/data/site.ts:11`: agency name and URL `https://smanvit.com`. Confirm before a client sees it.
- `src/data/site.ts:16`: WhatsApp number is empty until `PUBLIC_WHATSAPP_NUMBER` is set. Until then, enquiry links go to the appointment form and the form shows "WhatsApp enquiries open at launch (illustrative)".
- `src/data/site.ts:20`: phone `+91 90000 00000`. Replace it, then restore `telephone` in the JSON-LD (`src/layouts/Base.astro`).
- `src/data/site.ts:21`: email `hello@aurumandco.example`. Replace it, then restore `email` in the JSON-LD.
- `src/data/site.ts:22`: showroom address is the area only ("full address shared on booking"). Replace it only with a real address the business agrees to publish.
- `src/data/site.ts:24`: map link is an area search, not a pin. Keep it unless the business gives an address.
- `src/data/site.ts:25`: Instagram is `#`. Replace it with the real profile.
- `src/data/site.ts` (pieces, testimonials, stats, care tips, FAQ): all illustrative. Keep the "illustrative" labels unless the content is verified.
- `astro.config.mjs:9`: fallback site URL is `https://aurum-luxe-web-zeta.vercel.app`. Set `PUBLIC_SITE_URL` in Vercel when a custom domain exists.
- Photos are Unsplash stock images, not the business's own.

**Environment variables** (Vercel → Project → Settings → Environment Variables)

| Variable | Status | Used in |
|---|---|---|
| `PUBLIC_SITE_URL` | Set to `https://aurum-luxe-web-zeta.vercel.app` for production. Change it to the custom domain when one exists. | `astro.config.mjs`, sitemap, canonical and OG tags |
| `PUBLIC_WHATSAPP_NUMBER` | Not set. Digits only, with country code. | `src/data/site.ts:16` |
| `PUBLIC_FORM_ENDPOINT` | Not set. Optional. If empty, appointment requests open WhatsApp once `PUBLIC_WHATSAPP_NUMBER` is set; until then nothing is sent. | `src/components/Appointment.astro:8` |

**Claims that must not be added without proof**

- Hallmarking: no statement that this brand's pieces are hallmarked. The FAQ explains what a BIS hallmark is in general terms only, and says the business confirms its own policy.
- Certification: no BIS, GIA or IGI certification, and no awards or press logos.
- Buy-back or exchange terms: the FAQ says these vary by piece and that the business publishes its policy.
- Live gold rates or prices. Every piece stays "Price on request".
