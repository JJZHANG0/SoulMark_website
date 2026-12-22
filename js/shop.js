const colors = [
  ['green', 'Green apple', '青苹果绿'],
  ['black', 'Black', '黑色'],
  ['cream', 'Cream', '米白色'],
]

const options = {
  color: { title: ['Color', '颜色'], items: colors },
  style: {
    title: ['Pattern', '图案'],
    items: [
      ['coffee', 'Coffee bean', '咖啡豆'],
      ['texture', 'Texture', '纹理'],
    ],
  },
  model: {
    title: ['Model', '机型'],
    items: [15, 16, 17].flatMap((number) =>
      ['', ' Plus', ' Pro', ' Pro Max'].map((suffix) => {
        const label = 'iPhone ' + number + suffix
        return [number + suffix.toLowerCase().replaceAll(' ', '-'), label, label]
      }),
    ),
  },
}

const catalog = [
  {
    id: 'notebook',
    price: 45,
    webp: true,
    name: ['Pocket notebook', '随身笔记本'],
    description: [
      'A green ribbon marks your place in a black notebook with a matching elastic band.',
      '黑色封面配浅绿色束带，细窄的书签带留住上次写到的那一页。',
    ],
  },
  {
    id: 'mug',
    price: 59,
    webp: true,
    name: ['Ceramic mug', '陶瓷马克杯'],
    description: [
      'A white ceramic cup with the original Soulmark emblem drawn in a single fine line.',
      '白瓷杯上，细细的黑线勾勒出早期 Soulmark 的标志。',
    ],
  },
  {
    id: 'cap',
    price: 79,
    webp: true,
    name: ['Embroidered cap', '刺绣棒球帽'],
    description: [
      'Pale embroidery traces the Soulmark emblem across the front of a black cap.',
      '黑色帽面上，浅色绣线描出 Soulmark 图案。',
    ],
  },
  {
    id: 'tote',
    price: 69,
    option: 'style',
    name: ['Canvas tote', '帆布托特包'],
    description: [
      'Natural canvas with long handles. The two prints pair the original emblem with coffee beans or a woven motif.',
      '原色帆布搭配长提带，咖啡豆和编织纹理两款图案围绕早期标志展开。',
    ],
  },
  {
    id: 'tshirt',
    price: 89,
    option: 'color',
    name: ['Cotton tee', '纯棉 T 恤'],
    description: [
      'A small chest print on a crew-neck cotton T-shirt. Shown in green apple.',
      '纯棉圆领短袖，胸前印有小号标志。照片为青苹果绿款。',
    ],
  },
  {
    id: 'umbrella',
    price: 79,
    option: 'color',
    defaultOption: 'black',
    name: ['Folding umbrella', '折叠晴雨伞'],
    description: [
      'A compact folding umbrella with a matching sleeve and a tonal emblem. Shown in black.',
      '折叠伞搭配同色伞套，伞面印有低调的同色标志。照片为黑色款。',
    ],
  },
  {
    id: 'case',
    price: 49,
    option: 'model',
    name: ['Lemon phone case', '柠檬手机壳'],
    description: [
      'A clear phone case with bright yellow lemons framing the original black emblem.',
      '透明手机壳上，几颗黄柠檬围绕着黑色的 Soulmark 标志。',
    ],
  },
  {
    id: 'keychain',
    price: 39,
    name: ['Metal keychain', '金属钥匙扣'],
    description: [
      'A round black charm with a silver rim and a slim Soulmark tag.',
      '圆形黑色挂件镶着银色边框，旁边挂着细长的 Soulmark 铭牌。',
    ],
  },
  {
    id: 'stickers',
    price: 25,
    name: ['Stick figure stickers', '火柴人贴纸套装'],
    description: [
      'A sheet of black and white characters, gestures and symbols from the original collection.',
      '一张黑白贴纸，收录了早期系列里的火柴人、手势与小符号。',
    ],
  },
  {
    id: 'plush',
    price: 99,
    webp: true,
    name: ['Little Soulmark plush', '小识刻毛绒公仔'],
    description: [
      'The original Soulmark character in a black hoodie, with a soft white head and a dark visor.',
      '小识刻穿着黑色连帽衫，柔软的白色脑袋上戴着黑色眼罩。',
    ],
  },
]

function local([en, zh]) {
  return document.documentElement.lang.startsWith('zh') ? zh : en
}

function photo(item, alternate = false) {
  const extension = item.webp ? 'webp' : alternate ? 'jpg' : 'png'
  return 'images/products/' + item.id + (alternate ? '-alt.' : '.') + extension
}

function money(value) {
  return '¥' + value.toLocaleString('en-US')
}

function showCatalog(root) {
  const grid = root.querySelector('[data-grid]')
  const labels = catalog.map((item, index) => {
    const link = document.createElement('a')
    link.className = 'shop-item'
    link.href = 'product.html?id=' + item.id
    const image = new Image()
    image.src = photo(item)
    image.alt = ''
    image.loading = index < 3 ? 'eager' : 'lazy'
    const frame = document.createElement('div')
    frame.className = 'shop-photo'
    frame.append(image)
    const name = document.createElement('span')
    const cost = document.createElement('span')
    cost.textContent = money(item.price)
    link.append(frame, name, cost)
    grid.append(link)
    return name
  })
  return () =>
    labels.forEach((label, i) => {
      label.textContent = local(catalog[i].name)
    })
}

function readSelection(item, params) {
  const values = options[item.option]?.items
  const optionId = params.get('option') || params.get(item.option) || item.defaultOption
  const quantity = Number(params.get('qty') || params.get('quantity'))
  return {
    option: values?.find(([id]) => id === optionId) || values?.[0],
    quantity: Number.isInteger(quantity) ? Math.min(99, Math.max(1, quantity)) : 1,
    view: params.get('view') === '2' ? 2 : 1,
  }
}

