# Explorador interactivo del DNI español

[![CI](https://github.com/jesustorres38/explorador-dni-3d/actions/workflows/ci.yml/badge.svg)](https://github.com/jesustorres38/explorador-dni-3d/actions/workflows/ci.yml)

Web de una sola página que muestra el DNI 4.0 en 3D. Al seleccionar cualquiera de sus partes se explica qué es y para qué se usa.

**Demo: [partesdeldni.com](https://partesdeldni.com)**

![Captura del explorador interactivo del DNI](docs/screenshot.png)

> Web informativa sin carácter oficial. No está vinculada a la Policía Nacional ni al Ministerio del Interior. Los datos de la tarjeta 3D son ficticios.

## Tecnologías

- [Three.js](https://threejs.org) para la escena 3D
- JavaScript sin framework, en módulos ES
- [Tailwind CSS 4](https://tailwindcss.com) y [Vite 6](https://vite.dev)
- `node:test`, ESLint y GitHub Actions

## Decisiones técnicas

- **Una sola región por parte.** Cada elemento define un rectángulo en coordenadas de 0 a 1 sobre su cara. De ahí salen el resaltado, la detección del clic y la posición del pin.
- **Clic por UV.** El raycasting devuelve la coordenada UV del punto pulsado, que se compara con esas regiones. No hacen falta mallas invisibles por cada zona.
- **Texturas en canvas.** El anverso y el reverso se dibujan por código, con datos ficticios y la marca «ESPÉCIMEN».
- **MRZ calculada.** Las tres líneas se generan en el formato TD1 de OACI 9303, con sus dígitos de control.
- **Contenido en el HTML.** Un plugin de Vite genera en build el glosario, las preguntas frecuentes, el JSON-LD, `sitemap.xml`, `robots.txt` y `llms.txt` a partir de los mismos datos que usa la escena.
- **Accesibilidad.** Los pines son botones HTML, se respeta `prefers-reduced-motion` y, sin WebGL, el contenido sigue disponible.

## Desarrollo

Requiere Node.js 22 o superior.

```bash
npm install
npm run dev      # servidor de desarrollo
npm run lint     # ESLint
npm test         # tests
npm run build    # build de producción en dist/
npm run preview  # sirve el build
```

Las etiquetas que necesitan una URL absoluta (canónica, Open Graph, sitemap) solo se generan si se define `SITE_URL`; hay un ejemplo en `.env.example`. En Netlify se usa automáticamente la URL del sitio.

Se puede enlazar a una parte con su id, por ejemplo `/#can` o `/#mrz`.

## Estructura

| Ruta | Contenido |
| --- | --- |
| `index.html` | Layout de la página |
| `src/data/` | Contenido: partes del DNI, preguntas frecuentes y fuentes |
| `src/state.js` | Estado global mínimo (parte seleccionada) |
| `src/three/` | Escena, tarjeta, controles, selección por clic y pines |
| `src/three/textures/` | Anverso y reverso dibujados en canvas, y cálculo de la MRZ |
| `src/ui/` | Inspector, barra de elementos, controles de vista y diálogo |
| `plugins/seo.js` | Plugin de Vite para el contenido estático y el SEO |
| `tests/` | Tests de la MRZ y de los datos |

Para añadir o mover una parte basta con editar `src/data/parts.js`.

## Créditos

- Imágenes del espécimen oficial del DNI (`src/assets/`): Gobierno de España, en dominio público según Wikimedia Commons ([anverso](https://commons.wikimedia.org/wiki/File:Spanish_ID_card_(front_side).webp), [reverso](https://commons.wikimedia.org/wiki/File:Spanish_ID_card_(back_side).webp)).
- El diseño visual partió de un prototipo generado con [Stitch](https://stitch.withgoogle.com).

## Licencia

Código bajo licencia [MIT](LICENSE) © 2026 Jesús Torres. La licencia no cubre las imágenes del espécimen.
