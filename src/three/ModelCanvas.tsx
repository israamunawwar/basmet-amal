import { Canvas } from '@react-three/fiber';
import { DragRotate, Lights, Studio } from './common';
import { Model, type ModelKind } from './models';

interface Props { kind: ModelKind; active: boolean; reduced: boolean }

/** A model you can drag to rotate (used inside the project / campaign cards). */
export default function ModelCanvas({ kind, active, reduced }: Props) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      camera={{ position: [0, 0.6, 5.7], fov: 36 }}
      frameloop={!active ? 'never' : reduced ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <Studio />
      <Lights />
      <DragRotate reduced={reduced}><Model kind={kind} /></DragRotate>
    </Canvas>
  );
}
