import servicesData from './services.json';
import roomsData from './rooms.json';
import galleryData from './gallery.json';
import faqData from './faq.json';
import offersData from './offers.json';
import settingsData from './settings.json';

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

export const services: Service[] = (servicesData.services as Service[])
  .filter((s) => s.active)
  .sort(byOrder);

export const rooms: Room[] = (roomsData.rooms as Room[])
  .filter((r) => r.active)
  .sort(byOrder);

export const room: Room = rooms[0];

export const photos: Photo[] = ((galleryData.photos ?? []) as Photo[])
  .filter((p) => p.image && p.alt)
  .sort(byOrder);

export const faqs: Faq[] = (faqData.faqs as Faq[])
  .filter((f) => f.active)
  .sort(byOrder);

/** Only genuine, currently-running offers render. Expired offers auto-hide. */
const today = new Date().toISOString().slice(0, 10);
export const activeOffers: Offer[] = ((offersData.offers ?? []) as Offer[]).filter(
  (o) => o.active && o.startDate <= today && o.endDate >= today,
);

export const settings = settingsData as {
  announcementEnabled: boolean;
  announcementText: string;
  todayNote: string;
};
