import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useModal } from '../hooks/useModal';
import { useT } from '../hooks/useLocale';

// three.js va en un chunk aparte: solo se descarga al tocar "Ver en 3D"
const ModelViewer = lazy(() => import('./ModelViewer'));

// <dialog> nativo: showModal() da foco atrapado, Esc y fondo inerte sin librerias
export default function Modal() {
  const { state, dispatch } = useModal();
  const t = useT();
  const dialogRef = useRef(null);
  const data = state.data;
  const [show3d, setShow3d] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (state.modal && !dialog.open) dialog.showModal();
    if (!state.modal && dialog.open) dialog.close();
    // Cada apertura arranca en las imagenes; al cerrar se libera el visor 3D
    setShow3d(false);
  }, [state.modal, data]);

  const close = () => dispatch({ type: 'CLOSE_MODAL' });

  // Click en el fondo (fuera del panel) cierra
  const handleClick = (e) => {
    if (e.target === dialogRef.current) close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      onClose={close}
      onClick={handleClick}
      aria-labelledby="modal-title"
    >
      {data &&
        <div className="modal relative overflow-hidden px-4 pt-5 pb-4 text-left sm:p-6">
          <button type="button" className="icon-btn modal-close" onClick={close} aria-label={t.close} title={t.close}>
            <XMarkIcon className="h-6 w-6" />
          </button>
          <h3 id="modal-title" className="text-gray-900 text-4xl font-extrabold my-5 text-center">
            {data.title} <span className='modal-subtitle-color'>{data.subtitle}</span>
          </h3>
          {show3d && data.model ? (
            <Suspense fallback={<div className="model-viewer rounded-xl shadow-lg"><p className="model-viewer-status" role="status">{t.loading3d}</p></div>}>
              <ModelViewer src={data.model} view={data.modelView} />
            </Suspense>
          ) : (
            <>
              <img src={data.img} alt={data.title} className='rounded-xl shadow-lg' />
              {data.gallery?.map((src) => (
                <img key={src} src={src} alt={data.title} loading="lazy" className='rounded-xl shadow-lg mt-3' />
              ))}
            </>
          )}
          {data.model &&
            <div className="flex justify-center mt-4">
              <button type="button" className="view-3d-btn" onClick={() => setShow3d((v) => !v)} aria-pressed={show3d}>
                {show3d ? t.viewImages : t.view3d}
              </button>
            </div>
          }
          <p className="text-gray-500 text-xs my-3 mr-2 text-right font-light italic">
            * {data.description}
          </p>
          <p className="text-gray-600 text-sm my-5 text-justify font-light">
            {'>'} {data.fullDescription}
          </p>
          <div className="flex justify-end gap-2 my-3 mr-4">
            {data.repolink &&
              <a href={data.repolink} target="_blank" rel="noopener noreferrer" aria-label={`${data.title} repository`}>
                <img src="/svg/github.svg" className="h-7 w-7" alt="" />
              </a>
            }
            {data.repolink && data.link &&
              <a href={data.link} target="_blank" rel="noopener noreferrer" aria-label={`${data.title} link`}>
                <img src="/svg/link.svg" className="h-7 w-7" alt="" />
              </a>
            }
            {data.videolink &&
              <a href={data.videolink} target="_blank" rel="noopener noreferrer" aria-label={`${t.watchVideo}: ${data.title}`}>
                <img src="/svg/youtube.svg" className="h-7 w-7" alt="" />
              </a>
            }
          </div>
        </div>
      }
    </dialog>
  )
}
