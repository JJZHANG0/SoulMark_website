(function () {
  'use strict';

  const scene = document.getElementById('experienceScene');
  const character = document.getElementById('experienceCharacter');
  const imgSad = document.getElementById('experienceSad');
  const imgCalm = document.getElementById('experienceCalm');
  const spikesLayer = document.getElementById('experienceSpikes');

  if (!scene || !character || !imgSad || !imgCalm) return;

  let resolved = false;

  function scatterSpikes() {
    scene.classList.add('is-scattering');
    spikesLayer?.querySelectorAll('.experience-spike').forEach((spike, i) => {
      spike.style.setProperty('--delay', `${i * 45}ms`);
      spike.style.setProperty('--spin', `${(i % 2 === 0 ? 1 : -1) * (30 + i * 8)}deg`);
      spike.style.setProperty('--dur', `${0.7 + (i % 3) * 0.12}s`);
    });
  }

  function resolve() {
    if (resolved) return;
    resolved = true;
    character.classList.add('is-jumping', 'is-done');
    character.setAttribute('aria-disabled', 'true');

    setTimeout(() => {
      imgSad.classList.add('is-hidden');
      imgCalm.classList.remove('is-hidden');
    }, 320);

    scatterSpikes();

    setTimeout(() => {
      scene.classList.add('is-resolved');
      character.classList.remove('is-jumping');
    }, 720);
  }

  character.addEventListener('click', resolve);
  character.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      resolve();
    }
  });
})();
