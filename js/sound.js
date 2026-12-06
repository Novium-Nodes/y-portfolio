/* =========================================================================
   10. Interactive Micro-Interaction Sound Engine (Web Audio API)
   ========================================================================= */
function getActiveLang() {
  if (typeof window !== 'undefined' && window.currentLang) {
    return window.currentLang;
  }
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('lang') || 'en';
  }
  return 'en';
}

class SoundFXEngine {
  constructor() {
    this.ctx = null;
    // Sound is opt-in: first-time visitors stay muted until they enable it.
    const saved = localStorage.getItem('portfolio_sound');
    this.isMuted = saved !== 'enabled';
    this.lastHoverTime = 0;
    this.toastTimeout = null;
  }

  initContext() {
    try {
      if (!this.ctx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          this.ctx = new AudioContextClass();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    } catch (err) {
      console.warn('AudioContext initialization error:', err);
    }
  }

  showToast(isTurnOn) {
    const toast = document.getElementById('soundToast');
    const icon = document.getElementById('soundToastIcon');
    const badge = document.getElementById('soundToastBadge');
    const title = document.getElementById('soundToastTitle');
    const desc = document.getElementById('soundToastDesc');
    if (!toast) return;

    const isAr = getActiveLang() === 'ar';
    if (isTurnOn) {
      if (icon) icon.className = 'fa-solid fa-volume-high text-xs text-emerald-400';
      if (badge) badge.className = 'w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0';
      if (title) title.textContent = isAr ? 'تم تشغيل المؤثرات الصوتية' : 'Sound Effects Active';
      if (desc) desc.textContent = isAr ? 'أصوات التفاعل اللمسي قيد التشغيل' : 'Tactile UI micro-interactions enabled';
      toast.classList.remove('border-slate-700');
      toast.classList.add('border-emerald-500/50');
    } else {
      if (icon) icon.className = 'fa-solid fa-volume-xmark text-xs text-slate-400';
      if (badge) badge.className = 'w-7 h-7 rounded-lg bg-slate-800 text-slate-400 flex items-center justify-center shrink-0';
      if (title) title.textContent = isAr ? 'تم كتم المؤثرات الصوتية' : 'Sound Effects Muted';
      if (desc) desc.textContent = isAr ? 'تم كتم أصوات التفاعل' : 'Tactile UI audio muted';
      toast.classList.remove('border-emerald-500/50');
      toast.classList.add('border-slate-700');
    }

    toast.classList.remove('translate-y-16', 'opacity-0', 'pointer-events-none');
    toast.classList.add('translate-y-0', 'opacity-100');

    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.add('translate-y-16', 'opacity-0', 'pointer-events-none');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2400);
  }

  toggleMute() {
    this.initContext();
    this.isMuted = !this.isMuted;
    localStorage.setItem('portfolio_sound', this.isMuted ? 'disabled' : 'enabled');
    this.updateUI();
    this.showToast(!this.isMuted);

    // Play feedback tone
    if (!this.isMuted) {
      this.playChime(true);
    } else {
      this.playChime(false);
    }
    return !this.isMuted;
  }

