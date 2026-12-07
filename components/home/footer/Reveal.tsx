'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/** Adds class `in` once the block scrolls into view. */
export default function Reveal({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}
