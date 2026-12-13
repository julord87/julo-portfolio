import { useEffect, useState } from "react"
import WorkAreaTitleCard from "./WorkAreaTitleCard"
import { useData, useLocale, useT } from "../hooks/useLocale"
import { useTheme } from "../hooks/useTheme"

// Los reproductores de Spotify ponen cookies de terceros: se cargan solo si el visitante lo pide
const CONSENT_KEY = 'spotify-consent'

const SpotifyIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="spotify-icon"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14C9.6 9.9 15 10.56 18.72 12.84c.36.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z"/></svg>
)

const MusicProducerSection = () => {
  const { areaDb, musicWorksDb } = useData()
  const theme = useTheme()
  const t = useT()
  const locale = useLocale()
  const [loaded, setLoaded] = useState(false)
  const WorkAreaInfo = areaDb[1]

  // Se lee despues de hidratar: el HTML prerenderizado siempre sale sin reproductores
  useEffect(() => {
    try { if (localStorage.getItem(CONSENT_KEY) === 'yes') setLoaded(true) } catch { /* storage no disponible */ }
  }, [])

  const load = () => {
    setLoaded(true)
    try { localStorage.setItem(CONSENT_KEY, 'yes') } catch { /* storage no disponible */ }
  }

  return (
    <div className="max-w-6xl mx-auto mt-16">
        <WorkAreaTitleCard
            title={WorkAreaInfo.title}
            heading={WorkAreaInfo.heading}
            description={WorkAreaInfo.description}
        />
        <div className="spotify-card to-fade-in">
            <div className="grid grid-cols-1 gap-x-24 mt-4 space-y-2 md:grid-cols-2 lg:grid-cols-3 mx-3 items-baseline">
                {musicWorksDb.map((track) => {
                    const type = track.type ?? 'track'
                    return (
                    <div key={track.id} className="spotify-frame col-span-1 rounded-xl border-2 border-white shadow-lg overflow-hidden">
                        {loaded ? (
                            <iframe
                                title={`Spotify ${type} ${track.id}`}
                                src={`https://open.spotify.com/embed/${type}/${track.spotifyId}?utm_source=generator${theme === 'light' ? '' : '&theme=0'}`}
                                width="100%"
                                height="352"
                                allowFullScreen=""
                                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                                loading="lazy"
                            />
                        ) : (
                            <div className="spotify-placeholder">
                                <SpotifyIcon />
                                <button type="button" className="spotify-load" onClick={load}>{t.loadSpotify}</button>
                                <a className="spotify-open" href={`https://open.spotify.com/${type}/${track.spotifyId}`} target="_blank" rel="noopener noreferrer">{t.openInSpotify}</a>
                            </div>
                        )}
                    </div>
                    )
                })}
            </div>
            {!loaded && (
                <p className="spotify-notice">
                    {t.spotifyNotice} <a href={locale === 'es' ? '/privacy#es' : '/privacy'}>{t.privacy}</a>
                </p>
            )}
        </div>
    </div>
  )
}

export default MusicProducerSection
