import Image from 'next/image';
import { Phone } from 'lucide-react';
import { ADDRESS, BRAND, PHONE_DISPLAY, PHONE_HREF, PHONE2_DISPLAY, PHONE2_HREF, PLACE } from '@/lib/site-data';
import { NAV_LINKS } from '../nav/nav-data';
import { hanken } from '../hero/fonts';
import Reveal from './Reveal';
import s from './footer.module.css';

/** Footer: tagline and call button, link row and address, oversized wordmark that rises into view. */
export default function FooterSection() {
  return (
    <Reveal className={`${s.a} ${hanken.variable}`}>
      <footer className={s.wrap}>
        <div className={s.aTop}>
          <Image className={s.mark} src="/logo.png" alt="New Technology logo" width={72} height={72} />
          <p className={s.aLead}>Mobile and laptop service centre, {PLACE}.</p>
          <a className={s.red} href={PHONE_HREF}><Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}</a>
          <a className={s.red} href={PHONE2_HREF}><Phone size={16} aria-hidden="true" /> {PHONE2_DISPLAY}</a>
        </div>
        <div className={s.aRow}>
          <ul className={s.aLinks}>{NAV_LINKS.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          <address>{ADDRESS}</address>
        </div>
        <div className={s.aWord} aria-hidden="true"><span>{BRAND}</span></div>
        <p className={s.legal}>&copy; {new Date().getFullYear()} {BRAND}</p>
      </footer>
    </Reveal>
  );
}
