(function () {
  'use strict';

  const PRODUCTS = {
    keychain: { price: 39, titleKey: 'product.keychain.title', image: 'images/products/keychain.png' },
    tshirt: {
      price: 89,
      titleKey: 'product.tshirt.title',
      image: 'images/products/tshirt.png',
      optionType: 'color',
      options: [
        { id: 'green', labelKey: 'product.color.green' },
        { id: 'black', labelKey: 'product.color.black' },
        { id: 'cream', labelKey: 'product.color.cream' }
      ]
    },
    umbrella: {
      price: 79,
      titleKey: 'product.umbrella.title',
      image: 'images/products/umbrella.png',
      optionType: 'color',
      options: [
        { id: 'green', labelKey: 'product.color.green' },
        { id: 'black', labelKey: 'product.color.black' },
        { id: 'cream', labelKey: 'product.color.cream' }
      ]
    },
    stickers: { price: 25, titleKey: 'product.stickers.title', image: 'images/products/stickers.png' },
    case: {
      price: 49,
      titleKey: 'product.case.title',
      image: 'images/products/case.png',
      optionType: 'model',
      options: [
        { id: '15', label: 'iPhone 15' },
        { id: '15-plus', label: 'iPhone 15 Plus' },
        { id: '15-pro', label: 'iPhone 15 Pro' },
        { id: '15-pro-max', label: 'iPhone 15 Pro Max' },
        { id: '16', label: 'iPhone 16' },
        { id: '16-plus', label: 'iPhone 16 Plus' },
        { id: '16-pro', label: 'iPhone 16 Pro' },
        { id: '16-pro-max', label: 'iPhone 16 Pro Max' },
        { id: '17', label: 'iPhone 17' },
        { id: '17-plus', label: 'iPhone 17 Plus' },
        { id: '17-pro', label: 'iPhone 17 Pro' },
        { id: '17-pro-max', label: 'iPhone 17 Pro Max' }
      ]
    },
    tote: {
      price: 69,
      titleKey: 'product.tote.title',
      image: 'images/products/tote.png',
      optionType: 'style',
      options: [
        { id: 'coffee', labelKey: 'product.style.coffee' },
        { id: 'texture', labelKey: 'product.style.texture' }
      ]
    }
  };

  const OPTION_LABEL_KEYS = {
    color: 'product.modal.color',
    style: 'product.modal.style',
    model: 'product.modal.model'
  };

  function t(key, fallback) {
    return window.SoulmarkI18n ? window.SoulmarkI18n.t(key) : (fallback || key);
  }

  function optionLabel(opt) {
    if (opt.labelKey) return t(opt.labelKey);
    return opt.label;
  }

  const modal = document.getElementById('buyModal');
  if (!modal) return;

  const titleEl = document.getElementById('buyModalTitle');
  const priceEl = document.getElementById('buyModalPrice');
  const imageEl = document.getElementById('buyModalImage');
  const optionsWrap = document.getElementById('buyModalOptions');
  const optionsLabel = document.getElementById('buyModalOptionsLabel');
  const optionsList = document.getElementById('buyModalOptionsList');
  const addressInput = document.getElementById('buyModalAddress');
  const errorEl = document.getElementById('buyModalError');
  const stepForm = document.getElementById('buyModalStepForm');
  const stepPay = document.getElementById('buyModalStepPay');
  const nextBtn = document.getElementById('buyModalNext');
  const doneBtn = document.getElementById('buyModalDone');
  const closeBtns = modal.querySelectorAll('[data-buy-close]');

  let currentId = null;
  let selectedOption = null;

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg || '';
    errorEl.hidden = !msg;
  }

  function renderOptions(product) {
    if (!product.options?.length) {
      optionsWrap.hidden = true;
      optionsList.innerHTML = '';
      selectedOption = null;
      return;
    }

    optionsWrap.hidden = false;
    optionsLabel.textContent = t(OPTION_LABEL_KEYS[product.optionType] || 'product.modal.color');
    optionsList.innerHTML = '';
    selectedOption = null;

    product.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'buy-modal__option';
      btn.textContent = optionLabel(opt);
      btn.dataset.optionId = opt.id;
      btn.addEventListener('click', () => {
        selectedOption = opt.id;
        optionsList.querySelectorAll('.buy-modal__option').forEach((el) => {
          el.classList.toggle('is-selected', el.dataset.optionId === opt.id);
        });
        showError('');
      });
      optionsList.appendChild(btn);
    });
  }

  function openModal(id) {
    const product = PRODUCTS[id];
    if (!product) return;

    currentId = id;
    titleEl.textContent = t(product.titleKey);
    priceEl.textContent = `¥${product.price}`;
    imageEl.src = product.image;
    imageEl.alt = t(product.titleKey);
    addressInput.value = '';
    showError('');
    renderOptions(product);

    stepForm.hidden = false;
    stepPay.hidden = true;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    addressInput.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentId = null;
  }

  function goToPay() {
    const product = PRODUCTS[currentId];
    if (!product) return;

    if (product.options?.length && !selectedOption) {
      showError(t('product.modal.needOption'));
      return;
    }

    const address = addressInput.value.trim();
    if (!address) {
      showError(t('product.modal.needAddress'));
      addressInput.focus();
      return;
    }

    showError('');
    stepForm.hidden = true;
    stepPay.hidden = false;
  }

  document.querySelectorAll('[data-buy]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-buy'));
    });
  });

  closeBtns.forEach((btn) => btn.addEventListener('click', closeModal));
  nextBtn?.addEventListener('click', goToPay);
  doneBtn?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  document.addEventListener('soulmark:langchange', () => {
    if (!modal.classList.contains('is-open') || !currentId) return;
    const product = PRODUCTS[currentId];
    titleEl.textContent = t(product.titleKey);
    if (product.options?.length) {
      optionsLabel.textContent = t(OPTION_LABEL_KEYS[product.optionType] || 'product.modal.color');
      optionsList.querySelectorAll('.buy-modal__option').forEach((btn, i) => {
        btn.textContent = optionLabel(product.options[i]);
      });
    }
  });
})();
