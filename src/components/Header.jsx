import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline'
import { useT } from '../hooks/useLocale'
import ThemeToggle from './ThemeToggle'
import LanguageSwitch from './LanguageSwitch'

const Header = () => {
    const t = useT()

    const handleEmailButtonClick = () => {
        window.open(`https://wa.me/+5491131291059?text=${encodeURIComponent(t.whatsappText)}`, "_blank", "noopener,noreferrer")
    };
    

  return (
    <>
        <section className="spikes rounded-t-2xl border border-gray-300 lg:p-3 max-w-6xl mx-auto p-2 mx2">
            <header>
                <div className="header-controls">
                    <LanguageSwitch />
                    <ThemeToggle />
                </div>
                <div className="text-3xl lg:grid lg:grid-cols-4 lg:gap-x-8 lg:items-center lg:mt-3">

                    <div className="col-span-1 w-auto py-8 pb-10 lg:mb-20 flex justify-end lg:justify-center sm: pr-6 xs:pr-0">
                        <img src="/img/profile.webp" alt={t.profileAlt} width="160" height="160" className="rounded-full shadow-2xl h-28 w-28 lg:h-40 lg:w-40 xs:mx-6" />
                    </div>

                    <div className="col-span-2 px-4 lg:p-0 font-extrabold text-5xl mb-10 md:text-5xl xl:text-6xl">
                        <h1>{'> '}{t.h1Intro} <span className="text-gray-600">{t.h1Roles}</span></h1>
                    </div>

                    <div className="col-span-1 p-4 text-center m-10 text-gray-600 border-2 border-gray-800 rounded-lg shadow-2xl lg:mr-8 bg-green-300 max-w-96 sm:mx-auto xs:mx-6">
                        <div className="flex items-center justify-center p-3">
                            <ChatBubbleLeftRightIcon className="h-6 w-6 text-gray-600" />
                        </div>
                        <p>{t.projectInMind}</p>
                        <div className="py-3">
                            <button className='mt-3' onClick={handleEmailButtonClick}>
                            <span className="button_top"> {t.getInTouch}
                            </span>
                            </button>
                        </div>
                    </div>
                    
                </div>
            </header>
        </section>
    </>
  )
}

export default Header
