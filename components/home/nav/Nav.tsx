'use client';
import Image from 'next/image';

import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND, PHONE_DISPLAY, PHONE_HREF } from '@/lib/site-data';
import { hanken } from '../hero/fonts';
import { NAV_LINKS } from './nav-data';
import s from './nav.module.css';

/** Site nav: graphite bar, links left, brand centred, call right; hides on scroll down, returns on scroll up. */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <header className={`${s.bar} ${hanken.variable}`} data-hidden={hidden && !open}>
      <nav className={s.inner} aria-label="Primary">
        <ul className={s.left}>
          {NAV_LINKS.slice(0, 2).map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}
        </ul>
        <a className={s.logo} href="#top"><Image className={s.mark} src="/logo.png" alt="" width={40} height={40} priority />{BRAND}</a>
        <div className={s.right}>
          <ul className={s.rlinks}>
            {NAV_LINKS.slice(2).map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}
          </ul>
          <a className={s.call} href={PHONE_HREF}><Phone size={16} aria-hidden="true" /><span>{PHONE_DISPLAY}</span></a>
        </div>
        <button className={s.burger} type="button" aria-expanded={open} aria-controls="nav-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>
      <div id="nav-menu" className={s.panel} hidden={!open}>
        {NAV_LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
        <a className={s.panelCall} href={PHONE_HREF}><Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}</a>
      </div>
    </header>
  );
}
