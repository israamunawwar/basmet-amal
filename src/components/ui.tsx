import { motion, useInView as useMotionInView } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from '../hooks/useEnv';

export const arNum = (n: number) => n.toLocaleString('ar-EG');

/** Fades + lifts its children in once, when they scroll into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, lead, light }: { eyebrow: string; title: string; lead?: string; light?: boolean }) {
  return (
    <Reveal className={`sh${light ? ' sh--light' : ''}`}>
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </Reveal>
  );
}

/** Counts up to `to` the first time it is visible (respects reduced motion). */
export function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useMotionInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [n, setN] = useState(reduced ? to : 0);
  useEffect(() => {
    if (!seen) return;
    if (reduced) { setN(to); return; }
    let raf = 0; let t0: number | null = null;
    const tick = (t: number) => {
      if (t0 === null) t0 = t;
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration, reduced]);
  return <span ref={ref}>{arNum(n)}</span>;
}

/** Animated wave that joins two sections of different colours. `top` is the colour above, `bottom` the colour below. */
export function Wave({ top, bottom }: { top: string; bottom: string }) {
  const d = 'M0 40C180 0 540 80 720 40S1260 0 1440 40S1980 80 2160 40S2700 0 2880 40V81H0Z';
  return (
    <div className="wave" style={{ background: top, color: bottom }} aria-hidden="true">
      <svg viewBox="0 0 2880 80" preserveAspectRatio="none"><path className="wave__b" d={d} opacity=".4" /><path className="wave__a" d={d} /></svg>
    </div>
  );
}
