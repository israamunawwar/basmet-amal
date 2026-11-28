import type { IconName } from '../components/Icon';

export type CityKey = 'damascus' | 'aleppo' | 'homs' | 'latakia' | 'deir' | 'daraa';

/** `center` = the foundation has centres there; Daraa is only a restoration site. */
export const CITIES: { key: CityKey; name: string; center: boolean; gov: string }[] = [
  { key: 'damascus', name: 'دمشق', center: true, gov: 'Damascus' },
  { key: 'aleppo', name: 'حلب', center: true, gov: 'Aleppo' },
  { key: 'homs', name: 'حمص', center: true, gov: 'Homs' },
  { key: 'latakia', name: 'اللاذقية', center: true, gov: 'Lattakia' },
  { key: 'deir', name: 'دير الزور', center: true, gov: 'Deir-ez-Zor' },
  { key: 'daraa', name: 'درعا', center: false, gov: "Dar'a" }
];
export const cityName = (k: CityKey) => CITIES.find(c => c.key === k)!.name;

export interface ServiceItem { text: string; city: CityKey }
export interface ServiceGroup { id: string; icon: IconName; title: string; lead: string; items: ServiceItem[] }

export const SERVICES: ServiceGroup[] = [
  {
    id: 'health', icon: 'plus', title: 'الرعاية الصحية', lead: 'مراكز وعيادات تخدم المرضى والأطفال وكبار السن.',
    items: [
      { text: 'مستوصف القصّار', city: 'aleppo' },
      { text: 'عيادة بسمة أمل', city: 'homs' },
      { text: 'مركز علاج وظيفي لأطفال متلازمة داون', city: 'latakia' },
      { text: 'مركز علاج فيزيائي', city: 'latakia' },
      { text: 'مركز الأطراف الصناعية', city: 'damascus' },
      { text: 'توزيع أدوية شهرية للأمراض المزمنة لكبار السن (في اللاذقية حصراً)', city: 'latakia' }
    ]
  },
  {
    id: 'kitchens', icon: 'heart', title: 'مطابخ الخير', lead: 'وجبات تصل إلى الأسر التي تحتاجها.',
    items: [
      { text: 'مطبخ الخير', city: 'latakia' },
      { text: 'مطبخ الخير', city: 'homs' }
    ]
  },
  {
    id: 'quran', icon: 'users', title: 'تعليم القرآن الكريم', lead: 'معاهد لتحفيظ القرآن وتعليمه للذكور والإناث.',
    items: [
      { text: 'معهد تحفيظ القرآن الكريم', city: 'deir' },
      { text: 'معهد قرآن للذكور', city: 'latakia' },
      { text: 'معهد قرآن للإناث', city: 'latakia' }
    ]
  },
  {
    id: 'restore', icon: 'home', title: 'ترميم المدارس والمنازل', lead: 'نرمّم الأماكن التي تخدم أهالي الحي.',
    items: [
      { text: 'ترميم ثلاث مدارس، منها مدرسة العصماء', city: 'daraa' },
      { text: 'ترميم مدرسة عبد الله بن عمر', city: 'damascus' },
      { text: 'ترميم شقتين سكنيتين', city: 'aleppo' }
    ]
  }
];

export const SERVICE_COUNT = SERVICES.reduce((n, g) => n + g.items.length, 0);
