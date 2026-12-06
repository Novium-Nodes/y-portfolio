/* =========================================================================
   Glitch companion on/off toggle (replaces the old "x" hide button).
   - Choice is remembered in localStorage.
   - When OFF at page load, the Glitch scripts are never even downloaded.
   - Turning OFF mid-session fully pauses Glitch (timers, animation loop).
   ========================================================================= */
const KEY = 'portfolio_glitch';

const readEnabled = () => {
  try { return localStorage.getItem(KEY) !== 'off'; } catch (e) { return true; }
};
const writeEnabled = (on) => {
  try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch (e) { /* storage unavailable */ }
};

let enabled = readEnabled();
let mountImpl = null;

export const isGlitchEnabled = () => enabled;

export function updateGlitchToggleUI() {
  const isAr = document.documentElement.lang === 'ar';
  const desktopBtn = document.getElementById('glitchToggle');
  const mobileBtn = document.getElementById('mobileGlitchToggle');
  const mobileText = document.getElementById('mobileGlitchText');

  const title = enabled
    ? (isAr ? 'إخفاء رفيق Glitch' : 'Hide Glitch companion')
    : (isAr ? 'إظهار رفيق Glitch' : 'Show Glitch companion');

  [desktopBtn, mobileBtn].forEach(btn => {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(enabled));
    btn.setAttribute('aria-label', title);
    btn.title = title;
    btn.classList.toggle('glitch-toggle-off', !enabled);
    btn.classList.toggle('border-emerald-500/60', enabled);
    btn.classList.toggle('text-emerald-400', enabled);
    btn.classList.toggle('border-slate-700', !enabled);
    btn.classList.toggle('text-slate-400', !enabled);
  });
  if (mobileText) {
    mobileText.textContent = enabled ? (isAr ? 'ظاهر' : 'Visible') : (isAr ? 'مخفي' : 'Hidden');
  }
}

function setEnabled(on) {
  enabled = on;
  writeEnabled(on);
  const container = document.getElementById('glitchContainer');
  if (on) {
    if (window.glitchCompanion) {
      window.glitchCompanion.resume();
    } else {
      if (container) container.hidden = false;
      if (mountImpl) mountImpl();
    }
  } else {
    if (window.glitchCompanion) window.glitchCompanion.pause();
    if (container) container.hidden = true;
  }
  updateGlitchToggleUI();
}

export function initGlitchToggle(mount) {
  mountImpl = mount;
  const container = document.getElementById('glitchContainer');
  if (container && !enabled) container.hidden = true;

  ['glitchToggle', 'mobileGlitchToggle'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => setEnabled(!enabled));
  });
  updateGlitchToggleUI();
  if (typeof window !== 'undefined') window.updateGlitchToggleUI = updateGlitchToggleUI;
}
