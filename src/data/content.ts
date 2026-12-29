import servicesData from './services.json';
import roomsData from './rooms.json';
import galleryData from './gallery.json';
import faqData from './faq.json';
import offersData from './offers.json';
import settingsData from './settings.json';
import { SITE, inr } from '../config/site';

export interface Service {
  name: string;
  price: number;
  durationMinutes: number;
  description: string;
  active: boolean;
  order: number;
}
export interface Room {
  name: string;
  pricePerNight: number;
  taxNote: string;
  roomCount: number;
  checkIn: string;
  checkOut: string;
  amenities: string[];
  rules: string[];
  active: boolean;
  order: number;
}
export interface Photo {
  image: string;
  alt: string;
  category: string;
  order: number;
  consentConfirmed: boolean;
}
export interface Faq {
  question: string;
  answer: string;
  active: boolean;
  order: number;
}
export interface Offer {
  title: string;
  price: number;
  startDate: string;
  endDate: string;
  terms: string;
  active: boolean;
}

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export const services: Service[] = ((servicesData.services ?? []) as Service[])
  .filter((s) => s.active && s.name && Number.isFinite(s.price) && s.price > 0)
  .sort(byOrder);

export const rooms: Room[] = ((roomsData.rooms ?? []) as Room[])
  .filter((r) => r.active && r.name && Number.isFinite(r.pricePerNight) && r.pricePerNight > 0)
  .sort(byOrder);

/**
 * Safe fallback if every room is switched off / deleted in the CMS:
 * verified facts only, so pages and schema never crash on rooms[0].
 * (scripts/validate-content.mjs also fails the build in that state,
 * so the last good site stays live — this is belt and braces.)
 */
const fallbackRoom: Room = {
  name: 'AC Room',
  pricePerNight: 1499,
  taxNote: 'Tax included',
  roomCount: 8,
  checkIn: '11 AM',
  checkOut: '11 AM',
  amenities: ['Air conditioning', 'TV', 'Geyser', 'Free Wi-Fi', 'Free parking'],
  rules: [
    'Couples welcome with valid ID',
    'Valid ID required at check-in',
    'Payment by cash, UPI or card',
  ],
  active: true,
  order: 1,
};
export const room: Room = rooms[0] ?? fallbackRoom;

/** Cheapest active service, or null when none are active (no Infinity). */
export const cheapestService: Service | null =
  services.length > 0
    ? services.reduce((min, s) => (s.price < min.price ? s : min), services[0])
    : null;
export const minSpaPrice: number | null = cheapestService?.price ?? null;

/**
 * Gallery consent is enforced here, not just in the CMS form:
 * a photo renders only when consentConfirmed is exactly true.
 */
export const photos: Photo[] = ((galleryData.photos ?? []) as Photo[])
  .filter((p) => p.image && p.alt && p.consentConfirmed === true)
  .map((p) => ({
    ...p,
    // CMS uploads are stored root-absolute; make them BASE_URL-safe so
    // they work on the Pages preview subpath and the real domain alike.
    image:
      p.image.startsWith('/') && !p.image.startsWith(import.meta.env.BASE_URL)
        ? `${import.meta.env.BASE_URL}${p.image.slice(1)}`
        : p.image,
  }))
  .sort(byOrder);
export const hasPhotos = photos.length > 0;

/**
 * Core FAQs are generated from locked constants + CMS data, so a price,
 * phone or address change can never leave a stale FAQ answer behind.
 * The CMS FAQ collection only adds EXTRA questions after these.
 */
const coreFaqs: Faq[] = [
  {
    question: 'Are you open at night?',
    answer: `Yes. ${SITE.name} is open 24 hours. Call or WhatsApp ${SITE.phoneDisplay} before you come so availability can be confirmed.`,
    active: true,
    order: 1,
  },
  {
    question: 'What does a spa session cost?',
    answer: cheapestService
      ? `Spa sessions start at ${inr(cheapestService.price)} for ${cheapestService.name}. Every session listed on this website is 1 hour. The full price list is on the Spa page.`
      : `Please call or WhatsApp ${SITE.phoneDisplay} for current spa prices.`,
    active: true,
    order: 2,
  },
  {
    question: 'What does a room cost?',
    answer: `An ${room.name} is ${inr(room.pricePerNight)} per night, ${room.taxNote.toLowerCase()}. There are ${room.roomCount} AC rooms.`,
    active: true,
    order: 3,
  },
  {
    question: 'What are the check-in and check-out times?',
    answer: `Check-in is ${room.checkIn} and check-out is ${room.checkOut}.`,
    active: true,
    order: 4,
  },
  {
    question: 'Are couples welcome? Is ID needed?',
    answer: 'Yes, couples are welcome. Valid ID is required at check-in.',
    active: true,
    order: 5,
  },
  {
    question: 'Is parking and Wi-Fi available?',
    answer: `Yes. Free parking and free Wi-Fi are available. Rooms include: ${room.amenities.join(', ').toLowerCase()}.`,
    active: true,
    order: 6,
  },
  {
    question: 'How do I book?',
    answer: `Tap any WhatsApp button on this website — the message is already written for that service or room — or call ${SITE.phoneDisplay}. A booking is confirmed only after a reply confirms it.`,
    active: true,
    order: 7,
  },
  {
    question: 'How can I pay?',
    answer: 'Cash, UPI and card are accepted.',
    active: true,
    order: 8,
  },
  {
    question: 'Where are you located?',
    answer: `${SITE.addressLine}. Use the Directions button on this website to open the route in Google Maps.`,
    active: true,
    order: 9,
  },
];

const extraFaqs: Faq[] = ((faqData.faqs ?? []) as Faq[])
  .filter((f) => f.active && f.question && f.answer)
  .sort(byOrder)
  .map((f, i) => ({ ...f, order: coreFaqs.length + i + 1 }));

export const faqs: Faq[] = [...coreFaqs, ...extraFaqs];

/**
 * Only genuine, currently-running offers render. Expired offers auto-hide —
 * but this is a static site, so expiry takes effect on the next rebuild.
 * Keep a scheduled rebuild running (see README, "Offers").
 */
const today = new Date().toISOString().slice(0, 10);
export const activeOffers: Offer[] = ((offersData.offers ?? []) as Offer[]).filter(
  (o) => o.active && o.title && o.price > 0 && o.startDate <= today && o.endDate >= today,
);

export const settings = settingsData as {
  announcementEnabled: boolean;
  announcementText: string;
  todayNote: string;
};
