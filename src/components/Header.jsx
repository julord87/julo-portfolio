import { ArrowDownTrayIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline'
import { useLocale, useT } from '../hooks/useLocale'
import ThemeToggle from './ThemeToggle'
import LanguageSwitch from './LanguageSwitch'
import { whatsappUrl } from '../data/contact'

const Header = () => {
    const t = useT()
    const dossier = `/Julian_Martinez_Dossier_${useLocale() === 'es' ? 'ES' : 'EN'}.pdf`


  return (
    <>
        <section className="spikes rounded-t-2xl border border-gray-300 lg:p-3 max-w-6xl mx-auto p-2">
            <header>
                <div className="header-controls">
                    <LanguageSwitch />
                    <ThemeToggle />
                </div>
                <div className="text-3xl lg:grid lg:grid-cols-4 lg:gap-x-8 lg:items-center lg:mt-3">

                    <div className="col-span-1 w-auto py-8 pb-10 lg:mb-20 flex justify-end lg:justify-center pr-6 xs:pr-0">
                        <img src="/img/profile.webp" alt={t.profileAlt} width="160" height="160" className="rounded-full shadow-2xl h-28 w-28 lg:h-40 lg:w-40 xs:mx-6" />
                    </div>

                    <div className="col-span-2 px-4 lg:p-0 font-extrabold text-5xl mb-10 md:text-5xl xl:text-6xl">
                        <h1>{'> '}{t.h1Intro} <span className="text-gray-600">{t.h1Roles}</span></h1>
                        <p className="hero-also">{t.h1Also}</p>
                    </div>

                    <div className="col-span-1 p-4 text-center m-10 text-gray-600 border-2 border-gray-800 rounded-lg shadow-2xl lg:mr-8 bg-green-300 max-w-96 sm:mx-auto xs:mx-6">
                        <div className="flex items-center justify-center p-3">
                            <ChatBubbleLeftRightIcon className="h-6 w-6 text-gray-600" />
                        </div>
                        <p>{t.projectInMind}</p>
                        <div className="py-3">
                            <a className="cta-btn mt-3" href={whatsappUrl(t.whatsappText)} target="_blank" rel="noopener noreferrer">
                                <span className="button_top">{t.getInTouch}</span>
                            </a>
                        </div>
                        {/* Dossier de 2 paginas para reenviar: lo genera scripts/dossier.mjs */}
                        <a className="dossier-link" href={dossier} target="_blank" rel="noopener noreferrer">
                            <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
                            {t.dossier}
                        </a>
                    </div>

                </div>

                {/* Cifras clave: lo primero que mira un productor, antes de hacer scroll */}
                <ul className="hero-stats" aria-label={t.heroStatsLabel}>
                    {t.heroStats.map(([value, label]) => (
                        <li key={label}>
                            <span className="hero-stat-value">{value}</span>
                            <span className="hero-stat-label">{label}</span>
                        </li>
                    ))}
                </ul>
            </header>
        </section>
    </>
  )
}

export default Header
