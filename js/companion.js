// One unit in the scene is the radius of the companion.
const TAU = Math.PI * 2
const { sin, cos, min, max, exp, sqrt } = Math
const tones = [
  [101, 177, 215],
  [222, 116, 161],
  [157, 134, 203],
  [214, 157, 82],
]
const clamp = (v, low, high) => max(low, min(v, high))
const mix = (a, b, t) => a + (b - a) * t
const blend = (a, b, t) => a.map((v, i) => mix(v, b[i], t))
const rgb = (color, alpha = 1) => 'rgba(' + color.map(Math.round).join(',') + ',' + alpha + ')'
const ice = [225, 247, 255]
const pearl = [255, 253, 249]
const night = [13, 15, 42]

function gradient(g, stops) {
  for (const [position, shade] of stops) g.addColorStop(position, shade)
  return g
}

function light(ctx, x, y, rx, ry, roll, hue, strength, softness = 0.41) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(roll)
  ctx.scale(rx, ry)
  ctx.fillStyle = gradient(ctx.createRadialGradient(0, 0, 0, 0, 0, 1), [
    [0, rgb(hue, strength)],
    [softness, rgb(hue, strength * 0.58)],
    [1, rgb(hue, 0)],
  ])
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

// The same moving contour is used for the silhouette, grazing light and reflection.
function shell(t, intensity) {
  const path = new Path2D()
  const flow = t * 1.7
  const swell = 0.031 + 0.015 * intensity
  for (let i = 0; i < 144; i++) {
    const a = (TAU * i) / 144
    const r =
      1 +
      0.038 * sin(2 * a + 0.86 * sin(flow)) +
      swell * cos(3 * a - flow) +
      0.016 * sin(4 * a + 1.26 * flow) +
      0.009 * intensity * cos(5 * a - 4.7 * t)
    const x = r * cos(a),
      y = r * sin(a)
    if (!i) path.moveTo(x, y)
    else path.lineTo(x, y)
  }
  path.closePath()
  return path
}

function porcelain(ctx, body, tone, t, lookX, lookY) {
  const sky = blend(tone, ice, 0.49)
  const shadow = blend(tone, night, 0.39)
  const x = -0.37 + lookX * 0.095 + 0.037 * sin(0.98 * t)
  const y = -0.53 + lookY * 0.065 + 0.025 * cos(0.93 * t)
  ctx.save()
  ctx.clip(body)
  ctx.fillStyle = gradient(
    ctx.createRadialGradient(x, y, 0.04, x + 0.13, y + 0.18, 1.49),
    [
      [0, blend(tone, pearl, 0.53)],
      [0.3, sky],
      [0.64, tone],
      [0.88, shadow],
      [1, blend(tone, night, 0.26)],
    ].map(([u, c]) => [u, rgb(c)]),
  )
  ctx.fillRect(-1.15, -1.15, 2.3, 2.3)

  // The softbox, side reflection and bounced light move independently of the face.
  light(ctx, -0.47, -0.66, 0.62, 0.29, -0.51, pearl, 0.34)
  light(ctx, 0.62, 0.39, 0.83, 0.54, -0.73, [37, 17, 83], 0.13)
  light(ctx, -0.62, 0.84, 0.94, 0.38, 0.46, blend(tone, ice, 0.57), 0.69)
  light(ctx, 0.96, -0.08, 0.25, 0.87, 0.26, sky, 0.55)
  light(ctx, 0.52, 0.95, 0.86, 0.32, -0.42, blend(tone, pearl, 0.73), 0.51)
  light(ctx, -0.59 + lookX * 0.04, -0.65, 0.35, 0.081, -0.64, pearl, 0.39)
  light(ctx, -0.75, -0.49, 0.091, 0.035, -0.81, pearl, 0.51)

  // Coaxial strokes follow the changing silhouette to simulate the translucent edge.
  const rim = gradient(ctx.createLinearGradient(-0.82, -0.62, 0.82, 0.62), [
    [0, rgb(pearl, 0.98)],
    [0.34, rgb(sky, 0.22)],
    [0.62, rgb(ice, 0.49)],
    [1, rgb(sky, 0.9)],
  ])
  ctx.strokeStyle = rim
  for (const [width, alpha] of [
    [0.16, 0.065],
    [0.089, 0.12],
    [0.046, 0.26],
    [0.018, 0.55],
    [0.008, 0.91],
  ]) {
    ctx.lineWidth = width
    ctx.globalAlpha = alpha
    ctx.stroke(body)
  }
  ctx.restore()
}

