import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { OrbCards } from '../dialogs/Dialogs';
import { hasWebGL, useReducedMotion } from '../hooks/useEnv';
import type { Origin } from '../three/SplitScene';
import { TONES, type OrbKind } from '../three/tones';
import { Icon } from './Icon';
import { lockScroll } from './Modal';

const SplitScene = lazy(() => import('../three/SplitScene'));

/**
 * Full-screen stage. The clicked orb flies to the centre, spins and splits in two;
 * the two cards then come out from between the halves.
 */
export function SplitStage({ kind, from, onClose }: { kind: OrbKind; from: Origin | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();
  const skipIntro = reduced || !from || !hasWebGL();
  const [revealed, setRevealed] = useState(skipIntro);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const d = ref.current; if (!d) return;
    d.showModal(); lockScroll(true);
    return () => { lockScroll(false); };
  }, []);

  const close = () => {
    if (leaving) return;
    setLeaving(true); setRevealed(false);
    setTimeout(onClose, reduced ? 0 : 450);
  };

  return (
    <dialog
      ref={ref}
      className={`stage${leaving ? ' is-leaving' : ''}`}
      aria-labelledby="stage-title"
      onCancel={e => { e.preventDefault(); close(); }}
    >
      {!skipIntro && from && (
        <div className="stage__gl"><Suspense fallback={null}><SplitScene kind={kind} from={from} onReveal={() => setRevealed(true)} /></Suspense></div>
      )}
      <button className="stage__close" onClick={close}><Icon name="close" size={18} />رجوع</button>
      <div className="stage__scroll">
        <motion.header className="stage__head" initial={{ opacity: 0, y: -12 }} animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }} transition={{ duration: 0.5 }}>
          <div className="eyebrow">{kind === 'restore' ? 'التبرع · الدائرة الأولى' : 'التبرع · الدائرة الثانية'}</div>
          <h2 id="stage-title">{TONES[kind].title}</h2>
        </motion.header>
        <OrbCards kind={kind} revealed={revealed} closeNow={onClose} />
      </div>
    </dialog>
  );
}
