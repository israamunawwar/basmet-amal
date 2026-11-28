import { useRef, useState, type MutableRefObject, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Lights, Studio } from './common';
import { Glow, SphereBody } from './SplitSphere';
import { FIELD_CAM, ORB_R, TONES, type OrbKind } from './tones';

export interface OrbInput { x: number; y: number; hover: boolean }
export interface Slot { kind: OrbKind; el: RefObject<HTMLElement>; input: MutableRefObject<OrbInput> }

/**
 * One resting orb. It has no canvas of its own: every frame it reads where its slot sits on the page
 * and places itself there, so all orbs share a single WebGL context (many contexts made the page stutter and blank out).
 */
function Orb({ slot, reduced }: { slot: Slot; reduced: boolean }) {
  const tone = TONES[slot.kind];
  const gl = useThree(s => s.gl);
  const root = useRef<THREE.Group>(null);
  const split = useRef(0);
  const level = useRef(0.8);
  const inner = useRef(0.55);
  const grow = useRef(1);

  useFrame(({ clock, size }, dt) => {
    const r = root.current, el = slot.el.current; if (!r || !el) return;
    const host = gl.domElement.getBoundingClientRect(), b = el.getBoundingClientRect();
    const halfH = FIELD_CAM.z * Math.tan(THREE.MathUtils.degToRad(FIELD_CAM.fov / 2));
    const u = (2 * halfH) / size.height;
    const rad = Math.min(b.width, b.height) * ORB_R * u;
    const k = 1 - Math.pow(0.001, dt);
    const inp = slot.input.current, t = clock.elapsedTime, m = reduced ? 0 : 1;

    grow.current += ((inp.hover ? 1.06 : 1) - grow.current) * k;
    r.position.x = (b.left + b.width / 2 - host.left - size.width / 2) * u;
    r.position.y = -(b.top + b.height / 2 - host.top - size.height / 2) * u + Math.sin(t * 1.1) * 0.06 * rad * m;
    r.rotation.x += (inp.y * 0.28 - r.rotation.x) * k;
    r.rotation.y += (inp.x * 0.4 - r.rotation.y) * k;
    r.scale.setScalar(rad * grow.current);
    level.current += ((inp.hover ? 1.15 : 0.8) - level.current) * k;
    inner.current += ((inp.hover ? 0.8 : 0.55) - inner.current) * k;
  });

  return (
    <group ref={root}>
      <Glow color={tone.glow} scale={3.1} level={level} />
      <Glow color={tone.glowCore} scale={2.25} level={inner} gain={0.7} />
      <SphereBody kind={slot.kind} split={split} texScale={0.5} />
    </group>
  );
}

interface Props { slots: Slot[]; active: boolean; reduced: boolean }

export default function OrbField({ slots, active, reduced }: Props) {
  // if the browser ever drops the GPU context, start over with a fresh canvas instead of leaving the orbs blank
  const [gen, setGen] = useState(0);
  return (
    <Canvas
      key={gen}
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, FIELD_CAM.z], fov: FIELD_CAM.fov }}
      frameloop={active ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => {
        const c = gl.domElement;
        c.addEventListener('webglcontextlost', e => e.preventDefault());
        c.addEventListener('webglcontextrestored', () => setGen(g => g + 1));
      }}
      aria-hidden="true"
    >
      <Studio />
      <Lights />
      {slots.map(s => <Orb key={s.kind} slot={s} reduced={reduced} />)}
    </Canvas>
  );
}