  updateUI() {
    const soundBtn = document.getElementById('soundToggle');
    const soundIcon = document.getElementById('soundIcon');
    const soundTooltip = document.getElementById('soundTooltip');
    const mobileSoundBtn = document.getElementById('mobileSoundToggle');
    const mobileSoundIcon = document.getElementById('mobileSoundIcon');
    const mobileSoundText = document.getElementById('mobileSoundText');

    const isAr = getActiveLang() === 'ar';
    if (this.isMuted) {
      if (soundIcon) soundIcon.className = 'fa-solid fa-volume-xmark text-slate-400';
      if (soundTooltip) soundTooltip.textContent = isAr ? 'الصوت: مكتوم' : 'Sound: OFF';
      if (soundBtn) {
        soundBtn.title = isAr ? 'تشغيل المؤثرات الصوتية (مكتوم حالياً)' : 'Enable sound effects (Currently Muted)';
        soundBtn.setAttribute('aria-label', isAr ? 'تشغيل المؤثرات الصوتية' : 'Enable sound effects');
        soundBtn.classList.remove('border-emerald-500/60', 'text-emerald-400', 'hover:text-emerald-300');
        soundBtn.classList.add('border-slate-700', 'text-slate-400', 'hover:text-emerald-400');
      }
      if (mobileSoundIcon) mobileSoundIcon.className = 'fa-solid fa-volume-xmark text-slate-400';
      if (mobileSoundText) mobileSoundText.textContent = isAr ? 'مكتوم' : 'Muted';
      if (mobileSoundBtn) {
        mobileSoundBtn.classList.remove('border-emerald-500/60', 'text-emerald-400');
        mobileSoundBtn.classList.add('border-slate-700', 'text-slate-400');
      }
    } else {
      if (soundIcon) soundIcon.className = 'fa-solid fa-volume-high text-emerald-400';
      if (soundTooltip) soundTooltip.textContent = isAr ? 'الصوت: قيد التشغيل' : 'Sound: ON';
      if (soundBtn) {
        soundBtn.title = isAr ? 'كتم المؤثرات الصوتية (مفعل)' : 'Mute sound effects (Active)';
        soundBtn.setAttribute('aria-label', isAr ? 'كتم المؤثرات الصوتية' : 'Mute sound effects');
        soundBtn.classList.add('border-emerald-500/60', 'text-emerald-400', 'hover:text-emerald-300');
        soundBtn.classList.remove('border-slate-700', 'text-slate-400');
      }
      if (mobileSoundIcon) mobileSoundIcon.className = 'fa-solid fa-volume-high text-emerald-400';
      if (mobileSoundText) mobileSoundText.textContent = isAr ? 'مفعل' : 'Enabled';
      if (mobileSoundBtn) {
        mobileSoundBtn.classList.add('border-emerald-500/60', 'text-emerald-400');
        mobileSoundBtn.classList.remove('border-slate-700', 'text-slate-400');
      }
    }
  }

