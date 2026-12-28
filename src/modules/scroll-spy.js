/**
 * Marca con `aria-current` el enlace de la sección visible.
 * Usa IntersectionObserver en lugar de leer `offsetTop` en cada scroll:
 * el navegador calcula las intersecciones sin reflows forzados.
 */
export function initScrollSpy() {
  const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));

  const sections = links
    .map((link) => {
      const target = link.getAttribute("href");
      const section = target ? document.querySelector(target) : null;

      return section instanceof HTMLElement ? { link, section } : null;
    })
    .filter((item) => item !== null);

  if (sections.length === 0 || !("IntersectionObserver" in window)) {
    return;
  }

  let currentLink = null;

  /**
   * @param {HTMLAnchorElement} link
   */
  const setCurrent = (link) => {
    if (link === currentLink) {
      return;
    }

    currentLink?.removeAttribute("aria-current");
    link.setAttribute("aria-current", "location");
    currentLink = link;
  };

  // Zona de observación: el 30% superior de la ventana, como el marcador anterior.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const item = sections.find(({ section }) => section === entry.target);

        if (item) {
          setCurrent(item.link);
        }
      });
    },
    { rootMargin: "0px 0px -70% 0px", threshold: 0 }
  );

  sections.forEach(({ section }) => observer.observe(section));
}
