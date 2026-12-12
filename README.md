# Aurum & Co. — landing page

A fine-jewellery boutique landing page for Aurum & Co., a fictional Hyderabad jeweller (gold, diamonds, bridal). Concept brand built by **Smanv Info Tech** as portfolio work.
Astro 7 + Tailwind 4 + GSAP/Lenis, static output, deployed on Vercel.

## 1. Open and run (Windows, VS Code)

```powershell
cd "C:\Users\apurr\Desktop\Dr. Sam Projects\aurum-luxe-web"
code .
```

In the VS Code terminal:

```powershell
npm install        # first time only
npm run images     # downloads the photos into src/assets/images
npm run dev        # http://localhost:4321
```

Then open Claude Code and paste **Prompt 1** from `PROMPT.md`.

## 2. Project map

| Path | What it is |
|------|------------|
| `CLAUDE.md` | Rules and context Claude Code reads automatically |
| `PROMPT.md` | Kick-off prompt + optional phase prompts |
| `docs/section-spec.md` | Every section to build, in order, with behaviour |
| `docs/design-direction.md` | Palette, type, motion, and what we take from getsync.si |
| `docs/audit.md` | Problems in the original draft |
| `src/data/site.ts` | All page content |
| `src/data/images.json` | Photo list (from the original draft + added) |
| `src/styles/global.css` | Design tokens |
| `reference/original-draft/` | The ChatGPT version, for reference only |

## 3. Push to GitHub (your personal account)

```powershell
git init
git add .
git commit -m "Initial scaffold"
gh repo create aurum-luxe-web --public --source . --push
```

## 4. Deploy on the client's Vercel account

Vercel only auto-deploys commits from a **private** repo when the commit author belongs to the Vercel account/team; on the free Hobby plan that means only the account owner. So either:

- **A. Public repo + client's Vercel (simplest):** Vercel → *Add New → Project* → *Import Git Repository* → paste the public repo URL → Framework *Astro* (auto-detected) → Deploy.
- **B. Client's Vercel on Pro:** the client invites you to their team; then import the private repo.

Environment variables (optional): `PUBLIC_SITE_URL`, `PUBLIC_WHATSAPP_NUMBER` (digits only, with country code), `PUBLIC_FORM_ENDPOINT` (Formspree/Web3Forms; empty = enquiries go to WhatsApp).

Vercel's Hobby plan is for personal, non-commercial use; a client's commercial site should be on Pro.

## 5. Content honesty

Everything is illustrative: brand, products, weights, prices, stats and testimonials, contact details. Keep the labels that say so. Before using this for a real business, replace `src/data/site.ts` with verified data.

Jewellery note: only show hallmark or certification claims a real client can substantiate.

Photos: Unsplash (free licence).
