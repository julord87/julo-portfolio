import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useT } from '../hooks/useLocale'

// Visor 3D liviano: se carga recien al pedir "Ver en 3D" (chunk aparte). Todo local, sin CDN.
// view: { position, target, limits } en metros, eje Y arriba (export de Blender)
export default function ModelViewer({ src, view }) {
  const mountRef = useRef(null)
  const t = useT()
  const [status, setStatus] = useState('loading')
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      setStatus('error')
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.AgXToneMapping
    renderer.toneMappingExposure = 1.0
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x05050a)
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture
    scene.environmentIntensity = 0.08
    scene.add(new THREE.HemisphereLight(0x8a8cff, 0x1a1020, 0.25))
    // Luz frontal desde FOH sobre el escenario
    const front = new THREE.DirectionalLight(0xfff1e0, 1.1)
    front.position.set(0, 12, 25)
    scene.add(front)

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200)
    camera.position.set(...view.position)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(...view.target)
    controls.enableDamping = true
    controls.minDistance = view.limits.minDistance
    controls.maxDistance = view.limits.maxDistance
    controls.minPolarAngle = view.limits.minPolar
    controls.maxPolarAngle = view.limits.maxPolar
    controls.minAzimuthAngle = -view.limits.azimuth
    controls.maxAzimuthAngle = view.limits.azimuth
    const box = view.limits.targetBox
    const clampTarget = () => {
      controls.target.x = THREE.MathUtils.clamp(controls.target.x, box[0][0], box[1][0])
      controls.target.y = THREE.MathUtils.clamp(controls.target.y, box[0][1], box[1][1])
      controls.target.z = THREE.MathUtils.clamp(controls.target.z, box[0][2], box[1][2])
    }
    controls.addEventListener('change', clampTarget)
    // La ayuda se oculta al primer gesto
    controls.addEventListener('start', () => setTouched(true))
    // La camara no sale de la sala (paredes y techo taparian todo)
    const room = view.limits.cameraBox
    const clampCamera = () => {
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, room[0][0], room[1][0])
      camera.position.y = THREE.MathUtils.clamp(camera.position.y, room[0][1], room[1][1])
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, room[0][2], room[1][2])
    }
    controls.update()

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    const observer = new ResizeObserver(resize)
    observer.observe(mount)
    resize()

    let disposed = false
    new GLTFLoader().load(
      src,
      (gltf) => {
        if (disposed) return
        // Haces de los Sharpy: sin escribir profundidad para que no se tapen entre si
        gltf.scene.traverse((obj) => {
          if (obj.material?.name?.startsWith('WEB_Haz')) obj.material.depthWrite = false
        })
        scene.add(gltf.scene)
        setStatus('ready')
      },
      undefined,
      () => !disposed && setStatus('error'),
    )

    renderer.setAnimationLoop(() => {
      controls.update()
      clampCamera()
      renderer.render(scene, camera)
    })

    return () => {
      disposed = true
      renderer.setAnimationLoop(null)
      observer.disconnect()
      controls.dispose()
      scene.traverse((obj) => {
        obj.geometry?.dispose()
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
        mats.forEach((m) => {
          if (!m) return
          Object.values(m).forEach((v) => v?.isTexture && v.dispose())
          m.dispose()
        })
      })
      envTexture.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [src, view])

  return (
    <div className="model-viewer rounded-xl shadow-lg">
      <div ref={mountRef} className="model-viewer-canvas" data-status={status} />
      {status !== 'ready' && (
        <p className="model-viewer-status" role="status">
          {status === 'error' ? t.no3d : t.loading3d}
        </p>
      )}
      {status === 'ready' && !touched && <p className="model-viewer-hint">{t.hint3d}</p>}
    </div>
  )
}
