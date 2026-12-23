# محمد الشيخ — معرض المشاريع والتحميلات

الموقع الرسمي لعرض مشاريع المطوّر **محمد الشيخ** وتحميلها مباشرة (Android APK ونسخ ويب)، بهوية داكنة راقية مع وضع فاتح، عربي RTL بالكامل.

🌐 الموقع: https://mohammadlap.github.io/

## المشاريع المنشورة

| المشروع | الوصف | تحميل Android | نسخة الويب | المستودع |
|---|---|---|---|---|
| **وِرد \| WIRD** v1.5.5 | منصة إسلامية: قرآن، أذكار، مواقيت صلاة وأذان، مسبحة ومتابعة عبادات | [Wird.apk](https://github.com/mohammadlap/Wird/releases/download/v1.5.4/Wird.apk) | https://mohammadlap.github.io/Wird/ | https://github.com/mohammadlap/Wird |
| **لاقِي \| LAQI** v1.0.0 | منصة المفقودات والموجودات — تبدأ في إدلب، مطابقة ذكية ومحادثات دون كشف بيانات التواصل | [LAQI.apk](https://github.com/mohammadlap/LAQI/releases/download/v1.0.0/LAQI.apk) | https://mohammadlap.github.io/LAQI/ | https://github.com/mohammadlap/LAQI |
| **الفحّام \| FAHHAM** v2.2.3 | حجز نقل طلاب الجامعة من بليون إلى إدلب وبالعكس | [Fahham.apk](https://github.com/mohammadlap/Fahham/releases/download/v2.2.3/Fahham.apk) | https://mohammadlap.github.io/Fahham/ | https://github.com/mohammadlap/Fahham |

## هيكل المجلد

- `index.html` — الصفحة الرئيسية (RTL، بطل تعريفي، مشاريع، خدمات، دليل تثبيت، تواصل)
- `css/style.css` — الهوية البصرية (كحلي/فحمي + ذهبي) مع وضعين داكن وفاتح
- `js/app.js` — العرض والبحث والتصفية ونافذة التفاصيل وتبديل المظهر
- `data/projects.js` — كتالوج المشاريع (وِرد، لاقِي، الفحّام) مع لون هوية `accent` لكل مشروع
- `data/developer.js` — بيانات التواصل المعتمدة للمطور لجميع المشاريع
- `assets/projects/<id>/icon-192.png` — أيقونة كل مشروع الحقيقية من مستودعه
- `assets/favicon.svg` — أيقونة الموقع

## إضافة مشروع جديد

1. ارفع ملف `APK` في **GitHub Releases** داخل مستودع المشروع للحصول على رابط تحميل مباشر.
2. انسخ أيقونة المشروع إلى `assets/projects/<id>/icon-192.png`.
3. أضف عنصرًا جديدًا في مصفوفة `window.PROJECTS_CATALOG` داخل `data/projects.js` (نفس بنية المشاريع الحالية، مع `accent` بلون هوية المشروع).
4. ارفع التعديل إلى `main` — سيظهر المشروع تلقائيًا، وتتحدث إحصائيات البطل (العدد وأحدث إصدار) من البيانات نفسها.

## النشر

GitHub Pages من فرع `main` (الجذر) — أي دفع إلى `main` ينشر الموقع على https://mohammadlap.github.io/
