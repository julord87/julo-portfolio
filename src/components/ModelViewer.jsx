import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

const BG = 0x05050a

// El cono viene exportado al reves (ancho en el aparato, fino en el publico).
// Origen local = aparato (y = 0), extremo lejano en y < 0: se reasignan los radios.
const BEAM_NEAR_RADIUS = 0.07
const flipBeam = (geometry) => {
  const pos = geometry.attributes.position
  let minY = 0
  let maxR = 0
  for (let i = 0; i < pos.count; i++) {
    minY = Math.min(minY, pos.getY(i))
    maxR = Math.max(maxR, Math.hypot(pos.getX(i), pos.getZ(i)))
  }
  if (minY === 0 || maxR <= BEAM_NEAR_RADIUS) return
  const farRadius = maxR * 0.6
  const along = new Float32Array(pos.count)
  for (let i = 0; i < pos.count; i++) {
    const t = pos.getY(i) / minY
    along[i] = t
    const r = Math.hypot(pos.getX(i), pos.getZ(i))
    if (!r) continue
    const k = (BEAM_NEAR_RADIUS + (farRadius - BEAM_NEAR_RADIUS) * t) / r
    pos.setXYZ(i, pos.getX(i) * k, pos.getY(i), pos.getZ(i) * k)
  }
  pos.needsUpdate = true
  geometry.setAttribute('beamT', new THREE.BufferAttribute(along, 1))
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()
}

// Haz en humo: mas denso en el eje y transparente en los bordes (fresnel), aditivo,
// se disipa a lo largo del recorrido (beamT: 0 en el aparato, 1 en el extremo)
const beamMaterial = (color) => new THREE.ShaderMaterial({
  uniforms: { color: { value: color }, opacity: { value: 0.09 } },
  vertexShader: `
    attribute float beamT;
    varying vec3 vNormal;
    varying vec3 vView;
    varying float vT;
    void main() {
      vT = beamT;
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      vNormal = normalize(normalMatrix * normal);
      vView = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`,
  fragmentShader: `
    uniform vec3 color;
    uniform float opacity;
    varying vec3 vNormal;
    varying vec3 vView;
    varying float vT;
    void main() {
      float f = abs(dot(normalize(vNormal), normalize(vView)));
      float fade = pow(1.0 - vT, 1.6);
      gl_FragColor = vec4(color, opacity * pow(f, 3.0) * fade);
    }`,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  side: THREE.DoubleSide,
})
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2)

