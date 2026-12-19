import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import WorkAreaTitleCard from './WorkAreaTitleCard'
import { useData, useT } from '../hooks/useLocale'

// three.js va en un chunk aparte y se pide cuando la seccion se acerca a la pantalla
const ModelViewer = lazy(() => import('./ModelViewer'))

const CAMERAS = [
  ['aerial', 'camAerial'],
  ['foh', 'camFoh'],
  ['stage', 'camStage'],
]

const TechDesignSection = () => {
  const { areaDb, techDesignDb } = useData()
  const t = useT()
  const area = areaDb[3]
  const project = techDesignDb[0]
  const stageRef = useRef(null)
  const [near, setNear] = useState(false)
  const [status, setStatus] = useState('idle')
  const [touched, setTouched] = useState(false)
  const [preset, setPreset] = useState('aerial')

  // Precarga: el visor arranca un poco antes de que la seccion entre en pantalla
  useEffect(() => {
    const el = stageRef.current
    if (!('IntersectionObserver' in window)) return setNear(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true)
        io.disconnect()
      }
    }, { rootMargin: '600px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const ready = status === 'ready'

  return (
    <section className="max-w-6xl mx-auto mt-16" aria-labelledby="tech-design-title">
      <WorkAreaTitleCard title={area.title} heading={area.heading} description={area.description} />

      <div className="card-2 mx-2 mb-5 p-4 sm:p-6 to-fade-in">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
          <div>
            <h3 id="tech-design-title" className="Subtitle-9999">{project.title}</h3>
            <p className="Subtitle-9998">{project.subtitle}</p>
          </div>
          <div className="stage-cams" role="group" aria-label={t.cameras}>
            {CAMERAS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="stage-cam-btn"
                aria-pressed={preset === id}
                disabled={!ready}
                onClick={() => setPreset(id)}
              >
                {t[label]}
              </button>
            ))}
          </div>
        </div>

        <div ref={stageRef} className="stage-viewer rounded-xl shadow-lg">
          {/* El render en Cycles hace de poster mientras carga el modelo */}
          <img
            src={project.poster}
            alt={`${project.title} ${project.subtitle}`}
            className={`stage-poster ${ready ? 'is-hidden' : ''}`}
            loading="lazy"
          />
          {near && (
            <Suspense fallback={null}>
              <ModelViewer
                src={project.model}
                view={project.modelView}
                preset={preset}
                onStatus={setStatus}
                onInteract={() => setTouched(true)}
              />
            </Suspense>
          )}
          {!ready && (
            <p className="model-viewer-status" role="status">
              {status === 'error' ? t.no3d : t.loading3d}
            </p>
          )}
          {ready && !touched && <p className="model-viewer-hint">{t.hint3d}</p>}
        </div>

        <dl className="stage-specs" aria-label={area.heading}>
          {project.specs.map((g) => (
            <div key={g.label} className={g.items.length > 3 ? 'is-wide' : undefined}>
              <dt>{g.label}</dt>
              {g.items.map((it) => <dd key={it}>{it}</dd>)}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default TechDesignSection
