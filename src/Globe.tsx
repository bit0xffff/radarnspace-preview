import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import * as THREE from 'three'
import { images } from './content'

type Layer = 'orbit' | 'scan'

export default function Globe() {
  const mount = useRef<HTMLDivElement>(null)
  const dragPoint = useRef<{ x: number; y: number } | null>(null)
  const input = useRef({ x: 0, y: 0, layer: 'orbit' as Layer, paused: false })
  const [layer, setLayer] = useState<Layer>('orbit')
  const [paused, setPaused] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const host = mount.current
    if (!host) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      const fallback = requestAnimationFrame(() => setUnavailable(true))
      return () => cancelAnimationFrame(fallback)
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.append(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 30)
    camera.position.z = 6.7
    const group = new THREE.Group()
    scene.add(group)
    const texture = new THREE.TextureLoader().load(images.earthMap)
    texture.colorSpace = THREE.SRGBColorSpace
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1.35, 64, 40),
      new THREE.MeshStandardMaterial({ map: texture, roughness: 1, color: 0xbcd4e7 }))
    earth.rotation.y = -1.6
    group.add(earth)
    scene.add(new THREE.AmbientLight(0xd8e7ff, 1.55))
    const sun = new THREE.DirectionalLight(0xffffff, 2.5)
    sun.position.set(-3, 3, 4)
    scene.add(sun)

    const orbits = new THREE.Group()
    const scan = new THREE.Group()
    group.add(orbits, scan)
    const marker = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfbb191 }))
    orbits.add(marker)
    const points = (radius: number) => Array.from({ length: 128 }, (_, i) => {
      const angle = i * Math.PI / 64
      return new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
    })
    const ring = (radius: number, color: number, opacity: number) => new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(points(radius)),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity }),
    )
    const orbit = ring(1.88, 0xf0a081, 0.85)
    orbit.rotation.set(0.97, 0.23, 0.5)
    orbits.add(orbit)
    const second = ring(1.67, 0xa0c5dd, 0.55)
    second.rotation.set(-0.7, 0.87, 0.1)
    orbits.add(second)
    const particlePositions: number[] = []
    const particleColors: number[] = []
    const blue = new THREE.Color(0x58bdde)
    const gold = new THREE.Color(0xe4ac63)
    for (let i = 0; i < 2400; i++) {
      const angle = i * 2.399963
      const y = 1 - 2 * (i + 0.5) / 2400
      const radius = 1.48 + 0.26 * ((i * 97 % 239) / 239)
      const ringRadius = Math.sqrt(1 - y * y) * radius
      particlePositions.push(Math.cos(angle) * ringRadius, y * radius, Math.sin(angle) * ringRadius)
      const color = i % 11 < 2 ? gold : blue
      particleColors.push(color.r, color.g, color.b)
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.Float32BufferAttribute(particlePositions, 3))
    particleGeometry.setAttribute('color', new THREE.Float32BufferAttribute(particleColors, 3))
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
      size: 0.014, vertexColors: true, transparent: true, opacity: 0.64,
    }))
    orbits.add(particles)
    for (const radius of [1.42, 1.65, 1.88]) {
      const band = ring(radius, 0xf0a081, 0.55)
      band.rotation.x = 1.07
      scan.add(band)
    }
    const sweep = new THREE.Mesh(new THREE.CircleGeometry(1.88, 28, 0, Math.PI / 4),
      new THREE.MeshBasicMaterial({ color: 0xffac88, opacity: 0.24, transparent: true, side: THREE.DoubleSide, depthWrite: false }))
    scan.add(sweep)

    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = host
      if (!clientWidth || !clientHeight) return
      camera.aspect = clientWidth / clientHeight
      camera.position.z = camera.aspect < 1 ? 6.7 / camera.aspect : 6.7
      camera.updateProjectionMatrix()
      renderer.setSize(clientWidth, clientHeight)
    })
    resize.observe(host)

    let time = 0
    let last = 0
    let scrollTilt = 0
    renderer.setAnimationLoop((now) => {
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      const state = input.current
      if (!state.paused && !reduce) time += delta
      group.rotation.x = state.y
      group.rotation.y = state.x
      if (!reduce && !state.paused) scrollTilt = Math.min(window.scrollY, 650) * 0.0007
      group.rotation.z = -0.2 + scrollTilt
      earth.rotation.y = -1.6 + time * 0.09
      particles.rotation.y = time * 0.045
      marker.position.set(Math.cos(time * 0.55) * 1.88, Math.sin(time * 0.55) * 1.88, 0).applyEuler(orbit.rotation)
      sweep.rotation.set(1.07, 0, time * 0.7)
      orbits.visible = state.layer === 'orbit'
      scan.visible = state.layer === 'scan'
      renderer.render(scene, camera)
    })
    return () => {
      resize.disconnect()
      renderer.setAnimationLoop(null)
      scene.traverse((item) => {
        if (item instanceof THREE.Mesh || item instanceof THREE.Line || item instanceof THREE.Points) {
          item.geometry.dispose()
          item.material.dispose()
        }
      })
      texture.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [reduce])

  return <figure className="globe">
    <div className="globe-view" ref={mount} style={{ backgroundImage: 'url(' + images.earth + ')' }}
      tabIndex={unavailable ? undefined : 0} role="group" aria-label={unavailable ? "지구 사진" : "3D 지구. 드래그 또는 방향키로 회전"}
      onKeyDown={(event) => {
        const shifts = { ArrowLeft: [-0.16, 0], ArrowRight: [0.16, 0], ArrowUp: [0, -0.16], ArrowDown: [0, 0.16] }
        const shift = shifts[event.key as keyof typeof shifts]
        if (!shift) return
        event.preventDefault()
        input.current.x += shift[0]
        input.current.y += shift[1]
      }}
      onPointerDown={(event) => {
        if (unavailable || !event.isPrimary) return
        dragPoint.current = { x: event.clientX, y: event.clientY }
        event.currentTarget.setPointerCapture(event.pointerId)
      }}
      onLostPointerCapture={() => { dragPoint.current = null }}
      onPointerMove={(event) => {
        const previous = dragPoint.current
        if (!previous || !event.isPrimary) return
        input.current.x += (event.clientX - previous.x) * 0.011
        input.current.y += (event.clientY - previous.y) * 0.011
        dragPoint.current = { x: event.clientX, y: event.clientY }
      }} />
    {unavailable ? <figcaption className="globe-controls">지구 사진 · NASA Apollo 17</figcaption> : <figcaption className="globe-controls">
      <span>관측 개념 시각화</span>
      <div className="flex flex-wrap gap-2">
        {([['orbit', '위성 궤도'], ['scan', '레이다 스캔']] as const).map(([id, name]) =>
          <button key={id} aria-pressed={layer === id} onClick={() => { input.current.layer = id; setLayer(id) }}>{name}</button>)}
        {!reduce && <button aria-pressed={paused} onClick={() => { input.current.paused = !paused; setPaused(!paused) }}>{paused ? '재생' : '일시정지'}</button>}
      </div>
    </figcaption>}
  </figure>
}
