(function () {
  'use strict';

  const STORAGE_KEY = 'soulmark-welcome-seen';

  function initWelcome() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    if (page !== 'index.html' && page !== '') return;

    // Only the first homepage visit in this tab/session.
    // Leaving to other pages and coming back will not show again.
    if (sessionStorage.getItem(STORAGE_KEY) === '1') return;

    const overlay = document.createElement('div');
    overlay.className = 'welcome-overlay';
    overlay.id = 'welcomeOverlay';
    overlay.setAttribute('role', 'presentation');
    overlay.innerHTML = `
      <div class="welcome-modal" role="dialog" aria-labelledby="welcomeTitle">
        <button class="welcome-modal__close" id="welcomeClose" type="button" aria-label="Close">
          <svg viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        </button>
        <div class="welcome-modal__mascot">
          <img src="images/bondly-wave.png" alt="" width="120" height="150">
        </div>
        <div class="welcome-modal__body">
          <h2 class="welcome-modal__title" id="welcomeTitle" data-i18n="welcome.title">嗨，我是识刻。我们一起把关系看清楚。</h2>
          <p class="welcome-modal__text" data-i18n="welcome.text">我会记住重要互动，帮你分清事实与猜测，并从时间里看见真正的模式。</p>
          <button class="btn btn--primary" id="welcomeStart" type="button">
            <span data-i18n="welcome.cta">开始探索</span>
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    function markSeen() {
      sessionStorage.setItem(STORAGE_KEY, '1');
    }

    function closeWelcome() {
      markSeen();
      overlay.classList.remove('is-visible');
      setTimeout(() => overlay.remove(), 450);
    }

    function openWelcome() {
      if (window.SoulmarkI18n) {
        overlay.querySelectorAll('[data-i18n]').forEach(el => {
          el.textContent = window.SoulmarkI18n.t(el.getAttribute('data-i18n'));
        });
      }
      overlay.classList.add('is-visible');
    }

    overlay.querySelector('#welcomeClose')?.addEventListener('click', closeWelcome);
    overlay.querySelector('#welcomeStart')?.addEventListener('click', closeWelcome);
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-visible')) {
        closeWelcome();
        document.removeEventListener('keydown', esc);
      }
    });

    document.addEventListener('soulmark:langchange', () => {
      if (!overlay.isConnected) return;
      overlay.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = window.SoulmarkI18n.t(el.getAttribute('data-i18n'));
      });
    });

    setTimeout(openWelcome, 600);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWelcome);
  } else {
    initWelcome();
  }
})();
