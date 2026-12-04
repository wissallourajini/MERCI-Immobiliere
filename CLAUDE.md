# MERCI immobilier — ORION website (Workflow B demo)

Playbook: `ORION-Luxury-Real-Estate-Website-Playbook.md` (v5.3). Demo for a prospect; never imply the agency commissioned or approved it. Stays `noindex`.

## Verified agency facts (public Facebook page, read 2026-12-02)

Source for all rows: https://www.facebook.com/p/MERCI-immobilier-100077053279487/ (page intro, no login).

| Fact | Value |
| --- | --- |
| Name | MERCI immobilier (about 1.8K followers) |
| Tagline | Agence immobilière. Vente, achat et location de tout bien immobilier |
| Location | Sahloul, Sousse, Tunisia (no street address published) |
| Phone / WhatsApp | +216 25 706 557 |
| Email | merci.immo@gmail.com |
| Latest post | 2026-11-26: location annuelle, étage de villa S+3 meublé, 5 of its 16 photos downloaded |

## Open questions / conflicts

- **Two logos.** Profile photo: white city icon on teal `#26796f`. Another page image (`public/assets/brand/logo-gold.jpg`): black with a brass roofline mark, brass `#dbb672`. Palette uses the teal as brand and the brass as accent. Ask which mark is current.
- Website: none found (web search and the page itself). Confirm with the owner.
- Only one listing is public without login. Need more listings, full-resolution photos, price, surface and exact location of the villa floor.
- Address, opening hours, legal details, team and history: unknown, not shown on the site.
- The map pin is the approximate centre of Sahloul, not an office address.

## Data sanity fixes

- Listing price not stated in the post: displayed as "Prix sur demande".
- City recorded as "Sousse" only (the post text is cut off before any quarter). Lat/lng are approximate.
- Property type "villa" is labelled "Étage de villa".

## Inspiration, competitors, ORION distance

No inspiration or competitor sites supplied. Portfolio register (§15): only Sweet Home was filled in.

| Register site | What differs |
| --- | --- |
| Sweet Home (Tunis) | Type: condensed display vs grotesk + script. Grounds: dark teal and paper chapters vs light paper + blush. Shape: crisp corners and hairline frames vs gable-topped photos. Listings: index table vs card grid. Nav: centred wordmark + curtain drawer. Hero: huge wordmark + room rail vs sentence search. Focal moment, structure, motion and signature features all differ. |
| Vinci, Bestimmo, IFC, Darcom | Cells are "to fill": not compared. Check them before the next build. |

## Design DNA (§7.0) — approved by the user on 2026-12-02

- **Concept:** the town where every deal ends in a "merci": the logo skyline is drawn line by line, then the word is written across the film.
- **Type:** Antonio (condensed display) + Figtree (humanist sans).
- **Grounds:** dark teal and warm paper chapters, brass accent.
- **Hero:** full-screen film, huge two-line wordmark low-left, rail of the film's rooms.
- **Focal moment:** skyline intro; pinned skyline whose windows light up chapter by chapter.
- **Homepage:** statement, skyline chapters (four ways to say merci), index of listings, map, closing.
- **Listings:** index table, photo follows the row on hover.
- **Shape:** crisp corners, hairline frames.
- **Motion:** mask-up reveals (clip-path), expo-out, 0.9–1.1 s, route curtain.
- **Navigation:** centred wordmark, left Menu button, full-screen curtain drawer.
- **Signature features:** skyline scrubber, "Merci" shortlist sent as one WhatsApp message, pointer-lit windows.

## Brand and design decisions

Tokens named by role in `src/app/globals.css`: `brand #26796f`, `brand-strong #1b5a53`, `brand-deep #0d2e2a`, `brass #dbb672`, `paper #f6f3ec`, `ink #0b2623`. Wordmark is set in the display face (no logo file reuse).

## Data

`src/data/properties.json` (CRM-shaped, §7.7) read only through `src/lib/properties.ts`. Photos: `source-assets` (downloads) → `npm run assets` → `public/assets/props` (WebP, never upscaled). Hero film: `npm run film` (needs ffmpeg; set `FFMPEG` to the binary if it is not on PATH). The hero film is built from seven photos supplied by the user on 2026-12-02 (`source-assets/hero/shot-1..7.jpg`, in play order: sea pool, beach balcony, blue courtyard pool, orange terrace, sea balcony, pergola garden, palm pool; 1125–2000 px square). Natural colour, slow push-ins, 1600x900 and 640x1138 cuts. They are mood imagery of the Sousse coast only, never presented as a specific listing; confirm with the agency that they may be used. The five Facebook listing photos stay on the listing pages. Add or reorder shots by editing the `shot-N.jpg` files and running `npm run film`.

## Stack and commands

Next.js 16 static export, React 19, Tailwind 4, GSAP + ScrollTrigger + Lenis, Motion (installed, not yet used), Leaflet, Zod, sharp, Playwright.

- `npm run dev` — http://localhost:3011
- `npm run build` — static export to `out/`
- `npm run qa` — Playwright checks at 1440 and 390 (needs the dev server)
- Skills installed globally in `~/.claude/skills`: frontend-design, impeccable, ui-ux-pro-max, gsap-core/scrolltrigger/react/performance/timeline, emil-design-eng, animation-vocabulary, fixing-motion-performance, web-design-guidelines.

## Rules

- No commit, push, deploy or message to the agency without explicit user authorization.
- Contact forms only prepare a WhatsApp message; never claim delivery.
- Never invent listings, prices, team, testimonials or history.
- ORION signature stays in the footer.
