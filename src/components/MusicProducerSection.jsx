import WorkAreaTitleCard from "./WorkAreaTitleCard"
import { useData } from "../hooks/useLocale"
import { useTheme } from "../hooks/useTheme"


const MusicProducerSection = () => {
  const { areaDb, musicWorksDb } = useData()
  const theme = useTheme()
  const WorkAreaInfo = areaDb[1]

  return (
    <div className="max-w-6xl mx-auto mt-16">
        <WorkAreaTitleCard
            title={WorkAreaInfo.title}
            heading={WorkAreaInfo.heading}
            description={WorkAreaInfo.description}
        />
        <div className="spotify-card to-fade-in">
            <div className="grid grid-cols-1 gap-x-24 mt-4 space-y-2 md:grid-cols-2 lg:grid-cols-3 mx-3 items-baseline">
                {musicWorksDb.map((track) => (
                    <div key={track.id} className="spotify-frame col-span-1 rounded-xl border-2 border-white shadow-lg overflow-hidden">
                        <iframe
                            title={`Spotify ${track.type ?? 'track'} ${track.id}`}
                            src={`https://open.spotify.com/embed/${track.type ?? 'track'}/${track.spotifyId}?utm_source=generator${theme === 'light' ? '' : '&theme=0'}`}
                            width="100%"
                            height="352"
                            allowFullScreen=""
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>
        </div>
    </div>
  )
}

export default MusicProducerSection
