/**
 * إعدادات التواصل — عدّلي هنا فقط ويتحدّث الموقع كله.
 * whatsapp: الرقم بالصيغة الدولية بدون + ولا أصفار بالبداية، مثال: 963912345678
 */
export const CONFIG = {
  address: 'مكتب دمشق',
  phone: '',
  email: 'support@basmet.org',
  whatsapp: ''
};

export const SOCIAL = [
  { id: 'facebook', name: 'فيسبوك', hint: 'أخبار المشاريع وصورها', href: 'https://www.facebook.com/share/1CSgYbhdob/' },
  { id: 'instagram', name: 'إنستغرام', hint: 'لقطات من العمل الميداني', href: 'https://www.instagram.com/basamatalamalhumanitarian' },
] as const;
