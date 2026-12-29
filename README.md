# Pari Night Spa and Hotel — Website

Static website for **Pari Night Spa and Hotel**, Mansarovar, Jaipur
(https://parinightspa.online). Spa price menu + hotel rooms, booking by
tap-to-call and WhatsApp click-to-chat. No booking engine, no payment
gateway, no database.

**Status:** local codebase only. Nothing is deployed, no GitHub account has
been created, no DNS has been changed. Those steps are listed below and are
done by the account owner himself.

## Stack

| Part | Choice | Version |
|---|---|---|
| Framework | Astro (static output; only JS is the small hero-animation script on the home page) | 7.5.4 |
| Sitemap | @astrojs/sitemap | 3.7.8 |
| Admin / CMS | Decap CMS at `/admin` (git-based, no database) | 3.20.0 (pinned in `public/admin/index.html`) |
| Fonts | Cormorant Garamond (headlines) + Inter (body), self-hosted via Fontsource | 6.0.1 |
| Hosting (planned) | Cloudflare Pages | — |
| Repo (planned) | Private GitHub repo | — |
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

**Logo:** `public/images/pari-night-spa-logo-final.jpg` is the exact final
logo file, copied byte-identical (sha256
`d640be3e420ef2f28f09b4a326cfc2e732688d3f1ffc915dc24ab5a0ae4aae59`).
Do not recolour, redraw or crop it.

## Design — rich black + gold, mobile-first

The design identity comes from the exact logo: deep black ground
(`#050505`), charcoal sections (`#12100d`), gold serif typography
(Cormorant Garamond headlines, gold `#e9c46a`), cream body text
(`#f3ead8`), hairline gold rules, generous spacing. No pill badges, no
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

**Hero logo animation:** the home-page hero shows the logo animation
loop in a black panel. Headline, starting prices and Call/WhatsApp
buttons are visible and tappable from the first second — the animation
never blocks them and there is no splash screen.

- Files: `public/videos/pari-night-spa-hero-loop-1600.mp4` (original
  1600×900, 5s, 521 KB, desktop) and
  `public/videos/pari-night-spa-hero-loop-960.mp4` (960×540, 5s,
  200 KB, phones). Paths are locked in `src/config/site.ts`.
- Behaviour (small inline script in `src/pages/index.astro`): muted,
  loop, playsinline. Two separate things use the exact logo file:
  (1) a static `<img>` fallback that is visible from the first second
  and shown whole and uncropped (`object-fit: contain`), and (2) the
  `<video>` element's own poster, written literally in the markup as
  `poster="/images/pari-night-spa-logo-final.jpg"` — the same exact
  file. The video itself is also `object-fit: contain` on a black
  background (mobile and desktop), so the whole 16:9 animation shows
  with black bars instead of any side crop. The video file is not
  downloaded until the hero is in view (`preload="none"`, no `src` in
  the markup; the script sets `src` on the first
  IntersectionObserver hit, with a 1-second timeout fallback if
  IntersectionObserver is unsupported); the script sets
  `v.muted = true` before every `play()`; the video fades in only
  after `play()` succeeds; it pauses when scrolled off-screen or the
  tab is hidden; visitors with `prefers-reduced-motion`, Save-Data or
  a 2G connection keep the static exact logo and download no video at
  all.
- Do not replace the animation with a recoloured/redrawn logo, and do
  not make the hero wait for the video.

## Admin login reality (read before promising anything)

- Decap CMS editors log in with a **GitHub account** that has write access
  to the website repository. There is no safe "email + password only" admin
  for a new Decap setup (Netlify Identity / Git Gateway is deprecated for
  new setups).
- Because the site is hosted on Cloudflare Pages (not Netlify), GitHub
  login needs a small **OAuth proxy**: a Cloudflare Worker that holds the
  GitHub OAuth app secret (for example the open-source `decap-proxy`
  Worker). Steps when deploying:
  1. In GitHub: Settings → Developer settings → OAuth Apps → New OAuth App.
     Homepage URL `https://parinightspa.online`, authorization callback
     URL = the Worker's callback URL (per the proxy's instructions).
  2. Deploy the Worker on Cloudflare with the OAuth Client ID and Client
     Secret stored as Worker secrets — never in this repo.
  3. In `public/admin/config.yml`, uncomment `base_url` and
     `auth_endpoint` and set them to the Worker URL.
- Until the repo name is set in `config.yml` **and** the OAuth proxy is
  deployed, `/admin` loads but login will not complete. That is expected.
