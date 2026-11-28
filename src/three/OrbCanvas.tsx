import { useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Lights, Studio } from './common';
import { Glow, SphereBody } from './SplitSphere';
import { INLINE_CAM, TONES, type OrbKind } from './tones';

export interface OrbInput { x: number; y: number; hover: boolean }

/** The resting orb on the donate page: a real glossy sphere that floats, tilts toward the pointer and glows. */
function Orb({ kind, input, reduced }: { kind: OrbKind; input: MutableRefObject<OrbInput>; reduced: boolean }) {
  const tone = TONES[kind];
  const root = useRef<THREE.Group>(null);
  const split = useRef(0);
  const level = useRef(0.8);
  const inner = useRef(0.55);

  useFrame(({ clock }, dt) => {
    const r = root.current; if (!r) return;
    const k = 1 - Math.pow(0.001, dt);
    const t = clock.elapsedTime, inp = input.current, m = reduced ? 0 : 1;
    r.position.y += (Math.sin(t * 1.1) * 0.09 * m - r.position.y) * k;
    r.rotation.x += (inp.y * 0.28 - r.rotation.x) * k;
    r.rotation.y += (inp.x * 0.4 - r.rotation.y) * k;
    const s = INLINE_CAM.radius * (inp.hover ? 1.05 : 1);
    r.scale.setScalar(r.scale.x + (s - r.scale.x) * k);
    level.current += ((inp.hover ? 1.15 : 0.8) - level.current) * k;
    inner.current += ((inp.hover ? 0.8 : 0.55) - inner.current) * k;
  });

  return (
    <group ref={root} scale={INLINE_CAM.radius}>
      <Glow color={tone.glow} scale={3.1} level={level} />
      <Glow color={tone.glowCore} scale={2.25} level={inner} gain={0.7} />
      <SphereBody kind={kind} split={split} />
    </group>
  );
}

interface Props { kind: OrbKind; input: MutableRefObject<OrbInput>; active: boolean; reduced: boolean }

export default function OrbCanvas({ kind, input, active, reduced }: Props) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, INLINE_CAM.z], fov: INLINE_CAM.fov }}
      frameloop={!active ? 'never' : reduced ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <Studio />
      <Lights />
      <Orb kind={kind} input={input} reduced={reduced} />
    </Canvas>
  );
}
