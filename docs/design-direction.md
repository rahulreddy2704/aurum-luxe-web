# Design direction — Aurum & Co.

**Mood:** quiet luxury, editorial, unhurried. A maison lookbook, not a catalogue.

## Tokens (see src/styles/global.css)
| Token | Hex | Use |
|---|---|---|
| pearl | #faf8f4 | page background |
| champagne | #efe7da | bands, cards |
| blush | #ead9cf | subtle accents, wishlist |
| espresso | #2b2620 | text, dark sections |
| gold | #c9a96e | rules, icons, text on dark only |
| gold-dark | #7a6136 | gold text on light (AA) |
| muted | #6d655b | secondary text |

Type: **Cormorant Garamond** (display, italics for emphasis) + **Jost** (UI, small caps-like tracking for eyebrows). Scale 14/16/20/28/44/72/112.

## What we take from getsync.si
| getsync pattern | Aurum version |
|---|---|
| Floating glass pill nav | Pearl glass pill with wishlist count |
| Numbered eyebrows `001 • …` | Same, in Jost with gold dot |
| Word-by-word statement reveal | Philosophy statement in Cormorant |
| Big rounded cards, soft shadows | Product cards and care-tip cards |
| Logo marquee | Trust-point marquee |
| Numbered process | Craft steps in a pinned scroll section |
| Accordion FAQ, repeated CTA | Same, ending in the appointment form |

Not taken: monochrome palette, 3D object, copy, assets.

## Motion
Long, soft easing (700–1100ms, ease-out-expo). Gentle parallax on large imagery. Image hover: 1.04 scale over 1.2s. Nothing bounces.
