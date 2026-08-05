(function () {
  'use strict';

  const nav = document.getElementById('nav');
  if (nav) {
    nav.classList.add('nav--ready');
    function onScroll() {
      nav.classList.toggle('nav--scrolled', window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const path = window.location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('.nav__link').forEach(link => {
      const href = link.getAttribute('href');
      const key = link.getAttribute('data-i18n');
      link.classList.remove('nav__link--active');
      if (href === path) {
        link.classList.add('nav__link--active');
      }
    });
  }

  const toggle = document.getElementById('navToggle');
  const mobile = document.getElementById('navMobile');

  if (toggle && mobile) {
    toggle.addEventListener('click', () => {
      const open = toggle.classList.toggle('is-open');
      mobile.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open);
      mobile.setAttribute('aria-hidden', !open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobile.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('is-open');
        mobile.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        mobile.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px 4% 0px' }
      );
      revealEls.forEach(el => revealObserver.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }
  }

  requestAnimationFrame(() => {
    document.querySelectorAll('.page-hero .reveal, .hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('is-visible'), 180 + i * 100);
    });
  });

  const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canTilt) {
    document.querySelectorAll('.feature-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-6px) perspective(600px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-item__question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen);
    });
  });

  const SOULMARK_IDLE = 'images/bondly-idle.png';
  const SOULMARK_WAVE = 'images/bondly-wave.png';

  function injectMascot() {
    if (document.getElementById('mascot')) return;

    const el = document.createElement('div');
    el.className = 'mascot';
    el.id = 'mascot';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('data-i18n-attr', 'aria-label:mascot.aria');
    el.innerHTML = `
      <div class="mascot__bubble" id="mascotBubble" aria-live="polite">
        <span id="mascotBubbleText"></span>
        <div class="mascot__bubble-tail"></div>
      </div>
      <div class="mascot__figure">
        <img src="${SOULMARK_IDLE}" alt="" id="mascotFigure" width="96" height="120">
      </div>
      <div class="mascot__shadow"></div>
    `;
    document.body.appendChild(el);
    initMascot(el);
  }

  function initMascot(mascot) {
    const bubble = document.getElementById('mascotBubble');
    const bubbleText = document.getElementById('mascotBubbleText');
    const figureImg = mascot.querySelector('#mascotFigure') || document.getElementById('mascotFigure');
    const messageKeys = ['mascot.msg1', 'mascot.msg2', 'mascot.msg3', 'mascot.msg4', 'mascot.msg5'];
    let messageIndex = 0;
    let bubbleTimeout;

    function setPose(waving) {
      if (!figureImg) return;
      figureImg.src = waving ? SOULMARK_WAVE : SOULMARK_IDLE;
      mascot.classList.toggle('is-waving', waving);
    }

    function showBubble() {
      if (window.SoulmarkI18n && bubbleText) {
        bubbleText.textContent = window.SoulmarkI18n.t(messageKeys[messageIndex]);
        messageIndex = (messageIndex + 1) % messageKeys.length;
      }
      setPose(true);
      bubble?.classList.add('is-visible');
      clearTimeout(bubbleTimeout);
      bubbleTimeout = setTimeout(() => {
        bubble?.classList.remove('is-visible');
        setPose(false);
      }, 3000);
    }

    mascot.addEventListener('click', showBubble);
    mascot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showBubble();
      }
    });

    document.addEventListener('soulmark:langchange', () => {
      if (bubble?.classList.contains('is-visible') && window.SoulmarkI18n && bubbleText) {
        const prevIndex = (messageIndex - 1 + messageKeys.length) % messageKeys.length;
        bubbleText.textContent = window.SoulmarkI18n.t(messageKeys[prevIndex]);
      }
      mascot.setAttribute('aria-label', window.SoulmarkI18n.t('mascot.aria'));
    });

    if (window.SoulmarkI18n) {
      mascot.setAttribute('aria-label', window.SoulmarkI18n.t('mascot.aria'));
    }
  }

  const existingMascot = document.getElementById('mascot');
  if (existingMascot) {
    initMascot(existingMascot);
  } else {
    injectMascot();
  }

  const teamDrawer = document.getElementById('teamDrawer');
  const teamOpen = document.getElementById('teamDrawerOpen');
  const teamClose = document.getElementById('teamDrawerClose');
  const teamOverlay = document.getElementById('teamDrawerOverlay');

  function openTeamDrawer() {
    if (!teamDrawer) return;
    teamDrawer.classList.add('is-open');
    teamDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    teamClose?.focus();
  }

  function closeTeamDrawer() {
    if (!teamDrawer) return;
    closeMemberBio();
    teamDrawer.classList.remove('is-open');
    teamDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    teamOpen?.focus();
  }

  teamOpen?.addEventListener('click', openTeamDrawer);
  teamClose?.addEventListener('click', closeTeamDrawer);
  teamOverlay?.addEventListener('click', closeTeamDrawer);

  const memberBio = document.getElementById('memberBio');
  const memberBiosTpl = document.getElementById('memberBios');
  const bioPhoto = document.getElementById('memberBioPhoto');
  const bioName = document.getElementById('memberBioName');
  const bioRole = document.getElementById('memberBioRole');
  const bioText = document.getElementById('memberBioText');
  let currentMemberId = null;

  function t(key) {
    return window.SoulmarkI18n ? window.SoulmarkI18n.t(key) : key;
  }

  function getMemberData(id) {
    const node = memberBiosTpl?.content?.querySelector(`[data-id="${id}"]`);
    if (!node) return null;
    return {
      id,
      name: node.dataset.name,
      photo: node.dataset.photo,
      roleKey: node.dataset.roleKey,
      bioKey: node.dataset.bioKey
    };
  }

  function openMemberBio(id) {
    const data = getMemberData(id);
    if (!data || !memberBio) return;

    const switching = memberBio.classList.contains('is-open') && currentMemberId !== id;
    if (switching) {
      memberBio.classList.remove('is-open');
      // Force reflow so the next open restarts the slide animation
      void memberBio.offsetWidth;
    }

    currentMemberId = id;
    bioPhoto.src = data.photo;
    bioPhoto.alt = data.name;
    bioName.textContent = data.name;
    bioRole.textContent = t(data.roleKey);
    bioText.textContent = t(data.bioKey);

    requestAnimationFrame(() => {
      memberBio.classList.add('is-open');
      memberBio.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }

  function closeMemberBio() {
    if (!memberBio?.classList.contains('is-open')) return;
    memberBio.classList.remove('is-open');
    memberBio.setAttribute('aria-hidden', 'true');
    currentMemberId = null;
  }

  document.querySelectorAll('[data-member-open]').forEach((btn) => {
    btn.addEventListener('click', () => openMemberBio(btn.getAttribute('data-member-open')));
  });

  memberBio?.querySelectorAll('[data-bio-close]').forEach((el) => {
    el.addEventListener('click', closeMemberBio);
  });

  // Tap dimmed area left of the bio (outside panel) to close
  memberBio?.addEventListener('click', (e) => {
    if (e.target === memberBio) closeMemberBio();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (memberBio?.classList.contains('is-open')) {
      closeMemberBio();
      return;
    }
    if (teamDrawer?.classList.contains('is-open')) {
      closeTeamDrawer();
    }
  });

  document.addEventListener('soulmark:langchange', () => {
    if (!currentMemberId) return;
    const data = getMemberData(currentMemberId);
    if (!data) return;
    bioRole.textContent = t(data.roleKey);
    bioText.textContent = t(data.bioKey);
  });
})();
