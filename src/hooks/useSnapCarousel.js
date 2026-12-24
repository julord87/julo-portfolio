import { useEffect, useRef, useState } from "react";

// Desplazamiento que deja un slide en su punto de anclaje (centro o borde izquierdo)
const slideOffset = (track, slide, align) =>
  align === "center"
    ? slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2
    : slide.offsetLeft - track.firstElementChild.offsetLeft;

// El slide activo es el mas cercano al anclaje
const nearestIndex = (track, align) => {
  let nearest = 0;
  let best = Infinity;
  [...track.children].forEach((slide, i) => {
    const distance = Math.abs(slideOffset(track, slide, align) - track.scrollLeft);
    if (distance < best) {
      best = distance;
      nearest = i;
    }
  });
  return nearest;
};

// Cuantos slides entran a la vez: define cuantas paradas tiene el carrusel
const slidesPerView = (track) => {
  const [a, b] = track.children;
  if (!a || !b) return 1;
  return Math.max(1, Math.round(track.clientWidth / (b.offsetLeft - a.offsetLeft)));
};

// Carrusel con scroll-snap nativo: el navegador hace el swipe, esto sincroniza flechas y puntos
export function useSnapCarousel(total, align = "center") {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [stops, setStops] = useState(total);
  // Destino de un scroll lanzado por flecha o punto: mientras viaja no se pisa el indice activo
  const targetRef = useRef(null);

  const goTo = (index) => {
    const track = trackRef.current;
    const i = (index + stops) % stops;
    setActive(i);
    targetRef.current = i;
    track.scrollTo({ left: slideOffset(track, track.children[i], align) });
  };

  // Si el usuario toma el control a mitad de camino, manda su scroll
  const releaseTarget = () => { targetRef.current = null; };

  // Al montar y al cambiar el ancho: recalcular paradas y slide activo
  useEffect(() => {
    const track = trackRef.current;
    const sync = () => {
      const count = total - slidesPerView(track) + 1;
      setStops(count);
      setActive(Math.min(nearestIndex(track, align), count - 1));
    };
    sync();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(sync);
    ro.observe(track);
    return () => ro.disconnect();
  }, [total, align]);

  const onScroll = () => {
    const nearest = Math.min(nearestIndex(trackRef.current, align), stops - 1);
    if (targetRef.current !== null) {
      if (nearest === targetRef.current) targetRef.current = null;
      return;
    }
    if (nearest !== active) setActive(nearest);
  };

  const trackProps = {
    ref: trackRef,
    onScroll,
    onPointerDown: releaseTarget,
    onTouchStart: releaseTarget,
    onWheel: releaseTarget,
    onKeyDown: releaseTarget,
    tabIndex: 0,
  };

  return { trackProps, active, stops, goTo };
}
