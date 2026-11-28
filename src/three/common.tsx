import { useEffect, useRef, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/** Soft studio reflections generated in-browser — no HDR download, works offline. */
export function Studio({ intensity = 1 }: { intensity?: number }) {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = intensity;
    return () => { scene.environment = null; env.dispose(); pmrem.dispose(); };
  }, [gl, scene, intensity]);
  return null;
}

export const Lights = () => (
  <>
    <ambientLight intensity={0.45} />
    <directionalLight position={[3, 4, 5]} intensity={2.4} />
    <directionalLight position={[-4, -1, -2]} intensity={0.9} color="#9FD3C4" />
  </>
);

/** Spins slowly and can be dragged horizontally. Vertical swipes still scroll the page (touch-action: pan-y). */
export function DragRotate({ children, auto = 0.45, reduced = false }: { children: ReactNode; auto?: number; reduced?: boolean }) {
  const group = useRef<THREE.Group>(null);
  const drag = useRef({ down: false, x: 0, vel: 0 });
  const { gl, invalidate } = useThree();

  useEffect(() => {
    const el = gl.domElement, d = drag.current;
    const down = (e: PointerEvent) => { d.down = true; d.x = e.clientX; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!d.down || !group.current) return;
      const dx = e.clientX - d.x; d.x = e.clientX;
      group.current.rotation.y += dx * 0.012; d.vel = dx * 0.012;
      invalidate();
    };
    const up = () => { d.down = false; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); };
  }, [gl, invalidate]);

  useFrame((_, dt) => {
    const g = group.current; if (!g || reduced) return;
    const d = drag.current;
    if (!d.down) { g.rotation.y += (auto + d.vel * 40) * dt; d.vel *= 0.92; }
  });
  return <group ref={group}>{children}</group>;
}
