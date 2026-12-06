/* =========================================================================
   Interactive Digital Mascot Companion: Glitch
   ========================================================================= */

import { dialogues, getNotAButtonLines, getQuirkyInactiveLines } from './glitch-dialogues.js';
import {
  spawnConfetti,
  spawnSonarRipple,
  spawnAttractorParticles,
  spawnHeartParticles,
  spawnAntennaRadarRing
} from './glitch-animations.js';

class GlitchMascotCompanion {
  constructor() {
    this.container = document.getElementById('glitchContainer');
    this.mascot = document.getElementById('glitchMascot');
    this.visor = document.getElementById('glitchVisor');
    this.eyesContainer = document.getElementById('glitchEyesContainer');
    this.leftEye = document.getElementById('glitchLeftEye');
    this.rightEye = document.getElementById('glitchRightEye');
    this.antennaLed = document.getElementById('glitchAntennaLed');
    this.speechBubble = document.getElementById('glitchSpeechBubble');
    this.bubbleText = document.getElementById('glitchBubbleText');
    this.actionBtn = document.getElementById('glitchActionBtn');
    this.actionText = document.getElementById('glitchActionText');
    this.nextBtn = document.getElementById('glitchNextBtn');
    this.nextText = document.getElementById('glitchNextText');
    this.closeBtn = document.getElementById('glitchCloseBtn');

    // Dynamic behavior state & mood badge
    this.moodBadge = document.getElementById('glitchMoodBadge');
    this.moodIcon = document.getElementById('glitchMoodIcon');
    this.moodText = document.getElementById('glitchMoodText');
    this.currentMood = 'active';
    this.currentSection = 'hero';

    this.mouseX = window.innerWidth / 2;
    this.mouseY = window.innerHeight / 2;
    this.targetEyeX = 0;
    this.targetEyeY = 0;
    this.currentEyeX = 0;
    this.currentEyeY = 0;

    this.isBlinking = false;
    this.isIdle = false;
    this.idleTimeout = null;
    this.idleGlanceTimeout = null;
    this.touchCycleInterval = null;
    this.subtleGlitchTimeout = null;
    this.blinkTimeout = null;
    this.animFrame = null;

    // Hover wave interaction state
    this.hoverWaveTimer = null;
    this.isWaving = false;

    // Bored state (inactivity without scrolling/clicking)
    this.boredTimeout = null;
    this.isBored = false;
    this.boredStepTimeouts = [];

    // About section contextual dialogue
    this.inAboutSection = false;
    this.aboutDialogueIndex = 0;

    // Visual theme balance state
    this.currentTheme = localStorage.getItem('portfolio_theme') || 'dark';

    // Idle micro-chirp cycle timer
    this.idleChirpTimeout = null;

    // Telemetry & Gamification Stats Card (Easter egg modal)
    this.statsModal = document.getElementById('glitchStatsModal');
    this.statsCloseBtn = document.getElementById('glitchStatsCloseBtn');
    this.statsPingBtn = document.getElementById('glitchStatsPingBtn');
    this.isStatsOpen = false;

    // Persistent stats
    this.totalInteractions = parseInt(localStorage.getItem('glitch_interactions_count') || '0', 10);
    this.glitchesSurvived = parseInt(localStorage.getItem('glitch_flickers_count') || '0', 10);
    this.sessionStartTime = Date.now();
    this.sectionTimes = { hero: 0, about: 0, projects: 0, services: 0, process: 0, stack: 0, contact: 0 };
    this.notAButtonIndex = 0;
    this.currentNotAButtonLine = null;

    // Real-time tracker for dwell time in sections and stats ticking
    this.paused = false;
    this.startSectionTimer();

    // Accessibility & interaction states
    this.isBubbleOpen = false;
    this.isKeyboardTriggered = false;
    this.clickCount = 0;
    this.clickResetTimeout = null;
    this.activeDialogueState = 'initial';
    this.reachedContact = false;
    this.currentLang = localStorage.getItem('portfolio_lang') || 'en';
    this.isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Transitions & celebration animation timers
    this.moodIconAnimTimeout = null;
    this.celebrationTimeout = null;
    this.isCelebrating = false;

    // Eye-attractor particles & beacon sonar pulse elements
    this.attractorContainer = document.getElementById('glitchAttractorContainer');
    this.beaconContainer = document.getElementById('glitchBeaconContainer');
    this.ambientAttractorTimer = null;
    this.proximityAttracted = false;

    // Multi-dialogue index per section
    this.sectionDialogueIndices = {
      hero: 0,
      about: 0,
      projects: 0,
      services: 0,
      process: 0,
      stack: 0,
      contact: 0,
      celebration: 0
    };

    // Expressive animation states
    this.isSpinning = false;
    this.isNodding = false;
    this.isTilting = false;
    this.isHeartEyes = false;
    this.isThinking = false;
    this.lastClickTimestamp = 0;
    this.rapidClickCounter = 0;

    // Quirky speech bubble inactivity timer (> 30s)
    this.bubbleInactivityTimeout = null;
    this.quirkyInactiveIndex = 0;
    this.currentQuirkyInactiveLine = null;
  }

  startSectionTimer() {
    clearInterval(this.sectionTimeTracker);
    this.sectionTimeTracker = setInterval(() => {
      const sec = this.currentSection || 'hero';
      if (this.sectionTimes[sec] !== undefined) {
        this.sectionTimes[sec]++;
      }
      if (this.isStatsOpen) {
        const favEl = document.getElementById('statValueFavSection');
        const uptimeEl = document.getElementById('statValueUptime');
        if (favEl) favEl.innerText = this.getFavoriteSection();
        if (uptimeEl) uptimeEl.innerText = this.getUptimeFormatted();
      }
    }, 1000);
  }

  /** Fully stop timers, loops and hide the companion (used by the on/off toggle). */
  pause() {
    if (this.paused) return;
    this.paused = true;
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    clearInterval(this.sectionTimeTracker);
    clearInterval(this.touchCycleInterval);
    ['idleTimeout','idleGlanceTimeout','idleChirpTimeout','blinkTimeout','boredTimeout','celebrationTimeout',
     'ambientAttractorTimer','subtleGlitchTimeout','bubbleInactivityTimeout','hoverWaveTimer','clickResetTimeout',
     'moodIconAnimTimeout'].forEach(k => { if (this[k]) { clearTimeout(this[k]); this[k] = null; } });
    if (typeof this.clearBoredTimeouts === 'function') this.clearBoredTimeouts();
    if (this.isBubbleOpen) this.closeBubble();
    if (this.isStatsOpen) this.closeStatsModal();
    if (this.container) this.container.hidden = true;
  }

  /** Bring the companion back after pause(). */
  resume() {
    if (!this.paused) return;
    this.paused = false;
    if (this.container) this.container.hidden = false;
    this.startSectionTimer();
    this.startEyeTrackingLoop();
    this.scheduleBlink();
    this.scheduleSubtleGlitch();
    this.resetBoredTimer();
    this.startIdleChirpCycle();
    if (this.isTouchDevice) this.startTouchGlanceCycle();
    if (!this.prefersReducedMotion) this.scheduleAmbientAttractor();
  }

  init() {
    if (!this.mascot || !this.eyesContainer) return;

    this.bindEvents();
    this.startEyeTrackingLoop();
    this.scheduleBlink();
    this.scheduleSubtleGlitch();
    this.initSectionObserver();
    this.resetBoredTimer();
    this.startIdleChirpCycle();
    this.updateThemeVisuals();
    this.setMood('active');
    this.updateAriaLabels();
    this.refreshStatsUI();

    // Eye-attractor entrance sequence: reveal companion, spawn constellation of particles & beacon pulse
    setTimeout(() => {
      if (this.container) {
        this.container.classList.remove('opacity-0', 'scale-90');
        this.container.classList.add('opacity-100', 'scale-100');
        if (!this.prefersReducedMotion) {
          this.mascot.classList.add('glitch-float');
        }
        // Trigger entrance particles and radar pulse to catch the user's eye by chance
        this.triggerEntranceSequence();
        // Start ambient attractor cycle for occasional discovery sparks
        this.scheduleAmbientAttractor();
      }
    }, 550);
  }

