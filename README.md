# موقع مؤسسة بسمة أمل الخيرية

React + TypeScript + Vite، مع مجسّمات ثلاثية الأبعاد حقيقية بـ three.js (عبر React Three Fiber).

## التشغيل

```bash
npm install
npm run dev       # تطوير محلي على http://localhost:5173
npm run build     # بناء النسخة النهائية في مجلد dist
npm run preview   # معاينة النسخة النهائية
```

يتطلب Node 18 أو أحدث.

## هيكل المشروع

```
src/
├── main.tsx / App.tsx        نقطة البداية والتبويبان (الرئيسية / تبرع)
├── config.ts                 معلومات التواصل وروابط السوشيال  ← عدّلي هنا
├── content.ts                كل النصوص والأرقام والمشاريع
├── styles.css                نظام التصميم (ألوان، خطوط، مكوّنات)
├── pages/                    HomePage, DonatePage
├── sections/                 Hero, About, Work, Social, Contact
├── components/               Header, Footer, Modal, Viewer, Icon, ui
├── dialogs/                  نوافذ التفاصيل والكفالة
├── three/                    المجسّمات والدوائر ثلاثية الأبعاد (تُحمَّل عند الحاجة فقط)
└── hooks/                    التنقل بين التبويبات، حجم الشاشة، الحركة
public/img/                   الشعار
legacy-static/                النسخة القديمة (HTML ثابت) للرجوع إليها، يمكن حذفها
```

## تعبئة معلومات التواصل

في `src/config.ts`:

```ts
export const CONFIG = {
  address: 'مكتب دمشق',
  phone: '',                    // رقم الهاتف للعرض
  email: 'support@basmet.org',  // تأكّدي أنه بريد المؤسسة
  whatsapp: ''                  // مثال: 963912345678 (بدون + وبدون صفر)
};
```

- إذا عُبّئ `whatsapp`، نموذج التواصل يفتح واتساب برسالة جاهزة.
- وإلا إذا عُبّئ `email`، يفتح البريد.
- وإذا كان الاثنان فارغين، يعرض النموذج رسالة صريحة بأن الإرسال غير مفعّل (ولا يدّعي النجاح).

روابط فيسبوك/إنستغرام/يوتيوب/تيك توك في نفس الملف (`SOCIAL`).

## النشر

**GitHub Pages (مجاناً):** المسار جاهز في `.github/workflows/deploy.yml`.
ارفعي المشروع على GitHub، ثم Settings ← Pages ← Source: **GitHub Actions**. كل دفعة على `main` تنشر الموقع تلقائياً.

أو شغّلي `npm run build` وارفعي محتوى `dist/` على أي استضافة ثابتة (Netlify, Vercel, cPanel...).
