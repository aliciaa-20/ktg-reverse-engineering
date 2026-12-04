import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { Plus, Minus, RotateCcw } from 'lucide-react'

// 3D preview of the PC build. Only chosen parts are shown; each one drops into place when picked.
// `explode` (0-100, the "Open up" slider) pulls the parts out through the open glass side.
// Case origin is its centre; the open side faces +z, which the camera sees on the left.

const W = 1.3
const H = 1.7
const D = 1.0
const C = { case: 0x565c6b, board: 0x1f3a2a, black: 0x16171c, metal: 0xb8bcc6, glow: 0x3d5bff }

const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.25, ...extra })
const box = (w, h, d, material, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  m.position.set(x, y, z)
  return m
}
const fanRing = (x, y, z) => {
  const g = new THREE.Group()
  g.add(new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 10, 40), mat(C.glow, { emissive: C.glow, emissiveIntensity: 0.9 })))
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 20).rotateX(Math.PI / 2), mat(C.black)))
  g.position.set(x, y, z)
  return g
}

// Each builder returns { group, dir }: dir is where the part travels when the PC is opened up
const builders = {
  case: () => {
    const g = new THREE.Group()
    const m = mat(C.case, { metalness: 0.4 })
    const t = 0.04
    g.add(box(W, H, t, m, 0, 0, -D / 2)) // back
    g.add(box(W, t, D, m, 0, H / 2, 0)) // top
    g.add(box(W, t, D, m, 0, -H / 2, 0)) // bottom
    g.add(box(t, H, D, m, -W / 2, 0, 0)) // front
    g.add(box(t, H, D, m, W / 2, 0, 0)) // rear
    // PSU shroud
    g.add(box(W, t, D * 0.9, m, 0, -H / 2 + 0.4, 0))
    return { group: g, dir: [0, 0, -0.7] } // case slides back as the parts come forward
  },
  board: (p) => {
    const g = new THREE.Group()
    const h = p.form === 'ATX' ? 1.0 : p.form === 'Micro-ATX' ? 0.85 : 0.6
    g.add(box(0.78, h, 0.03, mat(C.board), 0, 0.72 - h / 2, 0))
    g.add(box(0.12, 0.3, 0.06, mat(C.metal), -0.36, 0.55, 0.03)) // IO shield
    g.position.set(0.05, 0, -D / 2 + 0.05)
    return { group: g, dir: [0, 0, 0.3] }
  },
  cpu: () => {
    const g = new THREE.Group()
    g.add(box(0.15, 0.15, 0.03, mat(C.metal, { metalness: 0.8, roughness: 0.3 })))
    g.position.set(0.0, 0.45, -D / 2 + 0.08)
    return { group: g, dir: [0, 0.05, 0.9] }
  },
  cooler: (p) => {
    const g = new THREE.Group()
    if (p.radiator) {
      // pump on the CPU + radiator fans on the front wall
      const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 24).rotateX(Math.PI / 2), mat(C.black))
      pump.position.set(0, 0.45, -D / 2 + 0.14)
      g.add(pump)
      for (let i = 0; i < p.radiator / 120; i++) g.add(fanRing(-W / 2 + 0.2, 0.62 - i * 0.38, -0.05))
    } else {
      const h = p.height / 400
      g.add(box(0.28, 0.3, h, mat(C.black), 0, 0.45, -D / 2 + 0.1 + h / 2))
      g.add(fanRing(0, 0.45, -D / 2 + 0.12 + h))
    }
    return { group: g, dir: [0, 0.1, 1.0] }
  },
  memory: (p) => {
    const g = new THREE.Group()
    for (let i = 0; i < p.sticks; i++) g.add(box(0.025, 0.32, 0.08, mat(C.black), 0.18 + i * 0.045, 0.45, -D / 2 + 0.09))
    return { group: g, dir: [0, 0.15, 0.65] }
  },
  gpu: (p) => {
    const g = new THREE.Group()
    const len = (p.length / 336) * 0.85
    g.add(box(len, 0.13, 0.32, mat(C.black)))
    g.add(box(len * 0.95, 0.015, 0.3, mat(C.glow, { emissive: C.glow, emissiveIntensity: 0.35 }), 0, -0.07, 0))
    g.position.set(-W / 2 + 0.05 + len / 2, 0.02, -0.18)
    return { group: g, dir: [0, 0, 0.7] }
  },
  storage: () => {
    const g = new THREE.Group()
    g.add(box(0.22, 0.06, 0.02, mat(C.black)))
    g.position.set(0.02, 0.18, -D / 2 + 0.08)
    return { group: g, dir: [0, -0.05, 0.5] }
  },
  psu: () => {
    const g = new THREE.Group()
    g.add(box(0.48, 0.3, 0.55, mat(C.black)))
    g.position.set(-W / 2 + 0.32, -H / 2 + 0.19, 0.05)
    return { group: g, dir: [0, -0.2, 0.6] }
  },
}

