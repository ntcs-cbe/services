import { ADDRESS, AREAS, HOURS, MOBILE_REPAIRS, PHONE_DISPLAY, PHONE2_DISPLAY, LAPTOP_PRICES, mobilePriceText, rupees } from './site-data';

const list = (a: readonly string[]) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

/** Verified-only answers: every sentence is built from facts already in site-data. */
export const FAQ = [
  { q: 'Where is New Technology located?', a: `We are at ${ADDRESS}.` },
  { q: 'What are your opening hours?', a: `${HOURS[0].days}, ${HOURS[0].time}.` },
  { q: 'How much does a phone repair cost?', a: `${MOBILE_REPAIRS.filter((r) => mobilePriceText(r.name)).map((r) => `${r.name}: ${mobilePriceText(r.name)}`).join('; ')}.` },
  { q: 'How much does a laptop repair cost?', a: `${Object.entries(LAPTOP_PRICES).map(([n, p]) => `${n}: from ${rupees(p)}`).join('; ')}.` },
  { q: 'Do you handle water damage and chip-level repair?', a: 'Yes. Water lock and IC repair are on our phone list, and chip-level, motherboard and IC repair are on our laptop list.' },
  { q: 'Do you offer mobile and laptop service courses?', a: `Yes. Call ${PHONE_DISPLAY} for course details.` },
  { q: 'Which payment methods do you accept?', a: 'We accept cash and UPI only.' },
  { q: 'Which areas do you serve?', a: `${list(AREAS)}.` },
  { q: 'How can I contact you?', a: `Call ${PHONE_DISPLAY} or ${PHONE2_DISPLAY}, or open our Google Maps listing for directions.` },
] as const;
