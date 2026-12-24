import WorkAreaTitleCard from "./WorkAreaTitleCard"
import EventsCarousel from "./EventsCarousel"
import { useData } from "../hooks/useLocale"
import MusicProducerSection from "./MusicProducerSection"
import TechDesignSection from "./TechDesignSection"


const TechnicalProducerSection = () => {
  const { areaDb, techWorksDb } = useData()
  const WorkAreaInfo = areaDb[2]

  return (
    <div className="max-w-6xl mx-auto mt-16">
        <WorkAreaTitleCard
            title={WorkAreaInfo.title}
            heading={WorkAreaInfo.heading}
            description={WorkAreaInfo.description}
        />

        <EventsCarousel works={techWorksDb} />

        <TechDesignSection />

        <MusicProducerSection />
    </div>
  )
}

export default TechnicalProducerSection
