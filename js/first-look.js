const copy = {
  en: {
    loading: 'Loading the questions…',
    error: 'The questions couldn’t load.',
    retry: 'Try again',
    question: 'Question',
    next: 'Continue',
    finish: 'Read my letter',
    back: 'Back',
    local: 'Your answers stay in this tab and clear on refresh.',
    title: 'A letter to you',
    restart: 'Start over',
    download: 'Download letter',
    source:
      'Your browser put this letter together from prewritten reflections linked to your answers. No AI was used.',
    review: 'Review all 10 answers',
    edit: 'Edit',
    save: 'Update letter',
    cancel: 'Cancel',
    fallback: 'Your browser couldn’t save the image. You can copy the letter above.',
    closing: {
      permission: 'What could you give yourself permission to do, just for today?',
      clarity: 'If you gave this feeling a name, what word would you choose?',
      courage: 'Who would you like to hear that sentence, in your own voice?',
      gentleness: 'What would you say to a friend who felt the same way?',
    },
  },
  zh: {
    loading: '正在加载问题…',
    error: '暂时无法加载问题。',
    retry: '重新加载',
    question: '初见',
    next: '继续',
    finish: '读我的短笺',
    back: '上一题',
    local: '答案仅保留在当前页面，刷新后即清空。',
    title: '给此刻的你',
    restart: '重新回答',
    download: '下载短笺',
    source: '这封短笺由浏览器在本地根据你的选择组合预写文句，未使用 AI 生成。',
    review: '回看全部 10 个回答',
    edit: '修改',
    save: '更新短笺',
    cancel: '取消',
    fallback: '浏览器暂时无法保存图片，请复制上方短笺。',
    closing: {
      permission: '只在今天，你愿意允许自己做一件什么事？',
      clarity: '如果要给此刻的感受起个名字，你会选哪个词？',
      courage: '你想把那句话，亲口说给谁听？',
      gentleness: '如果一位朋友也有同样的感受，你会怎样对他说？',
    },
  },
}

const language = () => (document.documentElement.lang.startsWith('zh') ? 'zh' : 'en')
const number = (n) => String(n).padStart(2, '0')
function element(tag, part, text) {
  const el = document.createElement(tag)
  if (part) el.className = 'quiz__' + part
  if (text !== undefined) el.textContent = text
  return el
}
function button(text, part, action) {
  const el = element('button', part, text)
  el.type = 'button'
  el.addEventListener('click', action)
  return el
}

// Use the selected sentences themselves, with a closing prompt tied to the last choice.
function makeLetter(questions, answers, lang) {
  const selected = Object.fromEntries(questions.map((q, i) => [q.id, q.options[answers[i]]]))
  const stop = lang === 'zh' ? '。' : '.'
  const space = lang === 'zh' ? '' : ' '
  const echo = (key) => selected[key].echo[lang] + stop
  const quote = selected.seen.text[lang]
  const opening =
    lang === 'zh'
      ? '今天，你最想让人听见的一句话是' + quote
      : 'Today, the words you most want someone to hear are ' + quote
  return {
    heading: echo('invitation'),
    paragraphs: [
      opening,
      echo('arrival') + space + echo('closeness'),
      echo('needs') + space + echo('choice'),
      echo('distance') + space + echo('repair'),
      echo('alone') + space + echo('unseen'),
    ],
    question: copy[lang].closing[selected.invitation.id],
  }
}