- Practical model: the manager edits content; the owner sends changes on
  WhatsApp. Owner self-editing only after he has his own GitHub account
  with 2FA and has passed a phone-edit test.
- **Editorial workflow decision (Phase 1): manager-only editing**, so
  Decap `publish_mode` stays simple (Publish = live after rebuild). If
  the owner later edits directly, first protect the `main` branch on
  GitHub, then set `publish_mode: editorial_workflow` in
  `public/admin/config.yml` so edits go draft → review → publish.
- **Add/delete lock:** the services and rooms lists use Decap
  `allow_add: false` / `allow_remove: false`, and service duration is a
  hidden field fixed at 60 minutes. Decap alone cannot fully lock a list
  (repo write access = JSON access), so `scripts/validate-content.mjs`
  runs before every build and in CI: it fails the build unless there are
  exactly 7 services (60 minutes each) and 1 room type, gallery consent
  is ticked, and no wrong phone / small-p name / forbidden term appears.
  A failed build never replaces the live site.
- **Decap CDN note:** `/admin` loads Decap from the unpkg CDN (pinned
  version). If unpkg is down, only `/admin` is affected. To remove the
  dependency, download the pinned `decap-cms.js` into `public/admin/`
  and point the script tag at it.
- Every publish in admin = one git commit = full history and easy rollback.

## GitHub steps — the user does these himself

No account, password or recovery code is created or held by anyone else.

**2-minute version** (details below): 1) Log in to GitHub, turn on
2FA. 2) Create a **private**, completely empty repo named
`parinightspa-website`. 3) Tell the manager your GitHub username so
`public/admin/config.yml` and the push commands can use the real
`owner/repo`. That is all — no password is ever shared.

1. Create / log in to a GitHub account with an email you control long-term.
   Use a strong, unique password stored in a password manager.
2. Turn on two-factor authentication (authenticator app). Save the
   recovery codes offline.
3. Create a **private** repository, suggested name `parinightspa-website`.
   Leave it completely empty (no README, no .gitignore) so this local repo
   pushes cleanly.
4. In `public/admin/config.yml`, replace `OWNER/parinightspa-website`
   with your real `owner/repo` (your GitHub username, a slash, then
   the repo name).
5. Push this local repo (run inside this folder). **First replace
   `OWNER` in the push URL below with your real GitHub username** —
   the same owner you put in `config.yml` in step 4. `OWNER` is only
   a placeholder: do not run the command with the literal word
   `OWNER` in it, the push will fail. For example, if your GitHub
   username is `yourname`, the first line becomes
   `git remote add origin https://github.com/yourname/parinightspa-website.git`.

   ```bash
   git remote add origin https://github.com/OWNER/parinightspa-website.git
   git branch -M main
   git push -u origin main
   ```

6. Invite collaborators only by exact username, confirmed together.
   Keep access to the minimum number of people.
7. Record in a handover note: repo URL, hosting account, domain registrar,
   account owners, renewal dates. No passwords in the note.

> Local commit identity note: the first local commit was made with the
> placeholder identity `Pari Night Spa Website <website@parinightspa.online>`
> set in this repo's **local** git config only. Change it to your own
> identity if you wish:
> `git config user.name "Your Name"` and `git config user.email "you@example.com"`.

## Preview deploy — check the site before the domain (optional)

The domain comes later; canonical URLs already point to
`https://parinightspa.online` and stay that way. To see the site on a
real phone before DNS work, use a preview deploy — for checking only,
never share the preview URL as the official website:

- **Netlify (easiest preview):** run `npm run build`, then drag the
  `dist` folder onto Netlify Drop, or connect the GitHub repo with
  build command `npm run build` and publish directory `dist`. You get
  a `*.netlify.app` URL in about a minute.
- **Cloudflare Pages preview:** the `*.pages.dev` URL from the deploy
  steps below serves the same purpose.
- **GitHub Pages:** possible, but a project site lives under a
  `/repo-name/` sub-path, which breaks this site's absolute asset
  paths unless Astro `base` is reconfigured. Prefer Netlify/Cloudflare
  preview; do not reconfigure `base` just for a preview.
- On any preview, `/admin` login will not complete until the repo name
  and OAuth proxy are set up (see "Admin login reality"). Prices,
  Call/WhatsApp/Directions links and the hero animation can all be
  checked on preview.

## Deploy on Cloudflare Pages

1. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git.
   Authorize GitHub and select **only** this repository.
