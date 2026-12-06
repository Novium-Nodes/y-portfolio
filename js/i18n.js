/* =========================================================================
   1. Bilingual Dictionary (EN / AR) & Multi-Language Switcher
   ========================================================================= */
const translations = {
  en: {
    navNameBrand: 'Youssif <span class="text-emerald-400 font-normal">|</span> Novium Nodes',
    navRole: "Software Developer",
    navHome: "Home",
    navProjects: "Projects",
    navServices: "Services",
    navProcess: "Process",
    navStack: "Stack",
    navAbout: "About",
    navContactCTA: "Contact Me",
    soundEffectsLabel: "Sound Effects",
    glitchToggleLabel: "Glitch Companion",
    heroBadge: "Youssif — Software Developer @ Novium Nodes",
    heroHeadlinePrefix: "I turn real-world problems into",
    heroHeadlineSuffix: " functional digital products.",
    heroSubtitle: "From simple Landing Pages to web apps or complete management systems, I start by understanding the problem and operational flow, then transform it into a clear, usable solution.",
    heroPrimaryCTA: "Start Your Project",
    heroSecondaryCTA: "View My Work",
    heroStatus: "Available for new challenges",
    statOfflineTitle: "Offline-first",
    statOffline: "Offline-aware workflows",
    statEnterpriseTitle: "Business",
    statEnterprise: "Financial & Labor Logic",
    statFullstackTitle: "Full-Stack",
    statFullstack: "Modern Web & Mobile",
    statTeamTitle: "Novium",
    statTeam: "Core Nodes Dev Team",
    projectsTag: "Selected Software Projects",
    projectsTitle: "Featured Projects",
    projectsDesc: "A closer look at selected software projects, their core workflows, and the technical decisions behind them.",
    skyBadgeApk: "Android APK",
    skyBadgeCapacitor: "Capacitor",
    skyBadgeOffline: "Offline-First",
    skyBadgeClient: "Real Client System",
    p1Badge: "Real Client System • Android Delivery",
    p1Title: "Sky Contracting",
    p1DemoNote: "The public version is a generalized demo of a real client system delivered as an Android APK. Client identity, production data, and activation tools are excluded.",
    p1Subtitle: "Offline-First Construction Management System",
    p1Desc: "A workforce and financial management system for construction operations, bringing together worker records, daily attendance, wages and advances, site expenses, incoming payments, and project-level financial summaries.",
    coreHighlights: "Key Features",
    p1H1: "<strong>Workforce Management:</strong> Worker records, professions, daily attendance, teams, and site allocation.",
    p1H2: "<strong>Wages & Worker Dues:</strong> Daily wage calculations, incentives, advances, and net dues.",
    p1H3: "<strong>Site Financial Tracking:</strong> Site expenses, company payments, and project financial summaries.",
    p1H4: "<strong>Local Data & Backup:</strong> Browser LocalStorage with JSON backup and restore workflows.",
    tagVanilla: "Vanilla JS",
    tagLocalStorage: "LocalStorage",
    tagJsonBackup: "JSON Backup",
    tagWorkforce: "Workforce Management",
    tagFinancialTracking: "Financial Tracking",
    p1LiveLink: "Live Demo",
    p1LiveStatus: "Portfolio Demo • Vercel",
    p2Badge: "Full-Stack Web Platform",
    p2Title: "Elferida Store",
    p2TitleAr: "خيوط الفريدة",
    p2Subtitle: "E-Commerce & Inventory Management Platform",
    p2Desc: "A complete e-commerce platform for handmade items and crochet supplies, combining a mobile-first catalog for customers with a secured admin dashboard for inventory control.",
    p2H1: "<strong>Fast Catalog Storefront:</strong> Multi-filter & dynamic search engine with instant responsive category switching.",
    p2H2: "<strong>WhatsApp Commerce:</strong> Instant direct customer ordering with automatic cart compilation.",
    p2H3: "<strong>Admin Dashboard:</strong> Full catalog CRUD, physical storage shelf codes, and cloud image uploads.",
    p2H4: "<strong>Secure Backend:</strong> Supabase Auth, Google OAuth, Row-Level Security, and Storage Buckets.",
    tagSupabase: "Supabase",
    tagGoogleOAuth: "Google OAuth",
    tagRestAPIs: "REST APIs",
    tagSupabaseStorage: "Supabase Storage",
    tagWhatsAppCommerce: "WhatsApp Commerce",
    p2LiveBackend: "Live Supabase Backend",
    p2LiveLink: "Visit Live Store",
    btnViewSpecs: "View Architecture Specs",
    servicesTag: "High Impact Engineering",
    servicesTitle: "What I Build",
    servicesSubtitle: "I build practical digital products around clear requirements, thoughtful interfaces, and dependable data workflows.",
    s1Title: "Websites & Landing Pages",
    s1Desc: "Responsive websites and landing pages that present products or services clearly, with careful attention to layout, accessibility, and mobile usability.",
    s1F1: "Performance-conscious implementation",
    s1F2: "Smooth interactive animations",
    s1F3: "Clear calls to action and content structure",
    s2Title: "Web Applications",
    s2Desc: "Interactive web applications shaped around real workflows, with authentication, database integration, and focused admin experiences.",
    s2F1: "Real-time database sync",
    s2F2: "Role-based access and permission handling",
    s2F3: "Dynamic search & filters",
    s3Title: "Business Systems",
    s3Desc: "Custom tools for organizing day-to-day operations, workforce records, expenses, and business data, with reporting or offline-aware workflows when the project requires them.",
    s3F1: "Offline-first workflows where needed",
    s3F2: "Workforce, attendance, and financial calculations",
    s3F3: "Excel and PDF reporting or data exports",
    processTag: "Systematic Methodology",
    processTitle: "How I Work",
    processSubtitle: "A six-phase workflow that turns project requirements into a planned, tested, and maintainable digital solution.",
    step1Title: "01. Understand",
    step1Desc: "Understand the actual problem, who will use the product, the existing workflow, and the practical constraints before choosing an implementation.",
    step2Title: "02. Plan",
    step2Desc: "Plan the application structure, data model, user roles, storage approach, key workflows, and any business calculations the system needs.",
    step3Title: "03. Design",
    step3Desc: "Shape the user experience and responsive interface around the people using the product, keeping important actions and information easy to find.",
    step4Title: "04. Develop",
    step4Desc: "Build the interface and application logic in modular JavaScript, connect the required services, and implement the agreed data and permission flows.",
    step5Title: "05. Test",
    step5Desc: "Check the main user journeys, validation rules, calculations, responsive layouts, and important edge cases; fix issues found before delivery.",
    step6Title: "06. Deploy",
    step6Desc: "Prepare the agreed delivery format—web deployment or a mobile package where applicable—then provide setup notes and a clear handover.",
    calloutQuote: "\"I look beyond the interface. I care about how data moves, how permissions work, and how each part of the system supports the real workflow.\"",
    calloutAuthor: "— Youssif <span class=\"text-slate-400 font-normal\">| My Development Approach</span>",
    stackTag: "Modern Toolkit",
    stackTitle: "Tech Stack & Tools",
    stackSubtitle: "Technologies and tools used in the projects featured here.",
    filterAll: "All",
    filterFrontend: "Frontend",
    filterBackend: "Backend & Data",
    filterSecurity: "Auth & Security",
    filterTooling: "Tooling & Deploy",
    stackSubHtml: "Semantic Web",
    stackSubCss: "Animations & Grid",
    stackSubJs: "Vanilla Core Logic",
    stackSubTailwind: "Modern Utility UI",
    stackSubResponsive: "Mobile-First Layouts",
    stackSubNode: "Runtime Backend",
    stackSubExpress: "REST API Services",
    stackSubSupabase: "Postgres & Realtime",
    stackSubPostgres: "Relational Queries",
    stackSubRest: "Endpoint Integration",
    stackSubDb: "Schema Normalization",
    stackSubGoogle: "Single Sign-On",
    stackSubAuth: "JWT & Session State",
    stackSubRbac: "RBAC Security Rules",
    stackSubRsa: "Offline Key Engine",
    stackSubGit: "Version Control",
    stackSubGithub: "Remote Repos & CI/CD",
    stackSubVercel: "Edge Deployment",
    stackSubCapacitor: "Hybrid Mobile Runtimes",
    stackSubAndroid: "APK Build Pipelines",
    stackSubStorage: "Instant State Engine",
    stackSkyProject: "Used in Sky Contracting",
    aboutTag: "Behind the Code",
    aboutTitle: "About Me",
    aboutBio1: "I’m Youssif, a software developer and part of the Novium Nodes team. I enjoy turning ideas and real operational challenges into useful digital products with clear workflows.",
    aboutBio2: "My work includes websites, web applications, and business-focused systems. I pay attention to the full picture: the interface people use, the data behind it, permissions, calculations, and the way information moves through the system.",
    aboutV1Title: "Problem-First Thinking",
    aboutV1Desc: "Understanding the task and its users before choosing the technology.",
    aboutV2Title: "Careful Data Handling",
    aboutV2Desc: "Thinking through data handling, access rules, validation, and recovery options during implementation.",
    aboutCardName: "Youssif Mohammed Sobhy",
    aboutCardTeam: "Novium Nodes Co-Founder & Team Lead",
    aboutCardSpec: "Web Apps • Business Workflows • Interactive UI",
    aboutCardStat1Label: "Commitment",
    aboutCardStat2Val: "Zero",
    aboutCardStat2Label: "Fluff",
    glitchShowcaseTag: "Interactive UI Experiment",
    glitchShowcaseTitle: "Meet Glitch — A Custom Digital Companion",
    glitchShowcaseDesc: "Glitch is a hand-built interactive character that adds personality to the portfolio through responsive reactions and small discoveries—not a static decoration.",
    glitchFeature1: "Tracks pointer movement and lets its eyes follow the cursor.",
    glitchFeature2: "Changes its mood and dialogue based on activity and the section being viewed.",
    glitchFeature3: "Includes interactive reactions, sound cues, particles, and celebration effects.",
    glitchFeature4: "Has an optional stats panel with locally stored interaction counters, plus keyboard and touch support.",
    glitchShowcaseHint: "Find Glitch in the bottom corner and interact with it.",
    contactTag: "Let's Connect",
    contactTitle: "Have a project in mind?",
    contactSubtitle: "Let's discuss your operational challenges, system requirements, or web project. I aim to keep communication clear and responsive.",
    directChannelsTitle: "Direct Quick Actions",
    contactWhatsAppTitle: "WhatsApp Direct Chat",
    contactEmailTitle: "Direct Email",
    contactWhatsAppAction: "Open WhatsApp",
    contactEmailAction: "Send an email",
    testimonialsTitle: "Client Feedback",
    contactTeamTitle: "Development Team",
    contactTeamStatus: "Active",
    formTitle: "Contact via WhatsApp",
    formRouting: "Instant routing",
    formName: "Your Name *",
    formService: "Project Type",
    optEnterprise: "Enterprise Business System / Offline App",
    optFullstack: "Full-Stack Web Application",
    optEcommerce: "E-Commerce & Inventory Platform",
    optLanding: "Landing Page & Branding Showcase",
    optOther: "Other Consulting / Collaboration",
    formMessage: "Project Details & Objectives *",
    formSubmit: "Continue on WhatsApp",
    formSuccessAlert: "Your WhatsApp message is ready.",
    footerName: "Youssif Mohammed Sobhy",
    contactLinkedInTitle: "LinkedIn",
    contactLinkedInAction: "Connect with me",
    contactGithubTitle: "GitHub",
    contactGithubAction: "Browse my code",
    footerTeam: "Novium Nodes Development Team",
    footerCraft: "Crafted with precision • Dual EN/AR & Dark/Light"
  },
  ar: {
    navNameBrand: 'يوسف <span class="text-emerald-400 font-normal">|</span> Novium Nodes',
    navRole: "مطور برمجيات",
    navHome: "الرئيسية",
    navProjects: "الأعمال",
    navServices: "الخدمات",
    navProcess: "طريقة العمل",
    navStack: "التقنيات",
    navAbout: "نبذة عني",
    navContactCTA: "تواصل معي",
    soundEffectsLabel: "أصوات التفاعل",
    glitchToggleLabel: "رفيق Glitch",
    heroBadge: "يوسف — مطور برمجيات في فريق Novium Nodes",
    heroHeadlinePrefix: "أحوّل المشاكل الواقعية والعمليات المعقدة إلى",
    heroHeadlineSuffix: " منتجات رقمية عملية ومتقنة.",
    heroSubtitle: "من صفحات الهبوط التعريفية إلى تطبيقات الويب المتقدمة والأنظمة الإدارية المتكاملة، أبدأ بفهم المشكلة ومسار العمل الفعلي ثم أحولها إلى منتج رقمي متين وسهل الاستخدام.",
    heroPrimaryCTA: "ابدأ مشروعك الآن",
    heroSecondaryCTA: "استعرض أعمالي",
    heroStatus: "متاح للعمل على مشاريع وتحديات جديدة",
    statOfflineTitle: "أوفلاين أولاً",
    statOffline: "مسارات عمل تراعي انقطاع الاتصال",
    statEnterpriseTitle: "أنظمة أعمال",
    statEnterprise: "معادلات مالية وعمالية دقيقة",
    statFullstackTitle: "تطوير متكامل",
    statFullstack: "تطوير ويب وهواتف حديث",
    statTeamTitle: "Novium Nodes",
    statTeam: "فريق تطوير Novium Nodes",
    projectsTag: "مشاريع برمجية مختارة",
    projectsTitle: "أعمال ومشاريع مختارة",
    projectsDesc: "نظرة أقرب على مشاريع برمجية مختارة، ومسارات العمل الأساسية، والقرارات التقنية وراء تنفيذها.",
    skyBadgeApk: "تطبيق Android APK",
    skyBadgeCapacitor: "Capacitor",
    skyBadgeOffline: "يعمل دون اتصال",
    skyBadgeClient: "نظام لعميل حقيقي",
    p1Badge: "نظام لعميل حقيقي • تسليم كتطبيق أندرويد",
    p1Title: "سكاي للمقاولات (Sky Contracting)",
    p1DemoNote: "النسخة المعروضة Demo معمّمة من نظام حقيقي تم تسليمه للعميل كتطبيق Android APK. لا تتضمن هوية العميل أو بيانات التشغيل أو أدوات التفعيل.",
    p1Subtitle: "نظام إدارة مقاولات يعمل دون اتصال بالإنترنت",
    p1Desc: "نظام إداري ومالي لعمليات المقاولات، يجمع بين سجلات العمال والحضور اليومي والأجور والسلفيات ومصروفات المواقع والدفعات الواردة والملخصات المالية لكل مشروع.",
    coreHighlights: "أبرز الخصائص",
    p1H1: "<strong>إدارة العمالة:</strong> بيانات العمال والمهن والحضور اليومي والفرق وتوزيع العمال على المواقع.",
    p1H2: "<strong>الأجور ومستحقات العمال:</strong> حساب الأجور والحوافز والسلفيات وصافي المستحقات.",
    p1H3: "<strong>متابعة مالية للمواقع:</strong> مصروفات المواقع ودفعات الشركة والملخصات المالية للمشروعات.",
    p1H4: "<strong>البيانات والنسخ الاحتياطي:</strong> حفظ محلي عبر LocalStorage مع إمكانية النسخ الاحتياطي والاستعادة بصيغة JSON.",
    tagVanilla: "جافاسكريبت نقية (Vanilla JS)",
    tagLocalStorage: "تخزين محلي",
    tagJsonBackup: "نسخ احتياطي JSON",
    tagWorkforce: "إدارة العمالة",
    tagFinancialTracking: "متابعة مالية",
    p1LiveLink: "معاينة النظام المباشرة",
    p1LiveStatus: "نسخة عرض • Vercel",
    p2Badge: "منصة ويب متكاملة (Full-Stack)",
    p2Title: "متجر خيوط الفريدة",
    p2TitleAr: "Elferida Store",
    p2Subtitle: "منصة تجارة إلكترونية وإدارة مخزون متكاملة",
    p2Desc: "منصة متكاملة للأعمال اليدوية ومستلزمات الكروشيه، تجمع بين واجهة متجر سريعة ومخصصة للهاتف مع لوحة تحكم إدارية محكمة لإدارة المخزون.",
    p2H1: "<strong>واجهة متجر متجاوبة:</strong> بحث وتصفية متعددة الأقسام لتسهيل الوصول إلى المنتجات.",
    p2H2: "<strong>تجارة عبر الواتساب:</strong> طلب فوري ومباشر مع تجهيز آلي لسلة المشتريات وتفاصيلها.",
    p2H3: "<strong>لوحة تحكم إدارية:</strong> إدارة المنتجات، أكواد التخزين على الأرفف، ورفع الصور السحابية.",
    p2H4: "<strong>بنية تحتية آمنة:</strong> مصادقة Supabase، تسجيل دخول Google OAuth، وحماية على مستوى الصفوف.",
    tagSupabase: "سوبابيز (Supabase)",
    tagGoogleOAuth: "مصادقة Google OAuth",
    tagRestAPIs: "مسارات برمجية (REST APIs)",
    tagSupabaseStorage: "تخزين سحابي للملفات",
    tagWhatsAppCommerce: "تجارة فورية عبر واتساب",
    p2LiveBackend: "قواعد بيانات سحابية نشطة",
    p2LiveLink: "زيارة المتجر المباشر",
    btnViewSpecs: "تفاصيل المعمارية البرمجية",
    servicesTag: "هندسة برمجية ذات أثر حقيقي",
    servicesTitle: "ماذا أبني؟",
    servicesSubtitle: "أبني منتجات رقمية عملية انطلاقاً من متطلبات واضحة، وواجهات مدروسة، وطريقة منظمة للتعامل مع البيانات.",
    s1Title: "مواقع وصفحات هبوط",
    s1Desc: "مواقع وصفحات هبوط متجاوبة تعرض المنتجات والخدمات بوضوح، مع الاهتمام بتنظيم المحتوى وسهولة الاستخدام على الهواتف.",
    s1F1: "تنفيذ يراعي الأداء وسرعة التحميل",
    s1F2: "حركات تفاعلية سلسة ومريحة",
    s1F3: "دعوات واضحة لاتخاذ الإجراء وتنظيم المحتوى",
    s2Title: "تطبيقات الويب",
    s2Desc: "تطبيقات ويب تفاعلية مبنية حول طريقة العمل الفعلية، مع ربط قواعد البيانات والمصادقة ولوحات تحكم مناسبة للاستخدام.",
    s2F1: "مزامنة لحظية للبيانات",
    s2F2: "إدارة الأدوار وصلاحيات الوصول",
    s2F3: "محركات بحث وتصفية فورية",
    s3Title: "الأنظمة الإدارية والمؤسسية",
    s3Desc: "أدوات مخصصة لتنظيم العمليات اليومية وسجلات العمالة والمصروفات وبيانات النشاط، مع تقارير أو مسارات عمل تراعي انقطاع الإنترنت عند الحاجة.",
    s3F1: "مسارات عمل تراعي العمل دون اتصال عند الحاجة",
    s3F2: "حسابات العمالة والحضور والعمليات المالية",
    s3F3: "تقارير وتصدير بيانات بصيغ Excel وPDF",
    processTag: "منهجية دقيقة ومنظمة",
    processTitle: "كيف أعمل؟",
    processSubtitle: "منهج عمل من ست مراحل يحوّل متطلبات المشروع إلى حل رقمي مخطط ومختبر وقابل للصيانة.",
    step1Title: "01. الفهم والتحليل",
    step1Desc: "فهم المشكلة الفعلية، والأشخاص الذين سيستخدمون المنتج، وطريقة العمل الحالية، والقيود العملية قبل اختيار طريقة التنفيذ.",
    step2Title: "02. التخطيط والمعمارية",
    step2Desc: "تخطيط بنية التطبيق ونموذج البيانات وأدوار المستخدمين وطريقة التخزين ومسارات العمل والحسابات المطلوبة.",
    step3Title: "03. التصميم وواجهة الاستخدام",
    step3Desc: "تصميم تجربة وواجهة متجاوبة تناسب الأشخاص الذين سيستخدمون المنتج، مع جعل المعلومات والإجراءات المهمة واضحة وسهلة الوصول.",
    step4Title: "04. التطوير البرمجي",
    step4Desc: "تنفيذ الواجهة والمنطق البرمجي باستخدام JavaScript بشكل منظم، وربط الخدمات المطلوبة، وبناء مسارات البيانات والصلاحيات المتفق عليها.",
    step5Title: "05. الاختبار والتدقيق",
    step5Desc: "مراجعة مسارات الاستخدام الأساسية وقواعد التحقق والحسابات وتجاوب الواجهة والحالات المهمة، ثم معالجة المشكلات التي تظهر قبل التسليم.",
    step6Title: "06. الإطلاق والتسليم",
    step6Desc: "تجهيز صيغة التسليم المتفق عليها، سواء نشر موقع ويب أو حزمة هاتف عند الحاجة، مع توضيح الإعدادات وتسليم العمل بشكل منظم.",
    calloutQuote: "\"أنظر إلى ما هو أبعد من الواجهة؛ أهتم بكيفية انتقال البيانات، وطريقة عمل الصلاحيات، ودور كل جزء في خدمة مسار العمل الحقيقي.\"",
    calloutAuthor: "— يوسف <span class=\"text-slate-400 font-normal\">| منهجي في التطوير</span>",
    stackTag: "أحدث الأدوات والتقنيات",
    stackTitle: "التقنيات وأدوات التطوير",
    stackSubtitle: "تقنيات وأدوات مستخدمة فعلياً في المشروعات المعروضة.",
    filterAll: "الكل",
    filterFrontend: "واجهات المستخدم (Frontend)",
    filterBackend: "الخوادم وقواعد البيانات",
    filterSecurity: "الأمان والمصادقة",
    filterTooling: "الأدوات والنشر",
    stackSubHtml: "هيكلة الويب القياسية",
    stackSubCss: "حركات وتنسيقات مرنة",
    stackSubJs: "البرمجة الأساسية النقية",
    stackSubTailwind: "واجهات عصرية فائقة السرعة",
    stackSubResponsive: "تصميم متجاوب للهواتف",
    stackSubNode: "بيئة تشغيل خوادم قوية",
    stackSubExpress: "مسارات برمجية سريعة",
    stackSubSupabase: "مزامنة لحظية وقواعد بيانات",
    stackSubPostgres: "استعلامات علائقية متقدمة",
    stackSubRest: "ربط وتكامل الأنظمة",
    stackSubDb: "هندسة وتنظيم الجداول",
    stackSubGoogle: "تسجيل دخول موحد آمن",
    stackSubAuth: "إدارة الجلسات والأمان",
    stackSubRbac: "صلاحيات وأدوار محمية",
    stackSubRsa: "تشفير مفاتيح أوفلاين",
    stackSubGit: "إدارة وتتبع الإصدارات",
    stackSubGithub: "المستودعات السحابية وCI/CD",
    stackSubVercel: "استضافة ونشر سحابي فائق",
    stackSubCapacitor: "تشغيل تطبيقات الهواتف",
    stackSubAndroid: "بناء حزم أندرويد للتثبيت",
    stackSubStorage: "حفظ محلي فوري بالمتصفح",
    stackSkyProject: "مستخدم في مشروع سكاي",
    aboutTag: "ما وراء الكود",
    aboutTitle: "نبذة عني",
    aboutBio1: "أنا يوسف، مطور برمجيات ضمن فريق Novium Nodes. أهتم بتحويل الأفكار والتحديات التشغيلية الواقعية إلى منتجات رقمية مفيدة ذات مسارات عمل واضحة.",
    aboutBio2: "يشمل عملي مواقع الويب وتطبيقاتها والأنظمة الموجهة للأعمال. أهتم بالصورة الكاملة: الواجهة التي يستخدمها الناس، والبيانات خلفها، والصلاحيات، والحسابات، وطريقة انتقال المعلومات داخل النظام.",
    aboutV1Title: "التركيز على المشكلة أولاً",
    aboutV1Desc: "فهم المهمة والمستخدمين أولاً، ثم اختيار التقنية المناسبة للتنفيذ.",
    aboutV2Title: "التعامل الدقيق مع البيانات",
    aboutV2Desc: "التفكير في التعامل مع البيانات وقواعد الوصول والتحقق وخيارات الاستعادة أثناء التنفيذ.",
    aboutCardName: "يوسف محمد صبحي",
    aboutCardTeam: "شريك مؤسس وقائد الفريق في Novium Nodes",
    aboutCardSpec: "تطبيقات ويب • مسارات عمل • واجهات تفاعلية",
    aboutCardStat1Label: "التزام بالعمل",
    aboutCardStat2Val: "صفر",
    aboutCardStat2Label: "حشو أو تعقيد",
    glitchShowcaseTag: "تجربة واجهة تفاعلية",
    glitchShowcaseTitle: "تعرّف على Glitch — رفيق رقمي تفاعلي",
    glitchShowcaseDesc: "Glitch شخصية تفاعلية مبنية خصيصاً للموقع، تضيف له طابعاً حيوياً من خلال الاستجابة لحركة المستخدم وتفاعلات صغيرة قابلة للاكتشاف، وليست مجرد عنصر للزينة.",
    glitchFeature1: "يتابع حركة المؤشر ويحرّك عينيه في اتجاهه.",
    glitchFeature2: "يغيّر حالته وحواره حسب نشاط المستخدم والقسم الذي يتصفحه.",
    glitchFeature3: "يتضمن تفاعلات مرئية ومؤثرات صوتية وجزيئات واحتفالات متحركة.",
    glitchFeature4: "يحتوي على لوحة إحصائيات اختيارية تحفظ عدادات التفاعل محلياً، مع دعم لوحة المفاتيح واللمس.",
    glitchShowcaseHint: "ستجد Glitch في زاوية الشاشة السفلية؛ جرّب التفاعل معه.",
    contactTag: "تواصل معي",
    contactTitle: "هل لديك فكرة أو مشروع؟",
    contactSubtitle: "دعنا نتحدث عن التحديات التشغيلية ومتطلبات النظام أو مشروع الويب الخاص بك. أحرص على وضوح التواصل وسرعة المتابعة.",
    directChannelsTitle: "طرق التواصل السريع",
    contactWhatsAppTitle: "محادثة فورية عبر واتساب",
    contactEmailTitle: "البريد الإلكتروني المباشر",
    contactWhatsAppAction: "فتح محادثة واتساب",
    contactEmailAction: "إرسال بريد إلكتروني",
    testimonialsTitle: "آراء العملاء",
    contactTeamTitle: "فريق التطوير البرمجي",
    contactTeamStatus: "نشط ومتاح",
    formTitle: "تواصل عبر واتساب",
    formRouting: "توجيه فوري ومباشر",
    formName: "اسمك الكريم *",
    formService: "نوع المشروع",
    optEnterprise: "نظام مؤسسي وإداري / تطبيق أوفلاين",
    optFullstack: "تطبيق ويب متكامل (Full-Stack)",
    optEcommerce: "متجر إلكتروني ونظام إدارة مخزون",
    optLanding: "صفحة هبوط تسويقية وعرض خدمات",
    optOther: "استشارة برمجية أو تعاون آخر",
    formMessage: "تفاصيل المشروع وأهدافه *",
    formSubmit: "متابعة عبر واتساب",
    formSuccessAlert: "تم تجهيز رسالتك على واتساب.",
    footerName: "يوسف محمد صبحي",
    contactLinkedInTitle: "لينكدإن",
    contactLinkedInAction: "تواصل معي",
    contactGithubTitle: "GitHub",
    contactGithubAction: "تصفّح أكوادي",
    footerTeam: "فريق تطوير Novium Nodes",
    footerCraft: "صُمم بدقة هندسية • واجهة عربية وإنجليزية ونمطان للمظهر"
  }
};

