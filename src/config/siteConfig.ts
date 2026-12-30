export type Lang = 'ar' | 'en';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface ProjectScreen {
  id: string;
  avif: string;
  webp: string;
  title: BilingualText;
  caption: BilingualText;
  isMobile?: boolean;
}

export interface ProjectConfig {
  id: string;
  index: string;
  accent: 'lime' | 'coral';
  codeName: string;
  fullName: BilingualText;
  shortDesc: BilingualText;
  overview: BilingualText;
  features: BilingualText[];
  tech: string[];
  platform: BilingualText;
  mockupLabel: BilingualText;
  screens: ProjectScreen[];
  phoneScreenId: string;
}

export interface AICapability {
  id: string;
  index: string;
  icon: string;
  status: 'practicing' | 'exploring';
  titleEn: string;
  titleAr: string;
  desc: BilingualText;
  note: BilingualText;
  vizType: 'orbit' | 'nodes' | 'prompt' | 'flow' | 'grid' | 'pulse' | 'wave' | 'frames' | 'aperture' | 'sync' | 'compass';
}

export interface ToolGroup {
  id: string;
  titleEn: string;
  desc: BilingualText;
  tools: { id: string; label: string }[];
}

export interface BuildStep {
  code: string;
  en: string;
  title: BilingualText;
  desc: BilingualText;
  detail: BilingualText;
  icon: string;
}

