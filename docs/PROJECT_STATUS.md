# PROJECT STATUS – Kontiolahden Avantouimarit ry

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | Kontiolahden Avantouimarit ry (registered association, Kontiolahti) |
| Original website | https://kontiolahdenavantouimarit.blogspot.com/ (Blogger; research only, never linked) |
| Package | apollo |
| Languages | fi |
| Mode | demo |
| Repository | https://github.com/samijturunen01/kontiolahden-avantouimarit-demo |
| Live demo | https://samijturunen01.github.io/kontiolahden-avantouimarit-demo/ |
| Starter | Hades Design Technical Starter v2.6.0 (`package.json → hadesStarter`), initialised 2026-12-17 |

## Project-specific requirements and user instructions

- "Read Prompt.md and follow its instructions. Build the Apollo package." (17.12.2026). No module (Hermes/Zeus).

## Conversion strategy

Non-profit winter swimming club with a log sauna and fireplace room on lake Höytiäinen. Primary goal: a qualified inquiry (sauna rental request or membership application) through one form with topic preselection; secondary: first visit to a public shift (hours, live status, directions), email/SMS contact. Details: docs/CONVERSION_STRATEGY.md.

## Brand kit

The club has **no designed logo**. Its identity in the wild is the **hand-painted wooden sign** on the sauna wall: black brush-written monoline capitals on a pine board, the A drawn without a crossbar ("Λ"). The same sign is the club's Instagram profile picture. A raster trace (`npm run brand:trace`, kav-fb-093) gave a clean first line but the life ring's rope crosses the second line, so a **concept wordmark** was drawn that echoes the sign (monoline round-ended caps, Λ A). It needs the club's approval.

**Measured colours** (`npm run brand:colors`):

| Hex | Measured from | Token |
|---|---|---|
| #1B120C | sign ink, kav-fb-093 region 200,40,1050,400 | `--color-ink` (text, wordmark) |
| #885A38 | sign board, same region | `--color-pine`; derived `--color-pine-deep` #6E4529 for text (7.3:1 on paper) |
| #B2A173 | log wall, kav-fb-093 region 0,460,200,500 | `--color-honey` (decorative); neutrals tinted toward it: `--color-paper` #F4F1EA, `--color-paper-2` #EAE4D8, `--color-ink-soft` #5A4E44 |
| #0A1939 / #304364 | deep avanto water, kav-fb-028 region 900,900,900,250 | `--color-lake` (dark sections, footer, theme-color), `--color-lake-2` |
| #6A8FB6 | ice, kav-fb-028 region 100,600,700,300 | `--color-ice`; derived `--color-ice-deep` #3E5F86 (links, 5.8:1), `--color-ice-light` #9FB8D6 (on lake), `--color-ice-50` #E6EDF4 (surface) |
| #682E25 | sauna door frame / roof, kav-fb-026 region 20,200,150,700 | `--color-ember` (primary buttons on light, 10.5:1 with white) |
| #D39462 | sauna window glow at night, kav-fb-016 region 1450,620,170,150 | `--color-glow` (primary buttons on dark, accents); derived `--color-glow-light` #E8B583 (text on lake, 9.4:1) |

Light base: the sign is black on light wood.

**Fonts:** Barlow Condensed 600/700 (display) – echoes the sign's narrow, monoline, straight-sided capitals; Barlow 400/500/600 (body) – same family, readable, full Finnish support. Self-hosted via @fontsource, preloaded (latin 700 display, 400 body).

**Motif:** the crossbarless Λ of the sign = the gable of the log sauna. Used as: eyebrow marks, list bullets, the gable cut into every band's bottom edge, the section divider (`GableDivider`), the drawn gable in the hero, the favicon (Λ over a water line), the 404 background.

