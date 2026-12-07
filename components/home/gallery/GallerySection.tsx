'use client';
import { useState } from 'react';
import Image from 'next/image';
import { PHONE_HREF } from '@/lib/site-data';
import { hanken } from '../hero/fonts';
import { PHOTOS } from './photos';
import s from './gallery.module.css';

/** Gallery: a deck of prints in the site's white and red. Tap the stack to send the top print to the back. */
export default function GallerySection() {
  const [top, setTop] = useState(0);
  const n = PHOTOS.length;
  return (
    <section id="gallery" className={`${s.root} ${hanken.variable}`} aria-labelledby="galleryH">
      <div className={s.wrap}>
        <div>
          <span className={s.tag}>GALLERY</span>
          <h2 id="galleryH">Flip through <span>the bench.</span></h2>
          <p>Phones and laptops, Singanallur.</p>
          <div className={s.actions}>
            <button type="button" onClick={() => setTop((top + 1) % n)}>Next photo</button>
            <a href={PHONE_HREF}>Call now</a>
          </div>
        </div>
        <ul className={s.deck} onClick={() => setTop((top + 1) % n)}>
          {PHOTOS.map((p, i) => {
            const d = (i - top + n) % n;
            return (
              <li key={p.src} style={{ ['--d' as string]: d, zIndex: n - d }} aria-hidden={d !== 0}>
                <span><Image src={p.src} alt={p.alt} fill sizes="(max-width: 860px) 90vw, 560px" /></span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