  playHover() {
    if (this.isMuted) return;
    const now = Date.now();
    if (now - this.lastHoverTime < 35) return; // Debounce rapid hovers
    this.lastHoverTime = now;

    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      // Clean, high-clarity subtle blip: 920Hz up to 1320Hz in 28ms
      osc.frequency.setValueAtTime(920, startTime);
      osc.frequency.exponentialRampToValueAtTime(1320, startTime + 0.028);

      // Clear audible gain (0.08) with zero-click exponential decay
      gain.gain.setValueAtTime(0.08, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.035);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.038);
    } catch (e) {}
  }

  playClick() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      // Tactile mechanical switch click (440Hz -> 180Hz)
      osc.frequency.setValueAtTime(440, startTime);
      osc.frequency.exponentialRampToValueAtTime(180, startTime + 0.045);

      gain.gain.setValueAtTime(0.12, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.048);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.05);
    } catch (e) {}
  }

  playChime(isTurnOn) {
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      // Ascending triad for enabled, descending for mute
      const notes = isTurnOn ? [523.25, 659.25, 783.99, 1046.50] : [783.99, 523.25];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.065);
        osc.frequency.setValueAtTime(freq, noteStart);

        const vol = isTurnOn ? 0.10 : 0.08;
        gain.gain.setValueAtTime(vol, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.14);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.15);
      });
    } catch (e) {}
  }

  playTheme(isDark) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      const freqs = isDark ? [380, 520, 680] : [680, 520, 380];
      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.05);
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.09, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.11);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.12);
      });
    } catch (e) {}
  }

  playLanguage() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      [740, 980].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.045);
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.09, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.09);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.1);
      });
    } catch (e) {}
  }

  playFilter() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, startTime);
      osc.frequency.exponentialRampToValueAtTime(640, startTime + 0.04);

      gain.gain.setValueAtTime(0.1, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.045);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.05);
    } catch (e) {}
  }

  playModal(isOpen) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      if (isOpen) {
        osc.frequency.setValueAtTime(320, startTime);
        osc.frequency.exponentialRampToValueAtTime(580, startTime + 0.07);
      } else {
        osc.frequency.setValueAtTime(580, startTime);
        osc.frequency.exponentialRampToValueAtTime(320, startTime + 0.07);
      }

      gain.gain.setValueAtTime(0.09, startTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.08);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.09);
    } catch (e) {}
  }

  playSuccess() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const noteStart = startTime + (idx * 0.07);
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.11, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.16);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.18);
      });
    } catch (e) {}
  }

  playGlitch() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      [720, 960, 1280].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.04);
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.08, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.07);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.08);
      });
    } catch (e) {}
  }

  playWave() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      [880, 1318].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.08);
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.06, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.12);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.13);
      });
    } catch (e) {}
  }

  playYawn() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';

      // Very quiet, high-pitched yawning sound effect: cute upward stretch then gentle sigh glide (1280Hz -> 1720Hz -> 840Hz)
      osc.frequency.setValueAtTime(1280, startTime);
      osc.frequency.exponentialRampToValueAtTime(1720, startTime + 0.18);
      osc.frequency.exponentialRampToValueAtTime(840, startTime + 0.56);

      // Very quiet, gentle envelope (peak 0.025) to keep it subtle, adorable and pleasant
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.025, startTime + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.60);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.62);
    } catch (e) {}
  }

  playBoop() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';

      // Tiny, high-pitched cute 'boop' sound: swift ascending micro-chirp (1480Hz -> 2050Hz)
      osc.frequency.setValueAtTime(1480, startTime);
      osc.frequency.exponentialRampToValueAtTime(2050, startTime + 0.048);

      // Snappy, cute envelope with pleasant rounded attack
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.065, startTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.07);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.075);
    } catch (e) {}
  }

  playCheerfulChime() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      // Cheerful, sparkling arpeggio chime: C5, E5, G5, B5, C6, E6
      const notes = [
        { freq: 523.25, delay: 0.00, dur: 0.36, vol: 0.09, type: 'triangle' },
        { freq: 659.25, delay: 0.07, dur: 0.38, vol: 0.10, type: 'triangle' },
        { freq: 783.99, delay: 0.14, dur: 0.42, vol: 0.11, type: 'triangle' },
        { freq: 987.77, delay: 0.21, dur: 0.48, vol: 0.12, type: 'sine' },
        { freq: 1046.50, delay: 0.28, dur: 0.58, vol: 0.13, type: 'triangle' },
        { freq: 1318.51, delay: 0.35, dur: 0.72, vol: 0.11, type: 'sine' }
      ];

      notes.forEach(note => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = note.type;
        const noteStart = startTime + note.delay;
        osc.frequency.setValueAtTime(note.freq, noteStart);

        // Shimmering bell envelope
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(note.vol, noteStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + note.dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + note.dur + 0.05);
      });
    } catch (e) {}
  }

  playChirp() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      // Randomized delicate digital chirp patterns (2 or 3 micro-tones)
      const chirpPatterns = [
        [1320, 1760],
        [1580, 1260],
        [1480, 1975, 1660],
        [1174, 1480],
        [1760, 2217]
      ];
      const pattern = chirpPatterns[Math.floor(Math.random() * chirpPatterns.length)];
      const startTime = this.ctx.currentTime;

      pattern.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.045);
        osc.frequency.setValueAtTime(freq, noteStart);

        // Very quiet, subtle micro-gain (0.022) to keep it gentle & professional
        gain.gain.setValueAtTime(0.022, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.05);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.055);
      });
    } catch (e) {}
  }

  playSparkle() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      // Soft, crystal-clear high sparkle: 2 micro-tones (2093Hz and 2637Hz / C7 & E7)
      const notes = [2093, 2637];
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.05);
        osc.frequency.setValueAtTime(freq, noteStart);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.08, noteStart + 0.08);

        // Whisper-quiet volume (0.016)
        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.016, noteStart + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.16);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.18);
      });
    } catch (e) {}
  }

  playSpin() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      // Smooth rising whoosh glide from 380Hz to 1100Hz
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(380, startTime);
      osc.frequency.exponentialRampToValueAtTime(1150, startTime + 0.35);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(0.045, startTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.38);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.4);
    } catch (e) {}
  }

  playNod() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      // Two soft, crisp affirmative clicks (680Hz, 880Hz)
      [680, 880].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        const noteStart = startTime + (idx * 0.08);
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.035, noteStart + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.09);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(noteStart);
        osc.stop(noteStart + 0.1);
      });
    } catch (e) {}
  }

  playHeart() {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const startTime = this.ctx.currentTime;
      // Sweet, harmonic heart sparkle (784Hz / G5, 1046Hz / C6, 1318Hz / E6)
      [784, 1046, 1318].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const noteStart = startTime + (idx * 0.06);
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.0001, noteStart);
        gain.gain.linearRampToValueAtTime(0.04, noteStart + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.24);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(noteStart);
        osc.stop(noteStart + 0.26);
      });
    } catch (e) {}
  }
}

