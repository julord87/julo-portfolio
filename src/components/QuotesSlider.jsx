import SlickModule from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useData } from "../hooks/useLocale";
import QuoteCard from "./QuoteCard";

// react-slick es CJS: en el build SSR (Node) el componente llega en .default
const Slider = SlickModule.default ?? SlickModule;

function QuotesSlider() {
  const { quotesDb } = useData();
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    initialSlide: 0,
    // Movil: sin flechas (quedan fuera de pantalla), se asoman las reseñas vecinas para invitar a deslizar
    responsive: [
      { breakpoint: 768, settings: { arrows: false, centerMode: true, centerPadding: '28px' } },
    ],
  };
  return (
    <div className="slider-container max-w-6xl mx-auto">
      <Slider {...settings}>
        {quotesDb.map(quote => (
          <QuoteCard
            key={quote.id}
            name={quote.name}
            quote={quote.quote}
            img={quote.img}
            linkedin={quote.linkedin}
          />
        ))}
      </Slider>
    </div>
  );
}

export default QuotesSlider;
