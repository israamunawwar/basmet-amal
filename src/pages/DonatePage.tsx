import { createRef, lazy, Suspense, useEffect, useLayoutEffect, useMemo, useState, type RefObject } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../app-context';
import { Fallback } from '../components/Viewer';
import { Icon } from '../components/Icon';
import { SplitStage } from '../components/SplitStage';
import { arNum, Reveal, SectionHead } from '../components/ui';
import { SERVICES } from '../data/services';
import { hasWebGL, useInView, useReducedMotion } from '../hooks/useEnv';
import type { OrbInput, Slot } from '../three/OrbField';
import type { Origin } from '../three/SplitScene';
import { ORB_R, TONES, type OrbKind } from '../three/tones';

const OrbField = lazy(() => import('../three/OrbField'));

const groupOf = (id: string) => SERVICES.find(g => g.id === id)!;
const countCities = (id: string) => new Set(groupOf(id).items.map(i => i.city)).size;

interface OrbDef { key: OrbKind; text: string; meta: string[] }
const ORBS: OrbDef[] = [
  { key: 'restore', text: 'ساهم في ترميم المدارس والمنازل التي تخدم أهالي الحي وأطفاله.', meta: ['مدارس ومنازل', '٣ محافظات'] },
  { key: 'orphans', text: 'كن كافلاً لطفل يحتاج إلى سند، وتابع أخباره عبر تقارير دورية.', meta: ['حملة ٥٠٠ كفالة'] },
  { key: 'health', text: 'مراكز وعيادات ومستوصفات تخدم المرضى والأطفال وكبار السن.', meta: [`${arNum(groupOf('health').items.length)} خدمات`, `${arNum(countCities('health'))} محافظات`] },
  { key: 'kitchens', text: 'مطابخ تُعدّ الوجبات وتوصلها إلى الأسر التي تحتاجها.', meta: [`${arNum(groupOf('kitchens').items.length)} مطابخ`, `${arNum(countCities('kitchens'))} محافظتان`] },
  { key: 'quran', text: 'معاهد لتحفيظ القرآن الكريم وتعليمه للذكور والإناث.', meta: [`${arNum(groupOf('quran').items.length)} معاهد`, `${arNum(countCities('quran'))} محافظتان`] }
];

interface CardProps { def: OrbDef; slot: Slot; index: number; paused: boolean; webgl: boolean; onOpen: (k: OrbKind, from: Origin) => void }

function OrbCard({ def, slot, index, paused, webgl, onOpen }: CardProps) {
  const tone = TONES[def.key];
  const el = slot.el as React.RefObject<HTMLDivElement>;

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    slot.input.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    slot.input.current.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  const leave = () => { Object.assign(slot.input.current, { x: 0, y: 0, hover: false }); };

  const open = () => {
    // where the sphere is on screen right now, so the stage can start from exactly there
    const r = el.current?.getBoundingClientRect();
    if (!r) { onOpen(def.key, { cx: innerWidth / 2, cy: innerHeight / 2, rPx: 120 }); return; }
    onOpen(def.key, { cx: r.left + r.width / 2, cy: r.top + r.height / 2, rPx: Math.min(r.width, r.height) * ORB_R });
  };

  return (
    <motion.article className="orb" data-k={def.key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.1 + index * 0.08, ease: [0.2, 0.8, 0.2, 1] }}>
      <div ref={el} data-node={def.key} className={`orb__slot${paused ? ' is-hidden' : ''}`} onPointerMove={move} onPointerEnter={() => { slot.input.current.hover = true; }} onPointerLeave={leave}>
        {!webgl && <Fallback className="gl-fallback--orb" />}
        <button className="orb__hit" onClick={open} aria-haspopup="dialog" aria-label={`${tone.title} — عرض التفاصيل`} />
      </div>
      <h2 className={webgl ? 'sr-only' : 'orb__title'}>{tone.title}</h2>
      <ul className="orb__meta">{def.meta.map(m => <li key={m}>{m}</li>)}</ul>
      <p className="orb__text">{def.text}</p>
      <button className="btn btn--light orb__btn" onClick={open} aria-haspopup="dialog">عرض التفاصيل<Icon name="arrow" size={18} /></button>
    </motion.article>
  );
}

interface Edge { from: 'root' | 'hub'; to: string; color: string }
const EDGES: Edge[] = [
  { from: 'root', to: 'restore', color: TONES.restore.glow },
  { from: 'root', to: 'orphans', color: TONES.orphans.glow },
  { from: 'root', to: 'hub', color: '#8FE8D0' },
  { from: 'hub', to: 'health', color: TONES.health.glow },
  { from: 'hub', to: 'kitchens', color: TONES.kitchens.glow },
  { from: 'hub', to: 'quran', color: TONES.quran.glow }
];

