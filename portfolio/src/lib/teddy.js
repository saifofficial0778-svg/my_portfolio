// One lightweight articulated model, shared by the roaming companion and chat.
import {
  WebGLRenderer,
  Scene,
  OrthographicCamera,
  Group,
  SphereGeometry,
  Mesh,
  MeshStandardMaterial,
  MeshBasicMaterial,
  DirectionalLight,
  HemisphereLight,
  TubeGeometry,
  QuadraticBezierCurve3,
  Vector3,
  MathUtils,
  ShaderMaterial,
  NoBlending,
} from 'three'

export function mountTeddy(canvas, state) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  renderer.setSize(window.innerWidth < 700 ? 352 : 448, window.innerWidth < 700 ? 176 : 224, false)
  renderer.autoClear = false
  const scene = new Scene()
  const camera = new OrthographicCamera(-2.84, 2.84, 1.42, -1.42, 0.1, 20)
  camera.position.set(0, 0.25, 6)
  camera.lookAt(0, 0.16, 0)
  scene.add(new HemisphereLight(0xfff8f0, 0xffe0ce, 1.68))
  function light(color, power, x, y, z) {
    const source = new DirectionalLight(color, power)
    source.position.set(x, y, z)
    scene.add(source)
  }
  light(0xfff2df, 2.15, -4, 6, 4)
  light(0xd8eaff, 1.25, 4, 2, 1)
  light(0xffe3ae, 2.8, 0, 3, -4)

  const matte = (color) => new MeshStandardMaterial({ color, roughness: 0.86 })
  const fur = matte(0xd58b48),
    honey = matte(0xffbd71),
    cream = matte(0xffe5b2)
  const inner = matte(0x9d512c),
    blush = matte(0xff8974),
    cuff = matte(0x9d2f10)
  const hoodie = matte(0xf25c17),
    gold = matte(0xffedc5),
    rose = matte(0xfe8081)
  const cocoa = new MeshStandardMaterial({ color: 0x2e1511, roughness: 0.38 })
  const bead = new MeshStandardMaterial({ color: 0x180e10, roughness: 0.27 })
  const white = new MeshBasicMaterial({ color: 0xfffdf3 })
  const sphere = new SphereGeometry(1, 20, 14)
  function put(parent, mesh, x = 0, y = 0, z = 0) {
    mesh.position.set(x, y, z)
    parent.add(mesh)
    return mesh
  }
  const group = (parent, ...position) => put(parent, new Group(), ...position)
  function oval(parent, mat, x, y, z, rx, ry = rx, rz = rx) {
    const item = put(parent, new Mesh(sphere, mat), x, y, z)
    item.scale.set(rx, ry, rz)
    return item
  }
  function curve(parent, material, r, points) {
    const path = new QuadraticBezierCurve3(...points.map((p) => new Vector3(...p)))
    return put(parent, new Mesh(new TubeGeometry(path, 14, r, 7, false), material))
  }

  const root = group(scene)
  const body = group(root)
  const head = group(body, 0, 0.53, 0.02)
  oval(body, cuff, 0, -0.12, -0.11, 0.64, 0.5, 0.48)
  oval(body, hoodie, 0, -0.34, 0, 0.526, 0.514, 0.438)
  oval(body, cuff, 0, -0.67, 0, 0.451, 0.14, 0.351)
  oval(body, hoodie, 0, -0.57, 0.329, 0.318, 0.16, 0.13)
  oval(body, gold, 0, -0.32, 0.443, 0.103, 0.105, 0.035)
  oval(head, fur, 0, 0, 0, 0.89, 0.734, 0.667)
  oval(head, fur, 0, -0.137, 0.022, 0.901, 0.59, 0.66)
  const limbs = [-1, 1].map((s) => {
    oval(head, fur, s * 0.65, 0.485, -0.1, 0.324, 0.322, 0.21)
    oval(head, inner, s * 0.66, 0.487, 0.05, 0.226, 0.22, 0.102)
    oval(head, honey, s * 0.653, 0.465, 0.102, 0.159, 0.154, 0.07)
    const eye = group(head, s * 0.352, 0.033, 0.609)
    oval(eye, bead, 0, 0, 0, 0.097, 0.123, 0.064)
    oval(eye, white, -0.027, 0.044, 0.057, 0.029)
    oval(eye, white, 0.032, -0.026, 0.057, 0.012)
    oval(head, blush, s * 0.542, -0.144, 0.537, 0.111, 0.052, 0.035).rotation.y = s * 0.6
    const arm = group(body, s * 0.42, -0.218, 0)
    oval(arm, hoodie, 0, -0.135, 0, 0.195, 0.283, 0.215)
    oval(arm, cuff, 0, -0.302, 0, 0.182, 0.107, 0.196)
    oval(arm, fur, 0, -0.433, 0.01, 0.177, 0.195, 0.161)
    oval(arm, cream, 0, -0.47, 0.14, 0.096, 0.107, 0.041)
    const leg = group(root, s * 0.257, -0.651, 0)
    oval(leg, fur, 0, -0.155, 0, 0.2, 0.211, 0.195)
    oval(leg, fur, 0, -0.258, 0.095, 0.24, 0.178, 0.261)
    oval(leg, cream, 0, -0.286, 0.305, 0.146, 0.094, 0.071)
    return { s, eye, arm, leg }
  })
  oval(head, cream, 0, -0.207, 0.639, 0.344, 0.253, 0.127)
  oval(head, cocoa, 0, -0.116, 0.76, 0.127, 0.084, 0.065)
  oval(head, white, -0.034, -0.092, 0.817, 0.026, 0.012, 0.01)
  const mouth = group(head, 0, -0.268, 0.76)
  const smile = curve(mouth, cocoa, 0.022, [
    [-0.137, 0.034, -0.01],
    [0, -0.106, 0.03],
    [0.137, 0.034, -0.01],
  ])
  const lips = oval(mouth, cocoa, 0, 0, 0.011, 0.122, 0.09, 0.025)
  const tongue = oval(mouth, rose, 0, -0.044, 0.032, 0.075, 0.036, 0.008)
  // A little asymmetric tuft.
  oval(head, fur, -0.066, 0.665, 0.189, 0.098, 0.203, 0.106).rotation.z = 0.6
  oval(head, fur, 0.082, 0.67, 0.168, 0.095, 0.145, 0.092).rotation.z = -0.5

  // Project the live skeleton onto a foreshortened ground plane. One pass
  // without alpha blending avoids dark patches where the limbs overlap.
  const shade = new ShaderMaterial({
    uniforms: { lean: { value: 0 } },
    vertexShader: `uniform float lean; varying float height; void main(){ vec4 world = modelMatrix * vec4(position, 1.0); height = max(0.0, world.y + 1.085); world.x += lean * height; world.y = -1.085 + height * 0.43 - world.z * 0.24; world.z = -2.0 + height * 0.01; gl_Position = projectionMatrix * viewMatrix * world; }`,
    fragmentShader: `varying float height; void main(){ gl_FragColor = vec4(0.125,0.082,0.055,0.285 - height*0.047); }`,
    transparent: true,
    blending: NoBlending,
  })
  let frame,
    then = 0,
    wave = 0,
    pace = 0,
    speech = 0
  function draw(now) {
    const { reduce, waveUntil, talkUntil, walking, facing, typing, waiting, open } = state.current
    frame = requestAnimationFrame(draw)
    const fps = reduce ? 3 : walking || now < waveUntil || now < talkUntil ? 30 : 15
    if (then && now - then < 1000 / fps - 1) return
    const dt = Math.min(0.1, (now - then) / 1000)
    then = now
    const t = reduce ? 0 : now / 1000
    const smooth = (prev, goal, speed = 11) => MathUtils.damp(prev, goal, speed, dt)
    wave = reduce ? 0 : smooth(wave, now < waveUntil ? 1 : 0)
    pace = reduce ? 0 : smooth(pace, walking && !open && wave < 0.15 ? 1 : 0)
    speech = reduce ? 0 : smooth(speech, now < talkUntil ? 1 : 0, 18)
    const step = Math.sin(t * 12)
    root.rotation.y = smooth(root.rotation.y, pace * facing * 0.82)
    root.position.y = pace * 0.115 * Math.abs(step) + wave * 0.067 * Math.sin(10 * t)
    body.rotation.z = pace * 0.09 * step + wave * 0.092
    body.position.y = 0.023 * Math.sin(t * 2.7)
    head.rotation.y = 0.085 * Math.sin(t * 1.12) + (open ? 0.09 : -0.09) - pace * facing * 0.14
    head.rotation.x = smooth(
      head.rotation.x,
      (typing ? 0.25 : waiting ? -0.18 : -0.028) + speech * 0.084 * Math.sin(7 * t),
    )
    head.rotation.z = 0.039 * Math.sin(t * 1.84) - wave * 0.16 + (waiting ? 0.17 : 0)
    const blink = Math.min(1, 0.08 + Math.abs((t % 3.85) - 3.65) * 11)
    for (const { s, eye, arm, leg } of limbs) {
      eye.scale.y = blink
      leg.rotation.x = pace * step * 0.74 * s
      arm.rotation.x = -pace * step * 0.77 * s - wave * 0.37
      arm.rotation.z =
        s * (0.45 + 0.066 * Math.sin(3 * t) + speech * 0.18) +
        (s === -1 ? -wave * (1.48 + 0.46 * Math.sin(t * 17)) : 0)
    }
    const openness = speech * (0.47 + 0.35 * Math.sin(t * 22) + 0.18 * Math.sin(t * 36)) + wave * 0.52
    smile.visible = openness < 0.15
    lips.visible = tongue.visible = !smile.visible
    mouth.scale.y = smile.visible ? 1 : 0.31 + openness * 1.28
    mouth.scale.x = 1 - openness * 0.15
    renderer.clear()
    if (!open) {
      shade.uniforms.lean.value = smooth(
        shade.uniforms.lean.value,
        (state.current.shadow ?? -0.68) - facing * 0.07 * pace,
        6,
      )
      scene.overrideMaterial = shade
      renderer.render(scene, camera)
      scene.overrideMaterial = null
      renderer.clearDepth()
    }
    renderer.render(scene, camera)
  }
  draw(performance.now())
  return () => {
    cancelAnimationFrame(frame)
    const resources = new Set()
    scene.traverse((obj) => {
      if (obj.isMesh) {
        resources.add(obj.geometry)
        resources.add(obj.material)
      }
    })
    resources.forEach((item) => item.dispose())
    shade.dispose()
    renderer.dispose()
  }
}
