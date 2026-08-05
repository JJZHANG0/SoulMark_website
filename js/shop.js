(function () {
  'use strict';

  const PRODUCTS = {
    keychain: {
      price: 39,
      titleKey: 'product.keychain.title',
      images: ['images/products/keychain.png', 'images/products/keychain-alt.jpg']
    },
    tshirt: {
      price: 89,
      titleKey: 'product.tshirt.title',
      images: ['images/products/tshirt.png', 'images/products/tshirt-alt.jpg'],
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
      images: ['images/products/umbrella.png', 'images/products/umbrella-alt.jpg'],
      optionType: 'color',
      options: [
        { id: 'green', labelKey: 'product.color.green' },
        { id: 'black', labelKey: 'product.color.black' },
        { id: 'cream', labelKey: 'product.color.cream' }
      ]
    },
    stickers: {
      price: 25,
      titleKey: 'product.stickers.title',
      images: ['images/products/stickers.png', 'images/products/stickers-alt.jpg']
    },
    case: {
      price: 49,
      titleKey: 'product.case.title',
      images: ['images/products/case.png', 'images/products/case-alt.jpg'],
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
      images: ['images/products/tote.png', 'images/products/tote-alt.jpg'],
      optionType: 'style',
      options: [
        { id: 'coffee', labelKey: 'product.style.coffee' },
        { id: 'texture', labelKey: 'product.style.texture' }
      ]
    },
    mug: {
      price: 59,
      titleKey: 'product.mug.title',
      images: ['images/products/mug.webp', 'images/products/mug-alt.webp']
    },
    notebook: {
      price: 45,
      titleKey: 'product.notebook.title',
      images: ['images/products/notebook.webp', 'images/products/notebook-alt.webp']
    },
    cap: {
      price: 79,
      titleKey: 'product.cap.title',
      images: ['images/products/cap.webp', 'images/products/cap-alt.webp']
    },
    plush: {
      price: 99,
      titleKey: 'product.plush.title',
      images: ['images/products/plush.webp', 'images/products/plush-alt.webp']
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
  const galleryEl = document.getElementById('buyModalGallery');
  const galleryTrack = document.getElementById('buyModalTrack');
  const galleryDots = document.getElementById('buyModalDots');
  const galleryPrev = document.getElementById('buyModalPrev');
  const galleryNext = document.getElementById('buyModalNextImage');
  const optionsWrap = document.getElementById('buyModalOptions');
  const optionsLabel = document.getElementById('buyModalOptionsLabel');
  const optionsList = document.getElementById('buyModalOptionsList');
  const shippingFields = {
    region: document.getElementById('buyModalRegion'),
    streetAddress: document.getElementById('buyModalStreetAddress'),
    recipient: document.getElementById('buyModalRecipient'),
    phone: document.getElementById('buyModalPhone')
  };
  const errorEl = document.getElementById('buyModalError');
  const stepForm = document.getElementById('buyModalStepForm');
  const stepPay = document.getElementById('buyModalStepPay');
  const doneBtn = document.getElementById('buyModalDone');
  const closeBtns = modal.querySelectorAll('[data-buy-close]');

  let currentId = null;
  let selectedOption = null;
  let currentSlide = 0;
  let touchStartX = null;

  function galleryViews(product) {
    return product.images.map((src) => ({ src }));
  }

  function updateGallery() {
    if (!galleryTrack) return;
    galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    galleryTrack.querySelectorAll('.buy-modal__slide').forEach((slide, index) => {
      slide.setAttribute('aria-hidden', index === currentSlide ? 'false' : 'true');
    });
    galleryDots?.querySelectorAll('.buy-modal__dot').forEach((dot, index) => {
      const active = index === currentSlide;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  function goToSlide(index) {
    const slideCount = galleryTrack?.children.length || 0;
    if (!slideCount) return;
    currentSlide = (index + slideCount) % slideCount;
    updateGallery();
  }

  function renderGallery(product) {
    if (!galleryTrack || !galleryDots) return;
    const views = galleryViews(product);
    const title = t(product.titleKey);
    galleryTrack.innerHTML = '';
    galleryDots.innerHTML = '';
    currentSlide = 0;

    views.forEach((view, index) => {
      const slide = document.createElement('div');
      slide.className = 'buy-modal__slide';
      slide.setAttribute('aria-hidden', index === 0 ? 'false' : 'true');

      const image = document.createElement('img');
      image.src = view.src;
      image.alt = `${title} - ${t('product.modal.image')} ${index + 1}/${views.length}`;
      slide.appendChild(image);
      galleryTrack.appendChild(slide);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'buy-modal__dot';
      dot.setAttribute('aria-label', `${t('product.modal.image')} ${index + 1}`);
      dot.addEventListener('click', () => goToSlide(index));
      galleryDots.appendChild(dot);
    });

    updateGallery();
  }

  function showError(msg) {
    if (!errorEl) return;
    errorEl.textContent = msg || '';
    errorEl.hidden = !msg;
  }

  Object.values(shippingFields).forEach((field) => {
    field.addEventListener('input', () => showError(''));
  });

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
    renderGallery(product);
    Object.values(shippingFields).forEach((field) => {
      field.value = '';
    });
    showError('');
    renderOptions(product);

    stepForm.hidden = false;
    stepPay.hidden = true;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    shippingFields.region.focus();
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

    const requiredShippingFields = [
      ['region', 'product.modal.needRegion'],
      ['streetAddress', 'product.modal.needStreetAddress'],
      ['recipient', 'product.modal.needRecipient'],
      ['phone', 'product.modal.needPhone']
    ];

    for (const [fieldName, errorKey] of requiredShippingFields) {
      const field = shippingFields[fieldName];
      if (!field.value.trim()) {
        showError(t(errorKey));
        field.focus();
        return;
      }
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
  galleryPrev?.addEventListener('click', () => goToSlide(currentSlide - 1));
  galleryNext?.addEventListener('click', () => goToSlide(currentSlide + 1));
  stepForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    goToPay();
  });
  doneBtn?.addEventListener('click', closeModal);

  galleryEl?.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0]?.clientX ?? null;
  }, { passive: true });

  galleryEl?.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const distance = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    touchStartX = null;
    if (Math.abs(distance) < 45) return;
    goToSlide(currentSlide + (distance < 0 ? 1 : -1));
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    } else if (e.target.matches('input, textarea, select')) {
      return;
    } else if (modal.classList.contains('is-open') && !stepForm.hidden && e.key === 'ArrowLeft') {
      goToSlide(currentSlide - 1);
    } else if (modal.classList.contains('is-open') && !stepForm.hidden && e.key === 'ArrowRight') {
      goToSlide(currentSlide + 1);
    }
  });

  document.addEventListener('soulmark:langchange', () => {
    if (!modal.classList.contains('is-open') || !currentId) return;
    const product = PRODUCTS[currentId];
    titleEl.textContent = t(product.titleKey);
    renderGallery(product);
    if (product.options?.length) {
      optionsLabel.textContent = t(OPTION_LABEL_KEYS[product.optionType] || 'product.modal.color');
      optionsList.querySelectorAll('.buy-modal__option').forEach((btn, i) => {
        btn.textContent = optionLabel(product.options[i]);
      });
    }
  });
})();
