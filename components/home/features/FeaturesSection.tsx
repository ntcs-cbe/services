import { BadgeCheck, Wrench, Zap } from 'lucide-react';
import { Reveal } from '../contact/Client';
import { hanken } from '../hero/fonts';
import s from './features.module.css';

const FEATURES = [
  { Icon: Zap, title: 'Quick service', line: 'Fast turnaround on everyday repairs.' },
  { Icon: BadgeCheck, title: 'Genuine parts', line: 'For your phone and your laptop.' },
  { Icon: Wrench, title: 'Experienced technicians', line: 'From screen swaps to chip-level work.' },
];

export default function FeaturesSection() {
  return (
    <section id="features" className={`${s.root} ${hanken.variable}`} aria-labelledby="featuresH">
      <Reveal className={s.wrap}>
        <h2 id="featuresH" className={s.h2}>Why <span>New Technology.</span></h2>
        <ul className={s.list}>
          {FEATURES.map(({ Icon, title, line }, i) => (
            <li key={title} className={s.item} style={{ ['--i' as string]: i }}>
              <Icon className={s.icon} size={32} strokeWidth={1.75} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{line}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