const soundEngine = new SoundFXEngine();

// Auto-unlock AudioContext on the first interaction of any kind to satisfy browser autoplay policy
const unlockAudioPolicy = () => {
  soundEngine.initContext();
};
['pointerdown', 'mousedown', 'touchstart', 'keydown'].forEach(eventName => {
  window.addEventListener(eventName, unlockAudioPolicy, { once: true, passive: true });
});

const soundToggleBtn = document.getElementById('soundToggle');
if (soundToggleBtn) {
  soundToggleBtn.addEventListener('click', () => {
    soundEngine.toggleMute();
  });
}

const mobileSoundBtn = document.getElementById('mobileSoundToggle');
if (mobileSoundBtn) {
  mobileSoundBtn.addEventListener('click', () => {
    soundEngine.toggleMute();
  });
}

// Initialize UI on load
soundEngine.updateUI();

// Attach hover sounds for buttons, interactive links, cards, and form inputs
const interactiveTargetSelectors = [
  'button',
  'a',
  '.tilt-card',
  '.stack-item',
  '.service-card',
  '.lang-circle',
  '.process-step',
  'input',
  'textarea',
  'select'
];

// Track active hovered interactive element so sound only plays on initial entry
let lastHoveredTarget = null;

document.addEventListener('mouseover', (e) => {
  const element = e.target instanceof Element ? e.target : (e.target ? e.target.parentElement : null);
  if (!element) return;

  const target = element.closest(interactiveTargetSelectors.join(', '));
  if (!target) {
    lastHoveredTarget = null;
    return;
  }

  // If moving inside the same element or crossing between its internal children, DO NOT repeat sound
  if (target === lastHoveredTarget || (e.relatedTarget && target.contains(e.relatedTarget))) {
    lastHoveredTarget = target;
    return;
  }

  lastHoveredTarget = target;
  soundEngine.playHover();
});

document.addEventListener('mouseout', (e) => {
  const element = e.target instanceof Element ? e.target : (e.target ? e.target.parentElement : null);
  if (!element) return;

  const target = element.closest(interactiveTargetSelectors.join(', '));
  // Reset only when the cursor has completely left this interactive element (not just moved into a child node)
  if (target && (!e.relatedTarget || !target.contains(e.relatedTarget))) {
    if (lastHoveredTarget === target) {
      lastHoveredTarget = null;
    }
  }
});

window.addEventListener('blur', () => {
  lastHoveredTarget = null;
});

document.addEventListener('click', (e) => {
  const target = e.target.closest('button, a[href]');
  // Sound button has its own specialized chime
  if (target && target.id !== 'soundToggle' && target.id !== 'mobileSoundToggle') {
    soundEngine.playClick();
  }
});

export { soundEngine, SoundFXEngine };
if (typeof window !== 'undefined') { window.soundEngine = soundEngine; }
if (typeof window !== 'undefined') { window.SoundFXEngine = SoundFXEngine; }
