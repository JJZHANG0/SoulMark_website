(function () {
  'use strict';

  const THEMES = ['brown', 'red', 'green', 'purple', 'black'];

  let currentTheme = randomTheme();

  function randomTheme() {
    return THEMES[Math.floor(Math.random() * THEMES.length)];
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
