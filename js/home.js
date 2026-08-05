(function () {
  'use strict';

  const heroBg = document.getElementById('heroBg');
  const hero = document.getElementById('hero');

  if (heroBg instanceof HTMLVideoElement) {
    const playHeroVideo = () => {
      heroBg.muted = true;
      heroBg.play().catch(() => {});
    };

    playHeroVideo();
    window.addEventListener('pageshow', playHeroVideo);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) playHeroVideo();
    });
  }

  if (heroBg && hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom > 0) {
        const progress = -rect.top / rect.height;
        heroBg.style.transform = `scale(1.06) translateY(${progress * 50}px)`;
      }
    }, { passive: true });

    hero.addEventListener('mousemove', (e) => {
      const cx = (e.clientX / window.innerWidth - 0.5) * 10;
      const cy = (e.clientY / window.innerHeight - 0.5) * 6;
      heroBg.style.transform = `scale(1.06) translate(${cx}px, ${cy}px)`;
    });
  }

  const intelligenceVisual = document.querySelector('[data-intelligence-loop]');
  const loopSteps = Array.from(document.querySelectorAll('[data-loop-step]'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeStep = 0;
  let loopTimer = null;

  function showLoopStep(index) {
    activeStep = index % loopSteps.length;
    loopSteps.forEach((step, stepIndex) => {
      step.classList.toggle('is-active', stepIndex === activeStep);
    });
  }

  function startIntelligenceLoop() {
    if (!intelligenceVisual || !loopSteps.length) return;
    intelligenceVisual.classList.add('is-playing');
    if (reduceMotion || loopTimer) return;
    loopTimer = window.setInterval(() => showLoopStep(activeStep + 1), 1800);
  }

  function stopIntelligenceLoop() {
    if (!loopTimer) return;
    window.clearInterval(loopTimer);
    loopTimer = null;
  }

  if (intelligenceVisual && loopSteps.length) {
    if ('IntersectionObserver' in window) {
      const loopObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startIntelligenceLoop();
          } else {
            stopIntelligenceLoop();
          }
        });
      }, { threshold: 0.3 });
      loopObserver.observe(intelligenceVisual);
    } else {
      startIntelligenceLoop();
    }
  }
})();
