/* =========================================================================
   Scroll-triggered reveals — respects the visitor's motion preferences.
   ========================================================================= */
export function initScrollAnimations() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

  const gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);

  const revealGroups = [
    { selector: '#projects article', trigger: '#projects', duration: 0.85, stagger: 0.2 },
    { selector: '#services .grid > div', trigger: '#services', duration: 0.8, stagger: 0.18 }
  ];

  revealGroups.forEach(({ selector, trigger, duration, stagger }) => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length || !document.querySelector(trigger)) return;

    gsap.fromTo(elements,
      { autoAlpha: 0, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration,
        ease: 'power2.out',
        stagger,
        clearProps: 'transform,visibility',
        scrollTrigger: {
          trigger,
          start: 'top 82%',
          toggleActions: 'play none none none',
          once: true
        }
      }
    );
  });
}

if (typeof window !== 'undefined') window.initScrollAnimations = initScrollAnimations;
