/* =========================================================================
   3. Animated Dynamic Background (Canvas Particle Constellation Network)
   ========================================================================= */

export function initBackgroundCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let width, height;
  let particles = [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const particleCount = reduceMotion ? 0 : (window.innerWidth < 768 ? 28 : 55);
  const mouse = { x: null, y: null, radius: 160 };
  
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });
  
  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  
  class Particle {
    constructor() {
      this.reset(true);
    }
  
    reset(isInitial = false) {
      // Start from the exact middle of the screen
      const centerX = (width || window.innerWidth) / 2;
      const centerY = (height || window.innerHeight) / 2;
      
      // Organic origin close to center point
      const angle = Math.random() * Math.PI * 2;
      const offset = Math.random() * 24;
      this.x = centerX + Math.cos(angle) * offset;
      this.y = centerY + Math.sin(angle) * offset;
  
      // Radial outward trajectory from the center
      const speed = Math.random() * 0.75 + 0.35;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
  
      this.radius = Math.random() * 2 + 1.2;
      this.isCyan = Math.random() > 0.45;
      this.alpha = 0;
      this.maxAlpha = Math.random() * 0.35 + 0.65;
      this.fadeSpeed = Math.random() * 0.015 + 0.01;
    }
  
    update() {
      this.x += this.vx;
      this.y += this.vy;
  
      // Graceful fade in as particle travels outward from center
      if (this.alpha < this.maxAlpha) {
        this.alpha = Math.min(this.maxAlpha, this.alpha + this.fadeSpeed);
      }
  
      // When a particle travels past the screen viewport, respawn it from the center
      const pad = 40;
      if (
        this.x < -pad ||
        this.x > width + pad ||
        this.y < -pad ||
        this.y > height + pad
      ) {
        this.reset(false);
      }
  
      // Smooth subtle cursor avoidance
      if (mouse.x !== null && mouse.y !== null) {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius && dist > 0) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 1.6;
          this.y += (dy / dist) * force * 1.6;
        }
      }
    }
  
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      const a = this.alpha;
      const isDark = (typeof window !== 'undefined' && window.currentTheme)
        ? window.currentTheme === 'dark'
        : (typeof document !== 'undefined' ? (document.documentElement.classList.contains('dark') || !document.documentElement.classList.contains('light')) : true);
      if (isDark) {
        ctx.fillStyle = this.isCyan
          ? `rgba(6, 182, 212, ${0.75 * a})`
          : `rgba(16, 185, 129, ${0.75 * a})`;
      } else {
        // Vivid, crisp, high-contrast palette for light theme
        ctx.fillStyle = this.isCyan
          ? `rgba(2, 132, 199, ${0.85 * a})`
          : `rgba(5, 150, 105, ${0.9 * a})`;
      }
      ctx.fill();
    }
  }
  
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    particles.forEach(particle => { particle.alpha = particle.maxAlpha; particle.draw(); });
    return;
  }
  
  let animationFrameId = null;

  function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    const isDark = (typeof window !== 'undefined' && window.currentTheme)
      ? window.currentTheme === 'dark'
      : (typeof document !== 'undefined' ? (document.documentElement.classList.contains('dark') || !document.documentElement.classList.contains('light')) : true);
    
    const connectionDist = 135;
  
    // Draw connecting lines between particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < connectionDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          
          // Factor in particles' fade alpha so constellation lines blossom smoothly from the center
          const pAlpha = (particles[i].alpha || 1) * (particles[j].alpha || 1);
          if (isDark) {
            const alpha = (1 - dist / connectionDist) * 0.35 * pAlpha;
            ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
            ctx.lineWidth = 0.9;
          } else {
            // Clearly visible connecting lines in light mode
            const alpha = (1 - dist / connectionDist) * 0.45 * pAlpha;
            ctx.strokeStyle = `rgba(13, 148, 136, ${alpha})`;
            ctx.lineWidth = 1.1;
          }
          ctx.stroke();
        }
      }
  
      // Draw dynamic line to mouse cursor
      if (mouse.x !== null && mouse.y !== null) {
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < mouse.radius) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          const pAlpha = particles[i].alpha || 1;
          if (isDark) {
            const mAlpha = (1 - mDist / mouse.radius) * 0.45 * pAlpha;
            ctx.strokeStyle = `rgba(16, 185, 129, ${mAlpha})`;
            ctx.lineWidth = 1.0;
          } else {
            const mAlpha = (1 - mDist / mouse.radius) * 0.55 * pAlpha;
            ctx.strokeStyle = `rgba(5, 150, 105, ${mAlpha})`;
            ctx.lineWidth = 1.2;
          }
          ctx.stroke();
        }
      }
    }
  
    particles.forEach(p => {
      p.update();
      p.draw();
    });
  
    animationFrameId = requestAnimationFrame(animateParticles);
  }

  function startAnimation() {
    if (animationFrameId === null && document.visibilityState === 'visible') {
      animationFrameId = requestAnimationFrame(animateParticles);
    }
  }

  function stopAnimation() {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') startAnimation();
    else stopAnimation();
  });
  startAnimation();
}
