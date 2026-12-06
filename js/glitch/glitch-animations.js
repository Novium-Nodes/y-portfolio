/* =========================================================================
   Glitch Mascot Particles & Visual Effects Engine
   ========================================================================= */

export function spawnConfetti(container, prefersReducedMotion = false) {
  if (prefersReducedMotion || !container) return;

  const colors = [
    '#10b981', '#06b6d4', '#fbbf24', '#f43f5e',
    '#e879f9', '#a855f7', '#38bdf8', '#34d399'
  ];
  const shapes = ['square', 'rect', 'circle', 'pill'];
  const count = 38;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'glitch-confetti-particle';
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];

    if (shape === 'square') {
      particle.style.width = `${Math.floor(Math.random() * 4 + 7)}px`;
      particle.style.height = particle.style.width;
      particle.style.borderRadius = '2px';
    } else if (shape === 'rect') {
      particle.style.width = `${Math.floor(Math.random() * 4 + 5)}px`;
      particle.style.height = `${Math.floor(Math.random() * 6 + 10)}px`;
      particle.style.borderRadius = '1px';
    } else if (shape === 'circle') {
      particle.style.width = `${Math.floor(Math.random() * 4 + 6)}px`;
      particle.style.height = particle.style.width;
      particle.style.borderRadius = '9999px';
    } else {
      particle.style.width = `${Math.floor(Math.random() * 4 + 10)}px`;
      particle.style.height = '4px';
      particle.style.borderRadius = '9999px';
    }

    particle.style.backgroundColor = color;
    particle.style.boxShadow = `0 0 6px ${color}88`;

    // Launch trajectory towards top center
    const angle = (Math.random() * 110 + 35) * (Math.PI / 180);
    const velocity = Math.random() * 160 + 120;
    const tx = Math.cos(angle) * (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 120 + 30);
    const ty = -Math.sin(angle) * velocity;
    const drift = (Math.random() - 0.5) * 60;
    const gravity = Math.random() * 100 + 90;
    const rot = Math.random() * 360;
    const rotEnd = rot + (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 720 + 720);
    const duration = Math.random() * 0.6 + 1.4;
    const delay = Math.random() * 0.22;

    particle.style.setProperty('--confetti-x', `${tx.toFixed(1)}px`);
    particle.style.setProperty('--confetti-y', `${ty.toFixed(1)}px`);
    particle.style.setProperty('--confetti-drift', `${drift.toFixed(1)}px`);
    particle.style.setProperty('--confetti-gravity', `${gravity.toFixed(1)}px`);
    particle.style.setProperty('--confetti-rot', `${rot.toFixed(1)}deg`);
    particle.style.setProperty('--confetti-rot-end', `${rotEnd.toFixed(1)}deg`);
    particle.style.setProperty('--confetti-duration', `${duration.toFixed(2)}s`);
    particle.style.setProperty('--confetti-delay', `${delay.toFixed(2)}s`);

    container.appendChild(particle);

    setTimeout(() => {
      try { particle.remove(); } catch (e) {}
    }, (duration + delay + 0.2) * 1000);
  }
}

export function spawnSonarRipple(container, prefersReducedMotion = false) {
  if (prefersReducedMotion || !container) return;

  const ripple = document.createElement('div');
  ripple.className = 'glitch-beacon-ripple';
  container.appendChild(ripple);

  setTimeout(() => {
    try { ripple.remove(); } catch (e) {}
  }, 1800);
}

