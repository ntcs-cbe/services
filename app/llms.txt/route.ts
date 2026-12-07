import { AREAS, HOURS, LAPTOP_BRANDS, LAPTOP_GROUPS, MOBILE_BRANDS, MOBILE_REPAIRS, LAPTOP_PRICES, mobilePriceText, rupees } from '@/lib/site-data';
import { FACTS, SITE_URL } from '@/lib/structured-data';

export const dynamic = 'force-static';

/** llms.txt: a plain-text summary for AI assistants and answer engines. Facts only. */
export function GET() {
  const body = `# ${FACTS.name}

> Mobile phone and laptop repair shop in Singanallur, Coimbatore, Tamil Nadu, India.

## Contact
- Address: ${FACTS.address}
- Phone: ${FACTS.phone}
- Google rating: ${FACTS.rating}
- Google Maps: ${FACTS.maps}
- Website: ${SITE_URL}

## Opening hours
${HOURS.map((h) => `- ${h.days}: ${h.time}`).join('\n')}

## Mobile phone repair
Brands: ${MOBILE_BRANDS.map((b) => b.name).join(', ')}.
Repairs: ${MOBILE_REPAIRS.map((r) => r.name).join('; ')}.
Starting prices: ${MOBILE_REPAIRS.filter((r) => mobilePriceText(r.name)).map((r) => `${r.name} ${mobilePriceText(r.name)}`).join('; ')}.

## Laptop repair
Brands: ${LAPTOP_BRANDS.map((b) => b.name).join(', ')}.
${LAPTOP_GROUPS.map((g) => `${g.title}: ${g.items.join('; ')}.`).join('\n')}

Starting prices: ${Object.entries(LAPTOP_PRICES).map(([n, p]) => `${n} from ${rupees(p)}`).join('; ')}.

## Areas served
${AREAS.join(', ')}, and nearby parts of Coimbatore.
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
