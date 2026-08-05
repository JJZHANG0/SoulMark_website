(function () {
  'use strict';

  function t(key, fallback) {
    return window.SoulmarkI18n ? window.SoulmarkI18n.t(key) : (fallback || key);
  }

  function ensureModal() {
    let modal = document.getElementById('vipModal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.className = 'vip-modal';
    modal.id = 'vipModal';
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="vip-modal__overlay" data-vip-close></div>
      <div class="vip-modal__panel" role="dialog" aria-modal="true" aria-labelledby="vipModalTitle">
        <button type="button" class="vip-modal__close" data-vip-close data-i18n-attr="aria-label:vip.modal.close" aria-label="关闭">&times;</button>

        <div id="vipStepAccount" class="vip-modal__step">
          <h2 class="vip-modal__title" id="vipModalTitle" data-i18n="vip.modal.title">开通识刻 Plus</h2>
          <div class="vip-modal__field">
            <label for="vipAccount" data-i18n="vip.modal.account">账号</label>
            <input type="text" id="vipAccount" autocomplete="username" data-i18n-attr="placeholder:vip.modal.accountPlaceholder" placeholder="手机号 / 邮箱">
          </div>
          <div class="vip-modal__field">
            <label for="vipPassword" data-i18n="vip.modal.password">密码</label>
            <input type="password" id="vipPassword" autocomplete="current-password" data-i18n-attr="placeholder:vip.modal.passwordPlaceholder" placeholder="请输入密码">
          </div>
          <p class="vip-modal__error" id="vipError" hidden></p>
          <button type="button" class="btn btn--primary vip-modal__submit" id="vipNext" data-i18n="vip.modal.next">下一步</button>
        </div>

        <div id="vipStepPay" class="vip-modal__step vip-modal__pay" hidden>
          <p class="vip-modal__pay-title" data-i18n="vip.modal.payTitle">扫码支付</p>
          <p class="vip-modal__pay-hint" data-i18n="vip.modal.payHint">请使用微信扫描收款码完成支付</p>
          <img class="vip-modal__qr" src="images/products/payment-qr.png" alt="微信支付收款码" width="280" height="400">
          <button type="button" class="btn btn--primary vip-modal__submit" id="vipPaid" data-i18n="vip.modal.paid">我已付款</button>
        </div>

        <div id="vipStepSuccess" class="vip-modal__step vip-modal__success" hidden>
          <p class="vip-modal__success-icon">✓</p>
          <h2 class="vip-modal__title" data-i18n="vip.modal.successTitle">付款成功</h2>
          <p class="vip-modal__success-text" data-i18n="vip.modal.successText">感谢支持识刻！识刻 Plus 权益已生效。</p>
          <button type="button" class="btn btn--primary vip-modal__submit" id="vipDone" data-i18n="vip.modal.done">完成</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  function applyI18n(root) {
    if (!window.SoulmarkI18n) return;
    root.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const [attr, key] = pair.trim().split(':');
        if (attr && key) el.setAttribute(attr, t(key.trim()));
      });
    });
  }

  function init() {
    const triggers = document.querySelectorAll('[data-vip-open]');
    if (!triggers.length) return;

    const modal = ensureModal();
    const stepAccount = document.getElementById('vipStepAccount');
    const stepPay = document.getElementById('vipStepPay');
    const stepSuccess = document.getElementById('vipStepSuccess');
    const accountInput = document.getElementById('vipAccount');
    const passwordInput = document.getElementById('vipPassword');
    const errorEl = document.getElementById('vipError');

    function showError(msg) {
      errorEl.textContent = msg || '';
      errorEl.hidden = !msg;
    }

    function showStep(step) {
      stepAccount.hidden = step !== 'account';
      stepPay.hidden = step !== 'pay';
      stepSuccess.hidden = step !== 'success';
    }

    function openModal() {
      applyI18n(modal);
      accountInput.value = '';
      passwordInput.value = '';
      showError('');
      showStep('account');
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      accountInput.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    });

    modal.querySelectorAll('[data-vip-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.getElementById('vipNext')?.addEventListener('click', () => {
      const account = accountInput.value.trim();
      const password = passwordInput.value.trim();
      if (!account) {
        showError(t('vip.modal.needAccount'));
        accountInput.focus();
        return;
      }
      if (!password) {
        showError(t('vip.modal.needPassword'));
        passwordInput.focus();
        return;
      }
      showError('');
      showStep('pay');
    });

    document.getElementById('vipPaid')?.addEventListener('click', () => showStep('success'));
    document.getElementById('vipDone')?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
    });

    document.addEventListener('soulmark:langchange', () => {
      if (modal.classList.contains('is-open')) applyI18n(modal);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
