import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Lights, Studio } from './common';
import { Glow, SphereBody } from './SplitSphere';
import { STAGE_CAM, TONES, type OrbKind } from './tones';

/** where the clicked orb sits on screen, in CSS pixels */
export interface Origin { cx: number; cy: number; rPx: number }

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/** timings in seconds */
const FLY = 1.0, SPIN = 1.15, SPLIT_AT = 1.35, SPLIT_LEN = 0.9, REVEAL_AT = 1.5, GONE_AT = 2.4;

/** fly to the middle of the screen → spin once → split in two. Calls onReveal when the cards should come out. */
function Sequence({ kind, from, onReveal }: { kind: OrbKind; from: Origin; onReveal: () => void }) {
  const tone = TONES[kind];
  const { size } = useThree();
  const root = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);
  const split = useRef(0);
  const level = useRef(0.8);
  const inner = useRef(0.55);
  const t0 = useRef<number | null>(null);
  const revealed = useRef(false);

  useFrame(({ clock }) => {
    const r = root.current, sp = spin.current; if (!r || !sp) return;
    if (t0.current === null) t0.current = clock.elapsedTime;
    const t = clock.elapsedTime - t0.current;

    const halfH = STAGE_CAM.z * Math.tan(THREE.MathUtils.degToRad(STAGE_CAM.fov / 2));
    const halfW = halfH * (size.width / size.height);
    const x0 = ((from.cx / size.width) * 2 - 1) * halfW;
    const y0 = -((from.cy / size.height) * 2 - 1) * halfH;
    const r0 = (from.rPx / (size.height / 2)) * halfH;
    const R = Math.min(halfH, halfW) * 0.56;

    const f = easeInOut(clamp01(t / FLY));
    const pulse = Math.sin(Math.PI * clamp01((t - FLY) / (SPLIT_AT - FLY))) * 0.05;
    r.position.set(lerp(x0, 0, f), lerp(y0, 0, f), 0);
    r.scale.setScalar(lerp(r0, R, f) * (1 + pulse));
    sp.rotation.y = -Math.PI * 2 * easeInOut(clamp01(t / SPIN));

    const s = easeOut(clamp01((t - SPLIT_AT) / SPLIT_LEN));
    split.current = s;
    const flash = Math.sin(Math.PI * clamp01((t - SPLIT_AT + 0.15) / 0.7));
    level.current = 0.8 + 0.35 * f + 0.9 * flash;
    inner.current = 0.55 + 0.3 * f + 1.1 * flash;
    if (light.current) light.current.intensity = s * 60 * (1 - clamp01((t - SPLIT_AT - 0.5) / 1.2));

    if (!revealed.current && t >= REVEAL_AT) { revealed.current = true; onReveal(); }
    r.visible = t < GONE_AT;
  });

  return (
    <group ref={root}>
      <Glow color={tone.glow} scale={3.4} level={level} />
      <Glow color={tone.glowCore} scale={2.4} level={inner} gain={0.75} />
      <group ref={spin}><SphereBody kind={kind} split={split} /></group>
      <pointLight ref={light} color={tone.core} distance={9} decay={1.6} intensity={0} />
    </group>
  );
}

export default function SplitScene({ kind, from, onReveal }: { kind: OrbKind; from: Origin; onReveal: () => void }) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, STAGE_CAM.z], fov: STAGE_CAM.fov }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <Studio />
      <Lights />
      <Sequence kind={kind} from={from} onReveal={onReveal} />
    </Canvas>
  );
}
