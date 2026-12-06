/* =========================================================================
   7. Architecture Specs Modal Details
   ========================================================================= */
const projectModal = document.getElementById('projectModal');
const modalContent = document.getElementById('modalContent');
let previouslyFocusedElement = null;

function getModalFocusableElements() {
  return [...projectModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
    .filter(element => element.offsetParent !== null);
}

const projectSpecsData = {
  en: {
    sky: {
      title: "Sky Contracting — Workforce & Financial Management",
      liveUrl: "https://sky-contracting-portfolio-demo.vercel.app",
      liveLabelEn: "Open Portfolio Demo",
      liveLabelAr: "فتح النسخة التجريبية",
      badge: "Construction Operations • Browser Demo",
      overview: "A browser-based portfolio demo of a management system for construction-site operations. The demo description states that activation controls and real customer data are excluded.",
      sections: [
        {
          title: "Workforce & Daily Operations",
          items: [
            "Worker records with profession and daily wage details.",
            "Daily attendance tracking, team and site allocation, and the option to copy the previous day's attendance.",
            "Worker dues summaries including days worked, wages, incentives, advances, and net dues."
          ]
        },
        {
          title: "Site & Project Finances",
          items: [
            "Site expenses and petty-cash records organized by date, site, and category.",
            "Company payments tracked across sites and projects.",
            "Financial summaries covering wages, expenses, received payments, and project net results."
          ]
        },
        {
          title: "Data Handling & Continuity",
          items: [
            "Records are stored locally in the browser using LocalStorage, as stated in the demo.",
            "JSON backup and restore workflows.",
            "Closed financial periods can be archived for later reference."
          ]
        }
      ]
    },
    elferida: {
      title: "Elferida Store (خيوط الفريدة) — Full-Stack Architecture",
      liveUrl: "https://elferida-store.github.io/elferida.store",
      liveLabelEn: "Visit Live Store",
      liveLabelAr: "زيارة المتجر المباشر",
      badge: "Modern E-Commerce & Inventory Management",
      overview: "Combines a responsive customer storefront with an administrative interface tailored for handmade crochet supplies and inventory categorization.",
      sections: [
        {
          title: "Storefront & WhatsApp Commerce",
          items: [
            "Mobile-first responsive catalog with instantaneous multi-category filtering.",
            "Direct WhatsApp shopping cart encoder: transforms user selections into clean, prefilled itemized WhatsApp orders.",
            "Persistent client-side cart synchronization across tab refreshes."
          ]
        },
        {
          title: "Inventory & Storage Control",
          items: [
            "Physical shelf and warehouse code assignment for instant stock retrieval.",
            "Automated low-stock warnings and dynamic price override rules."
          ]
        },
        {
          title: "Security & Cloud Infrastructure",
          items: [
            "Supabase PostgreSQL database with Row-Level Security (RLS) protecting admin schemas.",
            "Google OAuth 2.0 single sign-on with role-based JWT verification.",
            "Supabase Storage buckets for optimized image asset delivery."
          ]
        }
      ]
    }
  },
  ar: {
    sky: {
      title: "سكاي للمقاولات — إدارة العمالة والماليات",
      liveUrl: "https://sky-contracting-portfolio-demo.vercel.app",
      liveLabelEn: "Open Portfolio Demo",
      liveLabelAr: "فتح النسخة التجريبية",
      badge: "عمليات المقاولات • نسخة ويب تجريبية",
      overview: "نسخة ويب تجريبية للعرض في ملف الأعمال لنظام إداري مخصص لعمليات مواقع المقاولات. ويوضح وصف النسخة أن نظام التفعيل وبيانات العميل الحقيقية غير متاحين فيها.",
      sections: [
        {
          title: "إدارة العمالة والعمليات اليومية",
          items: [
            "سجلات للعمال تشمل المهنة والأجر اليومي.",
            "متابعة الحضور اليومي وتوزيع الفرق على المواقع، مع إمكانية نسخ حضور اليوم السابق.",
            "ملخص مستحقات العامل ويشمل أيام العمل والأجور والحوافز والسلفيات وصافي المستحقات."
          ]
        },
        {
          title: "ماليات المواقع والمشروعات",
          items: [
            "تسجيل مصروفات المواقع والعهدة النقدية حسب التاريخ والموقع والتصنيف.",
            "متابعة دفعات الشركة على مستوى المواقع والمشروعات.",
            "ملخصات مالية تشمل الأجور والمصروفات والدفعات المستلمة وصافي نتيجة المشروع."
          ]
        },
        {
          title: "إدارة البيانات واستمرارية العمل",
          items: [
            "حفظ السجلات محلياً في المتصفح باستخدام LocalStorage، وفقاً لوصف النسخة التجريبية.",
            "إمكانية إنشاء نسخة احتياطية بصيغة JSON واستعادتها.",
            "أرشفة الفترات المالية المغلقة للرجوع إليها لاحقاً."
          ]
        }
      ]
    },
    elferida: {
      title: "متجر خيوط الفريدة (Elferida Store) — معمارية التطوير المتكامل",
      liveUrl: "https://elferida-store.github.io/elferida.store",
      liveLabelEn: "Visit Live Store",
      liveLabelAr: "زيارة المتجر المباشر",
      badge: "تجارة إلكترونية وإدارة مخزون",
      overview: "يجمع النظام بين واجهة متجر متجاوبة ولوحة تحكم إدارية مخصصة لإدارة خيوط الكروشيه والمستلزمات اليدوية وتنظيم المخزون.",
      sections: [
        {
          title: "واجهة المتجر والتجارة الفورية عبر واتساب",
          items: [
            "كتالوج متجاوب ومخصص للهواتف مع محرك تصفية وتصنيف لحظي للمنتجات.",
            "نظام تحويل سلة المشتريات إلى رسالة واتساب جاهزة ومفصلة بضغطة زر واحدة للطلب السريع.",
            "حفظ ومزامنة محتويات سلة التسوق محلياً في متصفح العميل حتى بعد إعادة تحميل الصفحة."
          ]
        },
        {
          title: "إدارة المخزون والتخزين الفيزيائي",
          items: [
            "ربط كل صنف بكود الرف والمخزن لتسهيل الوصول للمنتجات وتجهيز الشحنات بسرعة.",
            "تنبيهات تلقائية عند انخفاض الكميات المتاحة في المخزن مع قواعد مرنة لتعديل الأسعار."
          ]
        },
        {
          title: "البنية التحتية السحابية والأمان",
          items: [
            "قاعدة بيانات Supabase PostgreSQL مؤمنة بسياسات حماية على مستوى الصفوف (RLS).",
            "تسجيل دخول Google OAuth موحد مع توثيق الصلاحيات عبر توكنات JWT مشفرة.",
            "استخدام مساحات Supabase Storage السحابية لتخزين صور المنتجات بجودة عالية وسرعة فائقة."
          ]
        }
      ]
    }
  }
};

function getActiveLang() {
  if (typeof window !== 'undefined' && window.currentLang) {
    return window.currentLang;
  }
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('lang') || 'en';
  }
  return 'en';
}

