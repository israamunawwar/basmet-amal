import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { capTexture, glowTexture, makeOrbTexture } from './textures';
import { TONES, type OrbKind } from './tones';

/** Half a unit sphere. The UVs are remapped so both halves keep sampling the one texture. */
function halfGeometry(phiStart: number) {
  const g = new THREE.SphereGeometry(1, 48, 36, phiStart, Math.PI);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, (phiStart + uv.getX(i) * Math.PI) / (Math.PI * 2));
  uv.needsUpdate = true;
  return g;
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

interface Props { kind: OrbKind; split: MutableRefObject<number>; texScale?: number }

/**
 * A glossy unit sphere built from two hemispheres. `split` (0 → 1) opens them like doors,
 * revealing a glowing cut face between the halves.
 */
export function SphereBody({ kind, split, texScale = 1 }: Props) {
  const tone = TONES[kind];
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const caps = useRef<THREE.Group>(null);

  const map = useMemo(() => makeOrbTexture(kind, texScale), [kind, texScale]);
  const geo = useMemo(() => ({ l: halfGeometry(-Math.PI / 2), r: halfGeometry(Math.PI / 2) }), []);
  const shell = useMemo(() => new THREE.MeshPhysicalMaterial({
    map, roughness: 0.26, metalness: 0.04, clearcoat: 1, clearcoatRoughness: 0.07, envMapIntensity: 1.15,
    emissive: new THREE.Color(tone.base[1]), emissiveIntensity: 0.1, side: THREE.FrontSide
  }), [map, tone]);
  const capMap = useMemo(() => capTexture(tone.core, tone.base[0]), [tone]);
  const cap = useMemo(() => new THREE.MeshBasicMaterial({ map: capMap, side: THREE.DoubleSide, toneMapped: false }), [capMap]);

  useEffect(() => () => { map.dispose(); capMap.dispose(); geo.l.dispose(); geo.r.dispose(); shell.dispose(); cap.dispose(); }, [map, capMap, geo, shell, cap]);

  useFrame(() => {
    const s = split.current;
    if (!left.current || !right.current || !caps.current) return;
    left.current.position.x = -s * 1.5;  left.current.rotation.y = -s * 0.95;
    right.current.position.x = s * 1.5;  right.current.rotation.y = s * 0.95;
    const fade = 1 - clamp01((s - 0.55) / 0.45);
    shell.transparent = cap.transparent = s > 0.001;
    shell.opacity = cap.opacity = fade;
    caps.current.visible = s > 0.01;
  });

  return (
    <group>
      <group ref={left}>
        <mesh geometry={geo.l} material={shell} />
      </group>
      <group ref={right}>
        <mesh geometry={geo.r} material={shell} />
      </group>
      {/* glowing cut faces, shown only while split */}
      <group ref={caps} visible={false}>
        <CutFace material={cap} parent={left} side={-1} />
        <CutFace material={cap} parent={right} side={1} />
      </group>
    </group>
  );
}

/** a disc that follows its half so the cut stays closed */
function CutFace({ material, parent, side }: { material: THREE.Material; parent: MutableRefObject<THREE.Group | null>; side: 1 | -1 }) {
  const m = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const p = parent.current; if (!p || !m.current) return;
    m.current.position.copy(p.position); m.current.rotation.y = p.rotation.y + (side === -1 ? Math.PI / 2 : -Math.PI / 2);
  });
  return <mesh ref={m}><circleGeometry args={[1, 64]} /><primitive object={material} attach="material" /></mesh>;
}

/** additive halo behind the sphere; `level` (0 → ~1.5) is read every frame */
export function Glow({ color, scale, level, gain = 1 }: { color: string; scale: number; level: MutableRefObject<number>; gain?: number }) {
  const map = useMemo(glowTexture, []);
  const mat = useRef<THREE.SpriteMaterial>(null);
  useFrame(({ clock }) => {
    if (mat.current) mat.current.opacity = Math.min(1, level.current * gain * (0.92 + 0.08 * Math.sin(clock.elapsedTime * 1.7)));
  });
  return (
    <sprite scale={[scale, scale, 1]} position={[0, 0, -0.35]} renderOrder={-1}>
      <spriteMaterial ref={mat} map={map} color={color} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
    </sprite>
  );
}
