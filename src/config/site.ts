/**
 * LOCKED CONSTANTS — not CMS-editable on purpose.
 * Name / address / phone / logo / schema identity live here so an admin
 * edit can never break NAP consistency (website = Google profile = schema).
 * Change these only in code, and update the Google Business Profile the
 * same day if any of them ever change.
 */
export const SITE = {
  name: 'Pari Night Spa and Hotel',
  domain: 'https://parinightspa.online',
  phoneDisplay: '+91 7976942815',
  phoneHref: 'tel:+917976942815',
  whatsappNumber: '917976942815',
  logoPath: `${import.meta.env.BASE_URL}images/pari-night-spa-logo-final.jpg`,
  // Logo animation (hero). Desktop file is the original 1600x900 loop;
  // the 960px file is a compressed copy for phones. The exact logo
  // image above is shown as the static fallback <img> and is also the
  // <video> poster (literal poster path in src/pages/index.astro).
  heroVideoDesktop: `${import.meta.env.BASE_URL}videos/pari-night-spa-hero-loop-1600.mp4`,
  heroVideoMobile: `${import.meta.env.BASE_URL}videos/pari-night-spa-hero-loop-960.mp4`,
  address: {
    street: 'Shop No. 170, Meet Market, Varun Path, Madhyam Marg, Sector 4, Mansarovar',
    locality: 'Jaipur',
    region: 'Rajasthan',
    postalCode: '302020',
    country: 'IN',
  },
  addressLine:
    'Shop No. 170, Meet Market, Varun Path, Madhyam Marg, Sector 4, Mansarovar, Jaipur 302020',
  hoursLabel: 'Open 24 hours',
} as const;

/** Google Maps directions by full address text — no invented pin coordinates. */
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  `${SITE.name}, ${SITE.addressLine}`,
)}`;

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