**Brand in the wild:** honey-yellow round-log sauna with a red-brown roof and door frames, white window frames, lake Höytiäinen with stone breakwaters, wooden piers with rope railings, birches and pines, avanto stairs; dramatic sunsets, moonlit nights, auroras (club's Facebook archive).

**Voice:** relaxed, warm, community "me/meillä/seuramme", addresses the reader with *sinä* ("Mikäli olet kiinnostunut…, ota yhteyttä meihin"). Recurring phrases kept: "Tervetuloa (nauttimaan)!", "Sauna lämmin …", "Tulethan saunaan vain terveenä!", "Seuramme toiminta on vilkasta ja uudet ihmiset ovat tervetulleita mukaan toimintaan.", "Vastaamme sähköpostiin mahdollisimman nopeasti."

## Creative direction

**Concept "Löyly & railo"** – the warm glow of the log sauna against the cold blue of the ice lead (railo/avanto). Warm (glow, ember, pine) vs. cold (lake, ice) on snow-paper neutrals.

**Hero composition decision**
- Material inventory: 143 club Facebook photos (many 2000–3051 px panoramas, sharp; night shots slightly soft but fine at display size) + 4 blog photos; strongest proof = the place itself across the seasons (sauna + lake) → variety.
- Candidates: (A) full-bleed hybrid: night sauna kav-fb-016 (3051×1373) + 3 thumbnails (avanto, summer swim, rental); (B) full-bleed avanto kav-fb-028 alone; (C) typography-led with photo strip below.
- **Chosen: A.** B shows the activity but not the sauna or the rental offer, and its calm white ice made light text hard; C loses the strongest emotional image. No enlargement needed (3051 px).
- Phone: the photo occupies the top 60 % (art-directed crop showing the moon and the lit windows), text continues on lake blue; thumbnails stay in the first screen (tested at 390×844 and 360×740).

**Signature moment "Sauna lämpiää"** (≤1.5 s, CSS, `html.intro` only): the blue night layer lifts off the photo, the window light blooms (screen-blend radial glow) and the Λ gable above the eyebrow draws itself. Text, CTAs and nav never move. `endIntro()` after 1.6 s; reduced motion → final state.

**Subpage bands** (`<Band>` wrapper of `PageBand`): lake scrim from the text side, glow eyebrow, static gable notch in the bottom edge. Photos: /saunavuorot kav-fb-024 (3051), /saunan-vuokraus kav-fb-051 (2048), /jasenyys kav-fb-012 (2000), /hinnasto kav-fb-019 (3051), /yhdistys kav-fb-034 (2048), each with a phone crop. No fallback bands needed. Utility pages (/yhteystiedot, /tietosuojaseloste, 404) use a compact plain heading.

**Other interactions:** path chooser tabs "Mikä tuo sinut rantaan?" (equal height, click/keyboard only, no hover preview – it is a situation selector), live open status (Finnish time, minute + visibility updates), season cards with the current season marked after hydration, dated announcement that hides itself after its date, gallery with native `<dialog>` viewer, click-to-load map, decorative image reveal on scroll (clip-path, images only).

## Information architecture

`/` Etusivu · `/saunavuorot` · `/saunan-vuokraus` · `/jasenyys` · `/hinnasto` · `/yhdistys` (history, board, full rules) · `/yhteystiedot` (form first, `#lomake`, `?aihe=vuokraus|jasenyys|muu`, `&vuokraaja=jasen|yksityinen|yhteiso`) · `/tietosuojaseloste` · 404.

Data: `src/data/schedule.ts` (hours, exceptions), `src/data/open-status.ts` (+ tests), `src/data/club.ts` (prices, contacts, board, rules, reviews, links), `src/data/faq.ts`, `src/content/business.json`. Form: `src/forms.ts` ↔ `apps-script/Site.js`.

## Current phase

Phase 13–14: built, tested, deployed (see Deployment status).

## Completed

- Research (blog, Facebook incl. 145-photo collection, Instagram check, Google Business Profile, PRH), brand kit, concept wordmark, favicon, share image.
- All pages, form, live status, gallery, map, reviews, rules migration.
- Docs: CONTENT_SOURCES, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST, CONVERSION_STRATEGY, CONVERSION_MEASUREMENT, REDESIGN_IMPROVEMENTS (.md + .pdf, visually inspected).
- `npm run validate` green; review shots inspected (desktop + phone, brand check, intro frames).

## Remaining / next recommended action

- Club to confirm the items in docs/CONTENT_SOURCES.md → "Conflicts and items for the club to confirm" and approve the concept wordmark.
- After 24.12.2026: remove the Christmas Eve exception (`EXCEPTIONS` in `src/data/schedule.ts`) and the two `<Announcement until="2026-12-24">` blocks (Home, Saunavuorot).
- Production (if purchased): domain, Apps Script + invisible Turnstile (`npm run turnstile -- create`), privacy retention decision, refresh Google reviews.

## Known issues

- Night hero photo is a phone shot: slightly soft at 100 %, acceptable at display size.
- The prerendered HTML shows the Christmas announcement; the browser hides it after 24.12.2026 (remove from data then).

## Asset permissions

All photos are the club's own (Facebook page photo set, old blog) – covered by the user's authorisation. No stock, no AI images, no third-party logos. Details: docs/ASSET_PROVENANCE.md.

## Testing status

- `npm run validate`: lint, typecheck, unit tests (incl. 13 open-status tests), build, check-dist (0 errors, 0 warnings), check:secrets, Playwright (starter + `tests/site/kontiolahti.spec.ts`: first screen at 1366×768/1280×720/390×844/360×740, hero gable inside the hero at 7 sizes, intro never hides H1, path chooser equal height + no hover change, live status, form first on contact page, preselection, demo form sends nothing, gallery dialog, no links to the old blog, no split words at 320–1366 px).
- No speed tests by policy.

## Deployment status

- 17.12.2026: repository created (public), Pages source GitHub Actions, `DEPLOY_ENABLED=true`. Deploy workflow green (build, check, check:secrets, verify:deploy, full e2e).
- Live verified: `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop --project=mobile` → all pass (136 run, 17 skipped by viewport). Direct subpage URLs return 200, unknown URLs 404.