function expression(ctx, t, lookX, lookY, speech, response) {
  // Orthographic projection of the eyes and mouth on the front of the sphere.
  const yaw = 0.17 + lookX * 0.41 + 0.051 * sin(1.36 * t)
  const pitch = -0.165 + lookY * 0.35 + 0.03 * cos(1.81 * t)
  const glance = t - 1.94 + 0.22 * sin(0.82 * t)
  const sinceBlink = glance - 3.54 * Math.round(glance / 3.54)
  const blink = exp(-((sinceBlink / 0.071) ** 2))
  ctx.save()
  ctx.translate(sin(yaw) * cos(pitch), sin(pitch))
  ctx.scale(cos(yaw), cos(pitch))
  ctx.rotate(0.08 * lookX + 0.041 * sin(t * 1.68) - 0.1 * response)
  ctx.fillStyle = '#070811'
  for (const sign of [-1, 1]) {
    ctx.save()
    const perspective = 1 - 0.125 * sign * sin(yaw)
    ctx.translate(0.186 * sign, -0.043)
    ctx.rotate(-0.364)
    ctx.scale(perspective, 1 - 0.865 * blink)
    ctx.beginPath()
    ctx.roundRect(-0.073, -0.188, 0.146, 0.376, 0.073)
    ctx.fill()
    ctx.restore()
  }
  ctx.beginPath()
  if (response > 0.03) {
    ctx.save()
    ctx.translate(0.028, 0.242)
    ctx.scale(1, 0.62 + 0.38 * response)
    ctx.moveTo(-0.088, 0.006)
    ctx.bezierCurveTo(-0.09, -0.042, 0.09, -0.042, 0.096, 0.006)
    ctx.bezierCurveTo(0.081, 0.135, -0.073, 0.136, -0.088, 0.006)
    ctx.fill()
    ctx.restore()
  } else {
    ctx.ellipse(0.027, 0.278, 0.084 + 0.014 * speech, 0.028 + 0.075 * speech, -0.05, 0, TAU)
    ctx.fill()
  }
  ctx.restore()
}

