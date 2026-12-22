const TAU = Math.PI * 2
const people = [
  { name: 'Maya', angle: -2.46, color: '#ffc0d4' },
  { name: 'Alex', angle: -0.19, color: '#a4ddff' },
  { name: 'Sam', angle: 1.85, color: '#d4caff' },
]

const clamp = (n, low, high) => Math.max(low, Math.min(n, high))

// Each orbit is a tilted circle in the same 3D coordinate system as the contacts.
function orbit(radius, tilt, turn, height = 0) {
  const u = Math.cos(tilt),
    v = Math.sin(tilt)
  const a = Math.cos(turn),
    b = Math.sin(turn)
  return (angle) => {
    const x = radius * Math.cos(angle)
    const y = radius * Math.sin(angle)
    const vertical = y * u - height * v
    return [x * a - vertical * b, x * b + vertical * a, y * v + height * u]
  }
}

const tracks = [
  orbit(1, 0, 0),
  orbit(1, 1.03, 0.22),
  orbit(1, 1.38, 1.09),
  orbit(1, -1.22, 0.98),
  orbit(1, -1.19, -0.48),
  orbit(1, 1.48, -0.37),
  orbit(1, 0.65, -0.59),
  orbit(1, -0.77, 0.62),
  orbit(1.19, -1.02, -0.12),
  orbit(1.11, 0.85, 1.51),
].map((point, i) => ({
  points: Array.from({ length: 113 }, (_, j) => point((j * TAU) / 112)),
  satellite: point(1.6 + i * 2.4),
}))

// Fibonacci sampling keeps the star field stable across redraws and resizes.
const stars = Array.from({ length: 176 }, (_, i) => {
  const z = (i + 0.5) / 88 - 1
  const angle = i * 2.399963
  const r = Math.sqrt(1 - z * z) * (0.88 + 0.12 * Math.sin(i * 31.2))
  return [r * Math.cos(angle), r * Math.sin(angle), z]
})

