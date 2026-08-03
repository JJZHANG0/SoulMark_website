(function () {
  'use strict';

  const STORAGE_KEY = 'soulmark-about-who-seen';
  const body = document.body;
  if (!body.classList.contains('page-about')) return;

  const teamOpen = document.getElementById('teamDrawerOpen');
  const teamDrawer = document.getElementById('teamDrawer');
  const hint = document.getElementById('aboutGuideHint');

  if (localStorage.getItem(STORAGE_KEY) === '1') {
    body.classList.remove('about-guide-active');
    hint?.setAttribute('hidden', '');
    return;
  }

  body.classList.add('about-guide-active');
  hint?.removeAttribute('hidden');

  let opened = false;

  function completeGuide() {
    localStorage.setItem(STORAGE_KEY, '1');
    body.classList.remove('about-guide-active');
    hint?.setAttribute('hidden', '');
  }

  teamOpen?.addEventListener('click', () => {
    opened = true;
  });

  const observeClose = () => {
    if (!teamDrawer || !opened) return;
    if (!teamDrawer.classList.contains('is-open')) {
      completeGuide();
    }
  };

  if (teamDrawer) {
    const observer = new MutationObserver(observeClose);
    observer.observe(teamDrawer, { attributes: true, attributeFilter: ['class'] });
  }

  document.getElementById('teamDrawerClose')?.addEventListener('click', () => {
    if (opened) completeGuide();
  });
  document.getElementById('teamDrawerOverlay')?.addEventListener('click', () => {
    if (opened) completeGuide();
  });
})();