function waves(ctx, t, tone, intensity, response, lookX, lookY) {
  const reflection = blend(tone, ice, 0.76)
  const violet = blend(tone, [182, 145, 255], 0.55)
  const phase = t * 0.53
  const a = cos(phase) * 1.44,
    b = sin(phase) * 1.44
  ctx.save()
  ctx.strokeStyle = gradient(ctx.createLinearGradient(-a, -b, a, b), [
    [0, rgb(reflection)],
    [0.23, rgb(tone)],
    [0.47, rgb(reflection)],
    [0.71, rgb(violet)],
    [0.92, rgb(reflection)],
    [1, rgb(tone)],
  ])
  const r0 = 1.15 + 0.034 * intensity + response * 0.045
  for (let i = 0; i < 13; i++) {
    const u = i / 12
    const p = 3.8 * u
    const tilt = 0.26 + 0.14 * sin(phase + p) + lookY * 0.11
    const turn = 0.26 * cos(p - phase) + lookX * 0.16
    const depth = sin(tilt),
      flatten = cos(tilt)
    const base = r0 + 0.276 * u
    const amplitude = (0.063 + 0.026 * intensity) * (0.76 + 0.24 * sin(p))
    ctx.beginPath()
    for (let j = 0; j < 144; j++) {
      const angle = (j * TAU) / 144
      const r =
        base +
        amplitude *
          (0.89 * sin(3 * angle + p - 2.12 * t) +
            0.57 * cos(4 * angle - p + 2.68 * t) +
            0.18 * cos(7 * angle - 3.73 * t + p))
      const sx = r * cos(angle),
        sy = r * sin(angle)
      const z = depth * sy
      const scale = 5 / (5 - z)
      const px = scale * (sx * cos(turn) - sy * flatten * sin(turn))
      const py = scale * (sx * sin(turn) + sy * flatten * cos(turn))
      if (j === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.closePath()
    ctx.lineWidth = i === 2 || i === 10 ? 0.008 : 0.005
    ctx.globalAlpha = (0.29 + 0.3 * (1 - u) + 0.12 * sin(t * 2.7 + p)) * (0.81 + 0.19 * intensity)
    ctx.stroke()
  }
  ctx.restore()
}

// A tapered orbital filament passes behind the character and in front of its lower rim.
function orbit(ctx, t, tone, lookX, lookY, front, size) {
  const tilt = 0.99 + 0.082 * sin(0.77 * t) + 0.13 * lookY
  const roll = -0.39 + 0.135 * sin(t * 0.6) + 0.105 * lookX
  const radius = min(1.69, size)
  const pale = blend(tone, ice, 0.75)
  function point(a) {
    const y = radius * sin(a) * cos(tilt),
      x = radius * cos(a)
    const z = radius * sin(a) * sin(tilt)
    const scale = 7.4 / (7.4 - z)
    return [scale * (x * cos(roll) - y * sin(roll)), scale * (x * sin(roll) + y * cos(roll)), scale]
  }
  ctx.save()
  const start = front ? 0 : Math.PI
  const [x1, y1] = point(start),
    [x2, y2] = point(start + Math.PI)
  ctx.strokeStyle = gradient(ctx.createLinearGradient(x1, y1, x2, y2), [
    [0, rgb(tone, 0.57)],
    [0.26, rgb(pale, 0.77)],
    [0.49, rgb(pale, front ? 0.46 : 0.14)],
    [0.82, rgb(tone, 0.66)],
    [1, rgb(tone, 0.57)],
  ])
  ctx.lineWidth = front ? 0.007 : 0.0047
  ctx.beginPath()
  for (let j = 0; j <= 96; j++) {
    const [x, y] = point(start + (Math.PI * j) / 96)
    if (!j) ctx.moveTo(x, y)
    else ctx.lineTo(x, y)
  }
  ctx.stroke()
  for (const offset of [0, Math.PI]) {
    const angle = (t * 0.85 + 0.39 + offset) % TAU
    if (front !== angle < Math.PI) continue
    const [x, y, scale] = point(angle)
    const r = 0.022 * scale
    light(ctx, x, y, r * 4.3, r * 4.3, 0, tone, 0.61)
    ctx.beginPath()
    ctx.arc(x, y, r, 0, TAU)
    ctx.fillStyle = gradient(ctx.createRadialGradient(x - r * 0.33, y - r * 0.36, 0.001, x, y, r), [
      [0, '#FFFFFF'],
      [0.37, rgb(pale)],
      [0.84, rgb(tone)],
      [1, rgb(ice)],
    ])
    ctx.fill()
  }
  ctx.restore()
}

export function mountCompanion(container) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:pointer'
  canvas.tabIndex = 0
  canvas.setAttribute('role', 'button')
  canvas.setAttribute(
    'aria-label',
    document.documentElement.lang.startsWith('zh')
      ? '和 AI 伙伴互动'
      : 'Interact with your AI companion',
  )
  container.append(canvas)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const root = document.documentElement
  const still = () => root.dataset.motion === 'off' || (!root.dataset.motion && reduced.matches)
  let width = 0,
    height = 0,
    radius = 0,
    dpr = 1
  let theme = 0,
    tone = [...tones[0]]
  let frame = 0,
    previous = 0,
    t = 0.37,
    touched = -10
  let aimX = 0,
    aimY = 0,
    lookX = 0,
    lookY = 0
  let visible = true,
    destroyed = false
  const ready = () => !destroyed && visible && !document.hidden && radius > 0

  function paint() {
    const elapsed = t - touched
    const response = elapsed < 1.15 ? sin((Math.PI * elapsed) / 1.15) ** 2 : 0
    const bounce = elapsed < 1.3 ? sin(13 * elapsed) * exp(-3.9 * elapsed) : 0
    const syllable = 0.54 + 0.31 * sin(13.46 * t) + 0.15 * cos(18.32 * t)
    const speech = (0.62 + 0.24 * cos(3.65 * t) + 0.14 * sin(5.8 * t)) * syllable
    const pulse = 0.012 * cos(2.67 * t) + 0.104 * bounce
    const size = min(1.69, width / radius / 2 - 0.16)
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.setTransform(radius * dpr, 0, 0, radius * dpr, canvas.width / 2, canvas.height / 2)
    ctx.save()
    ctx.translate(0.026 * lookX, 0.026 * lookY - 0.034 * sin(2.17 * t) - 0.115 * bounce)
    light(ctx, 0, 0, 1.63, 1.63, 0, tone, 0.28 + 0.12 * speech, 0.56)
    waves(ctx, t, tone, speech, response, lookX, lookY)
    orbit(ctx, t, tone, lookX, lookY, false, size)
    ctx.save()
    ctx.rotate(-0.044 + 0.04 * sin(1.42 * t) - 0.04 * bounce)
    ctx.scale(1 - pulse - 0.019 * speech, 0.99 + pulse + 0.04 * speech)
    const body = shell(t, speech)
    porcelain(ctx, body, tone, t, lookX, lookY)
    expression(ctx, t, lookX, lookY, speech, response)
    ctx.restore()
    orbit(ctx, t, tone, lookX, lookY, true, size)
    ctx.restore()
  }

  function tick(now) {
    frame = 0
    if (!ready() || still()) return
    const delta = previous ? min(0.05, (now - previous) / 1000) : 0
    previous = now
    t += delta
    const follow = 1 - exp(-delta * 8.8)
    lookX = mix(lookX, aimX, follow)
    lookY = mix(lookY, aimY, follow)
    tone = blend(tone, tones[theme], 1 - exp(-delta * 6.8))
    paint()
    frame = requestAnimationFrame(tick)
  }

  function refresh() {
    if (frame) cancelAnimationFrame(frame)
    frame = previous = 0
    if (!ready()) return
    if (still()) {
      tone = [...tones[theme]]
      touched = -10
      lookX = lookY = aimX = aimY = 0
      paint()
    } else frame = requestAnimationFrame(tick)
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    const scale = min(window.devicePixelRatio || 1, 2.25, 1400 / max(w, h, 1))
    if (w === width && h === height && scale === dpr) return
    width = w
    height = h
    dpr = scale
    radius = min(width * 0.264, height * 0.289)
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    refresh()
  }
  function look(event) {
    if (still()) return
    const box = canvas.getBoundingClientRect()
    aimX = clamp(((event.clientX - box.left) / box.width) * 2 - 1, -1, 1)
    aimY = clamp(((event.clientY - box.top) / box.height) * 2 - 1, -1, 1)
  }
  function resetGaze() {
    aimX = aimY = 0
  }
  function react() {
    if (!still()) touched = t
  }
  function onKey(event) {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault()
      if (!event.repeat) react()
    }
  }

  const resizeObserver = new ResizeObserver(resize)
  const visibility = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting
    refresh()
  })
  const motionObserver = new MutationObserver(refresh)
  motionObserver.observe(root, { attributes: true, attributeFilter: ['data-motion'] })
  visibility.observe(canvas)
  resizeObserver.observe(container)
  const listeners = new AbortController()
  const listen = (target, type, fn) => target.addEventListener(type, fn, { signal: listeners.signal })
  listen(canvas, 'pointermove', look)
  listen(canvas, 'pointerleave', resetGaze)
  listen(canvas, 'pointercancel', resetGaze)
  listen(canvas, 'click', react)
  listen(canvas, 'keydown', onKey)
  listen(window, 'resize', resize)
  listen(document, 'visibilitychange', refresh)
  listen(reduced, 'change', refresh)
  resize()

  return {
    select(index) {
      if (destroyed || !Number.isInteger(index) || !tones[index]) return
      theme = index
      if (still()) refresh()
      else react()
    },
    destroy() {
      destroyed = true
      cancelAnimationFrame(frame)
      listeners.abort()
      visibility.disconnect()
      resizeObserver.disconnect()
      motionObserver.disconnect()
      canvas.remove()
    },
  }
}
