'use client';
import { useState } from 'react';
import { FAQ } from '@/lib/faq-data';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/site-data';
import { Reveal } from '../contact/Client';
import s from './faq.module.css';

/** FAQ: editorial accordion, white + red, staggered scroll reveal. Answers come from lib/faq-data (verified facts only). */
export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className={s.root} aria-labelledby="faqH">
      <Reveal className={s.wrap}>
        <div className={`${s.head} ${s.rv}`}>
          <span className={s.eyebrow}>Mobile &amp; laptop repair FAQ</span>
          <h2 id="faqH" className={s.h2}>Questions, <span>answered.</span></h2>
          <p className={s.lead}>Mobile and laptop repair in Singanallur, Coimbatore.</p>
          <a className={s.cta} href={PHONE_HREF}>{PHONE_DISPLAY}</a>
        </div>
        <ul className={s.list}>
          {FAQ.map((f, i) => (
            <li key={f.q} className={s.rv} style={{ ['--i' as string]: i + 1 }} data-open={open === i}>
              <h3>
                <button aria-expanded={open === i} aria-controls={`fa${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span className={s.n}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={s.q}>{f.q}</span>
                  <span className={s.plus} aria-hidden="true" />
                </button>
              </h3>
              <div id={`fa${i}`} role="region" className={s.panel}><div><p>{f.a}</p></div></div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
