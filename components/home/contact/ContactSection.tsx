import { ArrowUpRight, MapPin } from 'lucide-react';
import { ADDRESS, AREAS, HOURS, MAPS_HREF, MAP_EMBED, PHONE_DISPLAY, PHONE_HREF, PHONE2_DISPLAY, PHONE2_HREF } from '@/lib/site-data';
import { hanken } from '../hero/fonts';
import { OpenNow, Reveal } from './Client';
import s from './contact.module.css';

const Hours = () => <dl className={s.hours}>{HOURS.map((h) => <div key={h.days}><dt>{h.days}</dt><dd>{h.time}</dd></div>)}</dl>;
const sty = (i: number) => ({ ['--i' as string]: i });

/** Visit: wide greyscale map with one red pin, three columns of facts, nearby areas in a hairline row. */
export default function ContactSection() {
  return (
    <section id="visit" className={`${s.root} ${hanken.variable}`} aria-label="Visit and contact">
      <Reveal className={s.b}>
        <div className={s.wrap}>
          <h2 className={`${s.h2} ${s.bH} ${s.rv}`}>Visit our service centre in Singanallur, Coimbatore.</h2>
          <div className={`${s.bMap} ${s.rv}`}>
            <iframe src={MAP_EMBED} title="New Technology on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <span className={s.pin}><MapPin size={22} /></span>
          </div>
          <div className={s.bCols}>
            <div className={s.rv} style={sty(1)}><h3>Find us</h3><address>{ADDRESS}</address><a className={s.link} href={MAPS_HREF} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={15} /></a></div>
            <div className={s.rv} style={sty(2)}><h3>Opening hours</h3><Hours /><OpenNow className={s.openInline} /></div>
            <div className={s.rv} style={sty(3)}><h3>Call us</h3><a className={s.bigPhone} href={PHONE_HREF}>{PHONE_DISPLAY}</a><br /><a className={s.bigPhone} href={PHONE2_HREF}>{PHONE2_DISPLAY}</a></div>
          </div>
          <ul className={`${s.bAreas} ${s.rv}`} style={sty(4)} aria-label="Areas we serve">{AREAS.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </Reveal>
    </section>
  );
}