function openProjectModal(projectId) {
  const currentLang = getActiveLang();
  const langData = projectSpecsData[currentLang] || projectSpecsData.en;
  const data = langData[projectId];
  if (!data) return;

  const closeLabel = currentLang === 'ar' ? 'إغلاق' : 'Close';

  let sectionsHtml = data.sections.map(s => `
    <div class="mb-4">
      <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2 flex items-center gap-1.5">
        <i class="fa-solid fa-microchip"></i> ${s.title}
      </h4>
      <ul class="space-y-1.5 text-xs text-slate-300">
        ${s.items.map(item => `<li class="flex items-start gap-2"><i class="fa-solid fa-check text-cyan-400 mt-0.5"></i> <span>${item}</span></li>`).join('')}
      </ul>
    </div>
  `).join('');

  const isEmerald = projectId === 'sky';
  const btnClass = isEmerald
    ? 'btn-emerald-live px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 hover:text-emerald-200'
    : 'btn-cyan-live px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 hover:text-cyan-200';
  const liveLabel = currentLang === 'ar'
    ? (data.liveLabelAr || 'معاينة مباشرة')
    : (data.liveLabelEn || 'Live Preview');

  const liveBtnHtml = data.liveUrl ? `
    <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="${btnClass} text-xs font-bold flex items-center gap-2 transition group/lbtn shadow-sm">
      <span>${liveLabel}</span>
      <i class="fa-solid fa-arrow-up-right-from-square text-[10px] group-hover/lbtn:translate-x-0.5 group-hover/lbtn:-translate-y-0.5 transition-transform"></i>
    </a>
  ` : '<div></div>';

  modalContent.innerHTML = `
    <div class="mb-4">
      <div class="flex items-start justify-between gap-3 flex-wrap">
        <span class="inline-block px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-2">${data.badge}</span>
        ${data.liveUrl ? `
          <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold ${isEmerald ? 'text-emerald-400 hover:text-emerald-300' : 'text-cyan-400 hover:text-cyan-300'} transition mb-2">
            <span>${liveLabel}</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
          </a>
        ` : ''}
      </div>
      <h3 id="modalDialogTitle" class="text-xl font-bold text-slate-100">${data.title}</h3>
      <p class="text-xs text-slate-400 mt-2 leading-relaxed">${data.overview}</p>
    </div>
    <div class="border-t border-slate-800 pt-4">
      ${sectionsHtml}
    </div>
    <div class="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-3 flex-wrap">
      ${liveBtnHtml}
      <button onclick="closeProjectModal()" class="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition">${closeLabel}</button>
    </div>
  `;

  previouslyFocusedElement = document.activeElement;
  projectModal.classList.remove('hidden');
  projectModal.setAttribute('aria-hidden', 'false');
  projectModal.querySelector('button[aria-label]')?.focus();
  if (typeof window !== 'undefined' && window.soundEngine) {
    window.soundEngine.playModal(true);
  }
}

function closeProjectModal() {
  if (typeof window !== 'undefined' && window.soundEngine) {
    window.soundEngine.playModal(false);
  }
  projectModal.classList.add('hidden');
  projectModal.setAttribute('aria-hidden', 'true');
  previouslyFocusedElement?.focus?.();
  previouslyFocusedElement = null;
}

projectModal.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeProjectModal();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = getModalFocusableElements();
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});

export { projectSpecsData, openProjectModal, closeProjectModal };
if (typeof window !== 'undefined') { window.openProjectModal = openProjectModal; }
if (typeof window !== 'undefined') { window.closeProjectModal = closeProjectModal; }
