import type { IconName } from './components/Icon';

export const NAV = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'من نحن' },
  { id: 'services', label: 'خدماتنا' },
  { id: 'locations', label: 'أماكن تواجدنا' },
  { id: 'social', label: 'تابعنا' },
  { id: 'contact', label: 'تواصل معنا' }
] as const;

export const STATS = [
  { value: 500, label: 'هدف حملة كفالة الأيتام' },
  { value: 2, label: 'مشروعا ترميم قيد التنفيذ' },
  { value: 5, label: 'محافظات فيها مراكزنا' },
  { text: 'غير ربحية', label: 'كل تبرع يصل إلى مستحقيه' }
] as const;

export const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'heart', title: 'رعاية مستمرة', text: 'نتابع الطفل خطوة بخطوة، فالكفالة التزام طويل الأمد وليست مساعدة عابرة.' },
  { icon: 'home', title: 'أماكن تليق بالناس', text: 'نرمّم المدارس والمنازل التي تخدم أهالي الحي، لتعود أماكن آمنة تليق بالناس.' },
  { icon: 'users', title: 'عمل غير ربحي', text: 'مؤسسة إنسانية غير ربحية، هدفها الوحيد خدمة الناس وإيصال الدعم إلى من يحتاجه.' }
];

export const TEAM: { icon: IconName; title: string }[] = [
  { icon: 'heart', title: 'نشاطات تعليمية وترفيهية هادفة ومخصصة للأطفال.' },
  { icon: 'users', title: 'مبادرات مجتمعية تترك بصمة إيجابية في مجتمعنا.' },
  { icon: 'check', title: 'برامج تدريبية مستمرة لبناء وتطوير قدرات كادرنا.' }
];

export const WORK: { icon: IconName; title: string; text: string; featured?: 'sponsor' | 'donate' }[] = [
  { icon: 'heart', title: 'كفالة الأيتام', featured: 'sponsor', text: 'كفالة شهرية مستمرة تؤمّن للطفل احتياجاته ومتابعته الدراسية، مع زيارات دورية وتقارير للكافل.' },
  { icon: 'home', title: 'ترميم المدارس والمنازل', featured: 'donate', text: 'أعمال بناء وتدعيم وكهرباء ودهان وتجهيز، لإعادة الحياة إلى المدارس والمنازل التي تخدم أهالي الحي.' },
];

export const CENTERS = ['دمشق', 'اللاذقية', 'حلب', 'حمص', 'دير الزور'] as const;

export const JOURNEY = [
  { title: 'دراسة الحالة', text: 'التعرّف على الطفل ووضعه العائلي والمعيشي.' },
  { title: 'التسجيل في القائمة', text: 'تسجيل الطفل في قائمة الانتظار بعد استكمال أوراقه.' },
  { title: 'الربط بكافل', text: 'ربط كل طفل بكافل يتابع معه بشكل شهري.' },
  { title: 'المتابعة والتقارير', text: 'زيارات دورية وتقرير للكافل عن حالة الطفل.' }
];

export const INVOLVE: { icon: IconName; title: string; text: string; cta: string; action: 'sponsor' | 'donate' | 'volunteer' }[] = [
  { icon: 'heart', title: 'اكفل يتيماً', text: 'كفالة شهرية لطفل من قائمة الانتظار، مع تقارير دورية عن حالته.', cta: 'ابدأ الكفالة', action: 'sponsor' },
  { icon: 'home', title: 'ادعم مشروع ترميم', text: 'ساهم في تكلفة مواد أو أعمال ضمن مشروع ترميم قائم.', cta: 'تبرّع للمشاريع', action: 'donate' },
  { icon: 'users', title: 'تطوّع معنا', text: 'انضم إلى فريقنا التطوعي: نشاطات للأطفال، مبادرات مجتمعية، وتدريب مستمر.', cta: 'سجّل كمتطوع', action: 'volunteer' }
];

export interface Project {
  kind: 'school' | 'house';
  title: string;
  place: string;
  desc: string;
  works: string[];
}
export const PROJECTS: Project[] = [
  { kind: 'school', title: 'ترميم المدارس', place: 'درعا ودمشق', desc: 'نرمّم المدارس لتعود صفوفاً آمنة لأطفال الحي.', works: ['ثلاث مدارس في درعا، منها مدرسة العصماء', 'مدرسة عبد الله بن عمر في دمشق'] },
  { kind: 'house', title: 'ترميم المنازل', place: 'حلب', desc: 'نرمّم المنازل لتعود الأسر إلى بيت آمن.', works: ['ترميم شقتين سكنيتين في حلب'] }
];

export const CONTACT_TYPES = ['أرغب بكفالة يتيم', 'أرغب بالتبرع أو دعم أحد المشاريع', 'أرغب بالتطوع', 'استفسار عام'] as const;
export type ContactType = (typeof CONTACT_TYPES)[number];
