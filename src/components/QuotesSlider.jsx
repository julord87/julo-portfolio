import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useData, useT } from "../hooks/useLocale";
import QuoteCard from "./QuoteCard";

const slideOffset = (track, slide) => slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;

// La reseña activa es la mas cercana al centro del carril
const nearestIndex = (track) => {
  let nearest = 0;
  let best = Infinity;
  [...track.children].forEach((slide, i) => {
    const distance = Math.abs(slideOffset(track, slide) - track.scrollLeft);
    if (distance < best) {
      best = distance;
      nearest = i;
    }
  });
  return nearest;
};

// Carrusel con scroll-snap nativo: swipe en movil, flechas en desktop ancho y puntos siempre
function QuotesSlider() {
  const { quotesDb } = useData();
  const t = useT();
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  // Destino de un scroll lanzado por flecha o punto: mientras viaja no se pisa el indice activo
  const targetRef = useRef(null);
  const total = quotesDb.length;

  const goTo = (index) => {
    const track = trackRef.current;
    const i = (index + total) % total;
    setActive(i);
    targetRef.current = i;
    track.scrollTo({ left: slideOffset(track, track.children[i]) });
  };

  // Si el usuario toma el control a mitad de camino, manda su scroll
  const releaseTarget = () => { targetRef.current = null; };

  // Si el usuario deslizo antes de que hidrate React, sincronizar al montar
  useEffect(() => {
    setActive(nearestIndex(trackRef.current));
  }, []);

  const handleScroll = () => {
    const nearest = nearestIndex(trackRef.current);
    if (targetRef.current !== null) {
      if (nearest === targetRef.current) targetRef.current = null;
      return;
    }
    if (nearest !== active) setActive(nearest);
  };

  return (
    <section className="quotes-carousel max-w-6xl mx-auto" aria-roledescription="carousel" aria-label={t.testimonials}>
      <div ref={trackRef} className="quotes-track" onScroll={handleScroll} onPointerDown={releaseTarget} onTouchStart={releaseTarget} onWheel={releaseTarget} onKeyDown={releaseTarget} tabIndex={0} aria-label={t.testimonials}>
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
