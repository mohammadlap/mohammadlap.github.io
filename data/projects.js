/* ==========================================================================
   كتالوج المشاريع والتطبيقات الرسمية
   لإضافة مشروع جديد لاحقاً: أضف عنصراً جديداً داخل المصفوفة التالية فقط.
   accent: لون هوية المشروع (يُستخدم في البطاقة ونافذة التفاصيل).
   ========================================================================== */

window.PROJECTS_CATALOG = [
  {
    id: 'wird',
    title: 'وِرد | WIRD',
    tagline: 'منصة إسلامية متكاملة للمسبحة والقرآن الكريم والأذكار ومواقيت الصلاة',
    description:
      'تطبيق وِرد يجمع تلاوة القرآن الكريم بالرسم العثماني والاستماع مع مؤقت نوم، مواقيت الصلاة والأذان مع إشعار وويدجت للشاشة الرئيسية، مكتبة الأذكار والأحاديث الصحيحة، ومتابعة العبادات اليومية مع مزامنة سحابية آمنة وعمل كامل دون إنترنت.',
    category: 'تطبيقات إسلامية',
    status: 'متاح للتحميل',
    version: 'v1.5.5',
    size: '4.6 MB',
    updatedAt: '2026-12-21',
    platforms: ['Android APK', 'تطبيق ويب PWA'],
    icon: './assets/projects/wird/icon-192.png',
    accent: { primary: '#1E7A4F', secondary: '#C9A227' },
    primaryDownload: {
      label: 'تحميل تطبيق Android (APK)',
      url: 'https://github.com/mohammadlap/Wird/releases/download/v1.5.4/Wird.apk',
      meta: 'Android 7.0+ • إصدار موقّع v1.5.5'
    },
    secondaryLinks: [
      { label: 'فتح نسخة الويب', url: 'https://mohammadlap.github.io/Wird/' },
      { label: 'صفحة الإصدار', url: 'https://github.com/mohammadlap/Wird/releases/tag/v1.5.4' },
      { label: 'المستودع على GitHub', url: 'https://github.com/mohammadlap/Wird' }
    ],
    features: [
      'القرآن الكريم كاملاً (قراءة بالرسم العثماني + استماع لعدة قراء مع مؤقت إيقاف)',
      'مواقيت الصلاة والأذان مع ويدجت الشاشة الرئيسية وإشعار عداد تنازلي',
      'المسبحة الذكية، حصن المسلم، الأحاديث الصحيحة، ومتابعة الورد والختمة',
      'مزامنة سحابية للحساب مع دعم العمل الكامل دون إنترنت'
    ]
  },
  {
    id: 'laqi',
    title: 'لاقِي | LAQI',
    tagline: 'منصة المفقودات والموجودات — تبدأ في إدلب، لأن لكل مفقود صاحبًا يبحث عنه',
    description:
      'منصة خدمية لنشر بلاغات المفقود والموجود بصور وتصنيفات وموقع تقريبي يحفظ الخصوصية، مع مطابقة ذكية بأوزان مدروسة تقترح البلاغات المتشابهة دون أن تكون إثبات ملكية، ومحادثات فورية بين أصحاب البلاغات دون كشف البريد أو الهاتف، واستعادة منظمة بأسئلة تحقق وتأكيد من الطرفين.',
    category: 'منصات خدمية',
    status: 'متاح للتحميل',
    version: 'v1.0.0',
    size: '7.6 MB',
    updatedAt: '2026-12-22',
    platforms: ['Android APK', 'تطبيق ويب'],
    icon: './assets/projects/laqi/icon-192.png',
    accent: { primary: '#0D4B43', secondary: '#C49B4E' },
    primaryDownload: {
      label: 'تحميل تطبيق Android (APK)',
      url: 'https://github.com/mohammadlap/LAQI/releases/download/v1.0.0/LAQI.apk',
      meta: 'Android • إصدار v1.0.0'
    },
    secondaryLinks: [
      { label: 'فتح نسخة الويب', url: 'https://mohammadlap.github.io/LAQI/' },
      { label: 'صفحة الإصدار', url: 'https://github.com/mohammadlap/LAQI/releases/tag/v1.0.0' },
      { label: 'المستودع على GitHub', url: 'https://github.com/mohammadlap/LAQI' }
    ],
    features: [
      'بلاغات مفقود / موجود بصور متعددة وتصنيفات ولون وعلامة وموقع تقريبي على الخريطة',
      'مطابقة ذكية بأوزان (التصنيف، الوصف، الموقع، اللون، التاريخ، العلامة) — اقتراح فقط، ليست إثبات ملكية',
      'محادثات فورية نصًا وصورًا دون كشف البريد أو الهاتف، واستعادة منظمة بأسئلة تحقق من الملكية',
      'تنبيه «راقب منطقتي»، بطاقة مشاركة برمز QR، ومسودات تعمل دون إنترنت',
      'عربي / إنجليزي، وضع فاتح وداكن، وخصوصية صارمة للموقع والبيانات'
    ]
  },
  {
    id: 'fahham',
    title: 'الفحّام | FAHHAM',
    tagline: 'حجز نقل طلاب الجامعة من بليون إلى إدلب وبالعكس',
    description:
      'منصة حجز مقاعد نقل جامعي تتيح للطالب حجز مقعده لليوم التالي على رحلات ثابتة وإضافية، مع نقاط صعود ونزول محددة وعدد المقاعد المتاحة لكل رحلة، وأدوار منظمة للمدير والسائق والطالب تسهّل فرز الركاب وإدارة الرحلات.',
    category: 'نقل جامعي',
    status: 'متاح للتحميل',
    version: 'v2.2.3',
    size: '4.5 MB',
    updatedAt: '2026-12-18',
    platforms: ['Android APK', 'تطبيق ويب PWA'],
    icon: './assets/projects/fahham/icon-192.png',
    accent: { primary: '#07332F', secondary: '#0E7C66', highlight: '#FF7A45' },
    primaryDownload: {
      label: 'تحميل تطبيق Android (APK)',
      url: 'https://github.com/mohammadlap/Fahham/releases/download/v2.2.3/Fahham.apk',
      meta: 'Android • إصدار v2.2.3'
    },
    secondaryLinks: [
      { label: 'فتح نسخة الويب', url: 'https://mohammadlap.github.io/Fahham/' },
      { label: 'صفحة الإصدار', url: 'https://github.com/mohammadlap/Fahham/releases/tag/v2.2.3' },
      { label: 'المستودع على GitHub', url: 'https://github.com/mohammadlap/Fahham' }
    ],
    features: [
      'حجز مقعد لليوم التالي على رحلات ثابتة: 07:00 ذهابًا و15:00 عودة، ورحلات إضافية عند الحاجة',
      'نقاط صعود ونزول محددة، مع عرض المقاعد المتاحة لكل رحلة قبل الحجز',
      'أدوار مدير / سائق / طالب، وفرز ركاب كل رحلة للسائق',
      'تسجيل دخول عبر Google أو البريد الإلكتروني'
    ]
  }
];
