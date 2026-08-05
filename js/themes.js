(function () {
  'use strict';

  const ACCENTS = ['cyan', 'pink'];
  const MODES = ['day', 'night'];
  const THEME_SESSION_KEY = 'soulmark-theme-session-v3';
  const THEME_DURATION_MS = 30 * 60 * 1000;

  function randomAccent() {
    return ACCENTS[Math.floor(Math.random() * ACCENTS.length)];
  }

  function preferredMode() {
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'night';
    const hour = new Date().getHours();
    return hour >= 7 && hour < 19 ? 'day' : 'night';
  }

  function createSession() {
    return {
      accent: randomAccent(),
      mode: preferredMode(),
      expiresAt: Date.now() + THEME_DURATION_MS
    };
  }

  function readSession() {
    const now = Date.now();

    try {
      const saved = JSON.parse(localStorage.getItem(THEME_SESSION_KEY));
      if (
        ACCENTS.includes(saved?.accent) &&
        MODES.includes(saved?.mode) &&
        saved.expiresAt > now
      ) {
        return saved;
      }

      const next = createSession();
      localStorage.setItem(THEME_SESSION_KEY, JSON.stringify(next));
      return next;
    } catch (error) {
      return createSession();
    }
  }

  let currentSession = readSession();

  function saveSession() {
    currentSession.expiresAt = Date.now() + THEME_DURATION_MS;
    try {
      localStorage.setItem(THEME_SESSION_KEY, JSON.stringify(currentSession));
    } catch (error) {
      // The active page still keeps the selected appearance when storage is unavailable.
    }
  }

  function dispatchThemeChange() {
    document.dispatchEvent(new CustomEvent('soulmark:themechange', {
      detail: {
        theme: currentSession.accent,
        accent: currentSession.accent,
        mode: currentSession.mode
      }
    }));
  }

  function applySession(shouldSave) {
    const root = document.documentElement;
    root.setAttribute('data-theme', currentSession.accent);
    root.setAttribute('data-accent', currentSession.accent);
    root.setAttribute('data-mode', currentSession.mode);
    root.style.colorScheme = currentSession.mode === 'night' ? 'dark' : 'light';
    if (shouldSave) saveSession();
    syncPickerUI();
    dispatchThemeChange();
  }

  function applyTheme(accentId) {
    currentSession.accent = ACCENTS.includes(accentId) ? accentId : 'cyan';
    applySession(true);
  }

  function setMode(modeId) {
    currentSession.mode = MODES.includes(modeId) ? modeId : 'day';
    applySession(true);
  }

  function toggleMode() {
    setMode(currentSession.mode === 'night' ? 'day' : 'night');
  }

  function modeIcon(mode) {
    if (mode === 'night') {
      return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3a7.5 7.5 0 1 0 9 9 8.5 8.5 0 0 1-9-9Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    }
    return '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="3.5" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  }

  function t(key, fallback) {
    return window.SoulmarkI18n?.t(key) || fallback;
  }

  function updateModeButton(button) {
    if (!button) return;
    const targetMode = currentSession.mode === 'night' ? 'day' : 'night';
    const label = targetMode === 'day' ? 'DAY' : 'NIGHT';
    const aria = targetMode === 'day'
      ? t('theme.mode.toDay', 'Switch to Day mode')
      : t('theme.mode.toNight', 'Switch to Night mode');
    button.innerHTML = `${modeIcon(targetMode)}<span>${label}</span>`;
    button.setAttribute('aria-label', aria);
    button.setAttribute('title', aria);
  }

  function syncPickerUI() {
    updateModeButton(document.getElementById('modeToggle'));
    updateModeButton(document.getElementById('modeToggleMobile'));
  }

  function createModeControls() {
    const navActions = document.querySelector('.nav__actions');
    if (navActions && !document.getElementById('modeToggle')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.id = 'modeToggle';
      button.className = 'nav__mode';
      button.addEventListener('click', toggleMode);
      navActions.prepend(button);
    }

    const mobileNav = document.getElementById('navMobile');
    if (mobileNav && !document.getElementById('modeToggleMobile')) {
      const button = document.createElement('button');
      button.type = 'button';
      button.id = 'modeToggleMobile';
      button.className = 'nav__mobile-mode';
      button.addEventListener('click', toggleMode);
      const languageButton = document.getElementById('langToggleMobile');
      mobileNav.insertBefore(button, languageButton || null);
    }

    syncPickerUI();
  }

  applySession(false);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createModeControls, { once: true });
  } else {
    createModeControls();
  }

  document.addEventListener('soulmark:langchange', syncPickerUI);

  window.SoulmarkTheme = {
    applyTheme,
    setMode,
    toggleMode,
    getTheme: () => currentSession.accent,
    getAccent: () => currentSession.accent,
    getMode: () => currentSession.mode,
    themes: ACCENTS,
    accents: ACCENTS,
    modes: MODES,
    syncPickerUI
  };
})();
