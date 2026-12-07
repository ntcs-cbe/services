'use client';
import type { ReactNode } from 'react';

/** Card with a cursor-following spotlight (sets --mx / --my). */
export default function Spot({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={className}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      {children}
    </div>
  );
}
