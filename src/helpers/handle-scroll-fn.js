// Muestra con animacion los elementos .to-fade-in cuando entran en pantalla.
// Dentro de un carrusel se observa el carrusel entero: los slides fuera de vista
// (y los clones de slick) nunca intersectan y quedarian ocultos.
export function initScrollFadeIn() {
    const elements = [...document.querySelectorAll('.to-fade-in')];
    const reveal = (el) => el.classList.add('scroll-fade-in');

    if (!('IntersectionObserver' in window)) {
        elements.forEach(reveal);
        return () => {};
    }

    const targets = new Map();
    elements.forEach((el) => {
        const target = el.closest('.slick-slider') ?? el;
        if (!targets.has(target)) targets.set(target, []);
        targets.get(target).push(el);
    });

    // Lo que entra en pantalla en la misma tanda aparece en cascada
    const STAGGER_MS = 90;
    const observer = new IntersectionObserver((entries) => {
        entries
            .filter((entry) => entry.isIntersecting)
            .forEach((entry, i) => {
                targets.get(entry.target)?.forEach((el) => {
                    el.style.setProperty('--reveal-delay', `${i * STAGGER_MS}ms`);
                    reveal(el);
                });
                observer.unobserve(entry.target);
            });
    });

    targets.forEach((_, target) => observer.observe(target));
    return () => observer.disconnect();
}
