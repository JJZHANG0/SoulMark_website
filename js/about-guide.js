(function () {
  'use strict';

  const body = document.body;
  if (!body.classList.contains('page-about')) return;

  const teamOpen = document.getElementById('teamDrawerOpen');
  const hint = document.getElementById('aboutGuideHint');
  const STORAGE_KEY = 'soulmark-about-guide-seen-v2';

  if (sessionStorage.getItem(STORAGE_KEY) === '1') return;

  body.classList.add('about-guide-active');
  hint?.removeAttribute('hidden');

  function completeGuide() {
    sessionStorage.setItem(STORAGE_KEY, '1');
    body.classList.remove('about-guide-active');
    hint?.setAttribute('hidden', '');
  }

  teamOpen?.addEventListener('click', completeGuide, { once: true });
  window.setTimeout(completeGuide, 8000);
})();