let currentLang = localStorage.getItem('portfolio_lang') || 'en';
if (typeof window !== 'undefined') {
  window.currentLang = currentLang;
}

function getCurrentLang() {
  return currentLang;
}

function setLanguage(lang, animate = true) {
  currentLang = lang;
  if (typeof window !== 'undefined') {
    window.currentLang = lang;
  }
  const htmlEl = document.documentElement;
  const langToggleBtn = document.getElementById('langToggle');
  const thumb = document.getElementById('langSliderThumb');
  const circleEn = document.getElementById('langCircleEn');
  const circleAr = document.getElementById('langCircleAr');

  if (lang === 'ar') {
    htmlEl.setAttribute('dir', 'rtl');
    htmlEl.setAttribute('lang', 'ar');
    if (langToggleBtn) {
      langToggleBtn.classList.add('is-ar');
      langToggleBtn.classList.remove('is-en');
    }
    if (circleAr) {
      circleAr.classList.add('active');
      circleAr.classList.remove('inactive');
    }
    if (circleEn) {
      circleEn.classList.remove('active');
      circleEn.classList.add('inactive');
    }
    document.title = 'Youssif Mohammed Sobhy | مطور برمجيات @ Novium Nodes';
    const description = document.querySelector('meta[name="description"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    const localizedDescription = 'يوسف محمد صبحي — مطور برمجيات في Novium Nodes. مشروعات ويب وأنظمة أعمال وتطبيقات تعمل دون اتصال بالإنترنت.';
    if (description) description.content = localizedDescription;
    if (ogDescription) ogDescription.content = localizedDescription;
    if (twitterDescription) twitterDescription.content = localizedDescription;
    const nameInput = document.getElementById('contactName');
    if (nameInput) nameInput.placeholder = 'مثال: م. أحمد محمد';
    const emailInput = document.getElementById('contactEmail');
    if (emailInput) emailInput.placeholder = 'مثال: name@company.com';
    const msgInput = document.getElementById('contactMessage');
    if (msgInput) msgInput.placeholder = 'صف باختصار الفكرة أو التحدي التشغيلي الذي ترغب في حله...';
  } else {
    htmlEl.setAttribute('dir', 'ltr');
    htmlEl.setAttribute('lang', 'en');
    if (langToggleBtn) {
      langToggleBtn.classList.add('is-en');
      langToggleBtn.classList.remove('is-ar');
    }
    if (circleEn) {
      circleEn.classList.add('active');
      circleEn.classList.remove('inactive');
    }
    if (circleAr) {
      circleAr.classList.remove('active');
      circleAr.classList.add('inactive');
    }
    document.title = 'Youssif Mohammed Sobhy | Software Developer @ Novium Nodes';
    const description = document.querySelector('meta[name="description"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    const localizedDescription = 'Youssif Mohammed Sobhy — Software Developer @ Novium Nodes. Selected web applications, business systems, offline-first workflows, and Android delivery.';
    if (description) description.content = localizedDescription;
    if (ogDescription) ogDescription.content = localizedDescription;
    if (twitterDescription) twitterDescription.content = localizedDescription;
    const nameInput = document.getElementById('contactName');
    if (nameInput) nameInput.placeholder = 'e.g. Sarah Connor';
    const emailInput = document.getElementById('contactEmail');
    if (emailInput) emailInput.placeholder = 'e.g. sarah@example.com';
    const msgInput = document.getElementById('contactMessage');
    if (msgInput) msgInput.placeholder = 'Briefly describe what you are trying to solve or build...';
  }

  // Smooth GSAP or CSS spring translation of the sliding pill
  const targetX = lang === 'ar' ? 32 : 0;
  if (thumb) {
    if (animate && typeof gsap !== 'undefined') {
      gsap.killTweensOf(thumb);
      // Organic squash-and-stretch with energetic spring snap
      gsap.timeline()
        .to(thumb, {
          scaleX: 1.25,
          scaleY: 0.85,
          duration: 0.1,
          ease: 'power2.out'
        })
        .to(thumb, {
          x: targetX,
          scaleX: 1,
          scaleY: 1,
          duration: 0.42,
          ease: 'back.out(2.2)'
        });

      // Text pop effect to emphasize active label
      const activeCircle = lang === 'ar' ? circleAr : circleEn;
      const inactiveCircle = lang === 'ar' ? circleEn : circleAr;
      if (activeCircle) {
        gsap.fromTo(activeCircle, { scale: 0.75 }, { scale: 1.05, duration: 0.35, ease: 'back.out(2.5)' });
      }
      if (inactiveCircle) {
        gsap.to(inactiveCircle, { scale: 1, duration: 0.2 });
      }
    } else if (typeof gsap !== 'undefined') {
      gsap.set(thumb, { x: targetX, scaleX: 1, scaleY: 1 });
    } else {
      thumb.style.transform = `translateX(${targetX}px)`;
    }
  }

  // Update all translated elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key] !== undefined) {
      el.innerHTML = translations[lang][key];
    }
  });

  if (typeof window !== 'undefined' && window.soundEngine) {
    window.soundEngine.updateUI();
  }
  if (typeof window !== 'undefined' && window.updateGlitchToggleUI) {
    window.updateGlitchToggleUI();
  }

  if (window.glitchCompanion) {
    window.glitchCompanion.updateLanguage(lang);
  }

  localStorage.setItem('portfolio_lang', lang);
}

const langToggleBtn = document.getElementById('langToggle');
if (langToggleBtn) {
  langToggleBtn.addEventListener('click', (e) => {
    const circleEn = document.getElementById('langCircleEn');
    const circleAr = document.getElementById('langCircleAr');
    if (circleEn && circleEn.contains(e.target)) {
      setLanguage('en');
    } else if (circleAr && circleAr.contains(e.target)) {
      setLanguage('ar');
    } else {
      setLanguage(currentLang === 'en' ? 'ar' : 'en');
    }
    if (typeof window !== 'undefined' && window.soundEngine) {
      window.soundEngine.playLanguage();
    }
  });
}

export { translations, currentLang, setLanguage, getCurrentLang };
if (typeof window !== 'undefined') {
  window.translations = translations;
  window.setLanguage = setLanguage;
  window.getCurrentLang = getCurrentLang;
  window.currentLang = currentLang;
}
