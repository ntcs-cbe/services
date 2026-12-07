import type { CSSProperties } from 'react';
import s from './devices.module.css';

/** Drawn phone. Width comes from --w; everything inside scales with it. */
export function Phone({ w = 280, className = '', children }: { w?: number | string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`${s.phone} ${className}`} style={{ '--w': typeof w === 'number' ? `${w}px` : w } as CSSProperties} aria-hidden="true">
      <div className={s.pScreen}>
        <span className={s.island} />
        <div className={s.lock} data-lock>
          <span className={s.pDate}>Saturday</span>
          <span className={s.pTime}>9:41</span>
        </div>
        {children}
        <span className={s.pBar} />
      </div>
    </div>
  );
}

/** Drawn laptop. Width comes from --w; the lid angle from --open. `bare` leaves the screen empty for children. */
export function Laptop({ w = 760, className = '', bare = false, children }: { w?: number | string; className?: string; bare?: boolean; children?: React.ReactNode }) {
  return (
    <div className={`${s.laptop} ${className}`} style={{ '--w': typeof w === 'number' ? `${w}px` : w } as CSSProperties} aria-hidden="true">
      <div className={s.lid} data-lid>
        <div className={s.lScreen} data-screen style={bare ? { background: '#f7f8fa' } : undefined}>
          {bare ? null : <><span className={s.menubar} /><span className={s.lTitle}>Repaired.</span></>}
          {children}
        </div>
      </div>
      <div className={s.base}><span className={s.notch} /></div>
    </div>
  );
}