export function mountNetwork(container, onPick) {
  const stage = document.createElement('div')
  stage.style.cssText =
    'position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;touch-action:pan-y pinch-zoom;user-select:none;cursor:grab'
  const canvas = document.createElement('canvas')
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
  canvas.setAttribute('aria-hidden', 'true')
  const ctx = canvas.getContext('2d')
  stage.append(canvas)
  const buttons = people.map(({ name, color }, index) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = name
    button.style.cssText = `
      all:unset;position:absolute;top:0;left:0;box-sizing:border-box;
      display:flex;align-items:end;justify-content:center;
      width:70px;height:68px;line-height:20px;cursor:pointer;
      color:#eef4ff;font:500 15px/20px -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;
      letter-spacing:0.01em;text-shadow:0 0 4px #090b10,0 1px 8px #090b10,0 1px 12px #090b10;
      border-radius:16px;outline-offset:2px;touch-action:pan-y pinch-zoom;`
    button.addEventListener('click', (event) => {
      if (dragged && event.detail) return
      select(index)
      onPick?.(index)
    })
    button.addEventListener('focus', () => {
      keyFocus = button.matches(':focus-visible')
      if (keyFocus) button.style.outline = '1px solid ' + color
      refresh()
    })
    button.addEventListener('blur', () => {
      keyFocus = false
      button.style.outline = ''
      refresh()
    })
    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch' && !drag) {
        hover = index
        refresh()
      }
    })
    button.addEventListener('pointerleave', () => {
      hover = -1
      refresh()
    })
    stage.append(button)
    return button
  })
  container.append(stage)

  const systemMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const root = document.documentElement
  let width = 0,
    height = 0,
    radius = 0,
    ratio = 1
  let yaw = 0,
    pitch = 0.63,
    elapsed = 0
  let active = 0,
    hover = -1,
    drag = null,
    dragged = false
  let visible = false,
    destroyed = false,
    frame = 0,
    previous = 0
  let reduced = false,
    keyFocus = false
  const emphasis = [1, 0, 0]

  function circle(x, y, r, fill, stroke, weight = 1) {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, TAU)
    if (fill) {
      ctx.fillStyle = fill
      ctx.fill()
    }
    if (stroke) {
      ctx.lineWidth = weight
      ctx.strokeStyle = stroke
      ctx.stroke()
    }
  }

  function glow(x, y, r, color) {
    const wash = ctx.createRadialGradient(x, y, 0, x, y, r)
    wash.addColorStop(0, color)
    wash.addColorStop(1, color.slice(0, 7) + '00')
    circle(x, y, r, wash)
  }

  function pearl(x, y, size, color, strength) {
    const glass = ctx.createRadialGradient(x - size * 0.32, y - size * 0.42, 0, x, y, size)
    glass.addColorStop(0, '#ffffff')
    glass.addColorStop(0.21, color)
    glass.addColorStop(0.7, color + '52')
    glass.addColorStop(0.94, color + 'a8')
    glass.addColorStop(1, '#ffffff')
    const intensity = Math.round(53 + strength * 49).toString(16)
    glow(x, y, size * (2.7 + strength), color + intensity)
    circle(x, y, size, glass, color + 'cb', 0.7)
    circle(x - size * 0.32, y - size * 0.42, size * 0.15, '#ffffff')
  }

  function paint() {
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    ctx.clearRect(0, 0, width, height)
    ctx.translate(width / 2, height / 2)
    const cp = Math.cos(pitch),
      sp = Math.sin(pitch)
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const roll = -0.19
    const cr = Math.cos(roll),
      sr = Math.sin(roll)
    function project([x, y, z]) {
      const horizontal = c * x - s * y
      const vertical = x * s + y * c
      const up = vertical * cp - sp * z
      const depth = vertical * sp + cp * z
      const scale = radius / (1 - 0.1 * depth)
      return {
        x: scale * (cr * horizontal - sr * up),
        y: scale * (sr * horizontal + cr * up),
        z: depth,
      }
    }

    const small = radius < 155
    const hub = clamp(radius * 0.126, 21, 32)
    glow(0, 0, radius * 1.26, '#728ec124')
    circle(0, 0, radius, null, '#b9d8fa38', 0.82)
    for (const [i, star] of stars.entries()) {
      const p = project(star)
      ctx.globalAlpha = (0.42 + 0.28 * p.z) * (0.84 + 0.16 * Math.cos(elapsed * 0.64 + i))
      circle(p.x, p.y, 0.48 + (0.64 * (i % 5)) / 4, '#d6e5ff')
    }

    const satellites = []
    for (const [i, track] of tracks.entries()) {
      const points = track.points.map(project)
      for (const near of [false, true]) {
        ctx.beginPath()
        for (let j = 1; j < points.length; j++) {
          const a = points[j - 1],
            b = points[j]
          if (b.z > 0 !== near) continue
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
        }
        ctx.strokeStyle = i % 3 === 0 ? '#e7f2ff' : '#92b9e7'
        ctx.globalAlpha = (near ? 0.37 : 0.142) * (i === 0 || i >= 8 ? 1.26 : 1)
        ctx.lineWidth = near ? 0.85 : 0.65
        ctx.stroke()
      }
      satellites.push(project(track.satellite))
    }
    for (const [i, p] of satellites.entries()) {
      ctx.globalAlpha = 0.64 + 0.28 * p.z
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(p.x, p.y)
      ctx.strokeStyle = '#c4d9ffa1'
      ctx.lineWidth = 0.58
      ctx.stroke()
      pearl(p.x, p.y, (small ? 2.4 : 3.7) + 1.36 * p.z, i % 4 ? '#c4e1ff' : '#eccde1', 0)
    }
    ctx.globalAlpha = 1
    for (const [i, person] of people.entries()) {
      const p = project([Math.cos(person.angle), Math.sin(person.angle), 0])
      const strength = emphasis[i]
      const { color } = person
      const size = (small ? 9 : 12) + p.z * 1.6 + strength * 2.4
      const line = ctx.createLinearGradient(0, 0, p.x, p.y)
      line.addColorStop(0, color + '1c')
      line.addColorStop(0.88, color + 'e5')
      ctx.strokeStyle = line
      ctx.lineWidth = 0.95 + 0.5 * strength
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(p.x, p.y)
      ctx.stroke()
      if (strength > 0.02) {
        const progress = (elapsed * 0.32 + 0.48) % 1
        ctx.globalAlpha = strength * Math.sin(progress * Math.PI)
        glow(p.x * progress, p.y * progress, 7, color + 'ab')
        circle(p.x * progress, p.y * progress, 1.7, '#ffffff')
        ctx.globalAlpha = strength
        const pulse = 1.3 * Math.cos(elapsed * 2)
        circle(p.x, p.y, size + 6 + pulse, null, color + 'a0', 1)
        circle(p.x, p.y, size + 11 + pulse, null, color + '42', 0.85)
        ctx.globalAlpha = 1
      }
      pearl(p.x, p.y, size, color, strength)
      const button = buttons[i]
      const top = Math.min(height - 71, height / 2 + p.y - (small ? 27 : 24))
      button.style.transform = `translate3d(${width / 2 + p.x - 35}px,${top}px,0)`
    }
    glow(0, 0, hub * 2.6, '#c3e0ff66')
    circle(0, 0, hub + 6, null, '#dceeff69', 0.85)
    circle(0, 0, hub + 11, null, '#dceeff29', 0.8)
    const core = ctx.createLinearGradient(-hub * 0.4, -hub, hub * 0.45, hub)
    core.addColorStop(0, '#ffffff')
    core.addColorStop(0.52, '#e5f1ff')
    core.addColorStop(1, '#a9c4ec')
    circle(0, 0, hub, core, '#e6f4ff', 1)
    ctx.fillStyle = '#0d1420'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = `500 ${small ? 15 : 18}px -apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif`
    ctx.fillText(root.lang.startsWith('zh') ? '我' : 'Me', 0, 1)
  }

  function refresh() {
    if (destroyed || !visible || document.hidden || !radius || frame) return
    frame = requestAnimationFrame(update)
  }

  function update(now) {
    frame = 0
    if (destroyed || !visible || document.hidden || !radius) return
    const dt = previous ? Math.min(0.05, (now - previous) / 1000) : 0
    previous = now
    const moving = !reduced && !drag && hover === -1 && !keyFocus
    if (moving) {
      elapsed += dt
      yaw += dt * 0.075
    }
    let changing = false
    for (let i = 0; i < buttons.length; i++) {
      const target = i === active ? 1 : i === hover ? 0.5 : 0
      emphasis[i] = reduced ? target : target + (emphasis[i] - target) * Math.exp(-dt * 14)
      if (Math.abs(emphasis[i] - target) > 0.005) changing = true
      else emphasis[i] = target
    }
    paint()
    if (moving || changing) refresh()
    else previous = 0
  }

  function select(index) {
    if (destroyed || !Number.isInteger(index) || !people[index]) return
    active = index
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === active))
      button.style.color = i === active ? people[i].color : '#ecf2fd'
      button.style.fontWeight = i === active ? '600' : '500'
    })
    refresh()
  }

  stage.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return
    dragged = false
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw, pitch }
    event.target.setPointerCapture(event.pointerId)
    stage.style.cursor = 'grabbing'
  })
  stage.addEventListener('pointermove', (event) => {
    if (drag?.id !== event.pointerId) return
    const dx = event.clientX - drag.x,
      dy = event.clientY - drag.y
    if (Math.hypot(dx, dy) < 5 && !dragged) return
    dragged = true
    yaw = drag.yaw + dx * 0.009
    pitch = clamp(drag.pitch + dy * 0.006, 0.28, 0.88)
    refresh()
  })
  function release(event) {
    if (drag?.id !== event.pointerId) return
    drag = null
    stage.style.cursor = 'grab'
    refresh()
  }
  stage.addEventListener('lostpointercapture', release)
  stage.addEventListener('pointerup', release)
  stage.addEventListener('pointercancel', release)

  function resize() {
    width = stage.clientWidth
    height = stage.clientHeight
    ratio = Math.min(window.devicePixelRatio || 1, 3)
    radius = Math.max(
      0,
      Math.min(Math.min(width, height) * 0.396, (width - 72) * 0.492, (height - 83) * 0.49),
    )
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    buttons.forEach((button) => {
      button.style.fontSize = radius < 155 ? '14px' : '15px'
    })
    refresh()
  }

  function resetMotion() {
    reduced = root.dataset.motion === 'off' || (!root.dataset.motion && systemMotion.matches)
    cancelAnimationFrame(frame)
    previous = frame = 0
    refresh()
  }
  const sizeObserver = new ResizeObserver(resize)
  const motionObserver = new MutationObserver(resetMotion)
  const visibilityObserver = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting
    resetMotion()
  })
  sizeObserver.observe(stage)
  visibilityObserver.observe(stage)
  motionObserver.observe(root, { attributes: true, attributeFilter: ['data-motion', 'lang'] })
  systemMotion.addEventListener('change', resetMotion)
  document.addEventListener('visibilitychange', resetMotion)
  window.addEventListener('resize', resize)
  resize()
  select(0)

  return {
    select,
    destroy() {
      destroyed = true
      cancelAnimationFrame(frame)
      sizeObserver.disconnect()
      motionObserver.disconnect()
      visibilityObserver.disconnect()
      systemMotion.removeEventListener('change', resetMotion)
      document.removeEventListener('visibilitychange', resetMotion)
      window.removeEventListener('resize', resize)
      stage.remove()
    },
  }
}
