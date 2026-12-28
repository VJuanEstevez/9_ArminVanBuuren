# Armin, Simply the best

Página de fan de Armin van Buuren con su trayectoria, seis sesiones en directo y diez canciones imprescindibles, desarrollada con HTML, CSS y JavaScript vanilla sobre Vite.

## Demo

- Demo en vivo: <https://vjuanestevez.github.io/9_ArminVanBuuren/>
- Desarrollo local: <http://localhost:5173/> al ejecutar `pnpm dev`.

## Features

- Portada con imagen de fondo, presentación del DJ y acciones principales.
- Botón «Sorpréndeme» que salta a una sesión o canción aleatoria y transfiere el foco.
- Trayectoria biográfica y línea temporal desde 1976 hasta 2025.
- Seis sesiones en directo: ASOT, Tomorrowland, festivales y un set de clásicos.
- Diez canciones esenciales con año, disco, artistas invitados y contexto.
- Reproductores de YouTube con fachada de miniatura: el iframe solo se carga al pulsar.
- Enlaces a la web oficial, A State of Trance, Armada Music, YouTube, Spotify e Instagram.
- Cabecera fija con navegación, menú móvil y resaltado de la sección visible mediante scroll spy.
- Botón de volver arriba y animaciones de revelado al hacer scroll.
- Formas de onda decorativas generadas con JavaScript.
- Contenido estático visible sin JavaScript; solo los vídeos requieren JavaScript e interacción.
- SEO completo: canonical, Open Graph, Twitter Card, datos estructurados JSON-LD, `robots.txt` y `sitemap.xml`.

## Tech Stack

- HTML5 semántico.
- CSS nativo con nesting, variables CSS y medidas `rem`.
- JavaScript vanilla mediante módulos ESM.
- Vite.
- YouTube embeds con dominio `youtube-nocookie.com`.
- JSON-LD con `MusicGroup` e `ItemList`.
- Google Fonts con `preconnect` y `display=swap`.
- pnpm, oxlint, stylelint y oxfmt para el flujo de trabajo.

## Architecture

```
src/
├─ index.html              Marcado semántico y contenido de la página
├─ main.js                 Punto de entrada: estilos e inicialización
├─ favicon.svg
├─ css/
│  ├─ main.css             Importa el resto de capas en orden
│  ├─ base.css             Variables, reset y tipografía
│  ├─ utilities.css        Helpers, botones e icono de YouTube
│  ├─ header.css           Skip link, cabecera, navegación y menú móvil
│  ├─ hero.css             Portada y formas de onda
│  ├─ layout.css           Secciones, trayectoria, enlaces y pie
│  ├─ cards.css            Sesiones y tarjetas de enlace
│  ├─ embed.css            Fachada lazy de YouTube
│  ├─ tracks.css           Listado de canciones
│  ├─ states.css           Revelado al scroll, :target y movimiento reducido
│  └─ responsive.css       Puntos de ruptura y panel móvil
├─ modules/
│  ├─ embeds.js            Fachadas de vídeo y carga diferida del iframe
│  ├─ mobile-menu.js       Apertura y cierre del menú móvil
│  ├─ scroll-spy.js        Marca con aria-current la sección visible
│  ├─ scroll-top.js        Botón de volver arriba
│  ├─ surprise.js          Salto aleatorio a una sesión o canción
│  └─ waveform.js          Barras decorativas del hero
└─ public/
   ├─ robots.txt           Directivas para rastreadores
   └─ sitemap.xml          Mapa de sitio
```

La página prioriza el HTML estático y el progressive enhancement. El contenido principal está en `index.html`; los módulos añaden comportamiento sin construir la interfaz desde JavaScript. Cada módulo se inicializa una sola vez desde `main.js` y se apoya en delegación de eventos o en `IntersectionObserver` cuando corresponde.

## Accessibility

- Enlace para saltar al contenido y landmarks semánticos (`header`, `nav`, `main`, `footer`).
- Jerarquía de encabezados consistente y listas semánticas para sesiones, canciones y enlaces.
- Menú móvil con `aria-expanded`, `aria-controls` y etiqueta dinámica.
- Scroll spy con `aria-current="location"` en la sección visible.
- Fachadas de vídeo implementadas como botones con nombre accesible; los iframes solo aparecen tras la interacción.
- Foco transferido al elemento destino del botón «Sorpréndeme».
- Texto oculto para enlaces externos y controles que solo muestran iconos.
- Soporte de `prefers-reduced-motion` en revelados, scroll suave y animaciones decorativas.
- Foco visible y contraste WCAG AA en todo el sitio.

## Testing

No hay pruebas automatizadas en el repositorio. Las comprobaciones disponibles son:

```bash
pnpm check   # oxlint + stylelint + comprobación de formato
pnpm fix     # corrige lint y formato
```

La verificación manual cubre la navegación con teclado, el menú móvil, el scroll spy, la carga de cada vídeo, el botón «Sorpréndeme», el modo de movimiento reducido y la visualización sin JavaScript.

## Performance

- HTML estático y JavaScript mínimo, sin frameworks ni dependencias de runtime.
- Miniaturas de YouTube con `loading="lazy"` y detección de la versión de alta resolución con fallback.
- Iframes cargados solo al pulsar y servidos desde `youtube-nocookie.com`.
- `preconnect` a Google Fonts y `preload` de la imagen principal según el ancho de pantalla.
- Animaciones y revelados basados en CSS, con respeto por el movimiento reducido.
- Scroll spy con `requestAnimationFrame` y listener pasivo.
- Build estático de Vite optimizado para GitHub Pages.

## Installation

Requiere Node.js y pnpm.

```bash
pnpm install
pnpm dev
```

El servidor de desarrollo se abre en <http://localhost:5173/>.

```bash
pnpm build     # genera dist/
pnpm deploy    # compila y publica dist/ en GitHub Pages
```

No necesita variables de entorno ni claves de API.

## Future improvements

- Gestionar el contenido desde un CMS o archivo de datos externo.
- Ampliar la discografía y las sesiones con contenido verificable.
- Internacionalización de la página.
- Imágenes responsive en AVIF/WebP con distintos tamaños.
- Analítica respetuosa con la privacidad.
- Pruebas automatizadas de accesibilidad y enlaces.
- Modo offline o instalación como PWA.
