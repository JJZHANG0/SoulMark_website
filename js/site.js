const $ = (selector, root = document) => root.querySelector(selector)
const all = (selector, root = document) => Array.from(root.querySelectorAll(selector))
const doc = document.documentElement
const page = doc.dataset.page
const chinese = () => doc.lang.startsWith('zh')
const tr = (english, zh) => (chinese() ? zh : english)
const store = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {}
}
const title = document.title
const mast = $('.mast'),
  menu = $('.menu'),
  nav = $('#nav'),
  chooser = $('.chooser'),
  languages = $('#language')
const motionMedia = matchMedia('(prefers-reduced-motion: reduce)')
const stopped = () => doc.dataset.motion === 'off'
function setLanguage(show) {
  languages.hidden = !show
  chooser.setAttribute('aria-expanded', String(show))
}
function openMenu(show) {
  mast.classList.toggle('open', show)
  menu.setAttribute('aria-expanded', String(show))
}
menu.onclick = () => openMenu(!mast.classList.contains('open'))
chooser.onclick = () => setLanguage(languages.hidden)
all('[data-lang]').forEach(
  (button) =>
    (button.onclick = () => {
      doc.lang = button.dataset.lang
      store('soulmark-lang', chinese() ? 'zh' : 'en')
      const url = new URL(location.href)
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang')
        history.replaceState(null, '', url)
      }
      setLanguage(false)
      chooser.focus()
      window.dispatchEvent(new Event('languagechange'))
    }),
)
document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-choice')) setLanguage(false)
  if (!e.target.closest('.menu')) openMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!languages.hidden) {
      setLanguage(false)
      chooser.focus()
    }
    if (mast.classList.contains('open')) {
      openMenu(false)
      menu.focus()
    }
  }
})
function updateHeader() {
  mast.classList.toggle('scrolled', scrollY > 35)
  const active = page === 'index' && scrollY + 120 >= $('#inside').offsetTop ? 'features' : page
  if (nav.dataset.section === active) return
  nav.dataset.section = active
  all('a', nav).forEach((a) =>
    a.dataset.current === active
      ? a.setAttribute('aria-current', 'page')
      : a.removeAttribute('aria-current'),
  )
}
addEventListener('scroll', updateHeader, { passive: true })
addEventListener('resize', () => {
  if (innerWidth > 900) openMenu(false)
  updateHeader()
})
updateHeader()
function sync() {
  document.title = chinese() ? $('title').dataset.zh : title
  all('[data-lang]').forEach((button) =>
    button.setAttribute('aria-pressed', String(button.dataset.lang === doc.lang)),
  )
  const motionText = stopped() ? tr('Play motion', '播放动画') : tr('Pause motion', '暂停动画')
  $('.motion-text').textContent = motionText
  if ($('.motion')) {
    $('.motion').setAttribute('aria-label', motionText)
    $('.motion use').setAttribute('href', stopped() ? '#play' : '#pause')
  }
  if ($('.sound-label'))
    $('.sound-label').textContent =
      $('.sound').ariaPressed === 'true' ? tr('Sound on', '声音开') : tr('Sound off', '声音关')
}
all('[data-motion-toggle]').forEach(
  (btn) =>
    (btn.onclick = () => {
      doc.dataset.motion = stopped() ? 'on' : 'off'
      store('inverter-motion', doc.dataset.motion)
      sync()
    }),
)
motionMedia.addEventListener('change', (e) => {
  doc.dataset.motion = e.matches ? 'off' : 'on'
  sync()
})
addEventListener('languagechange', sync)
sync()
if (page === 'index') import('./home.js?v=1222b').then((m) => m.start())
if (page === 'experience') {
  import('./first-look.js?v=1222b').then((m) => m.mountQuiz($('.quiz')))
  import('./orbits.js').then((m) => m.mountOrbits($('#knot'), true))
}
if (page === 'product' || page === 'checkout') import('./shop.js')
