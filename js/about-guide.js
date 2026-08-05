(function () {
  'use strict';

  const body = document.body;
  if (!body.classList.contains('page-about')) return;

  const teamOpen = document.getElementById('teamDrawerOpen');
  const hint = document.getElementById('aboutGuideHint');

  let completed = false;

  function keepGuideFocus(event) {
    if (!completed && event.target !== teamOpen) {
      teamOpen?.focus({ preventScroll: true });
    }
  }

  // Every entry to About requires the visitor to open the team drawer first.
  body.classList.add('about-guide-active');
  hint?.removeAttribute('hidden');
  teamOpen?.setAttribute('aria-describedby', 'aboutGuideHint');
  document.addEventListener('focusin', keepGuideFocus);
  window.setTimeout(() => teamOpen?.focus({ preventScroll: true }), 320);

  function completeGuide() {
    if (completed) return;
    completed = true;
    body.classList.remove('about-guide-active');
    hint?.setAttribute('hidden', '');
    teamOpen?.removeAttribute('aria-describedby');
    document.removeEventListener('focusin', keepGuideFocus);
  }

  teamOpen?.addEventListener('click', completeGuide);
})();
