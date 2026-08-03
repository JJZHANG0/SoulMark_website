(function () {
  'use strict';

  const catalog = {
    keychain: { icon: '🔑', nameKey: 'product.keychain.title', metaKey: 'checkout.meta.keychain' },
    tshirt:   { icon: '👕', nameKey: 'product.tshirt.title', metaKey: 'checkout.meta.tshirt' },
    umbrella: { icon: '☂️', nameKey: 'product.umbrella.title', metaKey: 'checkout.meta.umbrella' },
    stickers: { icon: '✨', nameKey: 'product.stickers.title', metaKey: 'checkout.meta.stickers' },
    case:     { icon: '📱', nameKey: 'product.case.title', metaKey: 'checkout.meta.case' },
    tote:     { icon: '👜', nameKey: 'product.tote.title', metaKey: 'checkout.meta.tote' }
  };

  const params = new URLSearchParams(window.location.search);
  const type = params.get('type') || 'product';
  const id = params.get('id') || '';
  const plan = params.get('plan') || '';
  const price = params.get('price') || '0';

  const nameEl = document.getElementById('checkoutName');
  const metaEl = document.getElementById('checkoutMeta');
  const priceEl = document.getElementById('checkoutPrice');
  const iconEl = document.getElementById('checkoutIcon');

  function renderOrder() {
    if (!window.SoulmarkI18n) return;
    const t = window.SoulmarkI18n.t;

    if (type === 'vip') {
      iconEl.textContent = '⭐';
      nameEl.textContent = t('pricing.pro.tier');
      metaEl.textContent = plan === 'yearly' ? t('checkout.vipYearly') : t('checkout.vipMonthly');
    } else if (catalog[id]) {
      const item = catalog[id];
      iconEl.textContent = item.icon;
      nameEl.textContent = t(item.nameKey);
      metaEl.textContent = t(item.metaKey);
    } else {
      nameEl.textContent = t('checkout.unknownItem');
      metaEl.textContent = '';
      iconEl.textContent = '🛒';
    }

    priceEl.textContent = `¥${price}`;
  }

  document.addEventListener('DOMContentLoaded', renderOrder);
  document.addEventListener('soulmark:langchange', renderOrder);

  document.querySelectorAll('.checkout-pay-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.checkout-pay-btn').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });
  });

  document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('checkoutMain').style.display = 'none';
    document.getElementById('checkoutSuccess').classList.add('is-visible');
  });
})();
