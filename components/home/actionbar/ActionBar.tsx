'use client';
import { useEffect, useState } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { MAPS_HREF, PHONE_HREF } from '@/lib/site-data';
import { hanken } from '../hero/fonts';
import s from './actionbar.module.css';

/** Phone-width bar with Call and Directions, shown once the hero's own buttons have scrolled away. */
export default function ActionBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 420);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className={`${s.bar} ${hanken.variable}`} data-show={show}>
      <a className={s.call} href={PHONE_HREF}><Phone size={18} aria-hidden="true" /> Call now</a>
      <a className={s.dir} href={MAPS_HREF} target="_blank" rel="noopener noreferrer"><MapPin size={18} aria-hidden="true" /> Directions</a>
    </div>
  );
}