const CAMERA_HOME = new THREE.Vector3(3.0, 1.5, 4.0)

export default function PcModel({ parts, explode }) {
  const mountRef = useRef(null)
  const api = useRef(null)

  // scene setup, once
  useEffect(() => {
    const mount = mountRef.current
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.add(new THREE.HemisphereLight(0xffffff, 0xb4b9c8, 2.2))
    const sun = new THREE.DirectionalLight(0xffffff, 1.8)
    sun.position.set(3, 4, 5)
    scene.add(sun)
    const fill = new THREE.DirectionalLight(0xffffff, 1.2) // lights the open side so the inside reads
    fill.position.set(-1, 1, 5)
    scene.add(fill)

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
    camera.position.copy(CAMERA_HOME)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enablePan = false
    controls.enableZoom = false // the +/- buttons zoom; the wheel keeps scrolling the page
    controls.minDistance = 2.5
    controls.maxDistance = 8

    const state = { items: {}, explode: 0, explodeTarget: 0, raf: 0 }

    const render = () => renderer.render(scene, camera)
    const tick = () => {
      let moving = Math.abs(state.explodeTarget - state.explode) > 0.001
      state.explode += (state.explodeTarget - state.explode) * 0.18
      for (const it of Object.values(state.items)) {
        if (it.appear < 0.999) {
          it.appear += (1 - it.appear) * 0.14
          moving = true
        } else it.appear = 1
        const a = it.appear
        const [dx, dy, dz] = it.dir
        it.group.position.set(
          it.home.x + dx * state.explode,
          it.home.y + dy * state.explode + (1 - a) * 0.8,
          it.home.z + dz * state.explode,
        )
        it.group.scale.setScalar(0.85 + 0.15 * a)
      }
      render()
      state.raf = moving ? requestAnimationFrame(tick) : 0
    }
    const kick = () => {
      if (!state.raf) state.raf = requestAnimationFrame(tick)
    }
    controls.addEventListener('change', kick)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      kick()
    }
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    const dispose = (group) =>
      group.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose()
      })

    api.current = {
      setParts(next) {
        for (const key of Object.keys(builders)) {
          const part = next[key]
          const cur = state.items[key]
          if (cur && cur.id === part?.id) continue
          if (cur) {
            scene.remove(cur.group)
            dispose(cur.group)
            delete state.items[key]
          }
          if (part) {
            const { group, dir } = builders[key](part)
            state.items[key] = { id: part.id, group, dir, home: group.position.clone(), appear: 0 }
            scene.add(group)
          }
        }
        kick()
      },
      setExplode(v) {
        state.explodeTarget = v
        kick()
      },
      zoom(f) {
        const d = THREE.MathUtils.clamp(camera.position.length() * f, controls.minDistance, controls.maxDistance)
        camera.position.setLength(d)
        controls.update()
      },
      reset() {
        camera.position.copy(CAMERA_HOME)
        controls.target.set(0, 0, 0)
        controls.update()
      },
    }

    return () => {
      cancelAnimationFrame(state.raf)
      ro.disconnect()
      controls.dispose()
      Object.values(state.items).forEach((it) => dispose(it.group))
      renderer.dispose()
      mount.removeChild(renderer.domElement)
      api.current = null
    }
  }, [])

  useEffect(() => {
    api.current?.setParts(parts)
  }, [parts])

  useEffect(() => {
    api.current?.setExplode(explode / 100)
  }, [explode])

  const controlsUi = [
    { Icon: Plus, label: 'Zoom in', run: () => api.current?.zoom(0.85) },
    { Icon: Minus, label: 'Zoom out', run: () => api.current?.zoom(1.18) },
    { Icon: RotateCcw, label: 'Reset view', run: () => api.current?.reset() },
  ]

  return (
    <div className="relative h-56 cursor-grab active:cursor-grabbing">
      <div ref={mountRef} className="absolute inset-0" />
      <div className="absolute top-2 right-0 flex flex-col gap-2">
        {controlsUi.map(({ Icon, label, run }) => (
          <button
            key={label}
            onClick={run}
            aria-label={label}
            data-cursor=""
            className="grid h-7 w-7 place-items-center rounded-full text-ink/50 transition-colors hover:bg-black/5 hover:text-ink"
          >
            <Icon size={14} />
          </button>
        ))}
      </div>
    </div>
  )
}
