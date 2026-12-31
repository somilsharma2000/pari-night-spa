import { IMAGES } from '../config/site';

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle?: string;
  titleHi: string;
  description: string;
  date: string;
  image: string;
  imageAlt: string;
  summary: string;
  summaryHi: string;
  intro: string;
  table?: { head: string[]; rows: string[][] };
  sections: { heading: string; body: string[] }[];
  faqs: { q: string; a: string }[];
  hindiSummary: string;
  related: string;
}

/** Human display date, e.g. 2026-12-31 -> 31 December 2026. Schema keeps ISO. */
export function formatBlogDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export const articles: BlogArticle[] = [
  {
    slug: 'which-massage-to-choose',
    title: 'Which Massage Should You Choose? Normal, Deep Tissue, Aroma or Thai',
    seoTitle: 'Which Massage to Choose? Price and Pressure Guide',
    titleHi: 'कौन सी मसाज चुनें?',
    description:
      'Normal, deep tissue, aroma or Thai massage. A simple guide to pressure, oil and price at Pari Hotel and Spa, Mansarovar, Jaipur. From ₹999 for 1 hour.',
    date: '2026-12-31',
    image: IMAGES.serviceThai,
    imageAlt: 'Illustrative AI image of Thai stretching massage on a floor mat',
    summary: 'Pressure, oil and price compared simply, so you book the right hour without confusion.',
    summaryHi: 'दबाव, तेल और कीमत की आसान तुलना।',
    intro:
      'Standing at a spa menu, most people ask one question: which massage is right for me today? The honest answer depends on three things: how much pressure you like, whether you want oil, and whether your body feels tired, stiff or simply stressed. This guide explains the four main choices at Pari Hotel and Spa in Mansarovar, Jaipur, with fixed prices.',
    table: {
      head: ['Massage', 'Pressure', 'Oil', 'Feels best when', 'Price, 1 hour'],
      rows: [
        ['Normal', 'Light to medium', 'Yes', 'First visit, general relaxation', '₹999'],
        ['Deep Tissue', 'Firm', 'Yes', 'Tight neck, shoulders or back', '₹1,999'],
        ['Aroma', 'Light to medium', 'Scented oil', 'Stress, poor sleep, calm mood', '₹2,499'],
        ['Thai', 'Medium to firm, stretching', 'No', 'Stiff body, want to feel stretched', '₹3,499'],
      ],
    },
    sections: [
      { heading: 'Normal massage, the safe first choice', body: ['If this is your first spa visit, or you simply want one quiet hour, start here. The pressure is gentle to medium, the pace is slow, and most guests find it easy to relax. At ₹999 for a full hour, it is also the clearest way to understand what you like before trying a stronger session.'] },
      { heading: 'Deep tissue, firm pressure for tight areas', body: ['Desk work, long driving and gym days often leave the neck, shoulders and back feeling tight. Deep tissue uses slower, firmer pressure on those areas. It can feel intense during the session, so always tell your therapist if the pressure is too much. More pain does not mean a better session. A good therapist adjusts.'] },
      { heading: 'Aroma massage, for stress and sleep', body: ['Aroma uses gentle strokes with scented oil. People usually choose it when the mind feels busy, sleep has been poor, or they want the calmest possible hour. If strong pressure puts you off, aroma is usually the most comfortable option.'] },
      { heading: 'Thai massage, stretching without oil', body: ['Thai massage combines rhythmic pressure with assisted stretching, and it is done without oil. Many guests describe it as feeling stretched and lighter afterwards. Choose it when your body feels stiff from sitting, driving or travel, and you prefer to stay in loose, comfortable clothing.'] },
      { heading: 'How to decide in 10 seconds', body: ['First visit or unsure: Normal. Specific tight spots and you like firm pressure: Deep Tissue. Stressed mind, want calm: Aroma. Stiff body, want stretching, no oil: Thai.'] },
      { heading: 'Before you book', body: ['Massage is a relaxation service, not medical treatment. If you are pregnant, recovering from injury or surgery, have high blood pressure, a heart condition or a skin infection, please check with your doctor first and tell us before booking. At Pari Hotel and Spa, sessions are strictly professional, therapists are female, female guests are welcome, and prices are fixed with no bargaining. We are open 24 hours in Mansarovar, near Madhyam Marg.'] },
    ],
    faqs: [
      { q: 'Can I change pressure during the session?', a: 'Yes. Just tell your therapist, lighter or firmer. Your comfort comes first.' },
      { q: 'Do I need to book in advance?', a: 'A call or WhatsApp booking is better, especially at night, so your hour is kept ready.' },
      { q: 'Is the price really fixed?', a: 'Yes. The menu price is the price you pay for that session.' },
    ],
    hindiSummary:
      'पहली बार है तो Normal ₹999 सही है। गर्दन-कंधा tight है और तेज़ दबाव पसंद है तो Deep Tissue। Stress ज़्यादा है तो Aroma। शरीर अकड़ रहा है और stretch चाहिए तो Thai। कीमत तय है, बुकिंग के लिए कॉल या WhatsApp करें: 7976942815।',
    related: 'spa-price-mansarovar-jaipur',
  },
  {
    slug: 'spa-price-mansarovar-jaipur',
    title: 'Spa Price in Mansarovar, Jaipur: What a 1-Hour Massage Should Cost',
    seoTitle: 'Spa Prices in Mansarovar, Jaipur: 1-Hour Menu',
    titleHi: 'मानसरोवर में स्पा की कीमत',
    description:
      'Honest spa prices in Mansarovar, Jaipur. 1-hour massage from ₹999, fixed menu, no bargaining at Pari Hotel and Spa, open 24 hours.',
    date: '2026-12-31',
    image: IMAGES.spaDetail,
    imageAlt: 'Illustrative AI image of spa towels, stones and frangipani flowers',
    summary: 'What decides a massage price, and our fixed menu with no bargaining and no hidden charge.',
    summaryHi: 'मसाज की कीमत किससे तय होती है, और हमारा तय मेनू।',
    intro:
      'Search for a spa in Mansarovar and you will see every kind of price: very low offers with conditions, high prices with a discount crossed out, and many places that show no price at all. For a customer, that creates one simple worry: what will I actually pay? This article explains what decides a massage price, and what our fixed menu is, so you can decide calmly.',
    table: {
      head: ['Session, 1 hour', 'Price'],
      rows: [
        ['Normal Massage', '₹999'],
        ['Head & Shoulder Massage', '₹999'],
        ['Foot Massage', '₹999'],
        ['Scrub Massage', '₹1,299'],
        ['Deep Tissue Massage', '₹1,999'],
        ['Aroma Therapy Massage', '₹2,499'],
        ['Thai Massage', '₹3,499'],
        ['AC room, per night, tax included', '₹1,499'],
      ],
    },
    sections: [
      { heading: 'What decides the price?', body: ['Four things matter most. First, time: a 30-minute session and a 60-minute session are different products. Second, type: a gentle relaxation massage and a firm deep-tissue or Thai session need different skill and effort. Third, place: rent, hygiene, laundry and trained staff cost money in a good location. Fourth, honesty: some prices look low because the real charge appears later. A fixed menu removes that game.'] },
      { heading: 'Why fixed price helps you', body: ['When price is fixed, you choose by need, not by bargaining skill. You know the cost before you leave home. There is no awkward discussion at the counter, and no pressure to buy a package you did not ask for. For families and first-time guests, that clarity matters as much as the massage itself.'] },
      { heading: 'How to choose by budget', body: ['At ₹999, Normal, head-shoulder and foot sessions each give a full hour — pick by need: full body, neck-shoulders, or tired feet. If tight muscles need firm work, deep tissue at ₹1,999 is the step up. Aroma and Thai are premium choices for calm or stretching. Paying more is not always better. Paying for the right type is better.'] },
      { heading: 'What to check anywhere you book', body: ['Is the duration written clearly? Is the final price written, or only a discount percentage? Are therapists professional and is the place clean? Is the phone number the same on Google and the website? If any answer is unclear, call and ask before going. Pari Hotel and Spa is in Sector-4, Mansarovar, near Varun Path and Madhyam Marg, open 24 hours, with free parking and Wi-Fi. Sessions are strictly professional, female therapists only, and female guests are welcome.'] },
    ],
    faqs: [
      { q: 'Is there any hidden charge?', a: 'No. Menu price is the session price.' },
      { q: 'Do you give discounts?', a: 'We keep fixed, fair prices instead of inflated prices with fake discounts.' },
      { q: 'Can I book on WhatsApp?', a: 'Yes, message +91 7976942815 with service and time.' },
    ],
    hindiSummary:
      'मानसरोवर में स्पा की कीमत अक्सर साफ़ नहीं होती। हमारा मेनू तय है, Normal ₹999 से Thai ₹3,499 तक, सब 1 घंटा। कोई मोल-भाव नहीं, कोई छुपा चार्ज नहीं। बुकिंग: 7976942815।',
    related: 'which-massage-to-choose',
  },
  {
    slug: 'first-spa-visit-guide',
    title: 'First Spa Visit: What to Expect, What to Wear, What to Ask',
    seoTitle: 'First Spa Visit: What to Expect and Wear',
    titleHi: 'पहली बार स्पा जाना',
    description:
      'First spa visit guide for Mansarovar, Jaipur: booking, clothes, pressure, hygiene and payment, explained simply by Pari Hotel and Spa.',
    date: '2026-12-31',
    image: IMAGES.whyFemaleGuest,
    imageAlt: 'Illustrative AI image of a guest being welcomed by the team on a first spa visit',
    summary: 'Booking, clothes, pressure and hygiene explained simply, so your first visit feels easy.',
    summaryHi: 'बुकिंग, कपड़े, दबाव और सफ़ाई आसान भाषा में।',
    intro:
      'Many people want a massage but delay it because they do not know what happens inside. What should I wear? Will it hurt? How do I ask for less pressure? This guide answers those questions simply, so your first visit feels easy.',
    sections: [
      { heading: 'Step 1: Book your hour', body: ['Call or WhatsApp +91 7976942815 and say which service and what time. Booking ahead is better, especially in the evening and at night. We are open 24 hours, but a booked hour means the room and therapist are ready for you.'] },
      { heading: 'Step 2: Arrive a few minutes early', body: ['Pari Hotel and Spa is in Sector-4, Mansarovar, near Madhyam Marg, with free parking. At reception, confirm your service and price once. Our prices are fixed, so there should be no surprise. Payment is by cash, UPI or card.'] },
      { heading: 'Step 3: Clothes and comfort', body: ['For oil massages, you change in private and stay properly draped during the session; only the area being worked on is uncovered. For Thai massage, loose comfortable clothes are best because it includes stretching and uses no oil. If you are unsure, ask at booking and we will guide you.'] },
      { heading: 'Step 4: Pressure is your choice', body: ['This is the most important point. Light, medium or firm, tell your therapist at the start, and speak up any time during the session. A professional therapist will adjust immediately. You do not have to tolerate pain to get a good session.'] },
      { heading: 'Step 5: Hygiene questions are welcome', body: ['Asking about clean sheets, fresh towels and hand washing is normal and correct. A professional spa should answer calmly. Our sessions are strictly professional, therapists are female, and female guests are welcome.'] },
      { heading: 'After the session', body: ['Sit for a minute, drink some water, and do not rush into traffic immediately if you feel sleepy. Many guests feel relaxed and light; some feel a little tender after firm deep-tissue work, which usually settles. Massage supports relaxation. It is not medical treatment. If you are pregnant, injured, recovering from surgery, or have high blood pressure or a skin infection, check with your doctor before booking. Normal massage, ₹999 for 1 hour, is the simplest start for a first visit.'] },
    ],
    faqs: [
      { q: 'Can female guests come alone?', a: 'Yes, female guests are welcome and therapists are female.' },
      { q: 'Do you provide home service?', a: 'No, sessions are only at our Mansarovar location.' },
      { q: 'What if I am late?', a: 'Call us; we will adjust if the next booking allows.' },
    ],
    hindiSummary:
      'पहली बार स्पा जा रहे हो तो बुकिंग पहले करो, कीमत तय करो, दबाव अपनी पसंद का बताओ। Normal मसाज ₹999 से शुरुआत सही है। महिला ग्राहकों के लिए महिला थेरेपिस्ट है। बुकिंग: 7976942815।',
    related: 'which-massage-to-choose',
  },

  {
    slug: 'head-shoulder-foot-massage',
    title: 'Head, Shoulder and Foot Massage: Small Sessions for Desk and Driving Days',
    seoTitle: 'Head, Shoulder and Foot Massage Guide',
    titleHi: 'सिर, कंधा और पैर मसाज',
    description:
      'Head and shoulder or foot massage in Mansarovar, Jaipur, for desk work, driving and standing all day. Fixed ₹999 for 1 hour at Pari Hotel and Spa.',
    date: '2026-12-31',
    image: IMAGES.targetProfessional,
    imageAlt: 'Illustrative AI image of a working professional relaxing in a calm spa room',
    summary: 'Neck and shoulders heavy, or feet tired? Pick the small session that fits your day.',
    summaryHi: 'गर्दन-कंधा भारी है या पैर थके हैं, सही छोटा सत्र चुनिए।',
    intro:
      'Some days the whole body does not feel tired. Only the neck and shoulders feel heavy from a screen, or the feet ache from driving and standing. On those days, a focused session can be a better choice than a full-body massage. At Pari Hotel and Spa in Mansarovar, Jaipur, Head & Shoulder massage and Foot massage are each ₹999 for a full hour, with fixed prices and no bargaining.',
    sections: [
      { heading: 'Head and shoulder, for desk and screen days', body: ['Long hours at a laptop, a phone held to the ear, or a long drive with hands fixed on the steering wheel often leave the neck, shoulders and upper back feeling tight. A head and shoulder session focuses the full hour on that area, with pressure adjusted to your comfort. Many guests choose it after work, before going home.'] },
      { heading: 'Foot massage, for driving and standing days', body: ['Sales work, shop duty, delivery rounds, long drives and travel days load the feet and calves. A foot session works slowly on the feet and lower legs, and many people find it deeply relaxing. If your job keeps you standing, or you have driven into Jaipur and your legs feel heavy, this is usually the right small session.'] },
      { heading: 'Which one should you pick?', body: ['Ask where the tiredness sits. Above the shoulders, choose Head & Shoulder. Below the knees, choose Foot. If everything feels tired, a Normal full-body massage at ₹999 for 1 hour may suit you better. There is no wrong answer, only the area that needs attention today.'] },
      { heading: 'What to expect', body: ['Sessions are strictly professional, therapists are female, and female guests are welcome. Tell your therapist the pressure you like, light, medium or firm, and speak up any time. We are open 24 hours near Madhyam Marg, Mansarovar, with free parking, so an after-work or late-evening session is easy to fit in.'] },
      { heading: 'A note on health', body: ['Massage is a relaxation service, not medical treatment. If you have a recent injury, swelling, varicose veins, a skin infection, high blood pressure, or you are pregnant, please check with your doctor before booking and tell us in advance. Persistent pain should always be shown to a doctor first.'] },
    ],
    faqs: [
      { q: 'Can I combine head and foot in one session?', a: 'Tell us at booking; we will guide you honestly on what fits in your hour.' },
      { q: 'Is oil used?', a: 'A small amount may be used for smooth strokes; tell us if you prefer otherwise.' },
      { q: 'Can I come late at night?', a: 'Yes, we are open 24 hours. A call before coming helps us keep your hour ready.' },
    ],
    hindiSummary:
      'Desk या driving से गर्दन-कंधा भारी है तो Head & Shoulder, पैर थके हैं तो Foot massage। दोनों ₹999, पूरा 1 घंटा, कीमत तय। बुकिंग: 7976942815।',
    related: 'which-massage-to-choose',
  },
  {
    slug: 'hotel-room-mansarovar-jaipur',
    title: 'Staying in Mansarovar: AC Room at ₹1,499, Check-in, ID and Parking',
    seoTitle: 'AC Room in Mansarovar, Jaipur at ₹1,499/Night',
    titleHi: 'मानसरोवर में AC रूम',
    description:
      'AC hotel room in Mansarovar, Jaipur at ₹1,499 per night, tax included. 11 AM check-in, free parking and Wi-Fi at Pari Hotel and Spa.',
    date: '2026-12-31',
    image: IMAGES.targetCouple,
    imageAlt: 'Illustrative AI image of a couple checking in with ID at a hotel reception',
    summary: 'Room price, check-in time, ID and parking, written clearly before you book.',
    summaryHi: 'रूम कीमत, चेक-इन, ID और पार्किंग साफ़ लिखा है।',
    intro:
      'Mansarovar is one of Jaipur\u2019s large residential areas, and many guests need a simple, clean room here: family visiting relatives, work in the western part of the city, or a late arrival when driving further does not make sense. Pari Hotel and Spa, in Sector-4 near Varun Path and Madhyam Marg, offers 8 AC rooms at ₹1,499 per night, tax included, with the price written clearly before you book.',
    sections: [
      { heading: 'What the room includes', body: ['Each room is air-conditioned with TV and geyser, and the stay includes free parking and free Wi-Fi. Payment is by cash, UPI or card. We keep the promise simple: a clean AC room, a fair fixed price, and no surprise charges at checkout. If you need anything specific, ask on call before booking and we will answer honestly.'] },
      { heading: 'Check-in, check-out and ID', body: ['Check-in and check-out are at 11 AM. Couples are welcome with valid government ID, as is standard practice for hotels. Please carry ID for all adult guests; it makes check-in quick and smooth. If you expect to arrive very late at night, call us in advance. We are open 24 hours, and a short call helps us keep your room ready.'] },
      { heading: 'Why stay in Mansarovar?', body: ['Staying near your work or family saves daily travel across the city. Mansarovar connects well to the rest of Jaipur, and being inside a residential area usually means quieter nights than a highway stop. Free on-site parking matters if you are driving your own car, which many of our guests are.'] },
      { heading: 'Spa and stay in one place', body: ['Because the spa is in the same building, many guests take a one-hour massage after a long drive and then sleep in the room. Normal massage starts at ₹999. There is no need to search for two places at night. Both prices are fixed and written on our website, so you know the full cost before you arrive.'] },
      { heading: 'Before you book', body: ['Rooms are only 8, so on busy days a call or WhatsApp booking is strongly recommended. Tell us your date, arrival time and number of guests, and we will confirm availability honestly. If we are full, we will say so clearly rather than keep you waiting.'] },
    ],
    faqs: [
      { q: 'Is ₹1,499 the final price?', a: 'Yes, tax is included in the room price.' },
      { q: 'Are couples allowed?', a: 'Yes, with valid government ID.' },
      { q: 'Can I check in late at night?', a: 'Yes, we are open 24 hours. Please call before arriving so the room is ready.' },
    ],
    hindiSummary:
      'मानसरोवर में AC रूम ₹1,499 प्रति रात, टैक्स शामिल, पार्किंग और Wi-Fi मुफ़्त। चेक-इन 11 बजे, कपल्स के लिए वैध ID ज़रूरी। बुकिंग: 7976942815।',
    related: 'spa-price-mansarovar-jaipur',
  },
  {
    slug: '24-hours-spa-hotel-jaipur',
    title: 'Open 24 Hours Spa and Hotel in Jaipur: When a Late-Night Booking Helps',
    seoTitle: '24-Hour Spa and Hotel in Mansarovar, Jaipur',
    titleHi: '24 घंटे खुला स्पा और होटल',
    description:
      '24 hours spa and hotel in Mansarovar, Jaipur. Late-night massage from ₹999 and AC room ₹1,499 at Pari Hotel and Spa. Call before you come.',
    date: '2026-12-31',
    image: IMAGES.targetTraveller,
    imageAlt: 'Illustrative AI image of a traveller arriving in a warm AC hotel room at night',
    summary: 'Late train, long drive, night shift: fixed night prices, no surcharge games.',
    summaryHi: 'रात को भी वही तय कीमत, कोई extra चार्ज नहीं।',
    intro:
      'Jaipur does not always run on office hours. A train arrives late, a drive from another city ends after midnight, a night shift finishes when the body is tired but the mind is still awake. For those hours, Pari Hotel and Spa in Mansarovar stays open 24 hours: spa sessions and AC rooms, with fixed prices written on our website.',
    sections: [
      { heading: 'When a late-night hour helps', body: ['After long driving, the neck, shoulders and legs often feel heavy; a one-hour massage before sleep can help you unwind. After a night shift, a quiet session can mark the end of the working day. And if you reach Jaipur too late to continue travelling, an AC room at ₹1,499 for the night is safer than driving tired.'] },
      { heading: 'How late-night booking works', body: ['Call or WhatsApp +91 7976942815 before you come. Tell us the service or room you need and your expected arrival time. We will confirm availability honestly and keep your hour or room ready. Prices at night are the same fixed prices as the day: Normal massage ₹999 for 1 hour, Head & Shoulder and Foot ₹999, Deep Tissue ₹1,999, Aroma ₹2,499, Thai ₹3,499, and AC rooms ₹1,499 per night tax included. No night surcharge games, no bargaining at 2 AM.'] },
      { heading: 'Safety and professionalism', body: ['Night hours demand more clarity, not less. Our sessions are strictly professional at all hours, therapists are female, and female guests are welcome. The location is in Sector-4, Mansarovar, near Madhyam Marg, with free parking on site. For hotel stays, valid ID is required at check-in, as with any hotel.'] },
      { heading: 'A few honest notes', body: ['We have 8 rooms and a limited number of therapists, so a late-night walk-in without calling may mean a wait. Massage supports relaxation; it is not medical treatment, and if you are unwell, injured or pregnant, please check with a doctor first. If you feel too sleepy to drive, please do not drive. Call, rest, and continue in the morning.'] },
    ],
    faqs: [
      { q: 'Is the price higher at night?', a: 'No. Fixed prices apply day and night.' },
      { q: 'Can I book a room after midnight?', a: 'Yes, subject to availability. Call first so we can confirm and keep it ready.' },
      { q: 'Is home service available at night?', a: 'No, sessions are only at our Mansarovar location.' },
    ],
    hindiSummary:
      'रात को देर से पहुँचने पर स्पा ₹999 से और AC रूम ₹1,499 में, कीमत दिन-रात एक ही तय। आने से पहले कॉल कर लो: 7976942815।',
    related: 'first-spa-visit-guide',
  },
];
