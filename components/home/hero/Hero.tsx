'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Phone as PhoneIcon } from 'lucide-react';
import { GOOGLE, MAPS_HREF, PHONE_HREF, PLACE } from '@/lib/site-data';
import { hanken } from './fonts';
import { Laptop, Phone } from './Devices';
import MobileSection from '../mobile/MobileSection';
import s from './hero.module.css';

/**
 * Home hero. On scroll the section pins: the copy and laptop slide away and the phone grows. The Mobile section
 * is shown on the phone's screen as a miniature that grows with the zoom until it exactly fills the viewport; at
 * that moment the hero hides and the real Mobile section (which sits underneath, at the same place) takes over
 * and the page scrolls on. No empty stretch, no duplicate.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = (sel: string) => el.querySelector<HTMLElement>(sel)!;
      const copy = q('[data-copy]'), lap = q('[data-lap]'), pho = q('[data-pho]'), lock = q('[data-lock]'), devices = q('[data-devices]'), layer = q('[data-layer]');
      const next = document.getElementById('mobile');

      gsap.set(pho, { transformOrigin: '50% 50%' });
      gsap.set(layer, { display: 'block', opacity: 0, xPercent: -50, yPercent: -50, transformOrigin: '50% 50%' });

      // The layer is the Mobile section at hero size, centred on the phone screen. Its own scale is set each frame
      // so that (phone scale x layer scale) grows from "fits the screen" to exactly 1:1 with the page.
      const fit = () => { layer.style.width = `${el.clientWidth}px`; layer.style.height = `${el.clientHeight}px`; };
      const gap = () => { if (next) next.style.marginTop = `-${el.offsetHeight}px`; };
      const prep = () => { fit(); gap(); };
      prep();
      ScrollTrigger.addEventListener('refreshInit', prep);

      const sync = () => {
        const P = Number(gsap.getProperty(pho, 'scale')) || 1;
        const net = Math.min(1, (pho.offsetWidth * 0.93 * P) / el.clientWidth);
        gsap.set(layer, { scale: net / P });
        align(P, net);
      };
      // Ease the miniature onto the real section's exact position as it reaches 1:1, so the handover has no jump
      const align = (P: number, net: number) => {
        if (!next) return;
        const f = gsap.utils.clamp(0, 1, (net - 0.8) / 0.2);
        const x0 = Number(gsap.getProperty(layer, 'x')) || 0, y0 = Number(gsap.getProperty(layer, 'y')) || 0;
        const r = layer.getBoundingClientRect(), n = next.getBoundingClientRect();
        gsap.set(layer, { x: ((n.left - (r.left - x0 * P)) * f) / P, y: ((n.top - (r.top - y0 * P)) * f) / P });
      };

      // Offsets that put the phone's centre on the hero's centre (layout positions, so unaffected by the tween itself)
      const centre = () => {
        const r = el.getBoundingClientRect(), d = devices.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - (d.left + pho.offsetLeft + pho.offsetWidth / 2),
          y: r.top + r.height / 2 - (d.top + pho.offsetTop + pho.offsetHeight / 2),
        };
      };
      // Scale at which the phone's screen (inside its frame) covers the whole hero
      const cover = () => 1.1 * Math.max(el.clientWidth / (pho.offsetWidth * 0.93), el.clientHeight / (pho.offsetHeight * 0.96));

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onUpdate: sync,
        scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${Math.round(window.innerHeight * 0.8)}`, pin: true, scrub: true, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.to(copy, { opacity: 0, y: -48, duration: 0.25 }, 0)
        .to(lap, { opacity: 0, y: () => el.clientHeight * 0.35, x: -90, duration: 0.35 }, 0)
        .to(pho, { x: () => centre().x, y: () => centre().y, scale: cover, duration: 0.8, ease: 'power3.inOut' }, 0.05)
        .to(lock, { opacity: 0, duration: 0.15, ease: 'none' }, 0.08)
        .to(layer, { opacity: 1, duration: 0.2, ease: 'none' }, 0.3)
        // Hand over to the real section, which sits at exactly this place underneath
        .set(el, { visibility: 'hidden' }, 0.85);
      sync();

      return () => {
        ScrollTrigger.removeEventListener('refreshInit', prep);
        if (next) next.style.marginTop = '';
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className={`${s.root} ${hanken.variable}`} aria-label="Hero">
      <div className={s.copy} data-copy>
        <h1 className={s.h1}>Phone and laptop repair.</h1>
        <p className={s.lead}>Mobile and laptop service centre in {PLACE}.</p>
        <div className={s.ctas}>
          <a className={s.btn} href={PHONE_HREF}><PhoneIcon size={17} aria-hidden="true" /> Call now</a>
          <a className={s.link} href={MAPS_HREF} target="_blank" rel="noopener noreferrer"><span>Get directions</span> <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <a className={s.rating} href={GOOGLE.href} target="_blank" rel="noopener noreferrer">{GOOGLE.rating} ★ · {GOOGLE.reviewCount} Google reviews</a>
      </div>
      <div className={s.devices} data-devices aria-hidden="true">
        <div className={s.lap} data-lap><Laptop w="min(780px, 68vh)" /></div>
        <div className={s.pho} data-pho>
          <Phone w="min(220px, 21vh)">
            <div className={s.layer} data-layer aria-hidden="true"><MobileSection layer /></div>
          </Phone>
        </div>
      </div>
    </section>
  );
}
