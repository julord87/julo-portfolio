import WorkAreaTitleCard from "./WorkAreaTitleCard"
import Card from "./Card"
import { useData } from "../hooks/useLocale"
import MusicProducerSection from "./MusicProducerSection"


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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {techWorksDb.map((work) => (
                <Card
                    key={work.id}
                    title={work.title}
                    img={work.img}
                    description={work.description}
                    tools={work.tools}
                    videolink={work.videolink}
                    subtitle={work.subtitle}
                    fullDescription={work.fullDescription}
                    gallery={work.gallery}
                    model={work.model}
                    modelView={work.modelView}
                    />
            ))}
        </div>

        <MusicProducerSection />
    </div>
  )
}

export default TechnicalProducerSection
