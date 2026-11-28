import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

export type ModelKind = 'school' | 'house' | 'heart' | 'campaign';

const C = {
  cream: '#F4EBD6', teal: '#4A9483', tealD: '#2F7564', navy: '#284B62', lime: '#C4D474',
  gold: '#E2B84A', coral: '#E2685B', stone: '#E9DFC8'
};

/** Small mosque: hall, dome, minaret. Fits roughly in a 2-unit box, centred at the origin. */
export function Mosque() {
  return (
    <group position={[0, -0.85, 0]}>
      <mesh position={[0, 0.37, 0]}><boxGeometry args={[1.6, 0.74, 1.25]} /><meshStandardMaterial color={C.cream} roughness={0.6} /></mesh>
      <mesh position={[0, 0.76, 0]}><sphereGeometry args={[0.62, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2]} /><meshStandardMaterial color={C.teal} roughness={0.3} metalness={0.35} /></mesh>
      <mesh position={[0, 1.46, 0]}><cylinderGeometry args={[0.012, 0.012, 0.22, 8]} /><meshStandardMaterial color={C.gold} metalness={0.8} roughness={0.25} /></mesh>
      <mesh position={[0, 1.6, 0]}><sphereGeometry args={[0.04, 12, 12]} /><meshStandardMaterial color={C.gold} metalness={0.8} roughness={0.25} /></mesh>
      <mesh position={[0, 0.26, 0.63]}><boxGeometry args={[0.32, 0.5, 0.03]} /><meshStandardMaterial color={C.navy} roughness={0.5} /></mesh>
      {[-0.55, 0.55].map(x => (
        <mesh key={x} position={[x, 0.42, 0.63]}><boxGeometry args={[0.2, 0.28, 0.03]} /><meshStandardMaterial color={C.tealD} roughness={0.4} /></mesh>
      ))}
      <group position={[0.98, 0, -0.1]}>
        <mesh position={[0, 0.85, 0]}><cylinderGeometry args={[0.1, 0.14, 1.7, 20]} /><meshStandardMaterial color={C.cream} roughness={0.6} /></mesh>
        <mesh position={[0, 1.45, 0]}><cylinderGeometry args={[0.2, 0.2, 0.06, 24]} /><meshStandardMaterial color={C.navy} roughness={0.5} /></mesh>
        <mesh position={[0, 1.78, 0]}><coneGeometry args={[0.13, 0.4, 20]} /><meshStandardMaterial color={C.teal} roughness={0.3} metalness={0.35} /></mesh>
        <mesh position={[0, 2.02, 0]}><sphereGeometry args={[0.03, 10, 10]} /><meshStandardMaterial color={C.gold} metalness={0.8} roughness={0.25} /></mesh>
      </group>
    </group>
  );
}

/** Small school: two wings, central clock tower and a flag. */
export function School() {
  return (
    <group position={[0, -0.8, 0]}>
      <mesh position={[0, 0.4, 0]}><boxGeometry args={[2.2, 0.8, 1.1]} /><meshStandardMaterial color={C.cream} roughness={0.6} /></mesh>
      <mesh position={[0, 0.95, 0]}><boxGeometry args={[0.7, 1.9, 0.9]} /><meshStandardMaterial color={C.stone} roughness={0.6} /></mesh>
      <mesh position={[0, 2.05, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.62, 0.5, 4]} /><meshStandardMaterial color={C.navy} roughness={0.45} /></mesh>
      <mesh position={[0, 1.55, 0.46]}><circleGeometry args={[0.2, 24]} /><meshStandardMaterial color={C.gold} metalness={0.5} roughness={0.3} /></mesh>
      <mesh position={[0, 0.3, 0.5]}><boxGeometry args={[0.34, 0.6, 0.03]} /><meshStandardMaterial color={C.tealD} roughness={0.4} /></mesh>
      {[-0.85, -0.5, 0.5, 0.85].map(x => (
        <mesh key={x} position={[x, 0.48, 0.56]}><boxGeometry args={[0.2, 0.3, 0.03]} /><meshStandardMaterial color={C.teal} roughness={0.25} metalness={0.2} /></mesh>
      ))}
      <mesh position={[0, 2.5, 0]}><cylinderGeometry args={[0.01, 0.01, 0.5, 6]} /><meshStandardMaterial color={C.gold} /></mesh>
      <mesh position={[0.12, 2.64, 0]}><boxGeometry args={[0.24, 0.14, 0.01]} /><meshStandardMaterial color={C.coral} /></mesh>
    </group>
  );
}

/** Small family house. */
export function House() {
  return (
    <group position={[0, -0.75, 0]}>
      <mesh position={[0, 0.42, 0]}><boxGeometry args={[1.6, 0.84, 1.2]} /><meshStandardMaterial color={C.cream} roughness={0.6} /></mesh>
      <mesh position={[0, 1.15, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[1.28, 0.7, 4]} /><meshStandardMaterial color={C.navy} roughness={0.45} /></mesh>
      <mesh position={[0.5, 1.28, -0.2]}><boxGeometry args={[0.18, 0.4, 0.18]} /><meshStandardMaterial color={C.tealD} roughness={0.5} /></mesh>
      <mesh position={[0, 0.3, 0.61]}><boxGeometry args={[0.3, 0.6, 0.03]} /><meshStandardMaterial color={C.lime} roughness={0.4} /></mesh>
      {[-0.52, 0.52].map(x => (
        <mesh key={x} position={[x, 0.48, 0.61]}><boxGeometry args={[0.28, 0.28, 0.03]} /><meshStandardMaterial color={C.teal} roughness={0.25} metalness={0.2} /></mesh>
      ))}
    </group>
  );
}

export function Heart() {
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -1);
    s.bezierCurveTo(-0.2, -0.8, -1.1, -0.2, -1.1, 0.35);
    s.bezierCurveTo(-1.1, 0.85, -0.55, 1.1, 0, 0.55);
    s.bezierCurveTo(0.55, 1.1, 1.1, 0.85, 1.1, 0.35);
    s.bezierCurveTo(1.1, -0.2, 0.2, -0.8, 0, -1);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.36, bevelEnabled: true, bevelSegments: 8, steps: 1, bevelSize: 0.12, bevelThickness: 0.14, curveSegments: 40 });
    g.center();
    return g;
  }, []);
  useLayoutEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} scale={0.72}><meshStandardMaterial color={C.coral} roughness={0.28} metalness={0.1} /></mesh>;
}

/** 500 dots on a sphere — one dot per child of the sponsorship campaign. */
export function Campaign({ count = 500 }: { count?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current; if (!mesh) return;
    const m = new THREE.Matrix4(), col = new THREE.Color();
    const a = new THREE.Color(C.lime), b = new THREE.Color('#E8F0B8'), c = new THREE.Color(C.teal);
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
      m.makeTranslation(Math.cos(th) * r * 1.2, y * 1.2, Math.sin(th) * r * 1.2);
      mesh.setMatrixAt(i, m);
      col.copy(a).lerp(i % 11 === 0 ? c : b, (i * 0.37) % 1 * 0.6);
      mesh.setColorAt(i, col);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.055, 14, 14]} />
      <meshStandardMaterial roughness={0.3} metalness={0.05} />
    </instancedMesh>
  );
}

export function Model({ kind }: { kind: ModelKind }) {
  switch (kind) {
    case 'school': return <School />;
    case 'house': return <House />;
    case 'heart': return <Heart />;
    case 'campaign': return <Campaign />;
  }
}