export function spawnAttractorParticles(container, mode = 'ambient', prefersReducedMotion = false) {
  if (prefersReducedMotion || !container) return;

  // Vivid digital palette: emeralds, cyans, glowing mint, amber stardust
  const colors = ['#10b981', '#06b6d4', '#34d399', '#38bdf8', '#6ee7b7', '#facc15'];
  
  // Count: entrance has a sparkling cluster of 18-22 particles; ambient has 3-5 subtle firefly sparks
  const count = mode === 'entrance' ? 20 : (mode === 'proximity' ? 4 : Math.floor(Math.random() * 3 + 3));

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'glitch-attractor-particle';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const isStar = (mode === 'entrance' && i % 3 === 0) || (mode !== 'entrance' && Math.random() > 0.55);

    if (isStar) {
      // 4-pointed micro sparkle star SVG
      particle.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" class="w-full h-full"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z"/></svg>';
      const size = mode === 'entrance' ? Math.floor(Math.random() * 5 + 8) : Math.floor(Math.random() * 4 + 7);
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.color = color;
      particle.style.filter = `drop-shadow(0 0 6px ${color})`;
    } else {
      // Glowing round or cyber-pixel ember
      const size = Math.floor(Math.random() * 3.5 + (mode === 'entrance' ? 4 : 3));
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.borderRadius = Math.random() > 0.35 ? '9999px' : '2px';
      particle.style.backgroundColor = color;
      particle.style.boxShadow = `0 0 8px ${color}, 0 0 2px #fff`;
    }

    // Trajectory calculation
    let tx, ty, drift, lift, duration, delay;
    if (mode === 'entrance') {
      const angle = (Math.PI * 2 * (i / count)) + (Math.random() - 0.5) * 0.45;
      const distance = Math.random() * 52 + 22;
      tx = Math.cos(angle) * distance;
      ty = Math.sin(angle) * distance - 8;
      drift = (Math.random() - 0.5) * 36;
      lift = Math.random() * 40 + 26;
      duration = Math.random() * 0.6 + 1.5;
      delay = Math.random() * 0.38;
    } else {
      tx = (Math.random() - 0.5) * 65;
      ty = -(Math.random() * 26 + 14);
      drift = (Math.random() - 0.5) * 42;
      lift = Math.random() * 44 + 32;
      duration = Math.random() * 0.5 + 1.8;
      delay = Math.random() * 0.28;
    }

    const scale = (Math.random() * 0.45 + 0.85).toFixed(2);
    const rot = Math.floor(Math.random() * 90);

    particle.style.setProperty('--spark-x', `${tx.toFixed(1)}px`);
    particle.style.setProperty('--spark-y', `${ty.toFixed(1)}px`);
    particle.style.setProperty('--spark-drift', `${drift.toFixed(1)}px`);
    particle.style.setProperty('--spark-lift', `${lift.toFixed(1)}px`);
    particle.style.setProperty('--spark-duration', `${duration.toFixed(2)}s`);
    particle.style.setProperty('--spark-delay', `${delay.toFixed(2)}s`);
    particle.style.setProperty('--spark-scale', scale);
    particle.style.setProperty('--spark-rot', `${rot}deg`);
    particle.style.setProperty('--spark-color', color);

    container.appendChild(particle);

    setTimeout(() => {
      try { particle.remove(); } catch (e) {}
    }, (duration + delay + 0.3) * 1000);
  }
}

export function spawnHeartParticles(container, prefersReducedMotion = false) {
  if (prefersReducedMotion || !container) return;

  const count = 5;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'glitch-heart-particle';
    heart.innerHTML = '💖';
    heart.style.fontSize = `${10 + Math.random() * 8}px`;
    heart.style.setProperty('--heart-x', `${(Math.random() - 0.5) * 50}px`);
    heart.style.setProperty('--heart-y', `${-15 - Math.random() * 30}px`);
    heart.style.setProperty('--heart-drift', `${(Math.random() - 0.5) * 40}px`);
    heart.style.setProperty('--heart-lift', `${40 + Math.random() * 50}px`);
    heart.style.animationDelay = `${i * 0.12}s`;
    container.appendChild(heart);

    setTimeout(() => {
      try { heart.remove(); } catch (e) {}
    }, 2200);
  }
}

export function spawnAntennaRadarRing(antennaLed, prefersReducedMotion = false) {
  if (prefersReducedMotion || !antennaLed) return;
  const parent = antennaLed.parentElement;
  if (!parent) return;
  const ring = document.createElement('span');
  ring.className = 'glitch-antenna-ring';
  parent.appendChild(ring);
  setTimeout(() => {
    try { ring.remove(); } catch (e) {}
  }, 1200);
}
