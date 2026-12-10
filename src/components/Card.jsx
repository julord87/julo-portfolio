import ToolIcon from "./ToolIcon"
import { useModal } from "../hooks/useModal";
import { useT } from "../hooks/useLocale";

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
                {link ? (
                    <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="Subtitle-9999 hover:underline"
                    >
                    {title}
                    </a>
                ) : (
                    <h3 className="Subtitle-9999">{title}</h3>
                )}
                {subtitle && <p className="Subtitle-9998">{subtitle}</p>}
            </div>


                {repolink && img &&
                    <div className="w-full p-5 mb-6">
                        <img
                            src={img}
                            loading="lazy"
                            className="w-full aspect-[8/5] object-cover border-slate-500 shadow-lg border-2 rounded-xl transition duration-300 ease-in-out transform hover:scale-105 hover:cursor-pointer"
                            alt={`${title} ${subtitle ?? ''} - ${description}`.replace(/\s+\/\s*$/, '')}
                            onClick={handleClick}
                        />
                    </div>
                }

                {videolink && img &&
                    <div className="w-full p-5 mb-6">
                        <img
                        src={img}
                        loading="lazy"
                        className="w-full aspect-[8/5] object-cover border-slate-500 shadow-lg border-2 rounded-xl transition duration-300 ease-in-out transform hover:scale-105 hover:cursor-pointer"
                        alt={`${title} ${subtitle ?? ''} - ${description}`.replace(/\s+\/\s*$/, '')}
                        onClick={handleClick}
                        />
                    </div>
                }



                <div className={`w-full ${repolink && img ? 'mb-6 border-b border-slate-400' : ''} ${!img ? 'mt-4' : ''}`}>
                    <p className="Description-9999 ml-4 pb-4 px-6 text-slate-600">{description}</p>
                </div>

                <div className="grid grid-cols-3">
                    <div className="col-span-2">
                        {tools.map((tool) => (
                            <ToolIcon 
                                name={tool} 
                                key={tool} 
                            />
                        ))}
                    </div>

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

                {videolink &&
                    <div className="md:flex md:justify-center items-center w-full mb-4 grid grid-cols-3">
                        <span className="cols-span-1 Description-9999 text-slate-400 lg:hidden italic text-base mr-7">{`<`} {t.slide}</span>
                        <a href={videolink} target="_blank" rel="noopener noreferrer" className="flex items-center col-span-1">
                            <span className="Description-9999 text-slate-500">{t.watchVideo}{' '}</span>
                            <img src="/svg/youtube.svg" className="h-7 w-7 Description-9999 ml-2 hover:opacity-100 opacity-80" alt={`${title} video link`} />
                        </a>
                        <span className="Description-9999 text-slate-400 lg:hidden italic text-base ml-7">{t.slide} {`>`}</span>
                    </div>
                }
                
            </div>
        </div>
      )
}

export default Card