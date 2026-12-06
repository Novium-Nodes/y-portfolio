/* =========================================================================
   Application Main Entry Point
   ========================================================================= */

import { translations, currentLang, setLanguage } from './i18n.js';
import { currentTheme, applyTheme } from './theme.js';
import { initBackgroundCanvas } from './components/background.js';
import { initTiltCards } from './utils/tilt.js';
import { initMobileMenu } from './components/mobile-menu.js';
import { filterStack } from './components/stack-filter.js';
import { projectSpecsData, openProjectModal, closeProjectModal } from './components/modal.js';
import { handleContactSubmit, sendViaWhatsAppPrefill } from './components/contact.js';
import { soundEngine, SoundFXEngine } from './sound.js';
import { initScrollAnimations } from './utils/scroll-animations.js';
import { SITE_URL, CONTACT } from './site-config.js';
import { initGlitchToggle, isGlitchEnabled } from './components/glitch-toggle.js';

// Expose globals for inline HTML event handlers (e.g. onclick="filterStack(...)")
if (typeof window !== 'undefined') {
  window.translations = translations;
  window.currentLang = currentLang;
  window.setLanguage = setLanguage;
  window.currentTheme = currentTheme;
  window.applyTheme = applyTheme;
  window.filterStack = filterStack;
  window.projectSpecsData = projectSpecsData;
  window.openProjectModal = openProjectModal;
  window.closeProjectModal = closeProjectModal;
  window.handleContactSubmit = handleContactSubmit;
  window.sendViaWhatsAppPrefill = sendViaWhatsAppPrefill;
  window.soundEngine = soundEngine;
  window.SoundFXEngine = SoundFXEngine;
  window.initScrollAnimations = initScrollAnimations;
}

function initApp() {
  // Initialize dynamic canvas background
  initBackgroundCanvas();

  // Initialize 3D tilt effects
  initTiltCards();

  // Initialize mobile navigation
  initMobileMenu();

  // Initialize theme & language preferences
  const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
  applyTheme(savedTheme);

  const savedLang = localStorage.getItem('portfolio_lang') || 'en';
  setLanguage(savedLang, false);

  // Initialize sound synthesizer UI state
  if (typeof soundEngine !== 'undefined') {
    soundEngine.updateUI();
  }

  // Initialize scroll stagger animations
  initScrollAnimations();

  // Keep contact destinations out of visible markup; assign them at runtime.
  const whatsappUrl = `https://wa.me/${CONTACT.whatsappDigits}`;
  const emailAddress = `${CONTACT.emailParts[0]}@${CONTACT.emailParts[1]}`;
  const whatsappLink = document.getElementById('whatsappDirectLink');
  const emailLink = document.getElementById('emailDirectLink');
  if (whatsappLink) whatsappLink.href = whatsappUrl;
  if (emailLink) emailLink.href = `mailto:${emailAddress}`;

  // One canonical URL source for SEO tags and structured data.
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = `${SITE_URL}/`;
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = `${SITE_URL}/`;
  const personJsonLd = document.getElementById('personStructuredData');
  if (personJsonLd) {
    const person = JSON.parse(personJsonLd.textContent);
    person.url = `${SITE_URL}/`;
    personJsonLd.textContent = JSON.stringify(person);
  }

  // Add verified testimonials only. Keep the section hidden while this list is empty.
  const testimonials = [
    // TODO: { quote: 'Verified client feedback', name: 'Client name', role: 'Role', project: 'Project type' }
  ];
  const testimonialsSection = document.getElementById('testimonials');
  const testimonialsList = document.getElementById('testimonialsList');
  if (testimonials.length && testimonialsSection && testimonialsList) {
    testimonialsList.innerHTML = testimonials.map(item => `<article class="p-5 rounded-2xl bg-slate-900 border border-slate-800"><p class="text-sm text-slate-300">“${item.quote}”</p><p class="mt-4 text-sm font-bold text-slate-100">${item.name}</p><p class="text-xs text-slate-400">${item.role} · ${item.project}</p></article>`).join('');
    testimonialsSection.hidden = false;
  }

  // Optional mascot: loaded lazily, and only when the visitor hasn't switched it off.
  let glitchMounting = false;
  const mountGlitch = async () => {
    if (window.glitchCompanion || glitchMounting || !isGlitchEnabled()) return;
    glitchMounting = true;
    try {
      const { GlitchMascotCompanion } = await import('./glitch/GlitchMascotCompanion.js');
      if (!isGlitchEnabled()) return; // switched off while the script was loading
      window.glitchCompanion = new GlitchMascotCompanion();
      window.glitchCompanion.init();
      window.glitchCompanion.setTheme(savedTheme);
    } finally {
      glitchMounting = false;
    }
  };
  initGlitchToggle(mountGlitch);

  const scheduleGlitch = () => ('requestIdleCallback' in window
    ? window.requestIdleCallback(mountGlitch, { timeout: 2500 })
    : window.setTimeout(mountGlitch, 1200));
  if (isGlitchEnabled()) {
    if (document.readyState === 'complete') scheduleGlitch();
    else window.addEventListener('load', scheduleGlitch, { once: true });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

export { initApp };