function itemQuery(item, selection) {
  const params = new URLSearchParams({ type: 'product', id: item.id, qty: selection.quantity })
  if (selection.option) params.set('option', selection.option[0])
  if (selection.view === 2) params.set('view', '2')
  return '?' + params.toString()
}

function showDetail(root, item, selection) {
  const get = (selector) => root.querySelector(selector)
  get('[data-collection]').hidden = true
  get('[data-detail]').hidden = false

  const gallery = get('[data-gallery]')
  const images = [new Image(), new Image()]
  images.forEach((image, i) => {
    image.src = photo(item, i === 1)
  })
  get('[data-photos]').append(...images)
  const minus = get('[data-minus]')
  const plus = get('[data-plus]')
  const picker = get('[data-select]')
  const variants = options[item.option]

  function update() {
    images.forEach((image, index) => {
      const hidden = index !== selection.view - 1
      image.classList.toggle('shop-away', hidden)
      image.setAttribute('aria-hidden', String(hidden))
    })
    get('[data-position]').textContent = selection.view + ' / 2'
    minus.disabled = selection.quantity === 1
    plus.disabled = selection.quantity === 99
    get('[data-quantity]').textContent = selection.quantity
    get('[data-total]').textContent = money(item.price * selection.quantity)
    get('[data-checkout]').href = 'checkout.html' + itemQuery(item, selection)
  }

  function flip() {
    selection.view = selection.view === 1 ? 2 : 1
    update()
  }

  get('[data-prev]').onclick = flip
  get('[data-next]').onclick = flip
  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault()
      flip()
    }
  })
  let touch
  gallery.addEventListener(
    'touchstart',
    (event) => {
      touch = event.touches.length === 1 ? event.touches[0] : null
    },
    { passive: true },
  )
  gallery.addEventListener(
    'touchend',
    (event) => {
      if (!touch) return
      const end = event.changedTouches[0]
      const dx = Math.abs(end.clientX - touch.clientX)
      if (dx > 45 && dx > Math.abs(end.clientY - touch.clientY)) flip()
      touch = null
    },
    { passive: true },
  )

  if (variants) {
    get('[data-options]').hidden = false
    variants.items.forEach(([id]) => picker.add(new Option('', id)))
    picker.value = selection.option[0]
    picker.onchange = () => {
      selection.option = variants.items[picker.selectedIndex]
      update()
    }
  }
  minus.onclick = () => {
    selection.quantity--
    update()
  }
  plus.onclick = () => {
    selection.quantity++
    update()
  }
  update()
  return () => {
    get('[data-name]').textContent = local(item.name)
    get('[data-description]').textContent = local(item.description)
    get('[data-price]').textContent = money(item.price)
    images.forEach((image, i) => {
      image.alt = local(item.name) + ' · ' + (i + 1) + '/2'
    })
    minus.setAttribute('aria-label', local(['Decrease quantity', '减少数量']))
    plus.setAttribute('aria-label', local(['Increase quantity', '增加数量']))
    if (variants) {
      get('[data-label]').textContent = local(variants.title)
      variants.items.forEach((entry, i) => {
        picker.options[i].textContent = local(entry.slice(1))
      })
    }
  }
}

function showCheckout(root, item, params) {
  const get = (selector) => root.querySelector(selector)
  const plan = params.get('plan')
  const membership = params.get('type') === 'vip' || (!item && ['monthly', 'yearly'].includes(plan))
  if (!item && !membership) {
    get('[data-empty]').hidden = false
    return
  }
  get('[data-review]').hidden = false
  if (membership) {
    let yearly = plan === 'yearly' || plan === 'annual'
    const buttons = root.querySelectorAll('[data-plan]')
    get('[data-plans]').hidden = false
    get('[data-units]').hidden = true
    get('[data-edit]').hidden = true
    get('[data-done]').href = 'pricing.html'
    get('[data-name]').textContent = 'Soulmark Plus'
    const update = () => {
      buttons.forEach((button) =>
        button.setAttribute('aria-pressed', String((button.dataset.plan === 'yearly') === yearly)),
      )
      get('[data-description]').textContent = yearly
        ? local(['One year', '一年'])
        : local(['One month', '一个月'])
      get('[data-total]').textContent = money(yearly ? 149 : 19)
    }
    buttons.forEach((button) => {
      button.onclick = () => {
        yearly = button.dataset.plan === 'yearly'
        update()
      }
    })
    return update
  }
  const selection = readSelection(item, params)
  const thumb = get('[data-thumb]')
  thumb.src = photo(item, selection.view === 2)
  thumb.hidden = false
  get('[data-edit]').href = 'product.html' + itemQuery(item, selection)
  get('[data-price]').textContent = money(item.price) + ' × ' + selection.quantity
  get('[data-total]').textContent = money(item.price * selection.quantity)
  return () => {
    get('[data-name]').textContent = local(item.name)
    get('[data-description]').textContent = selection.option
      ? local(selection.option.slice(1))
      : local(['Soulmark collection', 'Soulmark 周边收藏'])
  }
}

const shop = document.querySelector('section.shop[data-shop]')
if (shop) {
  const params = new URLSearchParams(location.search)
  const id = params.get('id') || params.get('product')
  const item = catalog.find((entry) => entry.id === id)
  let translate
  if (shop.dataset.shop === 'checkout') translate = showCheckout(shop, item, params)
  else if (item) translate = showDetail(shop, item, readSelection(item, params))
  else translate = showCatalog(shop)
  if (translate) {
    translate()
    window.addEventListener('languagechange', translate)
  }
}
