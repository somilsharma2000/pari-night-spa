import servicesData from './services.json';
import roomsData from './rooms.json';
import galleryData from './gallery.json';
import faqData from './faq.json';
import offersData from './offers.json';
import settingsData from './settings.json';
import { SITE, inr } from '../config/site';

export interface Service {
  name: string;
  nameHi?: string;
  descriptionHi?: string;
  price: number;
  durationMinutes: number;
  description: string;
  active: boolean;
  order: number;
  image?: string;
  imageAlt?: string;
  gallery?: string[];
}
export interface Room {
  name: string;
  taxNoteHi?: string;
  amenitiesHi?: string[];
  rulesHi?: string[];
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
  altHi?: string;
  category: string;
  categoryHi?: string;
  order: number;
  consentConfirmed: boolean;
}
export interface Faq {
  question: string;
  answer: string;
  questionHi?: string;
  answerHi?: string;
  active: boolean;
  order: number;
}
export interface Offer {
  title: string;
  titleHi?: string;
  termsHi?: string;
  price: number;
  startDate: string;
  endDate: string;
  terms: string;
  active: boolean;
}

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

// Hindi UI strings for CMS data, keyed by the English name so an admin
// price edit never breaks the toggle. Unknown names fall back to English.
const serviceHi: Record<string, { nameHi: string; descriptionHi: string }> = {
  'Normal Massage': { nameHi: 'सामान्य मसाज', descriptionHi: 'पूरे शरीर पर हल्का से बीच का दबाव, धीमी गति से। समझ न आए तो यही आसान पहली पसंद है — हल्का या तेज़ चाहिए तो थेरेपिस्ट को कभी भी बोलो।' },
  'Head & Shoulder Massage': { nameHi: 'सिर और कंधे की मसाज', descriptionHi: 'पूरा घंटा सिर्फ़ सिर, गर्दन और कंधों पर, पूरे शरीर पर नहीं। डेस्क या ड्राइविंग से यही हिस्सा अकड़ा लगे तो Normal की जगह यह चुनो।' },
  'Foot Massage': { nameHi: 'पैर की मसाज', descriptionHi: 'पूरा घंटा पैरों और टांगों के निचले हिस्से पर, पूरे शरीर पर नहीं। दिन भर खड़े रहने, चलने या सफ़र के बाद पैर सबसे थके लगें तो यह सही है।' },
  'Scrub Massage': { nameHi: 'स्क्रब मसाज', descriptionHi: 'पहले शरीर पर स्क्रब, फिर उसी घंटे में मसाज। सिर्फ़ आराम नहीं, त्वचा भी ताज़ा-स्क्रब महसूस करनी हो तो Normal की जगह यह चुनो।' },
  'Deep Tissue Massage': { nameHi: 'डीप टिश्यू मसाज', descriptionHi: 'गर्दन, कंधों और पीठ जैसे अकड़े हिस्सों पर धीमा, तेज़ दबाव। Normal से ऊपर तभी जाओ जब तेज़ दबाव पसंद हो — ज़्यादा लगे तो तुरंत बोलो।' },
  'Aroma Therapy Massage': { nameHi: 'अरोमा थेरेपी मसाज', descriptionHi: 'सुगंधित तेल के साथ हल्का से बीच का दबाव, Normal से धीमी और शांत गति। सबसे शांत घंटा चाहिए और तेज़ दबाव पसंद नहीं, तो यह चुनो।' },
  'Thai Massage': { nameHi: 'थाई मसाज', descriptionHi: 'तेल के बिना, ढीले आरामदायक कपड़ों में दबाव के साथ stretching। Normal की तेल-मसाज से अलग है — शरीर अकड़ा लगे और stretch चाहिए तो यह चुनो।' },
};
export const services: Service[] = ((servicesData.services ?? []) as Service[])
  .filter((s) => s.active && s.name && Number.isFinite(s.price) && s.price > 0)
  .sort(byOrder)
  .map((s) => ({
    ...s,
    ...(serviceHi[s.name] ?? {}),
    image:
      s.image && s.image.startsWith('/') && !s.image.startsWith(import.meta.env.BASE_URL)
        ? `${import.meta.env.BASE_URL}${s.image.slice(1)}`
        : s.image,
    gallery: (s.gallery ?? []).map((g) =>
      g.startsWith('/') && !g.startsWith(import.meta.env.BASE_URL)
        ? `${import.meta.env.BASE_URL}${g.slice(1)}`
        : g,
    ),
  }));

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
const amenityHi: Record<string, string> = {
  'Air conditioning': 'एयर कंडीशनिंग',
  TV: 'TV',
  Geyser: 'गीज़र',
  'Free Wi-Fi': 'मुफ़्त Wi-Fi',
  'Free parking': 'मुफ़्त पार्किंग',
};
const ruleHi: Record<string, string> = {
  'Couples welcome with valid ID': 'वैध ID के साथ कपल्स का स्वागत है',
  'Valid ID required at check-in': 'चेक-इन पर वैध ID ज़रूरी है',
  'Payment by cash, UPI or card': 'भुगतान नकद, UPI या कार्ड से',
};
room.taxNoteHi = room.taxNoteHi || 'टैक्स शामिल';
room.amenitiesHi = room.amenities.map((a) => amenityHi[a] ?? a);
room.rulesHi = room.rules.map((r) => ruleHi[r] ?? r);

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
    questionHi: 'क्या आप रात में खुले हैं?',
    answerHi: `हाँ। ${SITE.nameHi} 24 घंटे खुला है। आने से पहले ${SITE.phoneDisplay} पर कॉल या WhatsApp करें ताकि उपलब्धता तय हो सके।`,
    answer: `Yes. ${SITE.name} is open 24 hours. Call or WhatsApp ${SITE.phoneDisplay} before you come so availability can be confirmed.`,
    active: true,
    order: 1,
  },
  {
    question: 'What does a spa session cost?',
    questionHi: 'स्पा सत्र की कीमत क्या है?',
    answerHi: cheapestService
      ? `स्पा सत्र ${inr(cheapestService.price)} से शुरू हैं (${cheapestService.nameHi ?? cheapestService.name})। इस वेबसाइट का हर सत्र 1 घंटे का है। पूरी कीमत सूची स्पा पेज पर है।`
      : `मौजूदा स्पा कीमतों के लिए ${SITE.phoneDisplay} पर कॉल या WhatsApp करें।`,
    answer: cheapestService
      ? `Spa sessions start at ${inr(cheapestService.price)} for ${cheapestService.name}. Every session listed on this website is 1 hour. The full price list is on the Spa page.`
      : `Please call or WhatsApp ${SITE.phoneDisplay} for current spa prices.`,
    active: true,
    order: 2,
  },
  {
    question: 'What does a room cost?',
    questionHi: 'रूम की कीमत क्या है?',
    answerHi: `AC रूम ${inr(room.pricePerNight)} प्रति रात है, ${room.taxNoteHi}। कुल ${room.roomCount} AC रूम हैं।`,
    answer: `An ${room.name} is ${inr(room.pricePerNight)} per night, ${room.taxNote.toLowerCase()}. There are ${room.roomCount} AC rooms.`,
    active: true,
    order: 3,
  },
  {
    question: 'What are the check-in and check-out times?',
    questionHi: 'चेक-इन और चेक-आउट का समय क्या है?',
    answerHi: `चेक-इन ${room.checkIn} और चेक-आउट ${room.checkOut} है।`,
    answer: `Check-in is ${room.checkIn} and check-out is ${room.checkOut}.`,
    active: true,
    order: 4,
  },
  {
    question: 'Are couples welcome? Is ID needed?',
    questionHi: 'क्या कपल्स आ सकते हैं? ID चाहिए?',
    answerHi: 'हाँ, कपल्स का स्वागत है। चेक-इन पर वैध ID ज़रूरी है।',
    answer: 'Yes, couples are welcome. Valid ID is required at check-in.',
    active: true,
    order: 5,
  },
  {
    question: 'Is parking and Wi-Fi available?',
    questionHi: 'क्या पार्किंग और Wi-Fi है?',
    answerHi: `हाँ। मुफ़्त पार्किंग और मुफ़्त Wi-Fi है। रूम में है: ${(room.amenitiesHi ?? room.amenities).join(', ')}।`,
    answer: `Yes. Free parking and free Wi-Fi are available. Rooms include ${room.amenities.join(', ')}.`,
    active: true,
    order: 6,
  },
  {
    question: 'How do I book?',
    questionHi: 'बुकिंग कैसे करूँ?',
    answerHi: `इस वेबसाइट के किसी भी WhatsApp बटन को दबाएँ — संदेश पहले से लिखा है — या ${SITE.phoneDisplay} पर कॉल करें। बुकिंग तभी तय होती है जब जवाब में पुष्टि हो।`,
    answer: `Tap any WhatsApp button on this website — the message is already written for that service or room — or call ${SITE.phoneDisplay}. A booking is confirmed only after a reply confirms it.`,
    active: true,
    order: 7,
  },
  {
    question: 'How can I pay?',
    questionHi: 'भुगतान कैसे करूँ?',
    answerHi: 'नकद, UPI और कार्ड स्वीकार हैं।',
    answer: 'Cash, UPI and card are accepted.',
    active: true,
    order: 8,
  },
  {
    question: 'Where are you located?',
    questionHi: 'आप कहाँ स्थित हैं?',
    answerHi: `${SITE.addressLine}। Google Maps में रास्ता खोलने के लिए इस वेबसाइट का रास्ता बटन दबाएँ।`,
    answer: `${SITE.addressLine}. Use the Directions button on this website to open the route in Google Maps.`,
    active: true,
    order: 9,
  },
  {
    question: 'Is advance payment needed? What about cancellation?',
    questionHi: 'क्या एडवांस भुगतान चाहिए? रद्द करने का क्या नियम है?',
    answer: `Please confirm advance and cancellation terms on WhatsApp or call ${SITE.phoneDisplay} when you book. The terms confirmed in the reply apply to your booking. Payment by cash, UPI and card is accepted.`,
    answerHi: `बुकिंग के समय WhatsApp या ${SITE.phoneDisplay} पर कॉल करके एडवांस और रद्द करने की शर्तें तय करें। जवाब में तय शर्तें ही आपकी बुकिंग पर लागू होती हैं। भुगतान नकद, UPI और कार्ड से होता है।`,
    active: true,
    order: 10,
  },
  {
    question: 'Can I check in early or check out late?',
    questionHi: 'क्या मैं जल्दी चेक-इन या देर से चेक-आउट कर सकता हूँ?',
    answer: `Standard check-in is ${room.checkIn} and check-out is ${room.checkOut}. For early check-in or late check-out, please ask on WhatsApp before you travel so availability and any charge can be confirmed.`,
    answerHi: `सामान्य चेक-इन ${room.checkIn} और चेक-आउट ${room.checkOut} है। जल्दी चेक-इन या देर से चेक-आउट के लिए यात्रा से पहले WhatsApp पर पूछें ताकि उपलब्धता और कोई शुल्क तय हो सके।`,
    active: true,
    order: 11,
  },
  {
    question: 'Is breakfast included? Can an extra guest stay?',
    questionHi: 'क्या नाश्ता शामिल है? क्या अतिरिक्त मेहमान रह सकता है?',
    answer: `Breakfast and extra-guest arrangements are confirmed when you book. Please ask on WhatsApp or call ${SITE.phoneDisplay} with your arrival date and number of guests.`,
    answerHi: `नाश्ता और अतिरिक्त मेहमान की व्यवस्था बुकिंग के समय तय होती है। कृपया आने की तारीख़ और मेहमानों की संख्या के साथ WhatsApp पर पूछें या ${SITE.phoneDisplay} पर कॉल करें।`,
    active: true,
    order: 12,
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
  announcementTextHi?: string;
  todayNote: string;
  todayNoteHi?: string;
};

/** URL slug for a therapy detail page, e.g. "Head & Shoulder Massage" -> "head-and-shoulder-massage". */
export function serviceSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
