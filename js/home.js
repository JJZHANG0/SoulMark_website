import { mountOrbits } from './orbits.js'
const $ = (s) => document.querySelector(s)
const all = (s) => [...document.querySelectorAll(s)]
const doc = document.documentElement
const text = (pair) => pair[doc.lang.startsWith('zh') ? 1 : 0]
const snippets = [
  [
    '“What feeling stayed with you after the conversation ended?”',
    '“对话结束后，哪种感受还留在你心里？”',
  ],
  ['“What did you need from them in that moment?”', '“那一刻，你希望对方为你做些什么？”'],
  ['“When have you noticed yourself reacting this way before?”', '“上一次有这样的反应，是什么时候？”'],
  ['“What’s the smallest step you’d feel ready to take?”', '“你愿意先迈出的那一小步，是什么？”'],
]
const memories = [
  [
    'Maya called after her first day at work. I want to ask how the rest of her week went.',
    'Maya 上班第一天给我打了电话。下次，我想问问她这一周过得怎么样。',
  ],
  [
    'Alex kept a seat for me at the café, right by the window. I’d forgotten I told him that was my favorite spot.',
    'Alex 在咖啡馆给我留了靠窗的位置。我都忘了自己曾说过，那里是我最喜欢的角落。',
  ],
  [
    'Sam waited until I finished my story before offering advice. I felt heard.',
    'Sam 等我讲完自己的故事，才给了建议。那一刻，我感到自己被认真倾听。',
  ],
]
const reduced = () => doc.dataset.motion === 'off'
function pick(selector, index) {
  all(selector).forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)))
}
function whenClose(selector, fn) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect()
        fn()
      }
    },
    { rootMargin: '550px' },
  )
  observer.observe($(selector))
}
function phoneTour() {
  const phone = $('.phone'),
    stage = $('.device-stage'),
    img = $('.phone img')
  const alt = {
    home: ['Home and daily insight', '首页与今日认知'],
    inner: ['Emotional timeline', '情绪时间线'],
    practice: ['Practice a boundary', '边界练习'],
    report: ['Conversation recap', '对话回顾'],
  }
  let current = 'home'
  all('[data-screen]').forEach(
    (b) =>
      (b.onclick = () => {
        if (current === b.dataset.screen) {
          b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))
          return
        }
        all('[data-screen]').forEach((x) => x.setAttribute('aria-expanded', String(x === b)))
        current = b.dataset.screen
        img.alt = text(alt[current])
        phone.classList.remove('swap')
        img.onload = () => phone.classList.add('swap')
        img.src = 'assets/screens/' + current + '.webp'
      }),
  )
  addEventListener('languagechange', () => (img.alt = text(alt[current])))
  stage.onpointermove = (e) => {
    if (reduced() || e.pointerType === 'touch') return
    const r = stage.getBoundingClientRect()
    phone.style.setProperty('--ry', ((e.clientX - r.x) / r.width - 0.5) * 29 + 'deg')
    phone.style.setProperty('--rx', ((e.clientY - r.y) / r.height - 0.5) * -18 + 'deg')
  }
  stage.onpointerleave = () => {
    phone.style.removeProperty('--rx')
    phone.style.removeProperty('--ry')
  }
}
function soundtrack() {
  let context,
    amp,
    active = false
  const button = $('.sound'),
    dialog = $('.cinema'),
    film = $('video')
  const update = () => {
    if (!context) return
    const playing = active && !document.hidden && !dialog.open
    if (playing) context.resume().catch(() => {})
    amp.gain.setTargetAtTime(playing ? 0.045 : 0, context.currentTime, 0.35)
    button.ariaPressed = String(active)
    $('.sound-label').textContent = text(active ? ['Sound on', '声音开'] : ['Sound off', '声音关'])
  }
  button.onclick = () => {
    if (!context) {
      const Audio = window.AudioContext || window.webkitAudioContext
      if (!Audio) {
        button.hidden = true
        return
      }
      context = new Audio()
      amp = context.createGain()
      amp.gain.value = 0
      amp.connect(context.destination)
      for (const [i, hz] of [130.81, 196, 261.63, 329.63, 392.2, 493.88].entries()) {
        const note = context.createOscillator(),
          gain = context.createGain(),
          breathe = context.createOscillator(),
          level = context.createGain()
        note.frequency.value = hz
        gain.gain.value = 0.24
        breathe.frequency.value = 0.024 + i * 0.0091
        level.gain.value = 0.2
        breathe.connect(level).connect(gain.gain)
        note.connect(gain).connect(amp)
        note.start()
        breathe.start()
      }
    }
    active = !active
    update()
    if (!active)
      setTimeout(() => {
        if (!active) context.suspend().catch(() => {})
      }, 1700)
  }
  document.addEventListener('visibilitychange', update)
  $('[data-film]').onclick = () => {
    dialog.showModal()
    update()
    if (!film.getAttribute('src')) film.src = film.dataset.src
    film.currentTime = 0
    film.play().catch(() => {})
  }
  $('.cinema .close').onclick = () => dialog.close()
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close()
  })
  dialog.onclose = () => {
    film.pause()
    update()
  }
}
export function start() {
  const mode = $('#mode-text'),
    memory = $('.memory')
  let companion,
    network,
    focus = 0,
    person = 0
  const selectPerson = (index) => {
    person = index
    pick('[data-person]', person)
    memory.textContent = text(memories[person])
  }
  const selectMode = (index) => {
    focus = index
    pick('[data-mode]', focus)
    mode.textContent = text(snippets[focus])
  }
  all('[data-person]').forEach(
    (b, i) =>
      (b.onclick = () => {
        selectPerson(i)
        network?.select(i)
      }),
  )
  all('[data-mode]').forEach(
    (b, i) =>
      (b.onclick = () => {
        selectMode(i)
        companion?.select(i)
      }),
  )
  addEventListener('languagechange', () => {
    selectMode(focus)
    selectPerson(person)
  })
  whenClose('#companion-model', async () => {
    const { mountCompanion } = await import('./companion.js')
    companion = mountCompanion($('#companion-model'))
    companion.select(focus)
  })
  whenClose('#network', async () => {
    const { mountNetwork } = await import('./network.js?v=1222b')
    network = mountNetwork($('#network'), selectPerson)
    network.select(person)
  })
  phoneTour()
  soundtrack()
  mountOrbits($('#orbit'))
}
