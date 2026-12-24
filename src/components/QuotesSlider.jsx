import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useData, useT } from "../hooks/useLocale";
import { useSnapCarousel } from "../hooks/useSnapCarousel";
import QuoteCard from "./QuoteCard";

// Carrusel con scroll-snap nativo: swipe en movil, flechas en desktop ancho y puntos siempre
function QuotesSlider() {
  const { quotesDb } = useData();
  const t = useT();
  const total = quotesDb.length;
  const { trackProps, active, goTo } = useSnapCarousel(total);

  return (
    <section className="quotes-carousel max-w-6xl mx-auto" aria-roledescription="carousel" aria-label={t.testimonials}>
      <div {...trackProps} className="quotes-track" aria-label={t.testimonials}>
        {quotesDb.map((quote, i) => (
          <div
            key={quote.id}
            className={`quotes-slide ${i === active ? 'is-active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${total}`}
          >
            <QuoteCard name={quote.name} quote={quote.quote} img={quote.img} linkedin={quote.linkedin} />
          </div>
        ))}
      </div>

      <button type="button" className="quotes-arrow prev" onClick={() => goTo(active - 1)} aria-label={t.prevQuote}>
        <ChevronLeftIcon className="h-6 w-6" />
      </button>
      <button type="button" className="quotes-arrow next" onClick={() => goTo(active + 1)} aria-label={t.nextQuote}>
        <ChevronRightIcon className="h-6 w-6" />
      </button>

      <div className="quotes-dots">
        {quotesDb.map((quote, i) => (
          <button
            key={quote.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`${t.goToQuote} ${i + 1}`}
            aria-current={i === active}
          >
            <span />
          </button>
        ))}
      </div>
    </section>
  );
}

export default QuotesSlider;
