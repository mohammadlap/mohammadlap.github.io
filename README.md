# مركز المشاريع والتحميلات — محمد الشيخ

موقع ويب مستقل بطابع تقني حديث لعرض وتحميل المشاريع والتطبيقات الرسمية مباشرة عبر المتصفح (Chrome وجميع المتصفحات).

## هيكل المجلد
- `index.html` — الصفحة الرئيسية المتجاوبة (RTL)
- `css/style.css` — التصميم التقني الحديث مع دعم الوضعين الداكن والفاتح
- `js/app.js` — منطق العرض والبحث والتصفية ونافذة التفاصيل
- `data/projects.js` — كتالوج المشاريع (مُضاف إليه حالياً تطبيق **وِرد | WIRD** بروابطه الفعلية)
- `data/developer.js` — بيانات التواصل المعتمدة للمطور (WhatsApp / Facebook / Instagram / GitHub) لجميع المشاريع
- `assets/projects/wird/` — أيقونات تطبيق وِرد

---

## طريقة نشر الموقع على الإنترنت (GitHub Pages مجاناً)

1. أنشئ مستودعاً جديداً عاماً (Public) على GitHub (مثلاً باسم `projects` أو `mohammadlap.github.io`).
2. ارفع محتويات هذا المجلد إلى فرع `main` عبر الأوامر التالية من داخل هذا المجلد:
   ```bash
   git init
   git add .
   git commit -m "feat: initial projects hub with WIRD"
   git branch -M main
   git remote add origin https://github.com/mohammadlap/<REPO_NAME>.git
   git push -u origin main
   ```
3. من إعدادات المستودع على GitHub:
   **Settings ← Pages ← Source: Deploy from a branch ← main / (root) ← Save**
4. سيصبح موقعك متاحاً فوراً للجميع عبر الرابط:
   `https://mohammadlap.github.io/<REPO_NAME>/` (أو `https://mohammadlap.github.io/` إذا كان اسم المستودع `mohammadlap.github.io`).

---

## طريقة إضافة مشروع جديد وملفات التحميل
1. ارفع ملف البرنامج (`APK` أو `ZIP` أو `EXE`) في **GitHub Releases** داخل مستودع ذلك المشروع لتحصل على رابط تحميل مباشر للملف حتى 2 جيجابايت مجاناً.
2. افتح `data/projects.js` وانسخ كائن المشروع داخل مصفوفة `window.PROJECTS_CATALOG` مع تحديث العنوان، الوصف، رقم الإصدار، الحجم، وروابط التحميل.
3. ارفع التعديل إلى GitHub ليظهر المشروع تلقائياً في الموقع.
