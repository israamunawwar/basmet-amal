export type OrbKind = 'restore' | 'orphans';

export interface Tone {
  /** gradient painted on the sphere surface: top → middle → bottom */
  base: [string, string, string];
  text: string;
  glow: string;
  glowCore: string;
  core: string;
  title: string;
  sub: string;
  icon: 'mosque' | 'hands';
}

export const TONES: Record<OrbKind, Tone> = {
  restore: {
    base: ['#8EDCC8', '#3E9C86', '#1B5446'], text: '#FFFFFF', glow: '#3FD0B0', glowCore: '#B8FFE9', core: '#E9FFF8',
    title: 'أعمال الترميم', sub: 'مسجد · ميتم', icon: 'mosque'
  },
  orphans: {
    base: ['#EBF5A8', '#BDD05C', '#7F9334'], text: '#16303F', glow: '#D6EC6A', glowCore: '#FFFFD0', core: '#FFFFE6',
    title: 'كفالة الأيتام', sub: 'حملة كفالة ٥٠٠ يتيم', icon: 'hands'
  }
};

/** camera setups, shared so the overlay sphere can start exactly where the inline one sits */
export const INLINE_CAM = { z: 6.2, fov: 38, radius: 1.45 };
export const STAGE_CAM = { z: 6, fov: 40 };
