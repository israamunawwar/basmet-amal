import type { IconName } from './components/Icon';

export const NAV = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'من نحن' },
  { id: 'work', label: 'مجالات عملنا' },
  { id: 'social', label: 'تابعنا' },
  { id: 'contact', label: 'تواصل معنا' }
] as const;

export const STATS = [
  { value: 500, label: 'هدف حملة كفالة الأيتام' },
  { value: 2, label: 'مشروعا ترميم قيد التنفيذ' },
  { text: 'دمشق', label: 'مقرّ المؤسسة' },
  { text: 'تطوعي', label: 'عمل قائم على المتطوعين' }
] as const;

export const VALUES: { icon: IconName; title: string; text: string }[] = [
  { icon: 'heart', title: 'رعاية مستمرة', text: 'نتابع الطفل خطوة بخطوة، فالكفالة التزام طويل الأمد وليست مساعدة عابرة.' },
  { icon: 'home', title: 'أماكن تليق بالناس', text: 'نرمّم المساجد والمياتم والأماكن التي تجمع أهل الحي وتخدمهم.' },
  { icon: 'users', title: 'فريق من المتطوعين', text: 'شباب وشابات من دمشق يعملون بإخلاص وبمتابعة ميدانية منتظمة.' }
];

export const WORK: { icon: IconName; title: string; text: string; featured?: 'sponsor' | 'donate' }[] = [
  { icon: 'heart', title: 'كفالة الأيتام', featured: 'sponsor', text: 'كفالة شهرية مستمرة تؤمّن للطفل احتياجاته ومتابعته الدراسية، مع زيارات دورية وتقارير للكافل.' },
  { icon: 'home', title: 'ترميم المساجد والمياتم', featured: 'donate', text: 'أعمال بناء وتدعيم وكهرباء ودهان وتجهيز، لإعادة الحياة إلى الأماكن التي تخدم أهل الحي والأطفال.' },
  { icon: 'plus', title: 'خدمات طبية مجانية', text: 'رعاية صحية للأيتام وأسرهم.' },
  { icon: 'bolt', title: 'استجابة طارئة', text: 'تحرّك سريع في الأزمات والكوارث.' },
  { icon: 'user', title: 'تمكين المرأة', text: 'فرص عيش ومشاريع منتجة للأسر.' },
  { icon: 'building', title: 'بيوت ومدارس', text: 'إعادة تأهيل مساحات السكن والتعليم.' }
];

export const JOURNEY = [
  { title: 'دراسة الحالة', text: 'التعرّف على الطفل ووضعه العائلي والمعيشي.' },
  { title: 'التسجيل في القائمة', text: 'تسجيل الطفل في قائمة الانتظار بعد استكمال أوراقه.' },
  { title: 'الربط بكافل', text: 'ربط كل طفل بكافل يتابع معه بشكل شهري.' },
  { title: 'المتابعة والتقارير', text: 'زيارات دورية وتقرير للكافل عن حالة الطفل.' }
];

export const INVOLVE: { icon: IconName; title: string; text: string; cta: string; action: 'sponsor' | 'donate' | 'volunteer' }[] = [
  { icon: 'heart', title: 'اكفل يتيماً', text: 'كفالة شهرية لطفل من قائمة الانتظار، مع تقارير دورية عن حالته.', cta: 'ابدأ الكفالة', action: 'sponsor' },
  { icon: 'home', title: 'ادعم مشروع ترميم', text: 'ساهم في تكلفة مواد أو أعمال ضمن مشروع ترميم قائم.', cta: 'تبرّع للمشاريع', action: 'donate' },
  { icon: 'users', title: 'تطوّع معنا', text: 'انضم إلى فريق المتطوعين في الفعاليات والمتابعة الميدانية.', cta: 'سجّل كمتطوع', action: 'volunteer' }
];

export interface Project {
  kind: 'mosque' | 'orphanage';
  title: string;
  place: string;
  desc: string;
  works: string[];
}
export const PROJECTS: Project[] = [
  { kind: 'mosque', title: 'ترميم مسجد', place: 'اسم المسجد والمنطقة — قيد الإضافة', desc: 'ستُنشر هنا نبذة عن حالة المسجد قبل الترميم، وما تم إنجازه، وأثره على أهل الحي.', works: ['أعمال البناء والتدعيم', 'الكهرباء والإنارة', 'الدهان والتجهيز الداخلي'] },
  { kind: 'orphanage', title: 'ترميم ميتم', place: 'اسم الميتم والمنطقة — قيد الإضافة', desc: 'ستُنشر هنا نبذة عن حالة الميتم قبل الترميم، وما تغيّر في حياة الأطفال بعده.', works: ['غرف النوم والمرافق', 'التدفئة والعزل', 'مساحة اللعب والدراسة'] }
];
export const STAGES = ['تقييم الأضرار', 'التخطيط والتكلفة', 'التنفيذ', 'التسليم'];

export const CONTACT_TYPES = ['أرغب بكفالة يتيم', 'أرغب بالتبرع أو دعم مشروع ترميم', 'أرغب بالتطوع', 'استفسار عام'] as const;
export type ContactType = (typeof CONTACT_TYPES)[number];
