import { lazy, Suspense } from 'react';
import { hasWebGL, useInView, useReducedMotion } from '../hooks/useEnv';
import type { ModelKind } from '../three/models';
import { Icon } from './Icon';

// three.js is only downloaded when a 3D view is actually needed
const ModelCanvas = lazy(() => import('../three/ModelCanvas'));

export function Fallback({ className = '' }: { className?: string }) {
  return <div className={`gl-fallback ${className}`} aria-hidden="true"><span /></div>;
}

export function ModelViewer({ kind, label }: { kind: ModelKind; label: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  return (
    <div ref={ref} className="viewer" role="img" aria-label={label}>
      {hasWebGL()
        ? <Suspense fallback={<Fallback />}><ModelCanvas kind={kind} active={inView} reduced={reduced} /></Suspense>
        : <Fallback />}
      <span className="viewer__hint"><Icon name="rotate" size={16} />اسحب لتدوير المجسّم</span>
    </div>
  );
}
