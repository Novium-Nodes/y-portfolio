/* =========================================================================
   2. Dual Theme Engine (Dark Mode Default <-> Light Mode)
   ========================================================================= */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
let currentTheme = localStorage.getItem('portfolio_theme') || 'dark';

function applyTheme(theme) {
  currentTheme = theme;
  const html = document.documentElement;
  if (theme === 'dark') {
    html.classList.add('dark');
    html.classList.remove('light');
    document.body.classList.remove('bg-slate-50', 'text-slate-900');
    document.body.classList.add('bg-slate-950', 'text-slate-100');
    themeIcon.className = 'fa-solid fa-sun text-amber-300';
  } else {
    html.classList.remove('dark');
    html.classList.add('light');
    document.body.classList.remove('bg-slate-950', 'text-slate-100');
    document.body.classList.add('bg-slate-50', 'text-slate-900');
    themeIcon.className = 'fa-solid fa-moon text-slate-700';
  }
  localStorage.setItem('portfolio_theme', theme);
  if (typeof window !== 'undefined') {
    window.currentTheme = theme;
  }
  if (window.glitchCompanion) {
    window.glitchCompanion.setTheme(theme);
  }
}

// Smooth, synchronized theme change: the whole page cross-fades at once
// (no "half the page changes first" effect).
function changeThemeAnimated(theme) {
  const html = document.documentElement;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    applyTheme(theme);
    return;
  }

  if (typeof document.startViewTransition === 'function') {
    html.classList.add('theme-vt');
    const transition = document.startViewTransition(() => applyTheme(theme));
    transition.finished.finally(() => html.classList.remove('theme-vt'));
  } else {
    // Fallback for browsers without View Transitions: fade colors on every element together.
    html.classList.add('theme-fade');
    applyTheme(theme);
    window.setTimeout(() => html.classList.remove('theme-fade'), 450);
  }
}

themeToggle.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  changeThemeAnimated(nextTheme);
  if (typeof window !== 'undefined' && window.soundEngine) {
    window.soundEngine.playTheme(nextTheme === 'dark');
  }
});

export { currentTheme, applyTheme };
if (typeof window !== 'undefined') {
  window.applyTheme = applyTheme;
  window.currentTheme = currentTheme;
}