export const SITE_CONFIG = {
  brand: 'HAMIDDEV',
  owner: {
    ar: 'حامد جسار (Hamid Jassar)',
    en: 'Hamid Jassar',
  },
  email: 'hello@hamiddev.studio',
  socials: {
    github: 'https://github.com/devhamid24-blip',
    linkedin: 'https://linkedin.com/',
    x: 'https://x.com/',
  },
  projects: [
    {
      id: 'dar-al-quran',
      index: '01',
      accent: 'lime',
      codeName: 'DAR AL-QURAN',
      fullName: {
        ar: 'نظام إدارة دور القرآن الكريم والحلقات التعليمية',
        en: 'QURAN CENTER MANAGEMENT SYSTEM',
      },
      shortDesc: {
        ar: 'منظومة رقمية متكاملة لإدارة الحلقات والمعلمين والطلاب ومتابعة الحفظ والمراجعة والحضور والسلوك.',
        en: 'A unified digital platform for Quran centers to organize study circles, teachers, student memorization, attendance, and behavior.',
      },
      overview: {
        ar: 'صُمم النظام ليكون أداة يومية موثوقة لمديري دور القرآن الكريم والمعلمين؛ يربط بين إدارة الحلقات، وتوزيع الصلاحيات، ومتابعة الحفظ والمراجعة وتسجيل الأخطاء بدقة، إضافة إلى توثيق الحضور والانصراف والسلوك، وإتاحة متابعة أولياء الأمور لبيانات أبنائهم ضمن صلاحيات محددة.',
        en: 'Built as a dependable daily platform for Quran center directors and teachers. It connects circle organization, role-based access, precise memorization and revision tracking with error logs, arrival/departure timestamps, behavior tracking, and scoped parent visibility.',
      },
      features: [
        { ar: 'إدارة الحلقات القرآنية وجداولها وسعتها.', en: 'Quran circles management, schedules & capacity.' },
        { ar: 'إدارة المعلمين وتوزيع الصلاحيات بدقة.', en: 'Teachers management & role-based permissions.' },
        { ar: 'تسجيل الطلاب وتنظيم بياناتهم في الحلقات.', en: 'Student enrollment & structured circle assignment.' },
        { ar: 'متابعة الحفظ والمراجعة اليومية بالسور والآيات.', en: 'Daily memorization & revision tracking by Surah/Ayah.' },
        { ar: 'تسجيل الأخطاء وتصنيفها (حفظ، تجويد، نطق).', en: 'Error logging by category (memory, Tajweed, pronunciation).' },
        { ar: 'متابعة الحضور والغياب بدقة واستمرارية.', en: 'Consistent attendance & absence tracking.' },
        { ar: 'متابعة السلوك والملاحظات التربوية للطالب.', en: 'Student behavior & educational notes tracking.' },
        { ar: 'تسجيل أوقات الانضمام والمغادرة الفعلي.', en: 'Arrival & departure timestamp recording.' },
        { ar: 'متابعة بيانات الطلاب من قِبل أولياء الأمور وفق الصلاحيات.', en: 'Parent portal view scoped strictly by permissions.' },
        { ar: 'تصميم يدعم مفهوم العمل دون اتصال والمزامنة عند توفر الإنترنت (عند تفعيلها في النسخة الفعلية).', en: 'Architecture designed to support offline-first sync when enabled in the live build.' },
      ],
      tech: ['Flutter', 'C#', 'SQL Server', 'Oracle DB', 'REST API', 'Offline Sync Concept'],
      platform: { ar: 'ويب + تطبيق هاتف', en: 'Web + Mobile App' },
      mockupLabel: { ar: 'صور تصورية (Mockups)', en: 'Conceptual Mockups' },
      phoneScreenId: 'dar-mobile',
      screens: [
        {
          id: 'dar-dashboard',
          avif: './assets/mockups/dar_dashboard.avif',
          webp: './assets/mockups/dar_dashboard.webp',
          title: { ar: 'لوحة تحكم المدير', en: 'Admin Dashboard' },
          caption: { ar: 'واجهة تصورية للوحة المدير تعرض إحصائيات الحلقات والطلاب والحضور وتقدم الحفظ الأسبوعي.', en: 'Conceptual admin dashboard showcasing circles, students, attendance rate, and weekly memorization trends.' },
        },
        {
          id: 'dar-circles',
          avif: './assets/mockups/dar_circles.avif',
          webp: './assets/mockups/dar_circles.webp',
          title: { ar: 'إدارة الحلقات', en: 'Circles Management' },
          caption: { ar: 'واجهة تصورية لتنظيم الحلقات القرآنية، أوقاتها، المعلم المسؤول، ونسب الاستيعاب والدقة.', en: 'Conceptual screen for organizing study circles, session times, teachers, and capacity bars.' },
        },
        {
          id: 'dar-teachers',
          avif: './assets/mockups/dar_teachers_students.avif',
          webp: './assets/mockups/dar_teachers_students.webp',
          title: { ar: 'المعلمون والطلاب والصلاحيات', en: 'Teachers, Students & Roles' },
          caption: { ar: 'واجهة تصورية لدليل المعلمين والطلاب مع لوحة جانبية لإدارة صلاحيات ولي الأمر والحضور.', en: 'Conceptual directory displaying teachers, students, role badges, and parent-portal permission toggles.' },
        },
        {
          id: 'dar-memorization',
          avif: './assets/mockups/dar_memorization.avif',
          webp: './assets/mockups/dar_memorization.webp',
          title: { ar: 'متابعة الحفظ والمراجعة', en: 'Memorization & Revision' },
          caption: { ar: 'واجهة تصورية لتتبع نطاق الآيات، تسجيل الأخطاء (حفظ/تجويد/نطق)، وتقييم الجلسة.', en: 'Conceptual tracking workspace with verse range timeline, error counters, and session accuracy gauge.' },
        },
        {
          id: 'dar-reports',
          avif: './assets/mockups/dar_reports.avif',
          webp: './assets/mockups/dar_reports.webp',
          title: { ar: 'تقارير الأداء والحضور', en: 'Performance Reports' },
          caption: { ar: 'واجهة تصورية لخريطة الحضور الشهرية ومقارنة الحفظ بالمراجعة وسجل أوقات الدخول والمغادرة.', en: 'Conceptual analytics view with monthly attendance heatmap, behavior ratings, and arrival/departure logs.' },
        },
        {
          id: 'dar-mobile',
          avif: './assets/mockups/dar_mobile.avif',
          webp: './assets/mockups/dar_mobile.webp',
          title: { ar: 'واجهة تطبيق الهاتف', en: 'Mobile App Interface' },
          caption: { ar: 'واجهة تصورية لهاتف المعلم لمتابعة الحلقة اليومية والحضور وتسجيل الأخطاء السريع.', en: 'Conceptual teacher mobile app view showing daily memorization target, quick actions, and upcoming circles.' },
          isMobile: true,
        },
      ],
    },
    {
      id: 'product-validation',
      index: '02',
      accent: 'coral',
      codeName: 'PRODUCT VALIDATION',
      fullName: {
        ar: 'تطبيق فحص والتحقق من بيانات المنتجات',
        en: 'PRODUCT CHECKING & VALIDATION APPLICATION',
      },
      shortDesc: {
        ar: 'تطبيق عملي للتحقق من بيانات المنتجات وفحص صلاحيتها وتنظيم سجل الدفعات والمراجعة.',
        en: 'A practical application to scan product data, validate expiration rules, and keep a structured inspection log.',
      },
      overview: {
        ar: 'يهدف هذا التطبيق إلى تبسيط عملية فحص المنتجات والتأكد من سلامة بياناتها وصلاحيتها بدقة وسرعة. يجمع بين المسح الضوئي أو الإدخال اليدوي، وتطبيق قواعد تحقق واضحة تُظهر حالة المنتج (صالح / قرب انتهاء / منتهي)، مع حفظ سجل منظم قابل للبحث والمراجعة.',
        en: 'Designed to streamline product inspection and expiration checking. It supports quick scanning or manual metadata entry, applies deterministic validation rules (Valid / Expiring Soon / Expired), and preserves a searchable inspection history.',
      },
      features: [
        { ar: 'شاشة بداية احترافية واضحة ومهيأة للعمل الفوري.', en: 'Clean branded launch screen ready for immediate scanning.' },
        { ar: 'واجهة فحص المنتج مع قراءة الباركود وعرض البيانات المستخرجة.', en: 'Barcode/QR scanning viewfinder with instant parsed preview.' },
        { ar: 'نموذج إدخال بيانات المنتج مع تحقق فوري من صحة الحقول.', en: 'Structured product data entry with inline rule validation.' },
        { ar: 'نتيجة تحقق واضحة (صالح / قرب الانتهاء / منتهي) مع عداد أيام.', en: 'Clear validation verdict (Valid / Expiring Soon / Expired) with countdown.' },
        { ar: 'سجل منتجات منظم قابل للبحث والتصفية ومراجعة التاريخ.', en: 'Searchable audit history log with batch and status filters.' },
        { ar: 'تجربة هاتف عملية ومباشرة لعمليات الفحص الميداني.', en: 'Fast handheld mobile experience built for field checks.' },
      ],
      tech: ['Flutter', 'C#', 'SQL', 'Database Design', 'Barcode / QR Logic', 'Validation Rules'],
      platform: { ar: 'سطح مكتب + هاتف', en: 'Desktop + Mobile' },
      mockupLabel: { ar: 'صور تصورية (Mockups)', en: 'Conceptual Mockups' },
      phoneScreenId: 'prod-mobile',
      screens: [
        {
          id: 'prod-splash',
          avif: './assets/mockups/prod_splash.avif',
          webp: './assets/mockups/prod_splash.webp',
          title: { ar: 'شاشة البداية', en: 'Launch & Splash' },
          caption: { ar: 'واجهة تصورية لشاشة بداية تطبيق التحقق من المنتجات مع مؤشرات جاهزية محرك الفحص.', en: 'Conceptual splash screen displaying the ValidCheck aperture mark and scanner readiness status.' },
        },
        {
          id: 'prod-scan',
          avif: './assets/mockups/prod_scan.avif',
          webp: './assets/mockups/prod_scan.webp',
          title: { ar: 'شاشة فحص المنتج', en: 'Product Scanner' },
          caption: { ar: 'واجهة تصورية لمسح باركود المنتج واستخراج رقم الدفعة وتاريخ الصلاحية فورياً.', en: 'Conceptual camera viewfinder scanning an EAN-13 label with live extracted metadata panel.' },
        },
        {
          id: 'prod-entry',
          avif: './assets/mockups/prod_entry.avif',
          webp: './assets/mockups/prod_entry.webp',
          title: { ar: 'إدخال بيانات المنتج', en: 'Product Data Entry' },
          caption: { ar: 'واجهة تصورية لنموذج إدخال البيانات مع فحص مسبق لصحة التواريخ والرمز وعدم التكرار.', en: 'Conceptual product entry form with live pre-flight checks for checksum, dates, and duplicate lots.' },
        },
        {
          id: 'prod-result',
          avif: './assets/mockups/prod_result.avif',
          webp: './assets/mockups/prod_result.webp',
          title: { ar: 'نتيجة التحقق', en: 'Validation Verdict' },
          caption: { ar: 'واجهة تصورية لنتيجة الفحص النهائية مع مؤشر المدة المتبقية وقائمة الامتثال.', en: 'Conceptual verdict screen showing VALID status, shelf-life progress gauge, and compliance checklist.' },
        },
        {
          id: 'prod-history',
          avif: './assets/mockups/prod_history.avif',
          webp: './assets/mockups/prod_history.webp',
          title: { ar: 'سجل المنتجات', en: 'Product History Log' },
          caption: { ar: 'واجهة تصورية لسجل المنتجات المفحوصة مع مؤشرات الحالة وتصفية الدفعات.', en: 'Conceptual searchable product history table with status metrics and batch timestamps.' },
        },
        {
          id: 'prod-mobile',
          avif: './assets/mockups/prod_mobile.avif',
          webp: './assets/mockups/prod_mobile.webp',
          title: { ar: 'واجهة تطبيق الهاتف', en: 'Mobile App Interface' },
          caption: { ar: 'واجهة تصورية للهاتف تعرض آخر فحص وأزرار المسح السريع والإدخال اليدوي.', en: 'Conceptual mobile interface highlighting latest valid check, quick scan CTA, and recent inspections.' },
          isMobile: true,
        },
      ],
    },
  ] as ProjectConfig[],

  aiCapabilities: [
    {
      id: 'gen-ai',
      index: '01',
      icon: 'spark',
      status: 'practicing',
      titleEn: 'Generative AI',
      titleAr: 'الذكاء الاصطناعي التوليدي',
      desc: {
        ar: 'أستخدم أدوات الذكاء الاصطناعي التوليدي يومياً لدعم التفكير الإبداعي، صياغة الأفكار، وتسريع إنتاج النماذج الأولية.',
        en: 'Used daily to accelerate ideation, creative direction, prototyping, and structured problem exploration.',
      },
      note: { ar: 'ممارسة يومية • بدون ادعاء بناء نماذج أساسية من الصفر', en: 'Daily practice • Applied usage, not claiming foundation-model research' },
      vizType: 'orbit',
    },
    {
      id: 'ai-dev',
      index: '02',
      icon: 'code',
      status: 'practicing',
      titleEn: 'AI-Assisted Software Development',
      titleAr: 'تطوير البرمجيات بمساعدة الذكاء الاصطناعي',
      desc: {
        ar: 'توظيف مساعدات البرمجة لتسريع كتابة الكود، مراجعة البنية، واكتشاف الأخطاء مع بقاء القرار الهندسي والتحقق البشري أساساً.',
        en: 'Pairing coding assistants with engineering judgment for faster scaffolding, refactoring, debugging, and code review.',
      },
      note: { ar: 'ممارسة فعلية في بناء وتطوير المشاريع', en: 'Active practice across portfolio and system projects' },
      vizType: 'nodes',
    },
    {
      id: 'prompt-eng',
      index: '03',
      icon: 'terminal',
      status: 'practicing',
      titleEn: 'Prompt Engineering',
      titleAr: 'هندسة الأوامر (Prompt Engineering)',
      desc: {
        ar: 'صياغة تعليمات منظمة ومحددة السياق للحصول على مخرجات دقيقة وقابلة للتنفيذ في البرمجة والتصميم والمحتوى.',
        en: 'Designing structured, context-rich prompts that yield consistent, testable results across code, design, and writing.',
      },
      note: { ar: 'ممارسة عملية وتطوير مستمر للأساليب', en: 'Hands-on practice with iterative refinement' },
      vizType: 'prompt',
    },
    {
      id: 'ai-agents',
      index: '04',
      icon: 'layers',
      status: 'exploring',
      titleEn: 'AI Agents & Automation',
      titleAr: 'وكلاء الذكاء الاصطناعي والأتمتة',
      desc: {
        ar: 'أستكشف بناء سلاسل عمل مؤتمتة ووكلاء ذكيين قادرين على تقليل المهام المتكررة وربط الأدوات الرقمية.',
        en: 'Actively learning how multi-step agents and automation pipelines reduce repetitive work and connect digital tools.',
      },
      note: { ar: 'مجال تعلم واستكشاف نشط', en: 'Active exploration & learning track' },
      vizType: 'flow',
    },
    {
      id: 'ai-apps',
      index: '05',
      icon: 'cube',
      status: 'exploring',
      titleEn: 'AI-Powered Applications',
      titleAr: 'تطبيقات مدعومة بالذكاء الاصطناعي',
      desc: {
        ar: 'أبحث في كيفية دمج واجهات النماذج اللغوية والميزات الذكية داخل التطبيقات العملية بطريقة تضيف قيمة حقيقية للمستخدم.',
        en: 'Exploring practical ways to integrate intelligent features into real-world web and mobile apps where they add real utility.',
      },
      note: { ar: 'قيد التعلم وبناء التجارب الأولية', en: 'Learning through focused prototypes' },
      vizType: 'grid',
    },
    {
      id: 'intelligent-ux',
      index: '06',
      icon: 'pulse',
      status: 'exploring',
      titleEn: 'Intelligent User Experiences',
      titleAr: 'تجارب المستخدم الذكية',
      desc: {
        ar: 'دراسة أنماط التفاعل التكيّفية التي تجعل الواجهات أبسط وأكثر وضوحاً وتستجيب لسياق المستخدم دون إزعاج.',
        en: 'Studying adaptive interaction patterns that simplify complex workflows and respond thoughtfully to user context.',
      },
      note: { ar: 'استكشاف تصميمي وتجريبي', en: 'Design research & experimentation' },
      vizType: 'pulse',
    },
    {
      id: 'ai-content',
      index: '07',
      icon: 'wave',
      status: 'practicing',
      titleEn: 'AI Content Creation',
      titleAr: 'صناعة المحتوى بالذكاء الاصطناعي',
      desc: {
        ar: 'إعداد مسودات احترافية، تلخيص المعلومات، وصياغة محتوى تقني وتعليمي ثنائي اللغة مع مراجعة تحريرية دقيقة.',
        en: 'Drafting bilingual technical copy, summaries, and product documentation refined through careful human editing.',
      },
      note: { ar: 'ممارسة منتظمة في المشاريع الرقمية', en: 'Regularly practiced for documentation and UI copy' },
      vizType: 'wave',
    },
    {
      id: 'ai-video',
      index: '08',
      icon: 'film',
      status: 'exploring',
      titleEn: 'AI Video Production',
      titleAr: 'إنتاج الفيديو بالذكاء الاصطناعي',
      desc: {
        ar: 'أتعلم وأختبر أدوات توليد المشاهد والمونتاج الذكي لدعم العروض التقديمية للمنتجات والمحتوى البصري القصير.',
        en: 'Exploring AI-assisted video workflows and visual storytelling tools for crisp product showcases and short media.',
      },
      note: { ar: 'مجال تعلم واستكشاف إبداعي', en: 'Creative learning & exploration' },
      vizType: 'frames',
    },
    {
      id: 'ai-image',
      index: '09',
      icon: 'aperture',
      status: 'practicing',
      titleEn: 'AI Image Generation',
      titleAr: 'توليد الصور بالذكاء الاصطناعي',
      desc: {
        ar: 'استخدام أدوات توليد الصور لصنع مفاهيم بصرية، لوحات إلهام، ونماذج عرض توضيحية تخدم الهوية التصميمية.',
        en: 'Generating visual concepts, moodboards, and conceptual product mockups aligned with cohesive brand direction.',
      },
      note: { ar: 'ممارسة فعلية في النماذج التصورية', en: 'Applied in visual concepting and mockups' },
      vizType: 'aperture',
    },
    {
      id: 'ai-workflow',
      index: '10',
      icon: 'sync',
      status: 'practicing',
      titleEn: 'AI Workflow Optimization',
      titleAr: 'تحسين سير العمل بالذكاء الاصطناعي',
      desc: {
        ar: 'تنظيم خطوات البحث والتخطيط والتنفيذ اليومي باستخدام أدوات مساعدة لاختصار الوقت وتحسين جودة المخرجات.',
        en: 'Streamlining research, planning, and daily execution routines with focused AI tools for higher clarity and speed.',
      },
      note: { ar: 'ممارسة يومية لتطوير الإنتاجية', en: 'Daily personal workflow practice' },
      vizType: 'sync',
    },
    {
      id: 'ai-research',
      index: '11',
      icon: 'compass',
      status: 'practicing',
      titleEn: 'Research & Productivity Tools',
      titleAr: 'أدوات البحث والإنتاجية',
      desc: {
        ar: 'توظيف أدوات التلخيص والبحث المقارن وتنظيم المعرفة لتحليل المتطلبات التقنية بسرعة ودقة قبل بدء التنفيذ.',
        en: 'Using structured research and knowledge tools to analyze technical options and requirements before building.',
      },
      note: { ar: 'ممارسة مستمرة في مرحلة التخطيط', en: 'Core habit during the research phase' },
      vizType: 'compass',
    },
  ] as AICapability[],

  toolGroups: [
    {
      id: 'development',
      titleEn: 'DEVELOPMENT',
      desc: {
        ar: 'لغات وأطر عمل تطوير الأنظمة والتطبيقات والواجهات.',
        en: 'Core languages & frameworks for systems, apps, and web interfaces.',
      },
      tools: [
        { id: 'csharp', label: 'C#' },
        { id: 'java', label: 'Java' },
        { id: 'dart', label: 'Dart' },
        { id: 'flutter', label: 'Flutter' },
        { id: 'react', label: 'React' },
        { id: 'typescript', label: 'TypeScript' },
        { id: 'javascript', label: 'JavaScript' },
        { id: 'sql', label: 'SQL' },
        { id: 'oracle-db', label: 'Oracle Database' },
        { id: 'html', label: 'HTML' },
        { id: 'css', label: 'CSS' },
        { id: 'git-github', label: 'Git & GitHub' },
      ],
    },
    {
      id: 'ai-automation',
      titleEn: 'AI & AUTOMATION',
      desc: {
        ar: 'أدوات الذكاء الاصطناعي التوليدي ومساعدات البرمجة والأتمتة.',
        en: 'Generative AI tools, coding assistants, and automation exploration.',
      },
      tools: [
        { id: 'antigravity', label: 'Antigravity' },
        { id: 'genai-tools', label: 'Generative AI Tools' },
        { id: 'ai-coding', label: 'AI Coding Assistants' },
        { id: 'prompt-engineering', label: 'Prompt Engineering' },
        { id: 'ai-automation', label: 'AI Automation' },
      ],
    },
    {
      id: 'design-motion',
      titleEn: 'DESIGN & MOTION',
      desc: {
        ar: 'أدوات التصميم البصري والرسوم المتحركة والتجارب التفاعلية.',
        en: 'Visual design, motion graphics, and interactive 3D exploration tools.',
      },
      tools: [
        { id: 'after-effects', label: 'After Effects' },
        { id: 'premiere-pro', label: 'Premiere Pro' },
        { id: 'blender', label: 'Blender' },
        { id: 'gsap', label: 'GSAP' },
        { id: 'framer-motion', label: 'Framer Motion' },
        { id: 'threejs', label: 'Three.js' },
        { id: 'figma', label: 'Figma' },
      ],
    },
    {
      id: 'database-systems',
      titleEn: 'DATABASE & SYSTEMS',
      desc: {
        ar: 'تصميم وإدارة قواعد البيانات وهيكلة الأنظمة المعلوماتية.',
        en: 'Database modeling, administration, and reliable data workflows.',
      },
      tools: [
        { id: 'oracle', label: 'Oracle' },
        { id: 'sql-server', label: 'SQL Server' },
        { id: 'db-design', label: 'Database Design' },
        { id: 'data-management', label: 'Data Management' },
      ],
    },
  ] as ToolGroup[],

  buildSteps: [
    {
      code: '01',
      en: 'IDEA',
      title: { ar: 'تحويل الفكرة إلى تصور واضح', en: 'Shape the Idea into Clarity' },
      desc: { ar: 'تحديد المشكلة الحقيقية، الجمهور المستهدف، ونطاق المنتج الأولي بدقة.', en: 'Define the real problem, target users, and crisp initial scope.' },
      detail: { ar: 'أبدأ بتبسيط الفكرة وكتابة أهداف قابلة للقياس قبل فتح محرر الكود، لضمان بناء شيء نافع ومركز.', en: 'Every project starts with stripping away noise and writing measurable goals before touching code.' },
      icon: 'spark',
    },
    {
      code: '02',
      en: 'RESEARCH',
      title: { ar: 'تحليل المتطلبات واختيار التقنيات', en: 'Analyze Needs & Choose the Stack' },
      desc: { ar: 'فهم سير العمل، هيكلة البيانات، ومقارنة الأدوات الأنسب للأداء والتوسع.', en: 'Map workflows, design data relationships, and select pragmatic technologies.' },
      detail: { ar: 'تحليل الصلاحيات والكيانات وتدفقات البيانات مبكراً يوفر الكثير من التعقيد أثناء التطوير.', en: 'Early modeling of entities, roles, and edge cases keeps architecture clean during delivery.' },
      icon: 'compass',
    },
    {
      code: '03',
      en: 'UI/UX',
      title: { ar: 'تصميم واجهات احترافية', en: 'Craft Intentional Interfaces' },
      desc: { ar: 'بناء نظام بصري متماسك وتدفقات سهلة تمنح المستخدم وضوحاً وراحة.', en: 'Design cohesive visual hierarchy and frictionless flows for every device.' },
      detail: { ar: 'التوازن بين الجمال البصري وسهولة الاستخدام هو المعيار؛ كل تفصيل ولون وحركة يجب أن يخدم الوظيفة.', en: 'Beauty serves usability: every color token, typeface, and interaction earns its place.' },
      icon: 'aperture',
    },
    {
      code: '04',
      en: 'DEVELOPMENT',
      title: { ar: 'بناء التطبيقات والمواقع', en: 'Engineer Reliable Software' },
      desc: { ar: 'تحويل التصميم إلى كود نظيف ومنظم وقابل للصيانة والتطوير المستقبلي.', en: 'Translate designs into clean, maintainable, modular application code.' },
      detail: { ar: 'التركيز على فصل المسؤوليات، وضوح البنية، وجودة تجربة المستخدم على الشاشات الصغيرة والكبيرة.', en: 'Clean separation of concerns, strict typing, and responsive precision across breakpoints.' },
      icon: 'code',
    },
    {
      code: '05',
      en: 'AI INTEGRATION',
      title: { ar: 'دمج تقنيات الذكاء الاصطناعي عند الحاجة', en: 'Integrate AI Where It Adds Value' },
      desc: { ar: 'إضافة قدرات ذكية أو أتمتة تخدم الهدف الفعلي دون تعقيد غير مبرر.', en: 'Apply intelligent automation or assistance strictly where it improves outcomes.' },
      detail: { ar: 'لا أستخدم الذكاء الاصطناعي للزينة، بل لتقليل الجهد اليدوي أو تحسين تجربة الفهم والبحث.', en: 'AI is adopted pragmatically to save manual effort and sharpen user understanding.' },
      icon: 'layers',
    },
    {
      code: '06',
      en: 'TESTING',
      title: { ar: 'الاختبار والتحسين', en: 'Test, Audit & Refine' },
      desc: { ar: 'مراجعة الأداء، التوافق مع الجوال، إمكانية الوصول، ودقة الحالات الاستثنائية.', en: 'Audit performance, responsiveness, accessibility, and edge-case behavior.' },
      detail: { ar: 'فحص كل قسم وكل تفاعل بعناية، وتصحيح التفاصيل الدقيقة قبل تقديم النسخة النهائية.', en: 'Verify every screen, interaction, and motion safeguard before calling a release ready.' },
      icon: 'pulse',
    },
    {
      code: '07',
      en: 'LAUNCH',
      title: { ar: 'إطلاق المنتج ونشره', en: 'Ship & Evolve' },
      desc: { ar: 'تجهيز ملفات النشر، تحسين SEO، وتوفير بنية سهلة التحديث مستقبلاً.', en: 'Prepare production builds, SEO metadata, and a scalable foundation for updates.' },
      detail: { ar: 'الإطلاق هو بداية الرحلة؛ يبقى المشروع منظماً وقابلاً لإضافة مزايا وبيانات جديدة بسهولة.', en: 'Shipping cleanly with documented config makes future iterations effortless.' },
      icon: 'cube',
    },
  ] as BuildStep[],
};
