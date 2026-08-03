(function () {
  'use strict';

  const body = document.body;
  if (!body.classList.contains('page-about')) return;

  const teamOpen = document.getElementById('teamDrawerOpen');
  const teamDrawer = document.getElementById('teamDrawer');
  const hint = document.getElementById('aboutGuideHint');

  // Every fresh entry / refresh of About starts the Meet the Team guide.
  // After the user opens and closes the drawer, guide ends for this visit only.
  body.classList.add('about-guide-active');
  hint?.removeAttribute('hidden');

  let opened = false;
  let completed = false;

  function completeGuide() {
    if (completed) return;
    completed = true;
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
