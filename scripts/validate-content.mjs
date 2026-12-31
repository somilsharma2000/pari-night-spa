/**
 * Build guard — runs before every build (prebuild) and in CI.
 *
 * Decap CMS cannot fully lock content (anyone with repo write access can
 * edit JSON), so this script fails the build on unsafe content. A failed
 * build never replaces the live site, so a bad admin publish is stopped
 * here instead of reaching customers.
 *
 * Locks enforced:
 *  - exactly 7 spa services, each 60 minutes, positive whole-rupee price
 *  - exactly 1 room type, positive price, tax note present
 *  - gallery photos only with consentConfirmed === true + alt text
 *  - offers: real dates, end >= start, terms present
 *  - no forbidden terms, no small-p brand name, no phone number other
 *    than the locked +91 7976942815 anywhere in src/ or public/admin
 *  - logo file byte-identical to the final logo (sha256)
 *
 * To legitimately add/remove a service or room type, change the data,
 * the Decap config and the counts below in the same commit.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);
const readJson = (rel) => JSON.parse(readFileSync(join(root, rel), 'utf8'));

// --- Services: fixed list of 7, all 1 hour ---
const { services = [] } = readJson('src/data/services.json');
if (services.length !== 7) {
  fail(`services.json must contain exactly 7 services (found ${services.length}). Add/remove needs a developer change.`);
}
const names = new Set();
for (const s of services) {
  if (!s.name?.trim()) fail('A service has an empty name.');
  if (names.has(s.name)) fail(`Duplicate service name: ${s.name}`);
  names.add(s.name);
  if (!Number.isInteger(s.price) || s.price <= 0) fail(`${s.name}: price must be a positive whole number.`);
  if (s.durationMinutes !== 60) fail(`${s.name}: duration must stay 60 minutes (found ${s.durationMinutes}).`);
  if (!s.description?.trim()) fail(`${s.name}: description is empty.`);
}
if (!services.some((s) => s.active)) fail('All services are switched off — at least one must be active.');

// --- Rooms: exactly 1 room type ---
const { rooms = [] } = readJson('src/data/rooms.json');
if (rooms.length !== 1) {
  fail(`rooms.json must contain exactly 1 room type (found ${rooms.length}). Add/remove needs a developer change.`);
}
for (const r of rooms) {
  if (!r.name?.trim()) fail('Room name is empty.');
  if (!Number.isInteger(r.pricePerNight) || r.pricePerNight <= 0) fail('Room price must be a positive whole number.');
  if (!r.taxNote?.trim()) fail('Room tax note is empty (it is shown with every room price).');
  if (!Number.isInteger(r.roomCount) || r.roomCount <= 0) fail('Room count must be a positive whole number.');
  if (!r.checkIn?.trim() || !r.checkOut?.trim()) fail('Check-in / check-out times are required.');
  if (r.active !== true) fail('The room type is switched off — the hotel pages need it active.');
}

// --- Gallery: consent enforced ---
const { photos = [] } = readJson('src/data/gallery.json');
const categories = ['Spa', 'Rooms', 'Reception', 'Exterior'];
for (const p of photos) {
  if (p.consentConfirmed !== true) {
    fail(`Gallery photo "${p.alt || p.image || '(unnamed)'}" has no consent confirmation — tick consent in /admin or remove it.`);
  }
  if (!p.image?.trim()) fail('A gallery photo has no image file.');
  if (!p.alt?.trim()) fail('A gallery photo has no alt text.');
  if (!categories.includes(p.category)) fail(`Gallery category "${p.category}" is not one of: ${categories.join(', ')}.`);
}

// --- Offers: genuine, dated, with terms ---
const { offers = [] } = readJson('src/data/offers.json');
for (const o of offers) {
  if (!o.title?.trim()) fail('An offer has an empty title.');
  if (!Number.isInteger(o.price) || o.price <= 0) fail(`Offer "${o.title}": price must be a positive whole number.`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o.startDate ?? '') || !/^\d{4}-\d{2}-\d{2}$/.test(o.endDate ?? '')) {
    fail(`Offer "${o.title}": start and end dates are required (YYYY-MM-DD).`);
  } else if (o.endDate < o.startDate) {
    fail(`Offer "${o.title}": end date is before start date.`);
  }
  if (!o.terms?.trim()) fail(`Offer "${o.title}": terms are required.`);
}

// --- Extra FAQs: warn if they duplicate auto-generated facts ---
const { faqs = [] } = readJson('src/data/faq.json');
for (const f of faqs) {
  if (/₹|\d{10}/.test(f.answer ?? '')) {
    warn(`Extra FAQ "${f.question}" contains a price or phone number — core FAQs are auto-generated; this can go stale.`);
  }
}

// --- Text scan: forbidden terms, small-p name, wrong phone ---
// Terms assembled from fragments so this file does not match itself.
const forbidden = [
  'body' + '-to-body',
  'happy' + ' ending',
  'full' + ' service',
  'erot' + 'ic',
  'sens' + 'ual',
  'cross' + ' massage',
];
const smallP = /(?<![A-Za-z])pari\s+(?:Hotel|hotel|Night|night)\b/;
const phonePattern = /(?:\+91[\s-]?)?[6-9]\d{9}\b/g;
const allowedPhone = '7976942815';

function scanDir(rel) {
  for (const entry of readdirSync(join(root, rel))) {
    const path = join(rel, entry);
    if (statSync(join(root, path)).isDirectory()) {
      scanDir(path);
    } else if (/\.(astro|ts|js|mjs|json|css|yml|yaml|html|txt)$/.test(entry)) {
      const text = readFileSync(join(root, path), 'utf8');
      const lower = text.toLowerCase();
      for (const term of forbidden) {
        if (lower.includes(term)) fail(`${path}: forbidden term found ("${term}").`);
      }
      if (smallP.test(text)) fail(`${path}: brand name must be "Pari Hotel and Spa" with capital P.`);
      for (const match of text.match(phonePattern) ?? []) {
        const digits = match.replace(/\D/g, '').slice(-10);
        if (digits !== allowedPhone) fail(`${path}: unexpected phone number "${match}" — only +91 7976942815 is allowed.`);
      }
    }
  }
}
scanDir('src');
scanDir('public/admin');

// --- Logo byte-identical ---
const logoHash = createHash('sha256')
  .update(readFileSync(join(root, 'public/images/pari-hotel-and-spa-logo.jpg')))
  .digest('hex');
const expectedLogoHash = '7f706a47b9d6429773ea6eaabaf97cf0a3c63448f7323c066f0232c73d8562fc';
if (logoHash !== expectedLogoHash) {
  fail(`Logo file changed (sha256 ${logoHash}). The final logo must stay byte-identical.`);
}

for (const w of warnings) console.warn(`WARN  ${w}`);
if (errors.length > 0) {
  console.error(`\nContent validation FAILED (${errors.length} problem${errors.length > 1 ? 's' : ''}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('Content validation passed: 7 services, 1 room type, consent, offers, phone, brand name, logo hash.');
