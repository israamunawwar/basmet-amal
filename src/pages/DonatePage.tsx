import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../app-context';
import { Fallback } from '../components/Viewer';
import { Icon } from '../components/Icon';
import { SplitStage } from '../components/SplitStage';
import { Reveal, SectionHead } from '../components/ui';
import { hasWebGL, useInView, useReducedMotion } from '../hooks/useEnv';
import type { OrbInput } from '../three/OrbCanvas';
import type { Origin } from '../three/SplitScene';
import { INLINE_CAM, TONES, type OrbKind } from '../three/tones';

const OrbCanvas = lazy(() => import('../three/OrbCanvas'));

const ORBS: { key: OrbKind; text: string }[] = [
  { key: 'restore', text: 'ساهم في ترميم المساجد والمياتم التي تخدم أهل الحي والأطفال.' },
  { key: 'orphans', text: 'كن كافلاً لطفل يحتاج إلى سند، وتابع أخباره عبر تقارير دورية.' }
];

interface CardProps { kind: OrbKind; text: string; index: number; paused: boolean; onOpen: (k: OrbKind, from: Origin) => void }

function OrbCard({ kind, text, index, paused, onOpen }: CardProps) {
  const tone = TONES[kind];
  const input = useRef<OrbInput>({ x: 0, y: 0, hover: false });
  const gl = useRef<HTMLDivElement>(null);
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const webgl = hasWebGL();

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    input.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    input.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  const leave = () => { Object.assign(input.current, { x: 0, y: 0, hover: false }); };

  const open = () => {
    // where the sphere is on screen right now, so the stage can start from exactly there
    const r = gl.current?.getBoundingClientRect();
    if (!r) { onOpen(kind, { cx: innerWidth / 2, cy: innerHeight / 2, rPx: 120 }); return; }
    const halfH = INLINE_CAM.z * Math.tan((INLINE_CAM.fov / 2) * Math.PI / 180);
    onOpen(kind, { cx: r.left + r.width / 2, cy: r.top + r.height / 2, rPx: (INLINE_CAM.radius / halfH) * (r.height / 2) });
  };

  return (
    <motion.article className="orb" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 + index * 0.12, ease: [0.2, 0.8, 0.2, 1] }}>
      <div ref={ref} className={`orb__stage${paused ? ' is-hidden' : ''}`} onPointerMove={move} onPointerEnter={() => { input.current.hover = true; }} onPointerLeave={leave}>
        <div ref={gl} className="orb__gl">
          {webgl
            ? <Suspense fallback={<Fallback className="gl-fallback--orb" />}><OrbCanvas kind={kind} input={input} active={inView && !paused} reduced={reduced} /></Suspense>
            : <Fallback className="gl-fallback--orb" />}
        </div>
        <button className="orb__hit" onClick={open} aria-haspopup="dialog" aria-label={`${tone.title} — عرض التفاصيل`} />
      </div>
      <h2 className={webgl ? 'sr-only' : ''}>{tone.title}</h2>
      <p className="orb__sub">{tone.sub}</p>
      <p className="orb__text">{text}</p>
      <button className="btn btn--light" onClick={open} aria-haspopup="dialog">عرض التفاصيل<Icon name="arrow" size={18} /></button>
    </motion.article>
  );
}

const WAYS = [
  { icon: 'phone', title: 'تواصل مباشر', text: 'نرتّب معك طريقة التبرع الأنسب عبر التواصل مع مكتب المؤسسة.' },
  { icon: 'check', title: 'وضوح وتوثيق', text: 'نطلعك على سير المشروع الذي دعمته وما أُنجز فيه.' },
  { icon: 'users', title: 'متابعة ميدانية', text: 'يتابع فريق من المتطوعين التنفيذ والكفالات على الأرض.' }
] as const;

export function DonatePage() {
  const { openContact } = useApp();
  const [open, setOpen] = useState<{ kind: OrbKind; from: Origin } | null>(null);
  // warm up the full-screen scene so the first click does not wait for the download
  useEffect(() => { import('../three/SplitScene'); }, []);
  return (
    <>
      <section className="donate">
        <div className="container">
          <div className="donate__head">
            <div className="eyebrow">تبرّع</div>
            <h1>اختر المجال الذي تودّ أن تزرع فيه بسمة</h1>
            <p className="lead">لكل دائرة مشروع حقيقي نعمل عليه الآن. اضغط على الدائرة لتدور وتنفتح وتُظهر لك التفاصيل.</p>
          </div>
          <div className="orbs">
            {ORBS.map((o, i) => (
              <OrbCard key={o.key} kind={o.key} text={o.text} index={i} paused={open?.kind === o.key} onOpen={(kind, from) => setOpen({ kind, from })} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead eyebrow="كيف يصل تبرعك" title="تبرّع بثقة ووضوح" />
          <ul className="ways">
            {WAYS.map((w, i) => (
              <li key={w.title}>
                <Reveal delay={i * 0.08}>
                  <div className="way"><span className="value__icon"><Icon name={w.icon} size={24} /></span><h3>{w.title}</h3><p>{w.text}</p></div>
                </Reveal>
              </li>
            ))}
          </ul>
          <div className="ways__cta"><button className="btn btn--primary btn--lg" onClick={() => openContact('أرغب بالتبرع أو دعم مشروع ترميم')}>تواصل معنا للتبرع</button></div>
        </div>
      </section>

      {open && <SplitStage key={open.kind} kind={open.kind} from={open.from} onClose={() => setOpen(null)} />}
    </>
  );
}