  bindEvents() {
    // Desktop mouse tracking with smooth bounds
    if (!this.isTouchDevice) {
      window.addEventListener('mousemove', (e) => {
        if (this.paused) return;
        const prevX = this.mouseX;
        const prevY = this.mouseY;
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        this.resetIdleTimer();

        // If user moves mouse significantly while Glitch is bored, wake Glitch up!
        if (this.isBored && Math.hypot(e.clientX - prevX, e.clientY - prevY) > 25) {
          this.wakeUp();
        }

        // Proximity eye-attractor: when user approaches Glitch's area, emit subtle welcoming micro-sparks
        if (!this.proximityAttracted && !this.isBubbleOpen && !this.isStatsOpen && !this.prefersReducedMotion) {
          const mascotRect = this.mascot.getBoundingClientRect();
          const centerX = mascotRect.left + mascotRect.width / 2;
          const centerY = mascotRect.top + mascotRect.height / 2;
          const dist = Math.hypot(e.clientX - centerX, e.clientY - centerY);
          if (dist < 170) {
            this.proximityAttracted = true;
            this.spawnAttractorParticles('proximity');
            this.emitBeaconPulse();
            setTimeout(() => {
              this.proximityAttracted = false;
            }, 4500);
          }
        }
      }, { passive: true });

      window.addEventListener('mouseleave', () => {
        this.targetEyeX = 0;
        this.targetEyeY = 0;
        this.resetIdleTimer();
      });
    } else {
      // Touch devices: gentle periodic glances
      this.startTouchGlanceCycle();
    }

    // Inactivity tracking (scroll, click, keydown, touch)
    window.addEventListener('scroll', () => this.handleUserActivity(), { passive: true });
    window.addEventListener('click', () => this.handleUserActivity());
    window.addEventListener('keydown', () => this.handleUserActivity());
    window.addEventListener('touchstart', () => this.handleUserActivity(), { passive: true });

    // Wave animation on sustained hover (> 500ms) and micro-sparks
    this.mascot.addEventListener('mouseenter', () => {
      clearTimeout(this.hoverWaveTimer);
      this.hoverWaveTimer = setTimeout(() => {
        this.triggerWave();
      }, 500);

      if (!this.prefersReducedMotion && !this.isBubbleOpen) {
        this.spawnAttractorParticles('proximity');
      }
    });

    this.mascot.addEventListener('mouseleave', () => {
      clearTimeout(this.hoverWaveTimer);
    });

    // Keyboard focus on mascot: accessible trigger and wave preview on sustained focus
    this.mascot.addEventListener('focus', () => {
      clearTimeout(this.hoverWaveTimer);
      this.hoverWaveTimer = setTimeout(() => {
        this.triggerWave();
      }, 500);
    });

    this.mascot.addEventListener('blur', () => {
      clearTimeout(this.hoverWaveTimer);
    });

    this.mascot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.isKeyboardTriggered = true;
        this.handleClick();
      }
    });

    // Click on Glitch avatar
    this.mascot.addEventListener('click', (e) => {
      e.stopPropagation();
      this.handleClick();
    });

    // Close button on bubble
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeBubble();
        if (this.isKeyboardTriggered) {
          try { this.mascot.focus(); } catch (err) {}
        }
      });
    }

    // Mood Badge Click -> Opens Glitch Telemetry & Gamification Stats Easter Egg!
    if (this.moodBadge) {
      this.moodBadge.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleStatsModal();
      });
    }

    // Stats Card Close Button
    if (this.statsCloseBtn) {
      this.statsCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.closeStatsModal();
        if (this.isKeyboardTriggered) {
          try { this.mascot.focus(); } catch (err) {}
        }
      });
    }

    // Stats Card Interactive Ping Button
    if (this.statsPingBtn) {
      this.statsPingBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pingGlitch();
      });
    }

    // Next Tip button: cycles through rich contextual dialogues for current section
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.cycleSectionDialogue();
      });
    }

    // Action CTA: Contact Youssif
    if (this.actionBtn) {
      this.actionBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.handleActionClick();
      });
    }

    // Thinking / Cyber Analysis reaction when user types in contact form
    const contactInputs = document.querySelectorAll('#contactForm input, #contactForm textarea, #contactForm select');
    contactInputs.forEach(input => {
      input.addEventListener('focus', () => this.startThinking());
      input.addEventListener('input', () => this.startThinking());
      input.addEventListener('blur', () => this.stopThinking());
    });

    // Close bubble or stats card when clicking outside
    document.addEventListener('click', (e) => {
      if (this.isBubbleOpen && this.speechBubble && !this.speechBubble.contains(e.target) && !this.mascot.contains(e.target)) {
        this.closeBubble();
      }
      if (this.isStatsOpen && this.statsModal && !this.statsModal.contains(e.target) && !this.moodBadge.contains(e.target)) {
        this.closeStatsModal();
      }
    });

    // Close on Escape key and return focus to mascot
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (this.isStatsOpen) {
          this.closeStatsModal();
          try { this.mascot.focus(); } catch (err) {}
        } else if (this.isBubbleOpen) {
          this.closeBubble();
          try { this.mascot.focus(); } catch (err) {}
        }
      }
    });

    // Keyboard tab loop within dialog when open
    if (this.speechBubble) {
      this.speechBubble.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          const focusable = [this.closeBtn, this.nextBtn, this.actionBtn].filter(Boolean);
          if (focusable.length < 2) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });
    }
  }

  startEyeTrackingLoop() {
    const update = () => {
      if (!this.isIdle && !this.isBored && !this.isTouchDevice && this.visor) {
        const rect = this.visor.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = this.mouseX - centerX;
        const dy = this.mouseY - centerY;
        const dist = Math.hypot(dx, dy);

        // Subtly react when cursor gets close (< 120px)
        const isNear = dist < 120;
        if (isNear) {
          if (this.antennaLed && !this.isWaving) this.antennaLed.style.transform = 'scale(1.4)';
          if (!this.prefersReducedMotion && !this.isWaving) {
            const tilt = Math.max(-5, Math.min(5, dx / 25));
            this.mascot.style.transform = `rotate(${tilt}deg)`;
          }
        } else {
          if (this.antennaLed && !this.isWaving) this.antennaLed.style.transform = 'scale(1)';
          if (!this.prefersReducedMotion && !this.isWaving) {
            this.mascot.style.transform = '';
          }
        }

        // Limit eye movement so it looks polished and stays in the screen
        const maxOffset = 4.2;
        const angle = Math.atan2(dy, dx);
        const damp = Math.min(dist / 85, 1);
        this.targetEyeX = Math.cos(angle) * maxOffset * damp;
        this.targetEyeY = Math.sin(angle) * (maxOffset * 0.72) * damp;
      }

      // Smooth lerp (linear interpolation)
      this.currentEyeX += (this.targetEyeX - this.currentEyeX) * 0.16;
      this.currentEyeY += (this.targetEyeY - this.currentEyeY) * 0.16;

      if (this.eyesContainer && !this.isBlinking) {
        this.eyesContainer.style.transform = `translate(${this.currentEyeX.toFixed(2)}px, ${this.currentEyeY.toFixed(2)}px)`;
      }

      this.animFrame = requestAnimationFrame(update);
    };
    this.animFrame = requestAnimationFrame(update);
  }

  resetIdleTimer() {
    if (this.paused) return;
    this.isIdle = false;
    clearTimeout(this.idleTimeout);
    clearTimeout(this.idleGlanceTimeout);
    if (this.isBubbleOpen) {
      this.resetBubbleInactivityTimer();
    }

    this.idleTimeout = setTimeout(() => {
      this.isIdle = true;
      this.setMood('idle');
      // Glitch briefly looks away with curiosity and a quiet digital micro-chirp
      const dir = Math.random() > 0.5 ? 1 : -1;
      this.targetEyeX = dir * 3.4;
      this.targetEyeY = -2.2;

      if (typeof window !== "undefined" && window.soundEngine) {
        window.soundEngine.playChirp();
      }

      this.idleGlanceTimeout = setTimeout(() => {
        // Return back to center
        this.targetEyeX = 0;
        this.targetEyeY = 0;
        if (!this.isBored) {
          this.setMood(this.getNormalMood());
        }
      }, 1800);
    }, 3600);
  }

  startIdleChirpCycle() {
    // Subtle, randomized micro-chirp during idle reading moments (every 16-24s)
    const scheduleNext = () => {
      const delay = Math.random() * 8000 + 16000;
      this.idleChirpTimeout = setTimeout(() => {
        if (!this.isBubbleOpen && !this.isWaving && !this.isBored) {
          this.setMood('idle');
          if (typeof window !== "undefined" && window.soundEngine) {
            window.soundEngine.playChirp();
          }
          // Tiny inquisitive glance accompanied by chirp
          const dir = Math.random() > 0.5 ? 1 : -1;
          this.targetEyeX = dir * 2.4;
          this.targetEyeY = -1.2;
          setTimeout(() => {
            if (!this.isBored) {
              this.targetEyeX = 0;
              this.targetEyeY = 0;
              this.setMood(this.getNormalMood());
            }
          }, 1200);
        }
        scheduleNext();
      }, delay);
    };
    scheduleNext();
  }

  startTouchGlanceCycle() {
    this.touchCycleInterval = setInterval(() => {
      const glances = [
        { x: 0, y: 0 },
        { x: 2.8, y: -1.5 },
        { x: -2.8, y: -1.5 },
        { x: 0, y: 0 }
      ];
      const chosen = glances[Math.floor(Math.random() * glances.length)];
      this.targetEyeX = chosen.x;
      this.targetEyeY = chosen.y;
      if (Math.random() < 0.35 && typeof window !== "undefined" && window.soundEngine) {
        window.soundEngine.playChirp();
      }
    }, 3800);
  }

  triggerBlink() {
    if (this.isBlinking) return;
    this.isBlinking = true;
    if (this.leftEye && this.rightEye) {
      this.leftEye.style.transform = 'scaleY(0.1)';
      this.rightEye.style.transform = 'scaleY(0.1)';
    }
    setTimeout(() => {
      if (this.leftEye && this.rightEye) {
        this.leftEye.style.transform = 'scaleY(1)';
        this.rightEye.style.transform = 'scaleY(1)';
      }
      this.isBlinking = false;
    }, 120);
  }

  scheduleBlink() {
    const delay = Math.random() * 3200 + 3500;
    this.blinkTimeout = setTimeout(() => {
      this.triggerBlink();
      this.scheduleBlink();
    }, delay);
  }

  triggerWave() {
    if (this.isWaving || this.isBlinking) return;
    this.wakeUp();
    this.isWaving = true;
    this.setMood('waving');

    this.mascot.classList.remove('glitch-wave');
    void this.mascot.offsetWidth; // Force CSS reflow
    if (!this.prefersReducedMotion) {
      this.mascot.classList.add('glitch-wave');
    }

    if (this.leftEye && this.rightEye) {
      this.leftEye.classList.add('glitch-happy-eye');
      this.rightEye.classList.add('glitch-happy-eye');
    }

    if (this.antennaLed) {
      this.antennaLed.style.transform = 'scale(1.5)';
    }

    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playWave();
    }

    setTimeout(() => {
      this.mascot.classList.remove('glitch-wave');
      if (this.leftEye && this.rightEye) {
        this.leftEye.classList.remove('glitch-happy-eye');
        this.rightEye.classList.remove('glitch-happy-eye');
      }
      if (this.antennaLed) {
        this.antennaLed.style.transform = 'scale(1)';
      }
      this.isWaving = false;
      if (!this.isBored) {
        this.setMood(this.getNormalMood());
      }
      this.triggerBlink();
    }, 850);
  }

  handleUserActivity() {
    if (this.paused) return;
    if (this.isBored) {
      this.wakeUp();
    }
    this.resetBoredTimer();
    if (this.isBubbleOpen) {
      this.resetBubbleInactivityTimer();
    }
  }

  resetBoredTimer() {
    clearTimeout(this.boredTimeout);
    // 18 seconds without scrolling or clicking triggers bored state
    this.boredTimeout = setTimeout(() => {
      this.triggerBored();
    }, 18000);
  }

  clearBoredTimeouts() {
    this.boredStepTimeouts.forEach(t => clearTimeout(t));
    this.boredStepTimeouts = [];
  }

  triggerBored() {
    if (this.isBubbleOpen || this.isWaving || this.isBlinking) {
      this.resetBoredTimer();
      return;
    }
    this.isBored = true;
    this.performBoredSequence();
  }

  performBoredSequence() {
    this.clearBoredTimeouts();
    this.setMood('bored');

    // Step 1: Look Around - slow inquisitive glance to the left + quiet digital chirp
    this.targetEyeX = -3.8;
    this.targetEyeY = -0.5;
    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playChirp();
    }

    // Step 2: Look Around - slow glance all the way to the right + quiet digital chirp
    const t1 = setTimeout(() => {
      if (!this.isBored) return;
      this.targetEyeX = 3.8;
      this.targetEyeY = -0.5;
      if (typeof window !== "undefined" && window.soundEngine) {
        window.soundEngine.playChirp();
      }
    }, 1200);
    this.boredStepTimeouts.push(t1);

    // Step 3: Look Around - glance upwards into the page
    const t2 = setTimeout(() => {
      if (!this.isBored) return;
      this.targetEyeX = 0;
      this.targetEyeY = -2.6;
    }, 2400);
    this.boredStepTimeouts.push(t2);

    // Step 4: Tiny Yawn stretch animation
    const t3 = setTimeout(() => {
      if (!this.isBored) return;
      this.targetEyeX = 0;
      this.targetEyeY = 0;

      if (!this.prefersReducedMotion) {
        this.mascot.classList.add('glitch-yawn');
      }
      if (this.leftEye && this.rightEye) {
        this.leftEye.classList.add('glitch-sleepy-eye');
        this.rightEye.classList.add('glitch-sleepy-eye');
      }
      if (this.antennaLed) {
        this.antennaLed.style.opacity = '0.4';
      }
      if (typeof window !== "undefined" && window.soundEngine) {
        window.soundEngine.playYawn();
      }
    }, 3600);
    this.boredStepTimeouts.push(t3);

    // Step 5: Settle into relaxed sleepy state
    const t4 = setTimeout(() => {
      if (!this.isBored) return;
      this.mascot.classList.remove('glitch-yawn');
      if (this.antennaLed) {
        this.antennaLed.style.opacity = '0.7';
      }
      // Schedule next subtle look-around if user continues to be away
      const tRepeat = setTimeout(() => {
        if (this.isBored) {
          this.performBoredSequence();
        }
      }, 12000);
      this.boredStepTimeouts.push(tRepeat);
    }, 5200);
    this.boredStepTimeouts.push(t4);
  }

  wakeUp() {
    if (!this.isBored) return;
    this.isBored = false;
    this.clearBoredTimeouts();
    this.setMood(this.getNormalMood());

    this.mascot.classList.remove('glitch-yawn');
    if (this.leftEye && this.rightEye) {
      this.leftEye.classList.remove('glitch-sleepy-eye');
      this.rightEye.classList.remove('glitch-sleepy-eye');

      // Trigger quick, cute eye-widening animation
      if (!this.prefersReducedMotion) {
        this.leftEye.classList.remove('glitch-eye-widening');
        this.rightEye.classList.remove('glitch-eye-widening');
        void this.leftEye.offsetWidth; // Force CSS reflow
        this.leftEye.classList.add('glitch-eye-widening');
        this.rightEye.classList.add('glitch-eye-widening');
        setTimeout(() => {
          if (this.leftEye && this.rightEye) {
            this.leftEye.classList.remove('glitch-eye-widening');
            this.rightEye.classList.remove('glitch-eye-widening');
          }
        }, 460);
      }
    }

    // Tiny, high-pitched 'boop' sound via SoundFXEngine
    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playBoop();
    }

    if (this.antennaLed) {
      this.antennaLed.style.opacity = '1';
      this.antennaLed.style.transform = 'scale(1.45)';
      setTimeout(() => {
        if (this.antennaLed) this.antennaLed.style.transform = 'scale(1)';
      }, 280);
    }

    // Alert double blink
    setTimeout(() => this.triggerBlink(), 220);
    setTimeout(() => this.triggerBlink(), 420);

    this.targetEyeX = 0;
    this.targetEyeY = 0;
  }

  triggerCelebration() {
    if (this.isBored) {
      this.wakeUp();
    }
    this.clearBoredTimeouts();
    this.isCelebrating = true;
    this.setMood('celebration');

    // Cheerful chime sound via SoundFXEngine
    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playCheerfulChime();
    }

    // Heart-shaped eyes and antenna emission
    this.triggerHeartEyes(4500);
    this.emitAntennaPing();

    // Mascot joyful bounce animation
    this.mascot.classList.remove('glitch-float', 'glitch-float-excited', 'glitch-celebrate');
    void this.mascot.offsetWidth;
    if (!this.prefersReducedMotion) {
      this.mascot.classList.add('glitch-celebrate');
    }

    // Antenna LED: celebratory energetic glow
    if (this.antennaLed) {
      this.antennaLed.style.boxShadow = '0 0 16px #f43f5e, 0 0 12px #fbbf24, 0 0 20px #10b981';
      this.antennaLed.style.transform = 'scale(1.55)';
    }

    // Trigger confetti animation using CSS particles
    this.spawnConfetti();

    // Update dialogue and open bubble with congratulatory message
    this.updateDialogue('celebration');
    this.openBubble();

    // Automatically return from celebration to normal mood after 6.5 seconds
    if (this.celebrationTimeout) {
      clearTimeout(this.celebrationTimeout);
    }
    this.celebrationTimeout = setTimeout(() => {
      this.isCelebrating = false;
      this.mascot.classList.remove('glitch-celebrate');
      if (this.antennaLed) {
        this.antennaLed.style.transform = 'scale(1)';
        this.antennaLed.style.boxShadow = this.currentTheme === 'light'
          ? '0 0 10px rgba(5, 150, 105, 0.75), 0 0 3px #047857'
          : '0 0 8px #34d399';
      }
      this.setMood(this.getNormalMood());
      this.updateFloatAnimation();
    }, 6500);
  }

  spawnConfetti() {
    const container = document.getElementById('glitchConfettiContainer') || this.container;
    spawnConfetti(container, this.prefersReducedMotion);
  }

    emitBeaconPulse() {
    const container = this.beaconContainer || document.getElementById('glitchBeaconContainer') || this.mascot;
    spawnSonarRipple(container, this.prefersReducedMotion);
  }

    spawnAttractorParticles(mode = 'ambient') {
    const container = this.attractorContainer || document.getElementById('glitchAttractorContainer') || this.container;
    spawnAttractorParticles(container, mode, this.prefersReducedMotion);
  }

    triggerEntranceSequence() {
    if (this.prefersReducedMotion) return;

    // 1. Emit glowing entrance radar pulse
    this.emitBeaconPulse();

    // 2. Spawn brilliant constellation of entrance particles
    this.spawnAttractorParticles('entrance');

    // 3. Play soft sparkle micro-tone
    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playSparkle();
    }

    // 4. Antenna bright flare
    if (this.antennaLed) {
      this.antennaLed.style.transform = 'scale(1.4)';
      this.antennaLed.style.boxShadow = '0 0 14px #34d399, 0 0 8px #06b6d4';
      setTimeout(() => {
        if (this.antennaLed) {
          this.antennaLed.style.transform = 'scale(1)';
          this.antennaLed.style.boxShadow = this.currentTheme === 'light'
            ? '0 0 10px rgba(5, 150, 105, 0.75), 0 0 3px #047857'
            : '0 0 8px #34d399';
        }
      }, 600);
    }

    // 5. Follow-up secondary twinkle at 1.1s for graceful settling
    setTimeout(() => {
      if (!this.prefersReducedMotion && !this.isBubbleOpen) {
        this.spawnAttractorParticles('proximity');
      }
    }, 1100);
  }

  scheduleAmbientAttractor() {
    if (this.ambientAttractorTimer) {
      clearTimeout(this.ambientAttractorTimer);
    }

    // Every 14 to 22 seconds, emit subtle ambient attractor particles so user notices Glitch by chance!
    const nextDelay = Math.random() * 8000 + 14000;
    this.ambientAttractorTimer = setTimeout(() => {
      // Only emit when Glitch is in normal flow and not currently reading dialog/stats/celebration
      if (!this.isBubbleOpen && !this.isStatsOpen && !this.isCelebrating && !this.prefersReducedMotion) {
        this.emitBeaconPulse();
        this.spawnAttractorParticles('ambient');

        // Gentle antenna glint
        if (this.antennaLed) {
          this.antennaLed.style.transform = 'scale(1.25)';
          setTimeout(() => {
            if (this.antennaLed) this.antennaLed.style.transform = 'scale(1)';
          }, 350);
        }

        // Quick inquisitive glance or blink
        if (Math.random() > 0.5) {
          this.triggerBlink();
        }
      }
      this.scheduleAmbientAttractor();
    }, nextDelay);
  }

  triggerGlitchEffect() {
    this.recordGlitch();
    this.setMood('glitch');
    this.mascot.classList.remove('glitch-flicker');
    void this.mascot.offsetWidth; // Force CSS reflow
    this.mascot.classList.add('glitch-flicker');
    setTimeout(() => {
      this.mascot.classList.remove('glitch-flicker');
      if (!this.isBored) {
        this.setMood(this.isWaving ? 'waving' : this.getNormalMood());
      }
    }, 500);

    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playGlitch();
    }
  }

  scheduleSubtleGlitch() {
    const interval = Math.random() * 10000 + 14000; // Occasional subtle Easter egg twitch
    this.subtleGlitchTimeout = setTimeout(() => {
      if (!this.isBubbleOpen && !this.prefersReducedMotion && !this.isBored) {
        this.triggerGlitchEffect();
      }
      this.scheduleSubtleGlitch();
    }, interval);
  }

  handleClick() {
    this.wakeUp();
    this.handleUserActivity();
    this.recordInteraction();
    this.triggerGlitchEffect();
    this.triggerBlink();

    // Rapid click detection -> triggers 360 aerial spin trick Easter egg!
    const now = Date.now();
    if (now - this.lastClickTimestamp < 380) {
      this.rapidClickCounter++;
      if (this.rapidClickCounter >= 2) {
        this.triggerSpinTrick();
        this.rapidClickCounter = 0;
      }
    } else {
      this.rapidClickCounter = 1;
      this.triggerNod();
    }
    this.lastClickTimestamp = now;

    // Radiate electromagnetic antenna ping
    this.emitAntennaPing();

    // Close stats modal if open so regular dialogue takes focus
    if (this.isStatsOpen) {
      this.closeStatsModal();
    }

    // Clear any previous click reset timer
    if (this.clickResetTimeout) {
      clearTimeout(this.clickResetTimeout);
      this.clickResetTimeout = null;
    }

    if (this.isBubbleOpen) {
      this.clickCount++;

      // Auto-reset click sequence if inactive for 6 seconds
      this.clickResetTimeout = setTimeout(() => {
        this.clickCount = 0;
        this.notAButtonIndex = 0;
        this.currentNotAButtonLine = null;
      }, 6000);

      // User clicks Glitch while bubble is open: loop "I'm not a button"!
      this.cycleNotAButtonDialogue();
    } else {
      // Bubble was closed: open fresh with current section context
      this.clickCount = 1;
      this.notAButtonIndex = 0;
      this.currentNotAButtonLine = null;
      this.openBubble();
    }
  }

  openBubble() {
    this.wakeUp();
    if (this.isStatsOpen) {
      this.closeStatsModal();
    }
    this.isBubbleOpen = true;
    this.startBubbleInactivityTimer();

    // When opening the bubble fresh, always pick the current section's dialogue
    const initialSection = this.currentSection || (this.reachedContact ? 'contact' : (this.inAboutSection ? 'about' : 'hero'));
    this.updateDialogue(initialSection);

    if (this.mascot) {
      this.mascot.setAttribute('aria-expanded', 'true');
    }
    if (this.speechBubble) {
      this.speechBubble.setAttribute('aria-hidden', 'false');
      this.speechBubble.inert = false;
      this.speechBubble.classList.remove('opacity-0', 'pointer-events-none', 'scale-95');
      this.speechBubble.classList.add('opacity-100', 'pointer-events-auto', 'scale-100');
    }
    this.updateAriaLabels();

    if (this.isKeyboardTriggered && this.actionBtn) {
      setTimeout(() => {
        try { this.actionBtn.focus(); } catch (e) {}
      }, 120);
    }
  }

  closeBubble() {
    this.isBubbleOpen = false;
    this.clearBubbleInactivityTimer();
    this.clickCount = 0;
    this.notAButtonIndex = 0;
    this.currentNotAButtonLine = null;
    if (this.clickResetTimeout) {
      clearTimeout(this.clickResetTimeout);
      this.clickResetTimeout = null;
    }

    if (this.mascot) {
      this.mascot.setAttribute('aria-expanded', 'false');
    }
    if (this.speechBubble) {
      this.speechBubble.setAttribute('aria-hidden', 'true');
      this.speechBubble.inert = true;
      this.speechBubble.classList.add('opacity-0', 'pointer-events-none', 'scale-95');
      this.speechBubble.classList.remove('opacity-100', 'pointer-events-auto', 'scale-100');
    }
    this.updateAriaLabels();
    if (this.isKeyboardTriggered && this.mascot) {
      try { this.mascot.focus(); } catch (e) {}
      this.isKeyboardTriggered = false;
    }
  }

  /* =========================================================================
     Quirky Dialogue Inactivity Engine (> 30 seconds with bubble open)
     ========================================================================= */
  startBubbleInactivityTimer() {
    this.clearBubbleInactivityTimer();
    this.bubbleInactivityTimeout = setTimeout(() => {
      this.triggerBubbleInactivity();
    }, 30000);
  }

  resetBubbleInactivityTimer() {
    if (this.isBubbleOpen) {
      this.startBubbleInactivityTimer();
    } else {
      this.clearBubbleInactivityTimer();
    }
  }

  clearBubbleInactivityTimer() {
    if (this.bubbleInactivityTimeout) {
      clearTimeout(this.bubbleInactivityTimeout);
      this.bubbleInactivityTimeout = null;
    }
  }

  triggerBubbleInactivity() {
    if (!this.isBubbleOpen) return;

    const lines = getQuirkyInactiveLines();
    const quirkyLine = lines[this.quirkyInactiveIndex % lines.length];
    this.quirkyInactiveIndex = (this.quirkyInactiveIndex + 1) % lines.length;

    this.activeDialogueState = 'quirky_inactive';
    this.currentQuirkyInactiveLine = quirkyLine;
    const isAr = this.currentLang === 'ar';

    if (this.bubbleText) {
      if (!this.prefersReducedMotion) {
        this.bubbleText.classList.remove('glitch-bubble-swap');
        void this.bubbleText.offsetWidth;
        this.bubbleText.classList.add('glitch-bubble-swap');
      }
      this.bubbleText.innerHTML = isAr ? quirkyLine.lineAr : quirkyLine.lineEn;
    }

    if (this.actionText) {
      this.actionText.innerText = isAr ? quirkyLine.actionAr : quirkyLine.actionEn;
    }

    // Playful companion reaction: inquisitive tilt and curious mood
    this.triggerTilt();
    this.setMood('curious');
    if (typeof window.soundEngine !== 'undefined') {
      window.soundEngine.playChirp();
    }
    this.updateAriaLabels();

    // Schedule next quirky line if user continues to remain inactive
    this.bubbleInactivityTimeout = setTimeout(() => {
      this.triggerBubbleInactivity();
    }, 30000);
  }

  // ==========================================
  // Expressive Mascot Animations & Micro-Reactions
  // ==========================================
  triggerNod() {
    if (!this.mascot || this.prefersReducedMotion || this.isNodding || this.isSpinning) return;
    this.isNodding = true;
    this.mascot.classList.remove('glitch-nod');
    void this.mascot.offsetWidth;
    this.mascot.classList.add('glitch-nod');
    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playNod();
    }
    setTimeout(() => {
      if (this.mascot) this.mascot.classList.remove('glitch-nod');
      this.isNodding = false;
    }, 680);
  }

  triggerTilt() {
    if (!this.mascot || this.prefersReducedMotion || this.isTilting || this.isSpinning) return;
    this.isTilting = true;
    this.mascot.classList.remove('glitch-tilt');
    void this.mascot.offsetWidth;
    this.mascot.classList.add('glitch-tilt');
    setTimeout(() => {
      if (this.mascot) this.mascot.classList.remove('glitch-tilt');
      this.isTilting = false;
    }, 850);
  }

  triggerSpinTrick() {
    if (!this.mascot || this.prefersReducedMotion || this.isSpinning) return;
    this.isSpinning = true;
    this.mascot.classList.remove('glitch-spin-trick', 'glitch-float', 'glitch-float-excited');
    void this.mascot.offsetWidth;
    this.mascot.classList.add('glitch-spin-trick');

    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playSpin();
    }
    this.spawnAttractorParticles('proximity');
    this.emitAntennaPing();

    setTimeout(() => {
      if (this.mascot) {
        this.mascot.classList.remove('glitch-spin-trick');
        this.updateFloatAnimation();
      }
      this.isSpinning = false;
    }, 860);
  }

  triggerHeartEyes(duration = 2400) {
    if (!this.leftEye || !this.rightEye || this.prefersReducedMotion) return;
    this.isHeartEyes = true;
    this.leftEye.classList.add('glitch-heart-eye');
    this.rightEye.classList.add('glitch-heart-eye');
    this.spawnHeartParticles();

    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playHeart();
    }

    setTimeout(() => {
      if (this.leftEye && this.rightEye) {
        this.leftEye.classList.remove('glitch-heart-eye');
        this.rightEye.classList.remove('glitch-heart-eye');
      }
      this.isHeartEyes = false;
    }, duration);
  }

  spawnHeartParticles() {
    const container = this.attractorContainer || this.container;
    spawnHeartParticles(container, this.prefersReducedMotion);
  }

    startThinking() {
    if (this.isThinking || this.prefersReducedMotion) return;
    this.isThinking = true;
    if (this.visor) {
      this.visor.classList.add('glitch-thinking-visor');
    }
    if (this.antennaLed) {
      this.antennaLed.style.boxShadow = '0 0 14px #06b6d4, 0 0 8px #34d399';
    }
    this.targetEyeX = -2.2;
    this.targetEyeY = -1.8;
  }

  stopThinking() {
    if (!this.isThinking) return;
    this.isThinking = false;
    if (this.visor) {
      this.visor.classList.remove('glitch-thinking-visor');
    }
    if (this.antennaLed) {
      this.antennaLed.style.boxShadow = this.currentTheme === 'light'
        ? '0 0 10px rgba(5, 150, 105, 0.75), 0 0 3px #047857'
        : '0 0 8px #34d399';
    }
    this.targetEyeX = 0;
    this.targetEyeY = 0;
  }

  emitAntennaPing() {
    spawnAntennaRadarRing(this.antennaLed, this.prefersReducedMotion);
  }

    cycleSectionDialogue() {
    this.wakeUp();
    this.handleUserActivity();
    this.recordInteraction();
    this.resetBubbleInactivityTimer();

    const currentSec = (this.activeDialogueState && this.activeDialogueState !== 'repeated')
      ? this.activeDialogueState
      : (this.currentSection || 'hero');

    if (!this.sectionDialogueIndices[currentSec]) {
      this.sectionDialogueIndices[currentSec] = 0;
    }
    this.sectionDialogueIndices[currentSec]++;

    if (Math.random() > 0.5) {
      this.triggerTilt();
    } else {
      this.triggerNod();
    }

    if (typeof window !== "undefined" && window.soundEngine) {
      window.soundEngine.playChirp();
    }

    this.updateDialogue(currentSec, true);
  }

  // ==========================================
  // Telemetry & Gamification Stats (Easter Egg)
  // ==========================================
  toggleStatsModal() {
    if (this.isStatsOpen) {
      this.closeStatsModal();
    } else {
      this.openStatsModal();
    }
  }

  openStatsModal() {
    this.wakeUp();
    this.recordInteraction();
    if (this.isBubbleOpen) {
      this.closeBubble();
    }

    this.isStatsOpen = true;
    this.refreshStatsUI();
    this.logStatsToConsole();

    if (this.statsModal) {
      this.statsModal.setAttribute('aria-hidden', 'false');
      this.statsModal.inert = false;
      this.statsModal.classList.remove('opacity-0', 'pointer-events-none', 'scale-95');
      this.statsModal.classList.add('opacity-100', 'pointer-events-auto', 'scale-100');
    }

    if (typeof window !== "undefined" && window.soundEngine) {
      try { window.soundEngine.playPop(); } catch (e) {}
    }
  }

  closeStatsModal() {
    this.isStatsOpen = false;
    if (this.statsModal) {
      this.statsModal.setAttribute('aria-hidden', 'true');
      this.statsModal.inert = true;
      this.statsModal.classList.add('opacity-0', 'pointer-events-none', 'scale-95');
      this.statsModal.classList.remove('opacity-100', 'pointer-events-auto', 'scale-100');
    }
  }

  recordInteraction() {
    this.totalInteractions++;
    try {
      localStorage.setItem('glitch_interactions_count', this.totalInteractions.toString());
    } catch (e) {}
    if (this.isStatsOpen) {
      this.refreshStatsUI();
    }
  }

  recordGlitch() {
    this.glitchesSurvived++;
    try {
      localStorage.setItem('glitch_flickers_count', this.glitchesSurvived.toString());
    } catch (e) {}
    if (this.isStatsOpen) {
      this.refreshStatsUI();
    }
  }

  getCompanionRank() {
    const count = this.totalInteractions;
    const isAr = this.currentLang === 'ar';
    if (count >= 30) {
      return {
        title: isAr ? 'معماري الماتريكس' : 'Matrix Architect',
        tier: 'LVL 5',
        icon: '👑'
      };
    } else if (count >= 18) {
      return {
        title: isAr ? 'مهندس أنظمة' : 'Systems Engineer',
        tier: 'LVL 4',
        icon: '⚡'
      };
    } else if (count >= 10) {
      return {
        title: isAr ? 'مستكشف سيبراني' : 'Cyber Explorer',
        tier: 'LVL 3',
        icon: '🚀'
      };
    } else if (count >= 4) {
      return {
        title: isAr ? 'متدرب رقمي' : 'Digital Apprentice',
        tier: 'LVL 2',
        icon: '🎖️'
      };
    }
    return {
      title: isAr ? 'زائر فضولي' : 'Curious Observer',
      tier: 'LVL 1',
      icon: '✨'
    };
  }

  getFavoriteSection() {
    let maxSec = 'hero';
    let maxTime = -1;
    for (const [sec, duration] of Object.entries(this.sectionTimes)) {
      if (duration > maxTime) {
        maxTime = duration;
        maxSec = sec;
      }
    }
    const isAr = this.currentLang === 'ar';
    const sectionNames = {
      hero: { en: 'Hero Area', ar: 'الرئيسية' },
      about: { en: 'Philosophy', ar: 'الفلسفة الهندسية' },
      projects: { en: 'Projects', ar: 'المشاريع' },
      services: { en: 'Services', ar: 'الخدمات' },
      process: { en: 'Process', ar: 'منهجية العمل' },
      stack: { en: 'Tech Stack', ar: 'المكدس التقني' },
      contact: { en: 'Contact', ar: 'التواصل' }
    };
    const secInfo = sectionNames[maxSec] || sectionNames.hero;
    const name = isAr ? secInfo.ar : secInfo.en;
    return maxTime > 0 ? `${name} (${maxTime}s)` : name;
  }

  getUptimeFormatted() {
    const elapsedSec = Math.floor((Date.now() - this.sessionStartTime) / 1000);
    const m = Math.floor(elapsedSec / 60);
    const s = elapsedSec % 60;
    return `${m}m ${s}s`;
  }

  refreshStatsUI() {
    if (!this.statsModal) return;
    const isAr = this.currentLang === 'ar';

    const rank = this.getCompanionRank();
    const fav = this.getFavoriteSection();
    const uptime = this.getUptimeFormatted();

    const rankIconEl = document.getElementById('glitchRankIcon');
    const rankValEl = document.getElementById('glitchRankValue');
    const rankTierEl = document.getElementById('glitchLevelValue');
    const countEl = document.getElementById('statValueInteractions');
    const favEl = document.getElementById('statValueFavSection');
    const glitchesEl = document.getElementById('statValueGlitches');
    const uptimeEl = document.getElementById('statValueUptime');

    if (rankIconEl) rankIconEl.innerText = rank.icon;
    if (rankValEl) rankValEl.innerText = rank.title;
    if (rankTierEl) rankTierEl.innerText = rank.tier;
    if (countEl) countEl.innerText = this.totalInteractions.toString();
    if (favEl) favEl.innerText = fav;
    if (glitchesEl) glitchesEl.innerText = this.glitchesSurvived.toString();
    if (uptimeEl) uptimeEl.innerText = uptime;

    // Localize labels if needed
    const statsTitle = document.getElementById('glitchStatsTitle');
    const rankLabel = document.getElementById('glitchRankLabel');
    const tierLabel = document.getElementById('glitchLevelLabel');
    const labelInteractions = document.getElementById('statLabelInteractions');
    const labelFav = document.getElementById('statLabelFavSection');
    const labelGlitches = document.getElementById('statLabelGlitches');
    const labelUptime = document.getElementById('statLabelUptime');
    const healthEl = document.getElementById('statSystemHealth');
    const pingTextEl = document.getElementById('statPingText');

    if (statsTitle) statsTitle.innerText = isAr ? 'قياسات غليتش' : 'GLITCH TELEMETRY';
    if (rankLabel) rankLabel.innerText = isAr ? 'رتبة الرفيق' : 'Companion Rank';
    if (tierLabel) tierLabel.innerText = isAr ? 'المستوى' : 'Tier';
    if (labelInteractions) labelInteractions.innerText = isAr ? 'تفاعلات' : 'Interactions';
    if (labelFav) labelFav.innerText = isAr ? 'القسم المفضل' : 'Favorite Zone';
    if (labelGlitches) labelGlitches.innerText = isAr ? 'ومضات' : 'Glitches';
    if (labelUptime) labelUptime.innerText = isAr ? 'الجلسة' : 'Session';
    if (healthEl) healthEl.innerText = isAr ? 'حالة النظام' : 'SYSTEM STATUS';
    if (pingTextEl) pingTextEl.innerText = isAr ? 'إرسال نبضة ⚡' : 'Ping Glitch ⚡';
  }

  pingGlitch() {
    this.triggerGlitchEffect();
    this.emitBeaconPulse();
    this.spawnAttractorParticles('proximity');
    this.recordInteraction();
    this.refreshStatsUI();
    this.logStatsToConsole();
  }

  logStatsToConsole() {
    const rank = this.getCompanionRank();
    const fav = this.getFavoriteSection();
    const uptime = this.getUptimeFormatted();

    console.log(
      `%c👾 GLITCH COMPANION // TELEMETRY & DIAGNOSTICS %c\n` +
      `┌────────────────────────────────────────────────────────┐\n` +
      `│ ⚡ Status: ${this.currentMood.toUpperCase().padEnd(12)} │ Rank: ${(rank.tier + ' ' + rank.title).padEnd(20)} │\n` +
      `│ 🖱️ Interactions: ${this.totalInteractions.toString().padEnd(6)} │ Glitches Survived: ${this.glitchesSurvived.toString().padEnd(10)} │\n` +
      `│ ⭐ Favorite Zone: ${fav.padEnd(15)} │ Uptime: ${uptime.padEnd(16)} │\n` +
      `│ 🛡️ Crash Rate: ZERO_CRASH_RATE     │ Protocol: HTTP 200 OK          │\n` +
      `└────────────────────────────────────────────────────────┘\n` +
      `💡 Easter Egg Hint: Click Glitch 4 times in a row anywhere! 😂`,
      "color: #10b981; font-weight: 800; font-size: 12px; font-family: monospace; text-shadow: 0 0 6px rgba(16,185,129,0.3);",
      "color: #38bdf8; font-family: monospace; font-size: 11px; line-height: 1.4;"
    );
  }

  getNormalMood() {
    return this.currentSection === 'contact' ? 'excited' : 'active';
  }

  updateFloatAnimation() {
    if (!this.mascot) return;
    if (this.prefersReducedMotion) {
      this.mascot.classList.remove('glitch-float', 'glitch-float-excited');
      return;
    }
    if (this.currentMood === 'excited') {
      this.mascot.classList.remove('glitch-float');
      this.mascot.classList.add('glitch-float-excited');
    } else {
      this.mascot.classList.remove('glitch-float-excited');
      this.mascot.classList.add('glitch-float');
    }
  }

  setMood(mood) {
    this.currentMood = mood;
    if (!this.moodBadge || !this.moodIcon || !this.moodText) return;

    const isAr = this.currentLang === 'ar';
    const isLight = this.currentTheme === 'light';

    const moodConfigs = {
      active: {
        icon: '⚡',
        labelEn: 'Active',
        labelAr: 'نشط',
        titleEn: 'Glitch status: Active. Click for Telemetry 📊',
        titleAr: 'حالة غليتش: نشط. انقر لعرض الإحصائيات 📊',
        darkClass: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
        lightClass: 'bg-emerald-50 text-emerald-700 border-emerald-300 shadow-sm'
      },
      excited: {
        icon: '🎉',
        labelEn: 'Excited',
        labelAr: 'متحمس',
        titleEn: 'Glitch status: Excited! Ready to collaborate 🎉. Click for Telemetry 📊',
        titleAr: 'حالة غليتش: متحمس للتعاون وبدء العمل 🎉. انقر للإحصائيات 📊',
        darkClass: 'bg-amber-400/20 text-amber-300 border-amber-400/50 shadow-[0_0_12px_rgba(251,191,36,0.3)]',
        lightClass: 'bg-amber-100 text-amber-900 border-amber-400 shadow-sm'
      },
      bored: {
        icon: '😴',
        labelEn: 'Bored',
        labelAr: 'نعسان',
        titleEn: 'Glitch status: Bored. Click for Telemetry 📊',
        titleAr: 'حالة غليتش: خامل ونعسان. انقر للإحصائيات 📊',
        darkClass: 'bg-amber-500/15 text-amber-400 border-amber-500/35',
        lightClass: 'bg-amber-50 text-amber-800 border-amber-300 shadow-sm'
      },
      waving: {
        icon: '👋',
        labelEn: 'Greeting',
        labelAr: 'ترحيب',
        titleEn: 'Glitch status: Waving. Click for Telemetry 📊',
        titleAr: 'حالة غليتش: يلوح بالتحية. انقر للإحصائيات 📊',
        darkClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
        lightClass: 'bg-cyan-50 text-cyan-800 border-cyan-300 shadow-sm'
      },
      glitch: {
        icon: '👾',
        labelEn: 'Glitching',
        labelAr: 'وميض',
        titleEn: 'Glitch status: Digital twitch. Click for Telemetry 📊',
        titleAr: 'حالة غليتش: وميض رقمي. انقر للإحصائيات 📊',
        darkClass: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/35',
        lightClass: 'bg-fuchsia-50 text-fuchsia-800 border-fuchsia-300 shadow-sm'
      },
      idle: {
        icon: '✨',
        labelEn: 'Curious',
        labelAr: 'مراقب',
        titleEn: 'Glitch status: Observing. Click for Telemetry 📊',
        titleAr: 'حالة غليتش: يتأمل مساحة العمل. انقر للإحصائيات 📊',
        darkClass: 'bg-teal-500/15 text-teal-300 border-teal-500/35',
        lightClass: 'bg-teal-50 text-teal-800 border-teal-300 shadow-sm'
      },
      celebration: {
        icon: '🎊',
        labelEn: 'Party',
        labelAr: 'احتفال',
        titleEn: 'Glitch status: Celebrating! Message sent 🎊. Click for Telemetry 📊',
        titleAr: 'حالة غليتش: احتفال بإرسال الرسالة 🎊. انقر للإحصائيات 📊',
        darkClass: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-400/60 shadow-[0_0_16px_rgba(217,70,239,0.4)]',
        lightClass: 'bg-fuchsia-100 text-fuchsia-900 border-fuchsia-400 shadow-sm'
      }
    };

    const config = moodConfigs[mood] || moodConfigs.active;
    const isIconChanging = this.moodIcon.textContent !== config.icon;

    if (this.moodIconAnimTimeout) {
      clearTimeout(this.moodIconAnimTimeout);
      this.moodIconAnimTimeout = null;
    }

    if (isIconChanging && !this.prefersReducedMotion) {
      // Smooth two-phase CSS keyframe transition: pop-out -> swap icon -> pop-in
      this.moodIcon.classList.remove('glitch-mood-icon-updating', 'glitch-mood-icon-updated');
      void this.moodIcon.offsetWidth; // Force CSS reflow
      this.moodIcon.classList.add('glitch-mood-icon-updating');

      this.moodIconAnimTimeout = setTimeout(() => {
        if (this.moodIcon) {
          this.moodIcon.textContent = config.icon;
          this.moodIcon.classList.remove('glitch-mood-icon-updating');
          void this.moodIcon.offsetWidth;
          this.moodIcon.classList.add('glitch-mood-icon-updated');

          this.moodIconAnimTimeout = setTimeout(() => {
            if (this.moodIcon) {
              this.moodIcon.classList.remove('glitch-mood-icon-updated');
            }
            this.moodIconAnimTimeout = null;
          }, 270);
        }
      }, 110);
    } else {
      this.moodIcon.textContent = config.icon;
    }

    this.moodText.textContent = isAr ? config.labelAr : config.labelEn;

    const title = isAr ? config.titleAr : config.titleEn;
    this.moodBadge.setAttribute('title', title);
    this.moodBadge.setAttribute('aria-label', title);

    const allVariantClasses = [
      'bg-emerald-500/15', 'text-emerald-400', 'border-emerald-500/30', 'bg-emerald-50', 'text-emerald-700', 'border-emerald-300',
      'bg-amber-400/20', 'text-amber-300', 'border-amber-400/50', 'bg-amber-100', 'text-amber-900', 'border-amber-400',
      'bg-amber-500/15', 'text-amber-400', 'border-amber-500/35', 'bg-amber-50', 'text-amber-800', 'border-amber-300',
      'bg-cyan-500/15', 'text-cyan-300', 'border-cyan-500/35', 'bg-cyan-50', 'text-cyan-800', 'border-cyan-300',
      'bg-fuchsia-500/15', 'text-fuchsia-300', 'border-fuchsia-500/35', 'bg-fuchsia-50', 'text-fuchsia-800', 'border-fuchsia-300',
      'bg-fuchsia-500/20', 'border-fuchsia-400/60', 'bg-fuchsia-100', 'text-fuchsia-900', 'border-fuchsia-400',
      'bg-teal-500/15', 'text-teal-300', 'border-teal-500/35', 'bg-teal-50', 'text-teal-800', 'border-teal-300',
      'shadow-sm', 'shadow-[0_0_12px_rgba(251,191,36,0.3)]', 'shadow-[0_0_16px_rgba(217,70,239,0.4)]'
    ];
    this.moodBadge.classList.remove(...allVariantClasses);

    const activeClasses = (isLight ? config.lightClass : config.darkClass).split(' ');
    this.moodBadge.classList.add(...activeClasses);

    // Synchronize dynamic float animation frequency based on mood
    this.updateFloatAnimation();

    // Section / mood facial & antenna styling
    if (this.currentMood === 'excited' || this.currentMood === 'celebration') {
      if (this.leftEye && this.rightEye) {
        this.leftEye.classList.add('glitch-happy-eye');
        this.rightEye.classList.add('glitch-happy-eye');
      }
      if (this.antennaLed) {
        this.antennaLed.style.boxShadow = this.currentMood === 'celebration'
          ? '0 0 16px #f43f5e, 0 0 12px #fbbf24, 0 0 20px #10b981'
          : '0 0 12px #fbbf24, 0 0 5px #f59e0b';
      }
    } else if (!this.isWaving) {
      if (this.leftEye && this.rightEye && !this.isBored) {
        this.leftEye.classList.remove('glitch-happy-eye');
        this.rightEye.classList.remove('glitch-happy-eye');
      }
      if (this.antennaLed) {
        this.antennaLed.style.boxShadow = this.currentTheme === 'light'
          ? '0 0 10px rgba(5, 150, 105, 0.75), 0 0 3px #047857'
          : '0 0 8px #34d399';
      }
    }
  }

  updateAriaLabels() {
    if (!this.mascot) return;
    const isAr = this.currentLang === 'ar';
    if (this.isBubbleOpen) {
      this.mascot.setAttribute(
        'aria-label',
        isAr ? 'Glitch - إغلاق نافذة المحادثة' : 'Glitch - Close message dialog'
      );
      if (this.closeBtn) {
        this.closeBtn.setAttribute(
          'aria-label',
          isAr ? 'إغلاق رسالة Glitch' : 'Close Glitch message dialog'
        );
      }
      if (this.actionBtn && this.actionText) {
        this.actionBtn.setAttribute(
          'aria-label',
          this.actionText.innerText || (isAr ? 'الانتقال' : 'Navigate')
        );
      }
      if (this.nextBtn) {
        this.nextBtn.setAttribute(
          'aria-label',
          isAr ? 'عرض الفكرة التالية من Glitch' : 'Show next tip from Glitch'
        );
      }
      if (this.nextText) {
        this.nextText.innerText = isAr ? 'فكرة أخرى ✨' : 'Next tip ✨';
      }
    } else {
      this.mascot.setAttribute(
        'aria-label',
        isAr
          ? 'Glitch - الرفيق الرقمي التفاعلي. انقر أو اضغط Enter للتفاعل.'
          : 'Glitch - interactive digital companion. Click or press Enter to interact.'
      );
    }
  }

  getNotAButtonLines() {
    return getNotAButtonLines();
  }

    cycleNotAButtonDialogue() {
    const lines = this.getNotAButtonLines();
    const currentLine = lines[this.notAButtonIndex % lines.length];
    this.notAButtonIndex = (this.notAButtonIndex + 1) % lines.length;
    this.currentNotAButtonLine = currentLine;

    this.activeDialogueState = 'repeated';
    const isAr = this.currentLang === 'ar';
    if (this.bubbleText) {
      if (!this.prefersReducedMotion) {
        this.bubbleText.classList.remove('glitch-bubble-swap');
        void this.bubbleText.offsetWidth;
        this.bubbleText.classList.add('glitch-bubble-swap');
      }
      this.bubbleText.innerHTML = isAr ? currentLine.ar : currentLine.en;
    }
    if (this.actionText) {
      this.actionText.innerText = isAr
        ? 'تواصل مع يوسف مباشرة ←'
        : 'Contact Youssif Directly →';
    }
    this.updateAriaLabels();
  }

  updateDialogue(forcedState, isCycling = false) {
    if (!this.bubbleText || !this.actionText) return;
    const isAr = this.currentLang === 'ar';

    let state = forcedState;
    if (!state) {
      if (this.currentSection) {
        state = this.currentSection;
      } else {
        state = 'hero';
      }
    }
    this.activeDialogueState = state;

    // Easter Egg Response: "I'm not a button" loop state
    if (state === 'repeated') {
      const lines = this.getNotAButtonLines();
      const currentLine = this.currentNotAButtonLine || lines[0];
      if (!this.prefersReducedMotion) {
        this.bubbleText.classList.remove('glitch-bubble-swap');
        void this.bubbleText.offsetWidth;
        this.bubbleText.classList.add('glitch-bubble-swap');
      }
      this.bubbleText.innerHTML = isAr ? currentLine.ar : currentLine.en;
      this.actionText.innerText = isAr
        ? 'تواصل مع يوسف مباشرة ←'
        : 'Contact Youssif Directly →';
      this.updateAriaLabels();
      return;
    }

    // Expanded multi-entry contextual dialogue library for each section
    // Uses imported dialogues from ./glitch-dialogues.js

    const list = dialogues[state] || dialogues.hero;
    const index = (this.sectionDialogueIndices[state] || 0) % list.length;
    const config = list[index];

    if (!this.prefersReducedMotion) {
      this.bubbleText.classList.remove('glitch-bubble-swap');
      void this.bubbleText.offsetWidth;
      this.bubbleText.classList.add('glitch-bubble-swap');
    }

    this.bubbleText.innerHTML = isAr ? config.lineAr : config.lineEn;
    this.actionText.innerText = isAr ? config.actionAr : config.actionEn;
    this.updateAriaLabels();
  }

  handleActionClick() {
    this.triggerNod();
    const state = this.activeDialogueState || this.currentSection || 'hero';

    if (state === 'quirky_inactive') {
      this.setMood('excited');
      if (typeof window.soundEngine !== 'undefined') {
        window.soundEngine.playSuccess();
      }
      const targetSec = this.currentSection || 'hero';
      this.updateDialogue(targetSec);
      this.resetBubbleInactivityTimer();
      return;
    }

    if (state === 'hero' || state === 'about') {
      const target = document.getElementById('projects');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (state === 'projects') {
      const target = document.getElementById('services');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (state === 'services') {
      const target = document.getElementById('process');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (state === 'process') {
      const target = document.getElementById('stack');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else {
      // 'stack', 'contact', 'found', 'second', 'repeated', 'celebration'
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
        const nameInput = document.getElementById('contactName');
        if (nameInput) {
          setTimeout(() => {
            try { nameInput.focus({ preventScroll: true }); } catch (e) {}
          }, 650);
        }
      }
    }

    this.triggerGlitchEffect();
    this.emitAntennaPing();
    setTimeout(() => {
      this.closeBubble();
    }, 1800);
  }

  initSectionObserver() {
    const sectionIds = ['hero', 'about', 'projects', 'services', 'process', 'stack', 'contact'];
    const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const prev = this.currentSection;
          this.currentSection = entry.target.id;
          this.reachedContact = (this.currentSection === 'contact');
          this.inAboutSection = (this.currentSection === 'about');

          // Trigger 'Excited' mood state specifically when reaching the Contact section
          if (this.currentSection === 'contact') {
            if (!this.isBored) {
              this.setMood('excited');
            }
          } else if (prev === 'contact') {
            if (!this.isBored) {
              this.setMood('active');
            }
          }

          // If bubble is open and user hasn't clicked into repeated easter-egg,
          // dynamically update dialogue to the newly entered section!
          if (this.isBubbleOpen && this.clickCount <= 1 && prev !== this.currentSection) {
            this.updateDialogue(this.currentSection);
          }
          if (this.isStatsOpen) {
            this.refreshStatsUI();
          }
        }
      });
    }, { threshold: 0.28 });

    sections.forEach(sec => observer.observe(sec));
  }

  setTheme(theme) {
    this.currentTheme = theme;
    this.updateThemeVisuals();
    this.setMood(this.currentMood);
  }

  updateThemeVisuals() {
    if (!this.antennaLed || !this.visor) return;
    if (this.currentTheme === 'light') {
      this.antennaLed.style.boxShadow = '0 0 10px rgba(5, 150, 105, 0.75), 0 0 3px #047857';
      this.visor.style.boxShadow = 'inset 0 2px 6px rgba(0, 0, 0, 0.4), 0 0 10px rgba(5, 150, 105, 0.25)';
      if (this.statsModal) {
        this.statsModal.classList.remove('bg-slate-900/98', 'border-emerald-500/50', 'text-slate-300');
        this.statsModal.classList.add('bg-white/98', 'border-emerald-500/40', 'text-slate-800', 'shadow-2xl');
      }
    } else {
      this.antennaLed.style.boxShadow = '0 0 8px #34d399';
      this.visor.style.boxShadow = '0 0 8px rgba(16, 185, 129, 0.15)';
      if (this.statsModal) {
        this.statsModal.classList.remove('bg-white/98', 'border-emerald-500/40', 'text-slate-800', 'shadow-2xl');
        this.statsModal.classList.add('bg-slate-900/98', 'border-emerald-500/50', 'text-slate-300');
      }
    }
  }

  updateLanguage(lang) {
    this.currentLang = lang;
    this.setMood(this.currentMood);
    this.updateAriaLabels();
    this.refreshStatsUI();
    if (this.isBubbleOpen) {
      if (this.activeDialogueState === 'quirky_inactive' && this.currentQuirkyInactiveLine) {
        const isAr = this.currentLang === 'ar';
        this.bubbleText.innerHTML = isAr ? this.currentQuirkyInactiveLine.lineAr : this.currentQuirkyInactiveLine.lineEn;
        this.actionText.innerText = isAr ? this.currentQuirkyInactiveLine.actionAr : this.currentQuirkyInactiveLine.actionEn;
      } else {
        this.updateDialogue(this.activeDialogueState || this.currentSection || 'hero');
      }
    }
  }
}



export { GlitchMascotCompanion };
if (typeof window !== 'undefined') { window.GlitchMascotCompanion = GlitchMascotCompanion; }
