export type OrbKind = 'restore' | 'orphans' | 'health' | 'kitchens' | 'quran';

export interface Tone {
  /** gradient painted on the sphere surface: top → middle → bottom */
  base: [string, string, string];
  text: string;
  glow: string;
  glowCore: string;
  core: string;
  title: string;
  sub: string;
  icon: 'home' | 'hands' | 'health' | 'kitchen' | 'quran';
}

export const TONES: Record<OrbKind, Tone> = {
  restore: {
    base: ['#8EDCC8', '#3E9C86', '#1B5446'], text: '#FFFFFF', glow: '#3FD0B0', glowCore: '#B8FFE9', core: '#E9FFF8',
    title: 'أعمال الترميم', sub: 'مدرسة · منزل', icon: 'home'
  },
  orphans: {
    base: ['#EBF5A8', '#BDD05C', '#7F9334'], text: '#16303F', glow: '#D6EC6A', glowCore: '#FFFFD0', core: '#FFFFE6',
    title: 'كفالة الأيتام', sub: 'حملة كفالة ٥٠٠ يتيم', icon: 'hands'
  },
  health: {
    base: ['#FFB9AE', '#E8695A', '#A23B30'], text: '#FFFFFF', glow: '#FF8A7A', glowCore: '#FFD9D2', core: '#FFF1EE',
    title: 'الرعاية الصحية', sub: 'مراكز وعيادات', icon: 'health'
  },
  kitchens: {
    base: ['#FFE3A0', '#F5B544', '#B97A10'], text: '#3B2606', glow: '#FFC85A', glowCore: '#FFF0C4', core: '#FFF8E0',
    title: 'مطابخ الخير', sub: 'وجبات للأسر', icon: 'kitchen'
  },
  quran: {
    base: ['#9CC4E0', '#3B6A86', '#1B3A4F'], text: '#FFFFFF', glow: '#6FB6E8', glowCore: '#CFE9FF', core: '#EAF5FF',
    title: 'تعليم القرآن', sub: 'معاهد للذكور والإناث', icon: 'quran'
  }
};

/** camera of the shared orb field (narrow fov keeps spheres round at the edges) and the sphere radius as a share of its slot */
export const FIELD_CAM = { z: 12, fov: 20 };
export const ORB_R = 0.36;

/** camera of the full-screen stage */
export const STAGE_CAM = { z: 6, fov: 40 };
