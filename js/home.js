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
})();
