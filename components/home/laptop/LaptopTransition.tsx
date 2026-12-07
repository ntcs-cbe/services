'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Laptop } from '../hero/Devices';
import LaptopSection from './LaptopSection';
import s from './transition.module.css';

/**
 * Mobile -> Laptop. A drawn laptop opens on the red, then zooms until its screen fills the viewport. The Laptop
 * section is shown on that screen (a miniature that grows 1:1), and at the end the stage hides and the real Laptop
 * section, sitting underneath at the same place, takes over. Same handover technique as the hero.
 */
export default function LaptopTransition() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
      const q = (sel: string) => el.querySelector<HTMLElement>(sel)!;
      const zoom = q('[data-zoom]'), lid = q('[data-lid]'), screen = q('[data-screen]'), layer = q('[data-layer]');
      const next = document.getElementById('laptop');

      gsap.set(zoom, { transformOrigin: '50% 50%' });
      gsap.set(lid, { transformOrigin: '50% 100%', transformPerspective: 2200, rotationX: -88 });
      gsap.set(layer, { xPercent: -50, yPercent: -50, transformOrigin: '50% 50%' });

      const prep = () => {
        layer.style.width = `${el.clientWidth}px`;
        layer.style.height = `${el.clientHeight}px`;
        if (next) next.style.marginTop = `-${el.offsetHeight}px`;
      };
      prep();
      ScrollTrigger.addEventListener('refreshInit', prep);

      const sync = () => {
        const P = Number(gsap.getProperty(zoom, 'scale')) || 1;
        const net = Math.min(1, (screen.offsetWidth * P) / el.clientWidth);
        gsap.set(layer, { scale: net / P });
        // Ease the miniature onto the real section's exact position as it reaches 1:1, so the handover has no jump
        if (next) {
          const f = gsap.utils.clamp(0, 1, (net - 0.8) / 0.2);
          const x0 = Number(gsap.getProperty(layer, 'x')) || 0, y0 = Number(gsap.getProperty(layer, 'y')) || 0;
          const r = layer.getBoundingClientRect(), n = next.getBoundingClientRect();
          gsap.set(layer, { x: ((n.left - (r.left - x0 * P)) * f) / P, y: ((n.top - (r.top - y0 * P)) * f) / P });
        }
      };
      // Move the screen's centre to the stage centre (analytic: lid padding is 2.2% top of the laptop width)
      const dy = () => {
        const W = zoom.offsetWidth, sh = screen.offsetHeight;
        return zoom.offsetHeight / 2 - (0.022 * W + sh / 2);
      };
      const cover = () => 1.1 * Math.max(el.clientWidth / screen.offsetWidth, el.clientHeight / screen.offsetHeight);

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onUpdate: sync,
        scrollTrigger: { trigger: el, start: 'top top', end: () => `+=${Math.round(window.innerHeight * 1.1)}`, pin: true, scrub: true, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.to(lid, { rotationX: 0, duration: 0.4, ease: 'power2.out' }, 0)
        .to(zoom, { y: dy, scale: cover, duration: 0.6, ease: 'power3.inOut' }, 0.35)
        .set(el, { visibility: 'hidden' }, 0.97);
      sync();

      return () => {
        ScrollTrigger.removeEventListener('refreshInit', prep);
        if (next) next.style.marginTop = '';
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className={s.root} aria-hidden="true">
      <div className={s.zoom} data-zoom>
        <Laptop w="min(560px, 56vw)" bare>
          <div className={s.layer} data-layer><LaptopSection layer /></div>
        </Laptop>
      </div>
    </section>
  );
}
