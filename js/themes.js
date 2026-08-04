(function () {
  'use strict';

  const THEMES = ['brown', 'red', 'green', 'purple', 'black'];
  const THEME_SESSION_KEY = 'soulmark-theme-session';
  const THEME_DURATION_MS = 30 * 60 * 1000;

  let currentTheme = getSessionTheme();

  function randomTheme() {
    return THEMES[Math.floor(Math.random() * THEMES.length)];
  }

  function getSessionTheme() {
    const now = Date.now();

    try {
      const saved = JSON.parse(localStorage.getItem(THEME_SESSION_KEY));
      if (THEMES.includes(saved?.theme) && saved.expiresAt > now) {
        return saved.theme;
      }

      const theme = randomTheme();
      localStorage.setItem(THEME_SESSION_KEY, JSON.stringify({
        theme,
        expiresAt: now + THEME_DURATION_MS
      }));
      return theme;
    } catch (error) {
      return randomTheme();
    }
  }

  function applyTheme(themeId) {
    if (!THEMES.includes(themeId)) themeId = 'brown';
    currentTheme = themeId;
    document.documentElement.setAttribute('data-theme', themeId);
    document.dispatchEvent(new CustomEvent('soulmark:themechange', { detail: { theme: themeId } }));
  }

  function syncPickerUI() {}

  applyTheme(currentTheme);

  window.SoulmarkTheme = { applyTheme, getTheme: () => currentTheme, themes: THEMES, syncPickerUI };
})();
