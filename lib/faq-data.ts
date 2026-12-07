import { ADDRESS, AREAS, HOURS, LAPTOP_BRANDS, MOBILE_BRANDS, MOBILE_REPAIRS, PHONE_DISPLAY, PHONE2_DISPLAY, LAPTOP_PRICES, mobilePriceText, rupees } from './site-data';

const list = (a: readonly string[]) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0]);

/** Verified-only answers: every sentence is built from facts already in site-data. */
export const FAQ = [
  { q: 'Where is New Technology located?', a: `We are at ${ADDRESS}.` },
  { q: 'What are your opening hours?', a: `${HOURS[0].days}, ${HOURS[0].time}.` },
  { q: 'Which phone brands do you repair?', a: `${list(MOBILE_BRANDS.map((b) => b.name))}.` },
  { q: 'Which laptop brands do you repair?', a: `${list(LAPTOP_BRANDS.map((b) => b.name))}.` },
  { q: 'What phone repairs do you offer?', a: `${list(MOBILE_REPAIRS.map((r) => r.name))}.` },
  { q: 'What laptop repairs do you offer?', a: 'Board and power work including chip-level and motherboard repair; display, battery, keyboard and hinge repairs; and software work such as OS installation, data copy, RAM and SSD upgrades.' },
  { q: 'How much does a phone repair cost?', a: `${MOBILE_REPAIRS.filter((r) => mobilePriceText(r.name)).map((r) => `${r.name}: ${mobilePriceText(r.name)}`).join('; ')}.` },
  { q: 'How much does a laptop repair cost?', a: `${Object.entries(LAPTOP_PRICES).map(([n, p]) => `${n}: from ${rupees(p)}`).join('; ')}.` },
  { q: 'Do you handle water damage and chip-level repair?', a: 'Yes. Water lock and IC repair are on our phone list, and chip-level, motherboard and IC repair are on our laptop list.' },
  { q: 'Which areas do you serve?', a: `${list(AREAS)}.` },
  { q: 'How can I contact you?', a: `Call ${PHONE_DISPLAY} or ${PHONE2_DISPLAY}, or open our Google Maps listing for directions.` },
] as const;