// Visor 3D del escenario (chunk aparte, todo servido desde el sitio, sin CDN).
// view: { presets: { nombre: { position, target } }, limits } en metros, eje Y arriba (export de Blender)
export default function ModelViewer({ src, view, preset, onStatus, onInteract }) {
  const mountRef = useRef(null)
  const apiRef = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    onStatus?.(status)
  }, [status, onStatus])

  useEffect(() => {
    const mount = mountRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    } catch {
      setStatus('error')
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    renderer.toneMapping = THREE.AgXToneMapping
    renderer.toneMappingExposure = 1.05
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(BG)
    // Niebla oscura: da profundidad y algo de "haze" a la sala
    scene.fog = new THREE.FogExp2(BG, 0.011)
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTexture
    scene.environmentIntensity = 0.05
    scene.add(new THREE.HemisphereLight(0x6f6cff, 0x140a18, 0.18))

    // Las pantallas LED iluminan el escenario y las primeras filas, como en los renders
    // (luces puntuales: RectAreaLight suma ~250 kB de tablas al bundle)
    ;[[-7, 0x7f7cff], [0, 0xc07cff], [7, 0xff7cc0]].forEach(([x, color]) => {
      const p = new THREE.PointLight(color, 22, 24, 1.4)
      p.position.set(x, 6.5, -2.4)
      scene.add(p)
    })
    // Calido desde FOH sobre el centro del escenario (el key de los recortes)
    const key = new THREE.SpotLight(0xffd9b0, 260, 40, 0.22, 0.6, 1.6)
    key.position.set(0, 11, 16)
    key.target.position.set(0, 0.9, 2.5)
    scene.add(key, key.target)

    const { presets, limits } = view
    const start = presets[preset] ?? Object.values(presets)[0]
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200)
    camera.position.set(...start.position)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.target.set(...start.target)
    controls.enableDamping = true
    controls.minDistance = limits.minDistance
    controls.maxDistance = limits.maxDistance
    controls.minPolarAngle = limits.minPolar
    controls.maxPolarAngle = limits.maxPolar
    const tb = limits.targetBox
    const cb = limits.cameraBox
    const clampTo = (v, b) => {
      v.x = THREE.MathUtils.clamp(v.x, b[0][0], b[1][0])
      v.y = THREE.MathUtils.clamp(v.y, b[0][1], b[1][1])
      v.z = THREE.MathUtils.clamp(v.z, b[0][2], b[1][2])
    }
    // Un gesto cancela cualquier viaje de camara en curso
    let tween = null
    controls.addEventListener('start', () => {
      tween = null
      onInteract?.()
    })
    controls.update()

    const composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.45, 0.35, 0.9)
    composer.addPass(bloom)
    composer.addPass(new OutputPass())

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount
      if (!w || !h) return
      renderer.setSize(w, h, false)
      composer.setSize(w, h)
      camera.aspect = w / h
      // En pantallas angostas abre el angulo para que entre el escenario completo
      camera.fov = camera.aspect < 1.5 ? 54 : 42
      camera.updateProjectionMatrix()
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)
    resize()

    // Fuera de pantalla no se dibuja (bateria y CPU)
    let visible = true
    const visObserver = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    visObserver.observe(mount)

    let disposed = false
    new GLTFLoader().load(
      src,
      (gltf) => {
        if (disposed) return
        gltf.scene.traverse((obj) => {
          const m = obj.material
          if (!m) return
          if (m.name?.startsWith('WEB_Haz')) {
            flipBeam(obj.geometry)
            obj.material = beamMaterial(m.color.clone())
            m.dispose()
            return
          }
          // Intensidades pensadas para Cycles: en tiempo real lavan el color y el bloom vela la imagen
          if (m.name === 'Monitor_Pantalla') m.emissiveIntensity *= 0.35
          if (m.name === 'LED' || m.name === 'LED_Central_KV') {
            m.emissiveIntensity = 1.3
            // Sin brillos especulares de las luces sobre la pantalla
            m.roughness = 1
            m.metalness = 0
          }
          if (m.name === 'LED_Tubo') m.emissiveIntensity = 2.5
          // Lo emisivo (LED, lentes, tubos) no se apaga con la niebla
          if (m.emissive && m.emissiveIntensity > 0 && m.emissive.getHex() !== 0) m.fog = false
        })
        scene.add(gltf.scene)
        setStatus('ready')
      },
      undefined,
      () => !disposed && setStatus('error'),
    )

    const clock = new THREE.Clock()
    renderer.setAnimationLoop(() => {
      const dt = clock.getDelta()
      if (!visible) return
      if (tween) {
        tween.t = Math.min(1, tween.t + dt / tween.duration)
        const k = ease(tween.t)
        camera.position.lerpVectors(tween.fromPos, tween.toPos, k)
        controls.target.lerpVectors(tween.fromTarget, tween.toTarget, k)
        if (tween.t >= 1) tween = null
      }
      controls.update()
      clampTo(controls.target, tb)
      clampTo(camera.position, cb)
      composer.render()
    })

    apiRef.current = {
      goTo(name) {
        const p = presets[name]
        if (!p) return
        tween = {
          t: 0,
          duration: 1.4,
          fromPos: camera.position.clone(),
          toPos: new THREE.Vector3(...p.position),
          fromTarget: controls.target.clone(),
          toTarget: new THREE.Vector3(...p.target),
        }
      },
    }

    return () => {
      disposed = true
      apiRef.current = null
      renderer.setAnimationLoop(null)
      resizeObserver.disconnect()
      visObserver.disconnect()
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
      composer.dispose()
      envTexture.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
    // preset solo define la camara inicial; los cambios posteriores viajan con goTo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, view])

  useEffect(() => {
    apiRef.current?.goTo(preset)
  }, [preset])

  return <div ref={mountRef} className="model-viewer-canvas" data-status={status} />
}
