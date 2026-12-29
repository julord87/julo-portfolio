import { useEffect, useRef } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useModal } from '../hooks/useModal';
import { useT } from '../hooks/useLocale';

// <dialog> nativo: showModal() da foco atrapado, Esc y fondo inerte sin librerias
export default function Modal() {
  const { state, dispatch } = useModal();
  const t = useT();
  const dialogRef = useRef(null);
  const data = state.data;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (state.modal && !dialog.open) dialog.showModal();
    if (!state.modal && dialog.open) dialog.close();
  }, [state.modal]);

  const close = () => dispatch({ type: 'CLOSE_MODAL' });
  const videoId = data?.videolink && new URL(data.videolink).searchParams.get('v');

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
          {/* Cabecera: titulo, lugar y fecha como dato secundario, rol como etiqueta */}
          <header className="modal-head">
            <h3 id="modal-title">{data.title}</h3>
            {data.subtitle && <p className="modal-meta">{data.subtitle.replace(/^\/\s*/, '')}</p>}
            {/* Rol corto (eventos) como etiqueta; una oracion (proyectos web) como texto */}
            {data.description && (
              <p className={data.description.length <= 45 ? 'modal-role' : 'modal-lede'}>{data.description.replace(/\s*\/$/, '')}</p>
            )}
          </header>
          {/* El iframe solo existe con el modal abierto: al cerrar se desmonta y el video se detiene */}
          {videoId && state.modal ? (
            <div className="modal-video rounded-xl shadow-lg">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1`}
                title={`${t.watchVideo}: ${data.title}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          ) : (
            <img src={data.img} alt={data.title} className='rounded-xl shadow-lg' />
          )}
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
              <a className="yt-link" href={data.videolink} target="_blank" rel="noopener noreferrer">
                {t.watchOnYoutube} <span aria-hidden="true">↗</span>
              </a>
            }
          </div>
        </div>
      }
    </dialog>
  )
}
