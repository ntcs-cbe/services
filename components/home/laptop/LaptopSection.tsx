import { SiAcer, SiApple, SiAsus, SiDell, SiHp, SiLenovo, SiThinkpad } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { LAPTOP_BRANDS, LAPTOP_GROUPS, LAPTOP_PRICES, rupees } from '@/lib/site-data';
import { hanken } from '../hero/fonts';
import Spot from './Spot';
import s from './laptop.module.css';

const ICONS: Record<string, IconType> = { SiApple, SiDell, SiLenovo, SiHp, SiAsus, SiAcer, SiThinkpad };

/** Laptop service: light technical grid, logo marquee, three spotlight cards. */
export default function LaptopSection({ layer = false }: { layer?: boolean }) {
  const loop = [...LAPTOP_BRANDS, ...LAPTOP_BRANDS, ...LAPTOP_BRANDS, ...LAPTOP_BRANDS];
  return (
    <section id={layer ? undefined : 'laptop'} className={`${s.root} ${hanken.variable}`} aria-label={layer ? undefined : 'Laptop service'}>
      <div className={s.wrap}>
        <header className={s.top}>
          <span className={s.tag}>LAPTOP SERVICE</span>
          {layer ? <div className={s.h2}>Laptops, board to <span>battery.</span></div> : <h2 className={s.h2}>Laptops, board to <span>battery.</span></h2>}
          <p className={s.lead}>Laptop repair in Singanallur, from chip-level to upgrades.</p>
        </header>

        <div className={s.marquee} aria-label="Brands we repair">
          <ul className={s.track}>
            {loop.map((b, i) => {
              const I = ICONS[b.icon];
              return (
                <li key={i} aria-hidden={i >= LAPTOP_BRANDS.length ? true : undefined}>
                  {I ? <I size={36} color={b.color} aria-hidden="true" /> : null} {b.name}
                </li>
              );
            })}
          </ul>
        </div>

        <div className={s.cards}>
          {LAPTOP_GROUPS.map((g, i) => (
            <Spot key={g.title} className={s.card}>
              {layer ? <div className={s.cardT}><span>{g.title}</span><span>0{i + 1}</span></div> : <h3><span>{g.title}</span><span>0{i + 1}</span></h3>}
              {g.items.some((it) => LAPTOP_PRICES[it]) && (
                <ul className={s.prices}>
                  {g.items.filter((it) => LAPTOP_PRICES[it]).map((it) => <li key={it}><span>{it}</span><b>from {rupees(LAPTOP_PRICES[it])}</b></li>)}
                </ul>
              )}
              <ul className={s.chips}>{g.items.filter((it) => !LAPTOP_PRICES[it]).map((it) => <li key={it}>{it}</li>)}</ul>
            </Spot>
          ))}
        </div>
      </div>
    </section>
  );
}
