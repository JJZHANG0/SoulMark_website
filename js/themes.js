(function () {
  'use strict';

  const ACCENTS = ['blue', 'pink'];
  const THEME_SESSION_KEY = 'soulmark-theme-session-v5';
  const LEGACY_THEME_SESSION_KEY = 'soulmark-theme-session-v4';
  const THEME_DURATION_MS = 30 * 60 * 1000;
  const systemMode = window.matchMedia?.('(prefers-color-scheme: dark)');

  function normalizeAccent(accent) {
    if (accent === 'cyan') return 'blue';
    return ACCENTS.includes(accent) ? accent : null;
  }

  function randomAccent(previousAccent) {
    const available = previousAccent
      ? ACCENTS.filter((accent) => accent !== previousAccent)
      : ACCENTS;
    return available[Math.floor(Math.random() * available.length)];
  }

  function preferredMode() {
    return systemMode?.matches ? 'night' : 'day';
  }

  function createSession(previousAccent) {
    return {
      accent: randomAccent(previousAccent),
      expiresAt: Date.now() + THEME_DURATION_MS
    };
  }

  function readSession() {
    const now = Date.now();

    try {
      const saved = JSON.parse(localStorage.getItem(THEME_SESSION_KEY));
      const savedAccent = normalizeAccent(saved?.accent);
      if (savedAccent && saved.expiresAt > now) {
        return { ...saved, accent: savedAccent };
      }

      const legacy = JSON.parse(localStorage.getItem(LEGACY_THEME_SESSION_KEY));
      const previousAccent = savedAccent || normalizeAccent(legacy?.accent);
      const next = createSession(previousAccent);
      localStorage.setItem(THEME_SESSION_KEY, JSON.stringify(next));
      return next;
    } catch (error) {
      return createSession();
    }
  }

  const currentSession = readSession();
  let currentMode = preferredMode();

  function saveSession() {
    currentSession.expiresAt = Date.now() + THEME_DURATION_MS;
    try {
      localStorage.setItem(THEME_SESSION_KEY, JSON.stringify(currentSession));
    } catch (error) {
      // The active page still keeps its accent when storage is unavailable.
    }
  }

  function dispatchThemeChange() {
    document.dispatchEvent(new CustomEvent('soulmark:themechange', {
      detail: {
        theme: currentSession.accent,
        accent: currentSession.accent,
        mode: currentMode
      }
    }));
  }

  function applyAppearance(shouldSave) {
    currentMode = preferredMode();
    const root = document.documentElement;
    root.setAttribute('data-theme', currentSession.accent);
    root.setAttribute('data-accent', currentSession.accent);
    root.setAttribute('data-mode', currentMode);
    root.style.colorScheme = currentMode === 'night' ? 'dark' : 'light';
    if (shouldSave) saveSession();
    dispatchThemeChange();
  }

  function applyTheme(accentId) {
    currentSession.accent = normalizeAccent(accentId) || 'blue';
    applyAppearance(true);
  }

  function handleSystemModeChange() {
    applyAppearance(false);
  }

  applyAppearance(false);
  if (systemMode?.addEventListener) {
    systemMode.addEventListener('change', handleSystemModeChange);
  } else {
    systemMode?.addListener?.(handleSystemModeChange);
  }

  window.SoulmarkTheme = {
    applyTheme,
    getTheme: () => currentSession.accent,
    getAccent: () => currentSession.accent,
    getMode: () => currentMode,
    themes: ACCENTS,
    accents: ACCENTS
  };
})();