// Typeset the same words on an offline keepsake. Only this function touches the download API.
async function downloadLetter(letter, lang, container) {
  await document.fonts.ready
  const canvas = document.createElement('canvas')
  canvas.width = 1440
  const ctx = canvas.getContext('2d')
  const serif = getComputedStyle(container).getPropertyValue('--serif').trim() || 'Georgia, serif'
  const body = getComputedStyle(container).fontFamily
  const titleFont = lang === 'zh' ? '84px "Songti SC", "Noto Serif SC", serif' : '110px ' + serif
  const pad = 116,
    width = canvas.width - pad * 2
  const lines = []
  let y = 283
  function typeset(text, font, lineHeight, color) {
    ctx.font = font
    let line = ''
    const tokens = lang === 'zh' ? text.match(/.[，。！？、；”]*/gu) : text.match(/\S+\s*/gu)
    for (const word of tokens) {
      if (line && ctx.measureText(line + word).width > width) {
        lines.push({ line: line.trim(), font, y, color })
        y += lineHeight
        line = ''
      }
      line += word
    }
    lines.push({ line: line.trim(), font, y, color })
    y += lineHeight + 40
  }
  typeset(letter.heading, titleFont, 118, '#fcfaf6')
  y += 12
  for (const paragraph of letter.paragraphs) typeset(paragraph, '43px ' + body, 69, '#dadbe0')
  y += 20
  typeset(letter.question, lang === 'zh' ? '50px "Songti SC", serif' : '64px ' + serif, 78, '#faf9f6')
  canvas.height = Math.max(1600, y + 172)
  ctx.fillStyle = '#090a0d'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.textBaseline = 'top'
  ctx.fillStyle = '#f9f9f7'
  ctx.font = '600 33px ' + body
  ctx.fillText('I N V E R T E R', pad, 102)
  ctx.fillStyle = '#b9bbc2'
  ctx.textAlign = 'right'
  ctx.font = '30px ' + body
  ctx.fillText(copy[lang].title, canvas.width - pad, 104)
  ctx.textAlign = 'left'
  ctx.fillStyle = '#494a4d'
  ctx.fillRect(pad, 200, width, 2)
  for (const row of lines) {
    ctx.font = row.font
    ctx.fillStyle = row.color
    ctx.fillText(row.line, pad, row.y)
  }
  ctx.fillStyle = '#acafb8'
  ctx.font = '28px ' + body
  ctx.fillText('soulmark.cn', pad, canvas.height - 126)
  ctx.strokeStyle = '#b5c8dd'
  ctx.lineWidth = 1.45
  for (let i = 0; i < 7; i++) {
    ctx.beginPath()
    ctx.ellipse(canvas.width - pad - 52, canvas.height - 114, 56, 26, i * 0.39, 0, 2 * Math.PI)
    ctx.stroke()
  }
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('PNG unavailable')
  const link = document.createElement('a')
  link.download = 'INVERTER-' + (lang === 'zh' ? '初见短笺' : 'First-Look') + '.png'
  link.href = URL.createObjectURL(blob)
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}

