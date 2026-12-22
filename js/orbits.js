// A parametric sculpture. In the cover scene, its local origin coincides with
// the temple of the portrait. The First Look scene uses a (2,3) torus knot.
const TAU = Math.PI * 2
function geometry(knot) {
  const vertices = [],
    strips = []
  let seed = 7901
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const colors = [
    [0.78, 0.87, 1],
    [1, 0.81, 0.8],
    [0.95, 0.94, 0.87],
    [0.85, 0.76, 1],
  ]
  const vertex = (p, size, alpha, color, phase) =>
    vertices.push(...p, size, alpha, ...colors[color % 4], phase)
  const curves = []
  const rotate = (x, y, z, r) => [
    x * Math.cos(r) - y * Math.sin(r),
    x * Math.sin(r) + y * Math.cos(r),
    z,
  ]
  if (knot) {
    for (let i = 0; i < 62; i++) {
      const phi = (i * TAU) / 62
      curves.push((t) => {
        const a = 3 * t + phi * 0.09,
          b = 2 * t + 0.12 * Math.sin(phi + 4 * t)
        const r = 0.63 + 0.26 * Math.cos(a) + 0.093 * Math.cos(phi + 6 * t)
        return rotate(
          r * Math.cos(b),
          r * Math.sin(b),
          0.34 * Math.sin(a) + 0.11 * Math.sin(phi + 6 * t),
          -0.62,
        )
      })
    }
  } else {
    // Radius, inclination, position angle, and vertical offset of each orbit.
    for (const [r, tilt, roll, y] of [
      [1.22, 1.28, -0.51, 0.04],
      [1.13, 1.12, 0.34, 0.03],
      [1.33, 1.33, -0.21, -0.09],
      [0.98, 0.78, -1, 0.04],
      [1.17, 1.4, 0.73, -0.08],
      [1.09, 0.83, -0.6, 0.1],
      [0.96, 1.01, -0.08, -0.22],
    ]) {
      curves.push((t) =>
        rotate(
          r * Math.cos(t),
          y + r * Math.sin(t) * Math.cos(tilt),
          r * Math.sin(t) * Math.sin(tilt),
          roll,
        ),
      )
    }
  }
  for (let i = 0; i < curves.length; i++) {
    const n = knot ? 272 : 176
    const start = vertices.length / 9
    for (let j = 0; j <= n; j++) vertex(curves[i]((j / n) * TAU), 0, knot ? 0.235 : 0.37, i, 0)
    strips.push([start, n + 1])
  }
  const points = vertices.length / 9
  for (let i = 0; i < (knot ? 680 : 890); i++) {
    const angle = random() * TAU,
      z = random() * 2 - 1,
      radius = 0.54 + random() * 1.15,
      k = radius * Math.sqrt(1 - z * z)
    vertex(
      [Math.cos(angle) * k, Math.sin(angle) * k, radius * z],
      0.46 + random() * 1.32,
      0.13 + random() * 0.6,
      i,
      random() * TAU,
    )
  }
  for (let i = 0; i < curves.length; i++) {
    for (let j = 0; j < (knot ? 8 : 64); j++)
      vertex(
        curves[i](random() * TAU),
        0.76 + random() * 1.84,
        0.42 + random() * 0.56,
        i,
        random() * TAU,
      )
  }
  const heads = vertices.length / 9
  for (let i = 0; i < (knot ? 11 : 7); i++) {
    vertex([0, 0, 0], i % 3 === 0 ? 17 : 10, 0.95, i, 0)
    vertex([0, 0, 0], i % 3 === 0 ? 61 : 39, 0.26, i, 0)
  }
  return { data: new Float32Array(vertices), strips, curves, points, heads }
}
const vertexSource = `
 attribute vec3 pos;attribute float size;attribute float power;attribute vec3 rgb;attribute float phase;
 uniform vec4 view;uniform vec3 angle;uniform float time;uniform float px;uniform float knot;
 varying vec4 tint;varying float diameter;
 void main(){
   vec3 p=pos;
   float ry=angle.x; float rx=angle.y;
   p.xz=mat2(cos(ry),sin(ry),-sin(ry),cos(ry))*p.xz;
   p.yz=mat2(cos(rx),sin(rx),-sin(rx),cos(rx))*p.yz;
   float k=4.9/(4.9-p.z);
   vec2 xy=p.xy*k;
   gl_Position=vec4(view.xy+vec2(xy.x,-xy.y)*view.zw,0.,1.);
   float visibility=mix(.25,1.,smoothstep(-.82,.48,p.z));
   float twinkle=size>0. && size<5.?.71+.29*sin(phase+time*(1.2+mod(phase,1.8))):1.;
   float fall=knot>.5?1.:smoothstep(-1.59,-.39,xy.x);
   tint=vec4(rgb,power*visibility*twinkle*fall);
   gl_PointSize=max(1.,size*px*k);diameter=size;
 }`
