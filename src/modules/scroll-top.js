/**
 * Muestra el botón de volver arriba al superar el centinela (30rem) y
 * gestiona el scroll suave. IntersectionObserver evita leer `scrollY`
 * y forzar reflows en cada evento de scroll.
 */
export function initScrollTop() {
  const button = document.querySelector("[data-scroll-top]");

  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
  });

  const sentinel = document.querySelector("[data-scroll-top-sentinel]");

  if (!(sentinel instanceof HTMLElement) || !("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(([entry]) => {
    const pastSentinel = !entry.isIntersecting && entry.boundingClientRect.top < 0;
    const nextHidden = !pastSentinel;

    if (button.hidden !== nextHidden) {
      button.hidden = nextHidden;
    }
  });

  observer.observe(sentinel);
}