export function mountQuiz(container) {
  const requests = new AbortController()
  const answers = []
  let questions = []
  let index = 0,
    editing = false,
    draft,
    expanded = false,
    state = 'loading'
  const titleId = (container.id || 'inverter-quiz') + '-question'

  function progress(lang) {
    const row = element('div', 'progress')
    const name = copy[lang].question + ' ' + number(index + 1) + ' / ' + questions.length
    row.append(element('span', 'count', name))
    const track = element('span', 'track')
    track.setAttribute('aria-hidden', 'true')
    questions.forEach((_, i) => track.append(element('i', i <= index ? 'filled' : 'step')))
    row.append(track)
    return row
  }

  function questionView(lang) {
    const q = questions[index],
      labels = copy[lang]
    const form = element('form', 'form')
    form.autocomplete = 'off'
    const title = element('h2', 'heading', q.question[lang])
    title.id = titleId
    title.tabIndex = -1
    const options = element('div', 'options')
    options.setAttribute('role', 'radiogroup')
    options.setAttribute('aria-labelledby', titleId)
    const actions = element('div', 'actions')
    if (editing) {
      actions.append(
        button(labels.cancel, 'secondary', () => {
          editing = false
          index = questions.length
          render(true)
        }),
      )
    } else if (index > 0) {
      actions.append(
        button(labels.back, 'secondary', () => {
          index--
          render(true)
        }),
      )
    }
    const action = editing ? labels.save : index === questions.length - 1 ? labels.finish : labels.next
    const next = element('button', 'primary', action)
    next.type = 'submit'
    next.disabled = draft === undefined
    actions.append(next)
    q.options.forEach((option, i) => {
      const row = element('label', 'choice')
      const input = element('input', 'radio')
      input.type = 'radio'
      input.name = 'answer'
      input.value = option.id
      input.checked = draft === i
      input.required = true
      input.addEventListener('change', () => {
        draft = i
        if (!editing) answers[index] = i
        next.disabled = false
      })
      row.append(input, element('span', 'text', option.text[lang]))
      options.append(row)
    })
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      if (draft === undefined) return
      answers[index] = draft
      index = editing ? questions.length : index + 1
      editing = false
      render(true)
    })
    form.append(progress(lang), title, options, actions)
    const privacy = element('p', 'note', labels.local)
    if (index === 0 && !editing) actions.prepend(privacy)
    else form.append(privacy)
    return form
  }

  function letterView(lang) {
    const labels = copy[lang],
      letter = makeLetter(questions, answers, lang)
    const article = element('article', 'letter')
    const title = element('h2', 'heading', letter.heading)
    title.tabIndex = -1
    article.append(element('p', 'count', labels.title), title)
    for (const paragraph of letter.paragraphs) article.append(element('p', 'body', paragraph))
    article.append(element('p', 'prompt', letter.question), element('p', 'note', labels.source))
    const actions = element('div', 'actions')
    const reset = button(labels.restart, 'secondary', () => {
      answers.length = 0
      index = 0
      draft = undefined
      expanded = false
      render(true)
    })
    const download = button(labels.download, 'primary', async () => {
      download.disabled = true
      try {
        await downloadLetter(letter, lang, container)
      } catch {
        const error = element('p', 'note', labels.fallback)
        error.setAttribute('role', 'alert')
        if (!actions.nextElementSibling?.matches('[role="alert"]')) actions.after(error)
      } finally {
        download.disabled = false
      }
    })
    actions.append(reset, download)
    const review = element('details', 'review')
    review.open = expanded
    review.append(element('summary', 'summary', labels.review))
    review.addEventListener('toggle', () => {
      if (review.isConnected) expanded = review.open
    })
    const list = element('ol', 'list')
    questions.forEach((q, i) => {
      const option = q.options[answers[i]]
      const item = element('li', 'entry')
      const edit = button(labels.edit, 'edit', () => {
        index = i
        draft = answers[i]
        editing = true
        render(true)
      })
      edit.setAttribute('aria-label', labels.edit + ' ' + number(i + 1))
      item.append(
        edit,
        element('p', 'original', number(i + 1) + '  ' + q.question[lang]),
        element('p', 'answer', option.text[lang]),
        element('p', 'echo', option.echo[lang] + (lang === 'zh' ? '。' : '.')),
      )
      list.append(item)
    })
    review.append(list)
    article.append(actions, review)
    return article
  }

  function render(focus = false) {
    const lang = language()
    if (state !== 'ready') {
      const status = element('div', 'status', copy[lang][state])
      status.setAttribute('role', 'status')
      if (state === 'error') status.append(button(copy[lang].retry, 'primary', load))
      container.replaceChildren(status)
      return
    }
    if (!editing) draft = answers[index]
    const view = index === questions.length ? letterView(lang) : questionView(lang)
    container.replaceChildren(view)
    if (focus) {
      const title = view.querySelector('h2')
      title.focus({ preventScroll: true })
      const top = view.getBoundingClientRect().top
      if (top < 70 || top > window.innerHeight * 0.6)
        view.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
  }

  async function load() {
    state = 'loading'
    render()
    try {
      const response = await fetch('assets/questions.json', { signal: requests.signal })
      if (!response.ok) throw new Error('Questions unavailable')
      const data = await response.json()
      if (
        data.length !== 10 ||
        !data.every(
          (q) =>
            q.question?.en &&
            q.question.zh &&
            q.options?.length &&
            q.options.every((o) => o.text?.en && o.text.zh && o.echo?.en && o.echo.zh),
        )
      ) {
        throw new Error('Incomplete questions')
      }
      questions = data
      state = 'ready'
    } catch {
      if (requests.signal.aborted) return
      state = 'error'
    }
    if (!requests.signal.aborted) render()
  }
  window.addEventListener('languagechange', () => render(), { signal: requests.signal })
  load()
  return {
    destroy() {
      requests.abort()
      answers.length = 0
      draft = undefined
      container.replaceChildren()
    },
  }
}
