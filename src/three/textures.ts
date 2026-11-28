import * as THREE from 'three';
import { TONES, type OrbKind } from './tones';

const ICONS = {
  mosque: 'M14 56V34a18 18 0 0 1 36 0v22M32 16v-6M29 10h6M8 56h48M26 56V44a6 6 0 0 1 12 0v12M54 56V24M51 24h6M54 24v-6',
  hands: 'M32 30c-4-6-14-6-14 2 0 6 8 11 14 15 6-4 14-9 14-15 0-8-10-8-14-2zM6 44l10 8c2 2 5 3 8 3h14M58 44l-10 8c-2 2-5 3-8 3'
};

/**
 * The picture wrapped around the sphere: colour, emblem and title, centred on the front (u = 0.25).
 * Because the sphere later splits down the middle, the title is cut in two — as in the original design.
 */
export function makeOrbTexture(kind: OrbKind): THREE.CanvasTexture {
  const t = TONES[kind];
  const W = 2048, H = 1024;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d')!;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.anisotropy = 8;

  const draw = () => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, t.base[0]); g.addColorStop(0.5, t.base[1]); g.addColorStop(1, t.base[2]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.translate(512, 355); ctx.scale(3.6, 3.6); ctx.translate(-32, -32);
    ctx.strokeStyle = t.text; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.stroke(new Path2D(ICONS[t.icon]));
    if (t.icon === 'hands') { ctx.beginPath(); ctx.arc(32, 12, 4, 0, Math.PI * 2); ctx.stroke(); }
    ctx.restore();

    ctx.fillStyle = t.text; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = '700 118px "IBM Plex Sans Arabic", system-ui, sans-serif';
    ctx.fillText(t.title, 512, 595);
    ctx.font = '500 56px "IBM Plex Sans Arabic", system-ui, sans-serif';
    ctx.globalAlpha = 0.92; ctx.fillText(t.sub, 512, 700); ctx.globalAlpha = 1;
    tex.needsUpdate = true;
  };
  draw();
  // redraw once the Arabic font is really available
  if (document.fonts?.load) {
    Promise.all([
      document.fonts.load('700 118px "IBM Plex Sans Arabic"', t.title),
      document.fonts.load('500 56px "IBM Plex Sans Arabic"', t.sub)
    ]).then(draw).catch(() => {});
  }
  return tex;
}

let glow: THREE.CanvasTexture | null = null;
/** soft white radial falloff, tinted per use through the sprite colour */
export function glowTexture(): THREE.CanvasTexture {
  if (glow) return glow;
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.28, 'rgba(255,255,255,.55)');
  g.addColorStop(0.62, 'rgba(255,255,255,.14)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  glow = new THREE.CanvasTexture(c); glow.colorSpace = THREE.SRGBColorSpace;
  return glow;
}

/** the glowing inside of the sphere: bright centre fading to the sphere's own colour at the rim */
export function capTexture(core: string, edge: string): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  g.addColorStop(0, core); g.addColorStop(0.45, core); g.addColorStop(1, edge);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
