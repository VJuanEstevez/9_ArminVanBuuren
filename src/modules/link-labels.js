/**
 * Da un nombre accesible único a cada enlace de icono (YouTube) basado en
 * el título de la tarjeta o sesión a la que pertenece, evitando que varios
 * enlaces tengan el mismo texto pero destinos distintos.
 */
export function initLinkLabels() {
  document.querySelectorAll(".icon-link").forEach((link) => {
    const card = link.closest(".session, .track, .link-card");
    const heading = card?.querySelector("h3, .link-card__name");
    const title = heading?.textContent?.trim();

    if (title) {
      link.setAttribute(
        "aria-label",
        `Ver «${title}» en YouTube (se abre en una pestaña nueva)`
      );
    }
  });
}