/** glowing curves that join the nodes of the tree; positions are read from the page so they follow any layout */
function useLinks(host: RefObject<HTMLElement | null>) {
  const [st, setSt] = useState<{ w: number; h: number; paths: { k: string; d: string; c: string }[] }>({ w: 0, h: 0, paths: [] });
  useLayoutEffect(() => {
    const el = host.current; if (!el) return;
    const calc = () => {
      const hb = el.getBoundingClientRect();
      const pt = (id: string) => {
        const n = el.querySelector(`[data-node="${id}"]`); if (!n) return null;
        const r = n.getBoundingClientRect();
        return { x: r.left + r.width / 2 - hb.left, y: r.top + r.height / 2 - hb.top };
      };
      const paths = EDGES.flatMap(e => {
        const a = pt(e.from), b = pt(e.to); if (!a || !b) return [];
        const k = Math.abs(b.y - a.y) * 0.55;
        return [{ k: e.to, c: e.color, d: `M${a.x.toFixed(1)} ${a.y.toFixed(1)}C${a.x.toFixed(1)} ${(a.y + k).toFixed(1)} ${b.x.toFixed(1)} ${(b.y - k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`}];
      });
      setSt({ w: hb.width, h: hb.height, paths });
    };
    calc();
    const ro = new ResizeObserver(calc); ro.observe(el);
    addEventListener('resize', calc);
    const t1 = setTimeout(calc, 400), t2 = setTimeout(calc, 1500);
    document.fonts?.ready.then(calc).catch(() => {});
    return () => { ro.disconnect(); removeEventListener('resize', calc); clearTimeout(t1); clearTimeout(t2); };
  }, [host]);
  return st;
}

const WAYS = [
  { icon: 'phone', title: 'تواصل مباشر', text: 'نرتّب معك طريقة التبرع الأنسب عبر التواصل مع مكتب المؤسسة.' },
  { icon: 'check', title: 'وضوح وتوثيق', text: 'نطلعك على سير المشروع الذي دعمته وما أُنجز فيه.' },
  { icon: 'users', title: 'متابعة ميدانية', text: 'يتابع فريق المؤسسة التنفيذ والكفالات على الأرض.' }
] as const;

export function DonatePage() {
  const { openContact } = useApp();
  const [open, setOpen] = useState<{ kind: OrbKind; from: Origin } | null>(null);
  const reduced = useReducedMotion();
  const webgl = hasWebGL();
  const [host, inView] = useInView<HTMLDivElement>('200px');
  // the slots are the places on the page where the shared canvas draws the orbs
  const slots = useMemo<Slot[]>(() => ORBS.map(o => ({ kind: o.key, el: createRef<HTMLElement>(), input: { current: { x: 0, y: 0, hover: false } as OrbInput } })), []);
  const links = useLinks(host);
  // warm up the full-screen scene so the first click does not wait for the download
  useEffect(() => { import('../three/SplitScene'); }, []);

  return (
    <>
      <section className="donate">
        <div className="container">
          <div className="donate__head">
            <div className="eyebrow">تبرّع</div>
            <h1>اختر المجال الذي تودّ أن تزرع فيه بسمة</h1>
            <p className="lead">لكل دائرة مجال نعمل فيه الآن. اضغط على الدائرة لتدور وتنفتح وتُظهر لك التفاصيل.</p>
          </div>
          <div ref={host} className="orbs">
            <svg className="orbs__links" width={links.w} height={links.h} aria-hidden="true">
              {links.paths.map((p, i) => (
                <g key={p.k} style={{ color: p.c }}>
                  <path d={p.d} className="lk lk--halo" />
                  <path d={p.d} className="lk lk--mid" />
                  <path d={p.d} className="lk lk--core" />
                  <path d={p.d} className="lk lk--spark" pathLength={100} style={{ animationDelay: `${i * 0.55}s` }} />
                </g>
              ))}
            </svg>
            {webgl && (
              <div className={`orbs__gl${open ? ' is-off' : ''}`} aria-hidden="true">
                <Suspense fallback={null}><OrbField slots={slots} active={inView && !open} reduced={reduced} /></Suspense>
              </div>
            )}
            <div className="troot" data-node="root">
              <img src="img/logo-mark.png" width={240} height={212} alt="" />
              <div><b>مؤسسة بسمة أمل الخيرية</b><small>اختر المجال الذي تودّ دعمه</small></div>
            </div>
            {ORBS.slice(0, 2).map((o, i) => (
              <OrbCard key={o.key} def={o} slot={slots[i]} index={i} webgl={webgl} paused={open?.kind === o.key}
                onOpen={(kind, from) => setOpen({ kind, from })} />
            ))}
            <div className="thub"><div className="thub__box"><span className="thub__pill" data-node="hub"><Icon name="heart" size={18} />خدماتنا</span></div></div>
            {ORBS.slice(2).map((o, i) => (
              <OrbCard key={o.key} def={o} slot={slots[i + 2]} index={i + 2} webgl={webgl} paused={open?.kind === o.key}
                onOpen={(kind, from) => setOpen({ kind, from })} />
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
          <div className="ways__cta"><button className="btn btn--primary btn--lg" onClick={() => openContact('أرغب بالتبرع أو دعم أحد المشاريع')}>تواصل معنا للتبرع</button></div>
        </div>
      </section>

      {open && <SplitStage key={open.kind} kind={open.kind} from={open.from} onClose={() => setOpen(null)} />}
    </>
  );
}
