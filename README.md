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
| Framework | Astro (static output, zero JS on public pages) | 7.5.4 |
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
| `src/data/faq.json` | FAQ questions and answers |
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
- Every publish in admin = one git commit = full history and easy rollback.

## GitHub steps — the user does these himself

No account, password or recovery code is created or held by anyone else.

1. Create / log in to a GitHub account with an email you control long-term.
   Use a strong, unique password stored in a password manager.
2. Turn on two-factor authentication (authenticator app). Save the
   recovery codes offline.
3. Create a **private** repository, suggested name `parinightspa-website`.
   Leave it completely empty (no README, no .gitignore) so this local repo
   pushes cleanly.
4. In `public/admin/config.yml`, replace `OWNER/parinightspa-website`
   with your real `owner/repo`.
5. Push this local repo (run inside this folder):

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

## Deploy on Cloudflare Pages

1. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git.
   Authorize GitHub and select **only** this repository.
2. Build settings:
   - Framework preset: Astro (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22` (or newer)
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
   to `public/images/uploads/` and appears on `/gallery/` (and on the home
   page / hotel page automatically).
3. Keep each photo reasonably small (aim under ~300 KB) so the site stays
   fast on mobile data.

## Offers

The Offers collection exists in admin, but no offer is published. Add only
genuine offers with a real price, start/end dates and terms. There is no
"MRP / strike-through discount" field by design. Expired offers hide
automatically; with no active offer, no offers section appears.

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
  robots.txt        Disallows /admin/, points to sitemap
src/
  config/site.ts    LOCKED name/address/phone/logo (not CMS-editable)
  data/             CMS-editable content (JSON) + content.ts loader
  components/       PriceMenu, HotelBlock
  layouts/          BaseLayout (header, footer, mobile bar, schema)
  pages/            /, /spa/, /hotel/, /gallery/, /contact/, /faq/,
                    /privacy-policy/, /terms/, /404
  styles/global.css Editorial design system
```
