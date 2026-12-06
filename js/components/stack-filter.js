/* =========================================================================
   6. Technical Stack Filtering
   ========================================================================= */
function filterStack(category) {
  if (typeof window !== 'undefined' && window.soundEngine) {
    window.soundEngine.playFilter();
  }
  document.querySelectorAll('.stack-filter-btn').forEach(btn => {
    if (btn.getAttribute('data-filter') === category) {
      btn.className = 'stack-filter-btn active px-4 py-1.5 rounded-full text-xs font-bold bg-emerald-500 text-slate-950 transition shadow-sm';
    } else {
      btn.className = 'stack-filter-btn px-4 py-1.5 rounded-full text-xs font-bold bg-slate-800 text-slate-300 hover:bg-slate-700 transition';
    }
  });

  document.querySelectorAll('.stack-item').forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

export { filterStack };
if (typeof window !== 'undefined') { window.filterStack = filterStack; }
