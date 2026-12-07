import { SiApple, SiGoogle, SiOneplus, SiOppo, SiSamsung, SiVivo, SiXiaomi } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { MOBILE_BRANDS, MOBILE_REPAIRS, MOBILE_PRICES, rupees } from '@/lib/site-data';
import { hanken } from '../hero/fonts';
import s from './mobile.module.css';

const ICONS: Record<string, IconType> = { SiApple, SiSamsung, SiGoogle, SiOneplus, SiXiaomi, SiVivo, SiOppo };

/** Mobile service: continues the hero's red phone screen. Heading, brand-logo marquee, repairs as a two-column numbered list. */
export default function MobileSection({ layer = false }: { layer?: boolean }) {
  const loop = [...MOBILE_BRANDS, ...MOBILE_BRANDS, ...MOBILE_BRANDS, ...MOBILE_BRANDS];
  return (
    <section id={layer ? undefined : 'mobile'} className={`${s.root} ${hanken.variable}`} aria-label={layer ? undefined : 'Mobile repairs'}>
      <div className={s.wrap}>
        <header className={s.head}>
          {layer ? <div className={s.h2}>Every fault, <span>listed.</span></div> : <h2 className={s.h2}>Every fault, <span>listed.</span></h2>}
          <p className={s.lead}>Mobile phone repair in Singanallur, Coimbatore.</p>
        </header>

        <div className={s.marquee} aria-label="Brands we repair">
          <ul className={s.track}>
            {loop.map((b, i) => {
              const I = ICONS[b.icon];
              return (
                <li key={i} aria-hidden={i >= MOBILE_BRANDS.length ? true : undefined}>
                  {I ? <I size={36} color={b.color} aria-hidden="true" /> : null} {b.name}
                </li>
              );
            })}
          </ul>
        </div>

        <ol className={s.ledger}>
          {MOBILE_REPAIRS.map((r) => (
            <li key={r.code} className={s.row}>
              <span className={s.code}>{r.code}</span>
              <span className={s.name}>{r.name}</span>
              {MOBILE_PRICES[r.name] && (
                <span className={s.price}>
                  {MOBILE_PRICES[r.name].map((p) => <span key={p.from}>{p.label ? `${p.label} ` : ''}from {rupees(p.from)}</span>)}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
