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
  const [view, setView] = useState('3d')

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
          {project.plot && (
            <div className="stage-views" role="group" aria-label={t.views}>
              {[['3d', 'view3d'], ['plot', 'viewPlot']].map(([id, label]) => (
                <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                  {t[label]}
                </button>
              ))}
            </div>
          )}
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
          {/* Aviso de interaccion: no captura el puntero, el primer gesto llega al visor y lo oculta */}
          {ready && (
            <div className={`stage-hint ${touched ? 'is-hidden' : ''}`} aria-hidden={touched}>
              <div className="stage-hint-box">
                <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 24h10M6 24l4-4M6 24l4 4M42 24H32M42 24l-4-4M42 24l-4 4" />
                  <path d="M20 30V15a2.5 2.5 0 0 1 5 0v9m0-2a2.5 2.5 0 0 1 5 0v3m0-1a2.5 2.5 0 0 1 5 0v6c0 6-3.5 10-9 10h-1c-4 0-6-2-8-5l-4-6a2.4 2.4 0 0 1 4-2.6L20 30" />
                </svg>
                <p className="stage-hint-title">{t.move3d}</p>
                <p className="stage-hint-sub">{t.hint3d}</p>
              </div>
            </div>
          )}
          {/* El plano se superpone al visor: el modelo 3D sigue montado y no se recarga al volver */}
          {project.plot && view === 'plot' && (
            <a href={project.plot.pdf} target="_blank" rel="noopener noreferrer" className="stage-plot">
              <img
                src={project.plot.image}
                alt={`${t.plotTitle} - ${project.title} ${project.subtitle}`}
                width="2000"
                height="1385"
                decoding="async"
              />
            </a>
          )}
        </div>

        {/* Barra bajo el marco: camaras en 3D, descargas en el plano */}
        {view === '3d' ? (
          <div className="stage-cams stage-toolbar" role="group" aria-label={t.cameras}>
            {CAMERAS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="stage-cam-btn"
                aria-pressed={preset === id}
                disabled={!ready}
                onClick={() => { setPreset(id); setTouched(true) }}
              >
                {t[label]}
              </button>
            ))}
          </div>
        ) : (
          <div className="stage-toolbar stage-plot-bar">
            <p className="stage-plot-desc">{t.plotDesc}</p>
            <div className="stage-plot-links">
              <a className="stage-cam-btn" href={project.plot.pdf} target="_blank" rel="noopener noreferrer">{t.plotPdf}</a>
              <a className="stage-cam-btn" href={project.plot.dxf} download>{t.plotDxf}</a>
            </div>
          </div>
        )}

        <ul className="stage-stats">
          {project.stats.map((st) => (
            <li key={st.label}>
              <span className="stage-stat-value">{st.value}</span>
              <span className="stage-stat-label">{st.label}</span>
            </li>
          ))}
        </ul>

        <details className="stage-gear">
          <summary>{t.gearList}</summary>
          <dl className="stage-specs">
            {project.specs.map((g) => (
              <div key={g.label}>
                <dt>{g.label}</dt>
                <dd>{g.items.map((it) => <span key={it}>{it}</span>)}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>

    </section>
  )
}

export default TechDesignSection