2. Build settings:
   - Framework preset: Astro (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22` (Astro 7 needs Node
     22.12+; Cloudflare resolves `22` to the latest 22.x, which satisfies
     this. If a build ever complains about the Node version, set an exact
     version instead, e.g. `22.12.0` or newer.)
3. Deploy and test fully on the `*.pages.dev` URL first: every page,
   prices, Call / WhatsApp / Directions links, `/admin` login, mobile
   (390px) and laptop widths.
4. Only after that, add the custom domains (below).

## Hostinger DNS steps (summary — do carefully, in order)

The domain stays registered at Hostinger. Cloudflare Pages needs the apex
domain (`parinightspa.online`) on Cloudflare nameservers.

1. Confirm who owns the Hostinger account and the domain expiry date.
2. Export / screenshot **every** existing DNS record first — especially
   email records (MX, SPF, DKIM, DMARC). Changing nameservers without
   copying email records will break email.
3. Add the domain to Cloudflare (free plan), recreate every existing DNS
   record there exactly, then add the Pages custom domains:
   `parinightspa.online` (primary) and `www.parinightspa.online`
   (redirect www → apex).
4. Lower TTL a day before switching if possible; switch nameservers at
   Hostinger during a low-traffic time; watch propagation.
5. Force HTTPS in Cloudflare; the SSL certificate is issued automatically.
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

Gallery is intentionally empty — no stock or AI images are used as if they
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
4. Until the first consented photo exists, **Gallery is hidden from the
   header/footer navigation, excluded from the sitemap, and served
   `noindex` with no canonical URL and no structured data** (the
   `/gallery/` page itself still exists for anyone who opens it
   directly). Adding a consented photo and rebuilding re-enables the
   nav link and sitemap entry and makes the page indexable again
   (canonical + structured data return) automatically — no code
   change needed.
5. Keep each photo reasonably small (aim under ~300 KB, landscape) so the
   site stays fast on mobile data.

## Offers

The Offers collection exists in admin, but no offer is published. Add only
genuine offers with a real price, start/end dates and terms. There is no
"MRP / strike-through discount" field by design. With no active offer, no
offers section appears.

**Expiry needs a rebuild.** This is a static site: an offer hides after
its end date only when the site rebuilds. Publishing in `/admin` triggers
a rebuild, but time passing does not. Before publishing the first offer,
set up ONE of these scheduled rebuilds (owner/manager step, after deploy):

1. **Cloudflare Pages deploy hook + cron:** Pages project → Settings →
   Builds & deployments → Deploy hooks → create a hook for `main`. Then
   call that hook URL daily from any scheduler (for example a free
   cron-job.org job, or a GitHub Actions scheduled workflow that POSTs to
   the hook URL stored as a repo secret). Daily is enough for date-level
   expiry.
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

`.github/workflows/ci.yml` runs on every push/PR once the repo is on
GitHub: `npm ci`, content validation, production build, grep checks
(small-p brand name, forbidden terms, wrong phone) and the logo hash
check. The same validation runs locally before every `npm run build`.

## Rollback

- Content mistake: in GitHub, revert the bad commit (or ask the manager).
  Cloudflare Pages rebuilds automatically; the last good version stays
  live until the new build succeeds.
- Bad deploy: Cloudflare Pages → Deployments → roll back to the previous
  deployment.
- A failed build never replaces the live site.

## Project structure

```text
public/
  admin/            Decap CMS (index.html + config.yml)
  images/           Exact logo + uploads/ for gallery photos
  videos/           Hero logo animation (1600px desktop + 960px phone)
  robots.txt        Disallows /admin/, points to sitemap
src/
  config/site.ts    LOCKED name/address/phone/logo (not CMS-editable)
  data/             CMS-editable content (JSON) + content.ts loader
  components/       PriceMenu, HotelBlock
  layouts/          BaseLayout (header, footer, mobile bar, schema)
  pages/            /, /spa/, /hotel/, /gallery/, /contact/, /faq/,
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

## Admin login (Sveltia CMS, GitHub token)

The admin at `/admin` uses Sveltia CMS, which reads the same
`public/admin/config.yml` and supports GitHub sign-in with a
personal access token — no OAuth proxy server needed.

Owner steps (once, 3 minutes, token never goes in chat):
1. GitHub → Settings → Developer settings → Personal access
   tokens → Fine-grained tokens → Generate new token. Repository
   access: only `somilsharma2000/pari-night-spa`. Permissions:
   Contents = Read and write.
2. Open the website `/admin` page and choose "Sign in with token".
3. Paste the token there (only there). Edit prices/photos/FAQ and
   Save — each save commits to GitHub and the site redeploys.

Login is NOT VERIFIED until the owner completes step 2-3 once.
