import type { APIRoute } from 'astro';
import { SITE, inr } from '../config/site';
import servicesData from '../data/services.json';
import roomsData from '../data/rooms.json';

// llms.txt (llmstxt.org proposal): a small Markdown map for AI agents.
// Generated from the same locked facts as schema/robots so origin/base
// always match the deploy (preview vs real domain). Verified facts
// only — no ratings, no invented facilities. Google Search does not
// use this file; it is for AI agents that read it on demand.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const origin = site?.origin ?? 'https://parinightspa.online';
  const root = `${origin}${base}`;
  const services = (servicesData.services ?? []).filter((s) => s.active);
  const room = (roomsData.rooms ?? []).find((r) => r.active);
  const priceLines = services
    .map((s) => `- ${s.name}: ${inr(s.price)} for ${s.durationMinutes} minutes`)
    .join('\n');
  const body = `# ${SITE.name}

> ${SITE.name} is a spa and hotel in Mansarovar, Jaipur, open 24 hours. Spa therapies start at ${inr(Math.min(...services.map((s) => s.price)))} for 60 minutes${room ? ` and AC rooms are ${inr(room.pricePerNight)} per night, tax included` : ''}. Book by phone or WhatsApp at ${SITE.phoneDisplay}.

Address: ${SITE.addressLine}
Phone / WhatsApp: ${SITE.phoneDisplay}
Hours: Open 24 hours, every day
${room ? `Rooms: AC rooms, check-in ${room.checkIn}, check-out ${room.checkOut}, couples welcome with valid ID, free parking and Wi-Fi, payment by cash, UPI or card.` : ''}

Spa prices (60 minutes each):
${priceLines}

People search for us as: spa in Mansarovar Jaipur, massage in Mansarovar, spa near Madhyam Marg, hotel room in Mansarovar Jaipur, 24 hours spa and hotel in Mansarovar. We serve Mansarovar, Jaipur only.
Therapists are female. Female guests are welcome. There is no home service.
Images on the website are AI-generated illustrative images, not photographs of the property.

## Pages

- [Home](${root}/): Overview, prices, booking
- [Spa](${root}/spa/): All therapies with prices
- [Hotel](${root}/hotel/): AC room price and rules
- [Therapies](${root}/therapies/): Therapy catalogue
- [FAQ](${root}/faq/): Common questions with direct answers
- [Contact](${root}/contact/): Phone, WhatsApp, address, directions
- [Blog](${root}/blog/): Guides on choosing a massage and spa prices in Mansarovar, Jaipur
- [Which massage to choose](${root}/blog/which-massage-to-choose/): Normal vs deep tissue vs aroma vs Thai, prices from ₹999
- [Spa price in Mansarovar](${root}/blog/spa-price-mansarovar-jaipur/): Fixed 1-hour menu ₹999-₹3,499
- [First spa visit guide](${root}/blog/first-spa-visit-guide/): What to expect, wear and ask
- [24 hours spa and hotel](${root}/blog/24-hours-spa-hotel-jaipur/): Late-night booking, same fixed night prices
- [Head, shoulder and foot massage](${root}/blog/head-shoulder-foot-massage/): Desk-work and tired-feet guide, ₹999 each
- [Hotel room in Mansarovar](${root}/blog/hotel-room-mansarovar-jaipur/): AC room ₹1,499/night tax included, 11 AM check-in

## Optional

- [Privacy Policy](${root}/privacy-policy/)
- [Terms](${root}/terms/)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
