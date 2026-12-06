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
import { GlitchMascotCompanion } from './glitch/GlitchMascotCompanion.js';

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
  window.GlitchMascotCompanion = GlitchMascotCompanion;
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

  // Mount & initialize Glitch companion mascot
  window.glitchCompanion = new GlitchMascotCompanion();
  window.glitchCompanion.init();
  window.glitchCompanion.setTheme(savedTheme);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

export { initApp };
