import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useT } from "../hooks/useLocale";
import { useSnapCarousel } from "../hooks/useSnapCarousel";
import Card from "./Card";

// Producciones en una fila deslizable: 3 a la vista en desktop, 2 en tablet, 1 y la siguiente asomada en movil
const EventsCarousel = ({ works }) => {
  const t = useT();
  const { trackProps, active, stops, goTo } = useSnapCarousel(works.length, "start");

  return (
    <section className="events-carousel" aria-roledescription="carousel" aria-label={t.events}>
      <div {...trackProps} className="events-track" aria-label={t.events}>
        {works.map((work, i) => (
          <div key={work.id} className="events-slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${works.length}`}>
            <Card
              title={work.title}
              img={work.img}
              description={work.description}
              tools={work.tools}
              videolink={work.videolink}
              subtitle={work.subtitle}
              fullDescription={work.fullDescription}
            />
          </div>
        ))}
      </div>

      <div className="events-controls">
        <button type="button" className="events-arrow" onClick={() => goTo(active - 1)} aria-label={t.prevEvent}>
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <div className="quotes-dots events-dots">
          {Array.from({ length: stops }, (_, i) => (
            <button key={i} type="button" onClick={() => goTo(i)} aria-label={`${t.goToEvent} ${i + 1}`} aria-current={i === active}>
              <span />
            </button>
          ))}
        </div>
        <button type="button" className="events-arrow" onClick={() => goTo(active + 1)} aria-label={t.nextEvent}>
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
};

export default EventsCarousel;
