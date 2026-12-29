import { PlayIcon } from "@heroicons/react/24/solid"
import ToolIcon from "./ToolIcon"
import { useModal } from "../hooks/useModal";
import { useT } from "../hooks/useLocale";

// Versiones livianas generadas junto a cada imagen (-640, y -960 si el original es mas ancho)
const NO_960 = ['/img/rolling-stones.webp']
const cardSrcSet = (img) => {
    const variant = (w) => `${img.replace(/\.webp$/, `-${w}.webp`)} ${w}w`
    return [variant(640), !NO_960.includes(img) && variant(960), `${img} 1200w`].filter(Boolean).join(', ')
}

const Card = ({title, img, description, tools, videolink, link, repolink, subtitle, fullDescription}) => {
    
    const { dispatch } = useModal();
    const t = useT();

    const handleClick = () => {
        dispatch({ type: 'OPEN_MODAL', payload: { title, img, description, videolink, fullDescription, subtitle, repolink, link } })
    }

    return (
        <div className="card-2 mb-3 px-2 pb-6 mx-2 to-fade-in">
            <div>
            <div className="mt-2">
                <h3 className="Subtitle-9999">
                    {link ? (
                        <a href={link} target="_blank" rel="noopener noreferrer" className="hover:underline">{title}</a>
                    ) : title}
                </h3>
                {subtitle && <p className="Subtitle-9998">{subtitle}</p>}
            </div>


                {img && (repolink || videolink) &&
                    <div className="w-full p-5 mb-6">
                        <button type="button" className={`img-btn ${videolink ? 'has-video' : ''}`} onClick={handleClick} aria-label={`${videolink ? t.watchVideo : t.openDetails}: ${title}`}>
                            <img
                                src={img}
                                srcSet={cardSrcSet(img)}
                                sizes="(min-width: 1024px) 330px, (min-width: 768px) calc(50vw - 80px), calc(100vw - 80px)"
                                loading="lazy"
                                className="w-full aspect-[8/5] object-cover border-slate-500 shadow-lg border-2 rounded-xl transition duration-300 ease-in-out transform hover:scale-105"
                                alt={`${title} ${subtitle ?? ''} - ${description}`.replace(/\s+\/\s*$/, '')}
                            />
                            {/* Con video: play al centro y etiqueta; el video se abre en el modal */}
                            {videolink && (
                                <>
                                    <span className="play-btn" aria-hidden="true"><PlayIcon className="h-7 w-7" /></span>
                                    <span className="video-tag" aria-hidden="true"><PlayIcon className="h-3 w-3" />{t.videoTag}</span>
                                </>
                            )}
                        </button>
                    </div>
                }

                <div className={`w-full ${repolink && img ? 'mb-6 border-b border-slate-400' : ''} ${!img ? 'mt-4' : ''}`}>
                    <p className="Description-9999 ml-4 pb-4 px-6 text-slate-600">{description}</p>
                </div>

                {(tools?.length > 0 || repolink) &&
                <div className="grid grid-cols-3">
                    <ul className="col-span-2">
                        {tools.map((tool) => (
                            <ToolIcon name={tool} key={tool} />
                        ))}
                    </ul>

                    {repolink &&
                        <div className="flex items-end justify-center h-full">
                            <a href={repolink} target="_blank" rel="noopener noreferrer">
                                <img src="/svg/github.svg" className="hover:opacity-100 opacity-80 h-7 w-7 mr-2" alt={`${title} repository`} />
                            </a>
                            <a href={link} target="_blank" rel="noopener noreferrer">
                                <img src="/svg/link.svg" className="hover:opacity-100 opacity-80 h-6 w-6" alt={`${title} link`} />
                            </a>
                        </div>
                    }
                </div>
                }
                
            </div>
        </div>
      )
}

export default Card