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

themeToggle.addEventListener('click', () => {
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  if (typeof window !== 'undefined' && window.soundEngine) {
    window.soundEngine.playTheme(nextTheme === 'dark');
  }
});

export { currentTheme, applyTheme };
if (typeof window !== 'undefined') {
  window.applyTheme = applyTheme;
  window.currentTheme = currentTheme;
}
