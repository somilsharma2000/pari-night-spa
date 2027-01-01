/**
 * LOCKED CONSTANTS — not CMS-editable on purpose.
 * Name / address / phone / logo / schema identity live here so an admin
 * edit can never break NAP consistency (website = Google profile = schema).
 * Change these only in code, and update the Google Business Profile the
 * same day if any of them ever change.
 */
export const SITE = {
  name: 'Pari Hotel and Spa',
  nameHi: 'परी होटल एंड स्पा',
  domain: 'https://parinightspa.online',
  phoneDisplay: '+91 7976942815',
  phoneHref: 'tel:+917976942815',
  whatsappNumber: '917976942815',
  logoPath: `${import.meta.env.BASE_URL}images/pari-hotel-and-spa-logo.jpg`,
  // Same exact logo, 176px derivative for header/footer/favicon slots
  // (44-56px display): 7KB instead of the 1254px/73KB original, which
  // stays for schema/og. Design unchanged, only downscaled.
  logoSmallPath: `${import.meta.env.BASE_URL}images/pari-hotel-and-spa-logo-176.jpg`,
  // Logo is static everywhere (user rejected logo animation).
  address: {
    street: 'Shop No. 170, Meet Market, Varun Path, Madhyam Marg, Sector-4, Mansarovar',
    locality: 'Jaipur',
    region: 'Rajasthan',
    postalCode: '302020',
    country: 'IN',
  },
  addressLine:
    'Shop No. 170, Meet Market, Varun Path, Madhyam Marg, Sector-4, Mansarovar, Jaipur 302020',
  hoursLabel: 'Open 24 hours',
} as const;

/** Google Maps directions to the verified map pin (Varun Path, Mansarovar). */
export const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=26.8686017,75.7561445';
export const mapEmbedUrl =
  'https://www.google.com/maps?q=26.8686017,75.7561445&z=16&output=embed';

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${SITE.name}, ${SITE.addressLine}`,
)}`;

/** WhatsApp click-to-chat with a pre-filled message. */
export function whatsappUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsappUrl = whatsappUrl(
  `Hello ${SITE.name}, I want to book. Please confirm availability.`,
);

/** Indian number formatting: 1499 -> "1,499" */
export function inr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * AI illustrative imagery (user-approved 30 Dec 2026). These are NOT
 * photographs of the property. Every use must carry the caption below
 * and alt text that says "illustrative" — never present as real rooms.
 * Real consented photos uploaded in /admin replace them over time.
 */
export const ILLUSTRATIVE_CAPTION =
  'Illustrative image only. This is not a photograph of our actual property.';
export const ILLUSTRATIVE_CAPTION_HI =
  'केवल उदाहरण तस्वीर है। यह हमारी असली जगह की फ़ोटो नहीं है।';
export const IMAGES = {
  spaRoom: `${import.meta.env.BASE_URL}images/ai/spa-room.webp`,
  hotelRoom: `${import.meta.env.BASE_URL}images/ai/hotel-room.webp`,
  reception: `${import.meta.env.BASE_URL}images/ai/reception.webp`,
  spaDetail: `${import.meta.env.BASE_URL}images/ai/spa-detail.webp`,
  serviceHeadShoulder: `${import.meta.env.BASE_URL}images/ai/service-head-shoulder.webp`,
  serviceFoot: `${import.meta.env.BASE_URL}images/ai/service-foot.webp`,
  serviceScrub: `${import.meta.env.BASE_URL}images/ai/service-scrub.webp`,
  serviceDeepTissue: `${import.meta.env.BASE_URL}images/ai/service-deep-tissue.webp`,
  serviceThai: `${import.meta.env.BASE_URL}images/ai/service-thai.webp`,
  targetTraveller: `${import.meta.env.BASE_URL}images/ai/target-traveller-room.webp`,
  targetProfessional: `${import.meta.env.BASE_URL}images/ai/target-professional-spa.webp`,
  targetCouple: `${import.meta.env.BASE_URL}images/ai/target-couple-checkin.webp`,
  // HERO IMAGE (easily swappable): change this one filename to replace
  // the homepage hero. Current: hero-cinematic.webp (1920x1080, subject
  // right, dark copy space left, focal point x=68% y=45% per photo
  // manifest 1 Jan 2027). Responsive -480/-800/-1200 variants sit
  // beside it in public/images/ai/.
  heroNight: `${import.meta.env.BASE_URL}images/ai/hero-cinematic.webp`,
  // New editorial scenes, 1 Jan 2027 handoff (illustrative, captioned).
  therapistPortrait: `${import.meta.env.BASE_URL}images/ai/therapist-portrait.webp`,
  spaPanel: `${import.meta.env.BASE_URL}images/ai/spa-panel.webp`,
  roomEditorial: `${import.meta.env.BASE_URL}images/ai/room-editorial.webp`,
  towelsOils: `${import.meta.env.BASE_URL}images/ai/towels-oils.webp`,
  whyFemaleGuest: `${import.meta.env.BASE_URL}images/ai/welcome-target.webp`,
  hotelRoomNight: `${import.meta.env.BASE_URL}images/ai/hotel-room-night.webp`,
  receptionWelcome: `${import.meta.env.BASE_URL}images/ai/welcome-target.webp`,
  gallerySpaDetail: `${import.meta.env.BASE_URL}images/ai/gallery-spa-detail.webp`,
  galleryRoomNight: `${import.meta.env.BASE_URL}images/ai/gallery-room-night.webp`,
  lounge: `${import.meta.env.BASE_URL}images/ai/lounge.webp`,
  roomDetail: `${import.meta.env.BASE_URL}images/ai/room-detail.webp`,
  serviceAroma: `${import.meta.env.BASE_URL}images/ai/service-aroma.webp`,
} as const;

/** Hero slideshow (1 Jan 2027, therapy angles): therapy in action from
 * three angles first (back, head, seated shoulder), then welcome and
 * room. Modern open-hair therapist, short-sleeve fitted uniform,
 * policy-safe. Faces sit well below the top edge so the header never
 * cuts them. First slide preloads, rest lazy. */
export const HERO_SLIDES = [
  `${import.meta.env.BASE_URL}images/ai/hero-therapy-back.webp`,
  `${import.meta.env.BASE_URL}images/ai/hero-therapy-head.webp`,
  `${import.meta.env.BASE_URL}images/ai/hero-therapy-shoulder.webp`,
  `${import.meta.env.BASE_URL}images/ai/hero-slide-welcome.webp`,
  `${import.meta.env.BASE_URL}images/ai/hero-slide-room.webp`,
] as const;

/** Responsive srcset for the AI illustrative images (480/800/1200/1600w). */
export function aiSrcset(src: string): string {
  return [480, 800, 1200].map((w) => `${src.replace(/\.webp$/, `-${w}.webp`)} ${w}w`).join(', ') + `, ${src} 1600w`;
}
