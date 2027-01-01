# Pari Hotel and Spa — Website

Static website for **Pari Hotel and Spa**, Mansarovar, Jaipur
(https://parinightspa.online). Spa price menu + hotel rooms, booking by
tap-to-call and WhatsApp click-to-chat. No booking engine, no payment
gateway, no database.

**Status:** live preview on GitHub Pages
(https://somilsharma2000.github.io/pari-night-spa/, repo
`somilsharma2000/pari-night-spa`, push to `main` auto-deploys).
Real domain `parinightspa.online` is not live yet (Hostinger access
pending). Google Safe Browsing shows a red warning on the github.io
host; incorrect-warning reports were submitted 31 Dec 2026, Google
review pending. Do not share the preview link with customers until
the warning clears or the domain is live.

## Stack

| Part | Choice | Version |
|---|---|---|
| Framework | Astro (static output; small inline scripts only) | 7.5.4 |
| Sitemap | @astrojs/sitemap | 3.7.8 |
| Admin / CMS | Sveltia CMS at `/admin` (git-based, Decap-format config, no database) | 5.27.1 (pinned in `public/admin/index.html`) |
| Fonts | Cormorant Garamond (headlines) + Inter (body), self-hosted via Fontsource | 6.0.1 |
| Hosting | GitHub Pages preview now; real domain later (Hostinger DNS) |
| Repo | `somilsharma2000/pari-night-spa` (public, for Pages) |
| Domain | parinightspa.online (registered at Hostinger) | — |

## Run locally

Requires Node.js 22.12 or newer.

```bash
npm install     # install dependencies
npm run dev     # local dev server, usually http://localhost:4321
npm run build   # production build into dist/
npm run preview # preview the production build locally
```

## How content works

Pages render **from data files**, so admin edits change the live site:

| File | Controls |
|---|---|
| `src/data/services.json` | Spa services, prices, descriptions, order, on/off |
| `src/data/rooms.json` | Room price, tax note, check-in/out, amenities, rules |
| `src/data/gallery.json` | Gallery photos (empty until real photos are added) |
| `src/data/faq.json` | EXTRA FAQ questions only — the core FAQs (prices, phone, address, check-in, ID, parking, payment, booking) are generated in `src/data/content.ts` from the data above, so they can never go stale |
| `src/data/offers.json` | Offers (empty; only genuine, dated offers render, expired ones auto-hide) |
| `src/data/settings.json` | Announcement bar on/off + text, home-page note |

**Locked in code, not editable in admin** (`src/config/site.ts`): business
name, address, phone/WhatsApp number, logo path, schema identity. This is
deliberate — an admin edit can never break name/address/phone consistency
between the website, Google Business Profile and structured data. If any of
these ever change, change the code and the Google profile on the same day.

**Logo:** `public/images/pari-hotel-and-spa-logo.jpg` is the exact final
logo file, copied byte-identical (sha256
`7f706a47b9d6429773ea6eaabaf97cf0a3c63448f7323c066f0232c73d8562fc`).
Do not recolour, redraw or crop it.

## Design — rich black + gold, mobile-first

The design identity comes from the exact logo: deep black ground
(`#050505`), charcoal sections (`#14110d`), gold serif typography
(Cormorant Garamond headlines, gold `#e9c46a`), cream body text
(`#f3ead8`), hairline gold rules, generous spacing. Trust chips are the only pills; no
generic cards, no gradient spam, no emoji icons, no fluff copy.
`src/styles/global.css` is written mobile-first: base styles are the
390px phone design, `min-width` queries widen it for laptop. Sticky
mobile bar = Call (gold) | WhatsApp (green) | Directions, with
safe-area padding for iPhone.

Contrast (computed, all body/small text ≥ 4.5:1): gold text on black
12.2:1, cream on black 17.1:1, muted taupe on black 9.9:1, black text
on the gold button 10.2:1, white on WhatsApp green 6.5:1, light-green
WhatsApp link text on black 9.6:1. If colours ever change, recompute
before shipping — gold on black must stay light enough.

**Hero logo:** static exact logo, no animation (owner rejected the
grow/shrink logo animation). Headline, KPI prices and Call/WhatsApp
buttons are visible and tappable from the first second.

## Admin login (Sveltia, token sign-in — owner test pending)

`/admin` uses Sveltia CMS (pinned 5.27.1) reading
`public/admin/config.yml`, repo `somilsharma2000/pari-night-spa`.
Login is **GitHub fine-grained token sign-in** inside Sveltia — no
OAuth proxy, no Netlify Identity. `auth_methods: [token]` in
config.yml removes the non-working "Sign In with GitHub" button, so
the login screen has ONE button. Owner-facing easy Hindi steps live
at `/admin-guide/` (`public/admin-guide/index.html`, noindex) with a
prefilled token-creation link; the admin page links to it. Login
itself is NOT removed on purpose: without it anyone could change
prices/photos. Login has NOT been verified yet; the owner test below
is the gate. Never paste the token in chat, WhatsApp or email.

**Exact owner test steps (5 minutes, laptop):**

1. Open https://github.com/settings/personal-access-tokens/new
   (signed in as the repo owner account).
2. Token name: `Pari website admin`. Expiration: 90 days.
3. Repository access: **Only select repositories** ->
   `somilsharma2000/pari-night-spa`.
4. Permissions -> Repository permissions -> **Contents: Read and
   write**. Nothing else.
5. Generate token, copy it once (GitHub shows it only once).
6. Open https://somilsharma2000.github.io/pari-night-spa/admin/
   and choose **Sign in with token**; paste the token there only.
7. Write test (proves write access): edit the announcement text
   and publish; wait for the GitHub Pages deploy
   (Actions tab, ~1-2 minutes), reload the live site and confirm
   the change. Then revert it the same way.
8. Report only pass/fail. If it fails, note the exact error text
   (never the token).

- **Add/delete lock:** services/rooms lists use `allow_add: false` /
  `allow_remove: false`, duration hidden at 60 minutes.
  `scripts/validate-content.mjs` runs before every build: exactly 7
  services (60 minutes each), 1 room type, gallery consent ticked,
  no wrong phone / small-p name / forbidden term. A failed build
  never replaces the live site.
- **CDN note:** `/admin` loads pinned Sveltia from unpkg. If unpkg
  is down, only `/admin` is affected. Update the pin deliberately
  and re-test login after updating.
- Every publish in admin = one git commit = full history, easy
  rollback.


## Preview vs real domain (SEO origin strategy)

Canonical, og:url, og:image, schema URLs, sitemap and robots.txt all
follow the deployed origin from two env vars — never hardcoded:

| Deploy | SITE_URL | BASE_PATH |
|---|---|---|
| GitHub Pages preview (CI sets these) | `https://somilsharma2000.github.io` | `/pari-night-spa` |
| Real domain | `https://parinightspa.online` | `/` |

So preview canonicals honestly point at the preview that serves the
page; switching to the domain is an env change only. Gallery policy:
with zero real consented photos, `/gallery/` is `noindex` and out of
the sitemap (illustrative images only); the first consented photo
added in `/admin` makes it indexable automatically.

## Deploy

- Preview: push to `main` -> GitHub Actions builds with
  `SITE_URL=https://somilsharma2000.github.io` and
  `BASE_PATH=/pari-night-spa`, deploys to GitHub Pages.
- Real domain: build with `SITE_URL=https://parinightspa.online`
  and `BASE_PATH=/`, deploy `dist/` to the chosen host, test every
  page, price, Call/WhatsApp/Directions link, `/admin` login, mobile
  and laptop before pointing DNS.

## Hostinger DNS steps (summary — do carefully, in order)

The domain stays registered at Hostinger. Only change DNS after the
new site is tested on the host and the owner approves.

1. Confirm who owns the Hostinger account and the domain expiry date.
2. Export / screenshot **every** existing DNS record first — especially
   email records (MX, SPF, DKIM, DMARC). Changing nameservers without
   copying email records will break email.
3. Point `parinightspa.online` (primary) and `www` (redirect to apex)
   at the chosen host, recreating every existing DNS record exactly.
4. Lower TTL a day before switching if possible; switch nameservers at
   Hostinger during a low-traffic time; watch propagation.
5. Force HTTPS; confirm the SSL certificate is issued and valid.
6. After live: Google Search Console + submit
   `https://parinightspa.online/sitemap-index.xml`, set the Google
   Business Profile website URL, validate structured data (Rich Results
   Test), test Call/WhatsApp/Directions on a real phone.
7. Set renewal reminders for the domain — an expired domain takes the
   whole site down.

If moving nameservers is refused, fallbacks are Netlify (check current
free-tier limits first) or a GitHub Actions deploy to Hostinger. Do not
change nameservers blindly and never share the Hostinger password in chat.

## Adding real photos

Gallery shows clearly captioned AI illustrative images only — never as if they
were the real property.

1. Take real photos: exterior, reception, spa room, hotel room, bathroom,
   parking. Landscape, well-lit, no guests' faces without consent.
2. In `/admin` → Gallery → add photo, write factual alt text, pick a
   category, tick the consent confirmation, publish. The photo is committed
   to `public/images/uploads/`. Consent is enforced in code: a photo
   without the consent tick never renders and fails the build check.
3. Where photos appear, by category: `/gallery/` shows all photos; the
   home page shows the first 6 (any category); the hotel page shows only
   photos in the **Rooms** category. Spa/Reception/Exterior photos do not
   appear on the hotel page.
4. Until the first consented photo exists, `/gallery/` stays
   reachable but `noindex` and out of the sitemap. The first
   consented photo makes it indexable automatically — no code change.

## Offers

The Offers collection exists in admin, but no offer is published. Add only
genuine offers with a real price, start/end dates and terms. There is no
"MRP / strike-through discount" field by design. With no active offer, no
offers section appears.

**Expiry needs a rebuild.** This is a static site: an offer hides after
its end date only when the site rebuilds. Publishing in `/admin` triggers
a rebuild, but time passing does not. Before publishing the first offer,
set up ONE of these scheduled rebuilds (owner/manager step, after deploy):

1. **Scheduled rebuild:** add a daily GitHub Actions schedule that
   rebuilds and redeploys. Daily is enough for date-level expiry.
2. Or simply switch the offer off in `/admin` on its end date (publishing
   rebuilds the site).

Until a scheduled rebuild is confirmed running, do not rely on automatic
expiry — use option 2.

## Privacy / Terms — owner approval needed

The privacy policy and terms pages contain only verified facts plus
"confirm when booking" wording. **The owner must read and approve the
exact wording before launch**, and supply the real policy on: ID record
keeping, cancellation/refund, advance payment (if any), and house rules.
Do not publish invented policy promises. Analytics (GA4 etc.) is not
installed; if it is added later, the privacy page must be updated the
same day.

## CI

`.github/workflows/ci.yml` runs on every push/PR: `npm ci`, content validation, production build, grep checks
(small-p brand name, forbidden terms, wrong phone) and the logo hash
check. The same validation runs locally before every `npm run build`.

## Rollback

- Content mistake: revert the bad commit on GitHub and push; the
  deploy workflow rebuilds. The last good version stays live until
  the new build succeeds.
- A failed build never replaces the live site.

## Project structure

```text
public/
  admin/            Sveltia CMS (index.html + config.yml)
  images/           Exact logo + uploads/ for gallery photos
  images/ai/        AI illustrative images + 480/800/1200w variants
src/
  config/site.ts    LOCKED name/address/phone/logo (not CMS-editable)
  data/             CMS-editable content (JSON) + content.ts loader
  components/       PriceMenu, HotelBlock, IllustrativeFigure, DirectionsPanel, ReviewSection
  layouts/          BaseLayout (header, footer, mobile bar, schema)
  pages/            /, /spa/, /hotel/, /gallery/, /contact/, /faq/, robots.txt.ts,
                    /privacy-policy/, /terms/, /404
  styles/global.css Black + gold design system, mobile-first
```

## Tracking (GA4 / GTM readiness)

No analytics ID is hard-coded or invented in this repo. Every
call, WhatsApp and directions link automatically gets a
`data-event` attribute (`call_click`, `whatsapp_click`,
`directions_click`) and pushes `{event, link_url, page_path}` to
`window.dataLayer` when clicked (see the inline script at the end
of `src/layouts/BaseLayout.astro`).

To go live with tracking, add the client's real Google Tag Manager
container (or GA4 gtag) snippet in the `<head>` of
`src/layouts/BaseLayout.astro`, then create triggers in GTM for the
three event names above. Nothing else in the code needs to change.

## Illustrative images

`public/images/ai/*.webp` are AI-generated illustrative images,
approved by the owner for mood/layout only. They are NOT
photographs of the property and every use carries the caption
"Illustrative image only — not a photograph of our actual
property." Replace them with real consented photos via /admin
gallery uploads as those become available.