const fragmentSource = `
 precision mediump float;
 varying vec4 tint;varying float diameter;
 void main(){
   vec3 col=tint.rgb;float a=tint.a;
   if(diameter>.0){
     vec2 q=gl_PointCoord*2.-1.;float r=length(q);
     if(r>1.)discard;
     if(diameter>23.){a*=pow(1.-r,3.5);}
     else if(diameter>4.){
       vec3 n=vec3(q,sqrt(max(.0,1.-r*r)));
       float glint=pow(max(.0,dot(n,normalize(vec3(-.43,-.55,.70)))),36.);
       float edge=pow(1.-n.z,.72);
       float caustic=pow(max(.0,dot(n,normalize(vec3(.43,.84,.32)))),9.);
       col=mix(col,vec3(1.),glint+.4*edge);
       a*=min(1.,.15+.95*edge+.67*caustic+glint)*smoothstep(.0,.10,1.-r);
     } else {a*=smoothstep(.0,.7,1.-r);}
   }
   gl_FragColor=vec4(col*a,a);
 }`
function webgl(canvas, g, knot) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
    premultipliedAlpha: true,
  })
  if (!gl) return null
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexSource],
    [gl.FRAGMENT_SHADER, fragmentSource],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader))
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, g.data, gl.DYNAMIC_DRAW)
  for (const [name, count, offset] of [
    ['pos', 3, 0],
    ['size', 1, 3],
    ['power', 1, 4],
    ['rgb', 3, 5],
    ['phase', 1, 8],
  ]) {
    const index = gl.getAttribLocation(program, name)
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index, count, gl.FLOAT, false, 36, offset * 4)
  }
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const uniform = (name) => gl.getUniformLocation(program, name)
  const view = uniform('view'),
    angle = uniform('angle'),
    time = uniform('time'),
    px = uniform('px')
  gl.uniform1f(uniform('knot'), Number(knot))
  return (box, t, yaw, pitch) => {
    const { w, h, cx, cy, r, dpr } = box
    gl.viewport(0, 0, canvas.width, canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.uniform4f(view, (cx / w) * 2 - 1, 1 - (cy / h) * 2, (r / w) * 2, (r / h) * 2)
    gl.uniform3f(angle, yaw, pitch, 0)
    gl.uniform1f(time, t)
    gl.uniform1f(px, dpr * Math.min(1.35, Math.max(0.72, r / 318)))
    gl.bufferSubData(gl.ARRAY_BUFFER, g.heads * 36, g.data.subarray(g.heads * 9))
    for (const [start, count] of g.strips) gl.drawArrays(gl.LINE_STRIP, start, count)
    gl.drawArrays(gl.POINTS, g.points, g.data.length / 9 - g.points)
  }
}
// The same mesh and projection also run on devices without GPU access.
function software(canvas, g, knot) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  return ({ w, h, r, dpr, cx, cy }, t, yaw, pitch) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const a = Math.sin(yaw),
      b = Math.cos(yaw),
      c = Math.sin(pitch),
      d = Math.cos(pitch),
      p = g.data
    function project(i) {
      const x = p[i * 9],
        y = p[i * 9 + 1],
        z = p[i * 9 + 2],
        u = x * a + z * b,
        k = 4.9 / (4.9 - u * d - y * c)
      return [cx + r * (x * b - z * a) * k, cy + r * (y * d - u * c) * k]
    }
    ctx.strokeStyle = 'rgba(207,221,255,.21)'
    for (const [i, n] of g.strips) {
      ctx.beginPath()
      for (let j = i; j < i + n; j += 2) ctx.lineTo(...project(j))
      ctx.stroke()
    }
    ctx.fillStyle = 'rgb(223,231,255)'
    for (let i = g.points; i < p.length / 9; i += i < g.heads ? 3 : 1) {
      const size = p[i * 9 + 3]
      if (size > 20) continue
      ctx.globalAlpha = p[i * 9 + 4] * 0.64
      ctx.beginPath()
      ctx.arc(...project(i), size * 0.5, 0, TAU)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }
}
export function mountOrbits(canvas, knot = false) {
  const host = canvas.parentElement,
    art = host.querySelector('img'),
    g = geometry(knot)
  let draw = webgl(canvas, g, knot) || software(canvas, g, knot)
  if (!draw) return
  let box,
    on = false,
    raf = 0,
    t = 0,
    prev = 0,
    mx = 0,
    my = 0,
    x = 0,
    y = 0,
    scroll = 0
  const running = () =>
    on &&
    !document.hidden &&
    document.documentElement.dataset.motion !== 'off' &&
    !document.querySelector('dialog[open]')
  function render() {
    for (let i = g.heads; i < g.data.length / 9; i += 2) {
      const k = (i - g.heads) / 2
      const coord = g.curves[(k * (knot ? 5 : 1)) % g.curves.length](
        1.17 + k * 2.49 + t * (0.175 + 0.039 * (k % 5)),
      )
      g.data.set(coord, i * 9)
      g.data.set(coord, i * 9 + 9)
    }
    draw(
      box,
      t,
      knot ? t * 0.14 + x * 0.5 : Math.sin(t * 0.11) * 0.15 + x * 0.27 + scroll * 0.21,
      knot ? 0.39 + Math.sin(t * 0.28) * 0.29 + y * 0.3 : 0.06 * Math.sin(t * 0.19) + y * 0.21,
    )
  }
  function frame(now) {
    if (!running()) {
      raf = 0
      return
    }
    const dt = Math.min(55, now - prev)
    if (dt >= 1000 / 45 - 1) {
      prev = now
      t += dt * 0.001
      x += (mx - x) * 0.08
      y += (my - y) * 0.08
      scroll += (scrollY / box.h - scroll) * 0.055
      render()
    }
    raf = requestAnimationFrame(frame)
  }
  function wake() {
    if (!running()) {
      cancelAnimationFrame(raf)
      raf = 0
      if (on && !document.hidden) render()
      return
    }
    if (!raf) {
      prev = performance.now() - 30
      raf = requestAnimationFrame(frame)
    }
  }
  function size() {
    const { width: w, height: h, x: left, y: top } = canvas.getBoundingClientRect()
    if (!w || !h) return
    const dpr = Math.min(devicePixelRatio || 1, w > 1800 ? 1.25 : 1.75)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    const a = art?.getBoundingClientRect()
    box = {
      w,
      h,
      dpr,
      cx: knot ? w * 0.5 : a.x - left + a.width * 0.735,
      cy: knot ? h * 0.5 : a.y - top + a.height * 0.426,
      r: knot ? Math.min(w, h) * 0.415 : a.height * 0.421,
    }
    render()
  }
  size()
  const ro = new ResizeObserver(size)
  ro.observe(host)
  if (art) ro.observe(art)
  const io = new IntersectionObserver(([entry]) => {
    on = entry.isIntersecting
    wake()
  })
  io.observe(host)
  const mo = new MutationObserver(wake)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] })
  const movie = document.querySelector('.cinema')
  if (movie) mo.observe(movie, { attributes: true, attributeFilter: ['open'] })
  document.addEventListener('visibilitychange', wake)
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!on) return
      mx = (e.clientX / window.innerWidth) * 2 - 1
      my = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    cancelAnimationFrame(raf)
    raf = 0
    draw = () => {}
  })
  canvas.addEventListener('webglcontextrestored', () => {
    draw = webgl(canvas, g, knot)
    size()
    wake()
  })
}
