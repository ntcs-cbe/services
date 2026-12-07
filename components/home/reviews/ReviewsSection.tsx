import { GOOGLE, REVIEWS } from '@/lib/site-data';
import { hanken } from '../hero/fonts';
import Reveal, { CountUp } from './Reveal';
import s from './reviews.module.css';

function G({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}
const COLORS = ['#1a73e8', '#d93025', '#188038', '#e37400', '#9334e6', '#c5221f'];
const R = REVIEWS;

/** One star row; each star pops in turn once the parent has class `in`. */
const StarRow = ({ cls = '' }: { cls?: string }) => (
  <span className={`${s.starRow} ${cls}`} aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ ['--d' as string]: `${i * 110}ms` }}>★</i>)}
  </span>
);
const Mini = () => <span className={s.mini}>{'★★★★★'}</span>;

function Card({ r, i, cls = '' }: { r: (typeof R)[number]; i: number; cls?: string }) {
  return (
    <article className={`${s.gc} ${cls}`}>
      <header className={s.gTop}>
        <span className={s.av} style={{ background: COLORS[i % COLORS.length] }}>{r.name.replace(/[^A-Za-z ]/g, '').trim()[0]}</span>
        <div className={s.gWho}><b>{r.name}</b><span>{r.place}</span></div>
        <G size={22} />
      </header>
      <div className={s.gMeta}><Mini /> <span>{r.when}</span></div>
      <p>{r.text}</p>
      <footer className={s.gTag}><span>{r.device}</span><span>{r.issue}</span></footer>
    </article>
  );
}
const Col = ({ items, cls, up = false }: { items: (typeof R)[number][]; cls: string; up?: boolean }) => (
  <div className={`${s.col} ${up ? s.up : ''}`}>{[...items, ...items].map((r, i) => <Card key={i} r={r} i={i} cls={cls} />)}</div>
);
const SeeAll = ({ cls }: { cls: string }) => <a className={cls} href={GOOGLE.href} target="_blank" rel="noopener noreferrer">See all on Google ↗</a>;

/** Google rating panel on the left, three counter-moving columns of Google-style review cards on a tilted plane. */
export default function ReviewsSection() {
  return (
    <section id="reviews" className={`${s.a} ${hanken.variable}`} aria-label="Reviews">
      <i className={s.blob1} /><i className={s.blob2} />
      <div className={`${s.wrap} ${s.split}`}>
        <Reveal className={s.aPanel}>
          <h2 className={s.sr}>Google reviews for New Technology Mobile and Laptop Service Centre</h2>
          <div className={s.gBadge}><G size={30} /><span>Google reviews</span></div>
          <div className={s.aBig}><CountUp to={GOOGLE.rating} /></div>
          <StarRow cls={s.aStars} />
          <p>{GOOGLE.reviewCount} reviews</p>
          <ul className={s.aBars}>{GOOGLE.breakdown.map((b) => <li key={b.stars}><span>{b.stars}</span><i><b style={{ width: `${b.pct}%` }} /></i></li>)}</ul>
          <SeeAll cls={s.aBtn} />
        </Reveal>
        <div className={s.aStage} aria-label="Customer reviews">
          <div className={s.aPlane}>
            <Col items={R.slice(0, 3)} cls={s.aCard} /><Col items={R.slice(3)} cls={s.aCard} up /><Col items={[R[1], R[4], R[2]]} cls={s.aCard} />
          </div>
        </div>
      </div>
    </section>
  );
}
