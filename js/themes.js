(function () {
  'use strict';

  const STORAGE_KEY = 'soulmark-theme';
  const THEMES = ['brown', 'red', 'green', 'purple', 'black'];

  const THEME_LABELS = {
    brown:  { zh: '棕色', en: 'Brown' },
    red:    { zh: '红色', en: 'Red' },
    green:  { zh: '绿色', en: 'Green' },
    purple: { zh: '紫色', en: 'Purple' },
    black:  { zh: '黑色', en: 'Black' }
  };

  let currentTheme = localStorage.getItem(STORAGE_KEY) || 'brown';
  if (!THEMES.includes(currentTheme)) currentTheme = 'brown';

  function applyTheme(themeId, persist) {
    if (!THEMES.includes(themeId)) themeId = 'brown';
    currentTheme = themeId;
    document.documentElement.setAttribute('data-theme', themeId);
    if (persist !== false) {
      localStorage.setItem(STORAGE_KEY, themeId);
    }
    syncPickerUI();
    document.dispatchEvent(new CustomEvent('soulmark:themechange', { detail: { theme: themeId } }));
  }

  function label(themeId) {
    const lang = window.SoulmarkI18n?.getLang?.() || 'zh';
    return THEME_LABELS[themeId]?.[lang] || themeId;
  }

  function syncPickerUI() {
    document.querySelectorAll('.theme-picker__option').forEach(btn => {
      const active = btn.dataset.themeId === currentTheme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active);
    });
    document.querySelectorAll('.nav__mobile-theme-btn').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.themeId === currentTheme);
    });
    const dot = document.querySelector('.theme-picker__dot');
    if (dot) {
      dot.style.background = getComputedStyle(document.documentElement).getPropertyValue('--theme-swatch').trim() || '#8B7355';
    }
  }

  function buildPicker() {
    if (document.getElementById('themePicker')) return;

    const actions = document.querySelector('.nav__actions');
    if (!actions) return;

    const picker = document.createElement('div');
    picker.className = 'theme-picker';
    picker.id = 'themePicker';
    picker.innerHTML = `
      <button type="button" class="theme-picker__toggle" id="themePickerToggle"
        aria-haspopup="listbox" aria-expanded="false"
        data-i18n-attr="aria-label:theme.toggle">
        <span class="theme-picker__dot" aria-hidden="true"></span>
        <svg class="theme-picker__chevron" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <div class="theme-picker__menu" id="themePickerMenu" role="listbox"
        data-i18n-attr="aria-label:theme.menu">
        <p class="theme-picker__label" data-i18n="theme.label">主题色彩</p>
        <div class="theme-picker__options">
          ${THEMES.map(id => `
            <button type="button" class="theme-picker__option" role="option"
              data-theme-id="${id}" aria-checked="false">
              <span class="theme-picker__swatch theme-picker__swatch--${id}" aria-hidden="true"></span>
              <span data-i18n="theme.${id}">${THEME_LABELS[id].zh}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    const langBtn = document.getElementById('langToggle');
    actions.insertBefore(picker, langBtn);

    const mobile = document.getElementById('navMobile');
    if (mobile) {
      const mobileThemes = document.createElement('div');
      mobileThemes.className = 'nav__mobile-themes';
      mobileThemes.setAttribute('data-i18n-attr', 'aria-label:theme.mobile');
      THEMES.forEach(id => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nav__mobile-theme-btn';
        btn.dataset.themeId = id;
        btn.setAttribute('aria-label', label(id));
        btn.addEventListener('click', () => {
          applyTheme(id);
          closePicker();
        });
        mobileThemes.appendChild(btn);
      });
      mobile.insertBefore(mobileThemes, mobile.firstChild);
    }

    const toggle = document.getElementById('themePickerToggle');
    const menu = document.getElementById('themePickerMenu');

    toggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = picker.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
    });

    picker.querySelectorAll('.theme-picker__option').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themeId);
        closePicker();
      });
    });

    document.addEventListener('click', (e) => {
      if (!picker.contains(e.target)) closePicker();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closePicker();
    });

    function closePicker() {
      picker.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
    }

    if (window.SoulmarkI18n) {
      document.querySelectorAll('#themePicker [data-i18n]').forEach(el => {
        el.textContent = window.SoulmarkI18n.t(el.getAttribute('data-i18n'));
      });
    }
    syncPickerUI();
  }

  applyTheme(currentTheme, false);

  document.addEventListener('DOMContentLoaded', buildPicker);
  document.addEventListener('soulmark:langchange', () => {
    document.querySelectorAll('.nav__mobile-theme-btn').forEach(btn => {
      btn.setAttribute('aria-label', label(btn.dataset.themeId));
    });
  });

  window.SoulmarkTheme = { applyTheme, getTheme: () => currentTheme, themes: THEMES, syncPickerUI };
})();
