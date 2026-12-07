'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export function Reveal({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{children}</div>;
}

/** "Open now" / "Closed" in India time from the published hours (every day 8:30 AM–9:30 PM). */
export function OpenNow({ className }: { className: string }) {
  const [st, setSt] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const calc = () => {
      const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
      const g = (t: string) => p.find((x) => x.type === t)!.value;
      const m = Number(g('hour')) * 60 + Number(g('minute'));
      const open = m >= 510 && m < 1290;
      setSt({ open, text: open ? 'Open now · until 9:30 PM' : 'Closed now' });
    };
    calc(); const t = setInterval(calc, 60000); return () => clearInterval(t);
  }, []);
  return <span className={className} data-open={st?.open}><i />{st?.text ?? 'Open daily'}</span>;
}
