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
  { id: 'facebook', name: 'فيسبوك', hint: 'أخبار المشاريع وصورها', href: 'https://www.facebook.com/Basamat.alamal.humanitarian' },
  { id: 'instagram', name: 'إنستغرام', hint: 'لقطات من العمل الميداني', href: 'https://www.instagram.com/basamatalamalhumanitarian/' },
  { id: 'youtube', name: 'يوتيوب', hint: 'فيديوهات وتقارير مصوّرة', href: 'https://www.youtube.com/channel/UC_H6i-T9w1p0L6SHHX5bRwA' },
  { id: 'tiktok', name: 'تيك توك', hint: 'مقاطع قصيرة من الميدان', href: 'https://www.tiktok.com/@basmetamalhumanitarian' }
] as const;
