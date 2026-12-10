# Portfolio de Franco Milazzo

Portfolio personal publicado en **https://franxzz.github.io**, en español (`/`) e inglés (`/en/`).

Hecho con [Astro](https://astro.build): genera HTML estático, sin JavaScript en el navegador, así que carga rápido y lo indexan bien los buscadores.

## Añadir un proyecto

Todos los proyectos están en un solo archivo: [`src/data/projects.json`](src/data/projects.json).
Para añadir uno, copia un bloque existente, pégalo donde quieras que aparezca (**el orden del archivo es el orden en la web**) y cambia los datos:

```json
{
  "id": "mi-proyecto",
  "title": "Mi proyecto",
  "type": "game",
  "status": "completed",
  "featured": true,
  "year": 2026,
  "description": { "es": "Descripción de 2 o 3 frases.", "en": "2–3 sentence description." },
  "image": "https://ejemplo.com/captura.png",
  "imageAlt": { "es": "Qué se ve en la imagen", "en": "What the image shows" },
  "tech": ["Unity", "C#"],
  "links": {
    "demo": "https://usuario.itch.io/mi-proyecto",
    "code": "https://github.com/FranXzz/mi-proyecto",
    "video": "https://www.youtube.com/watch?v=...",
    "website": "https://..."
  }
}
```

| Campo | Obligatorio | Qué es |
| --- | --- | --- |
| `id` | Sí | Identificador único en minúsculas y con guiones (`rotten-rails`). |
| `title` | Sí | Nombre del proyecto. |
| `type` | Sí | `game`, `app`, `web` o `tool`. Cambia la etiqueta y el texto del botón (Jugar / Demo). |
| `status` | No | `completed` (por defecto) o `in-progress`, que muestra «En desarrollo». |
| `featured` | No | `true` lo muestra en la cuadrícula principal; `false` (por defecto) lo pone en «Otros proyectos». |
| `year` | No | Año, se muestra junto al tipo. |
| `description` | Sí | Texto de la tarjeta en `es` y `en`. |
| `image` | Sí | URL de la imagen, o una ruta local (ver abajo). Mejor en formato 16:9. |
| `imageAlt` | Sí | Descripción de la imagen para lectores de pantalla, en `es` y `en`. |
| `tech` | Sí | Lista de tecnologías. |
| `links` | No | Cualquier combinación de `demo`, `code`, `video` y `website`. Solo aparecen los botones de los enlaces que pongas. |

**Imágenes locales:** guarda la imagen en `public/projects/` (por ejemplo `public/projects/mi-proyecto.webp`) y pon `"image": "/projects/mi-proyecto.webp"`. Usa `.webp` de unos 1200×675 px para que pese poco.

Si te equivocas en un campo (falta un texto en inglés, un enlace no es una URL, un `type` que no existe…), `npm run build` falla y te dice qué campo es, así que nunca se publica una web rota.

## Cambiar tus datos, experiencia o habilidades

- **Datos personales, enlaces, CV, experiencia, formación, cursos, habilidades e idiomas:** [`src/data/profile.ts`](src/data/profile.ts).
- **Textos de la interfaz** (titulares, botones, «Sobre mí», descripción para Google): [`src/i18n/ui.ts`](src/i18n/ui.ts).
- **CV descargable:** guarda el PDF en `public/` (por ejemplo `public/cv-franco-milazzo.pdf`) y en `profile.ts` cambia `cv: null` por `cv: { es: '/cv-franco-milazzo.pdf', en: '/cv-franco-milazzo.pdf' }`. Aparecerán botones «Descargar CV».

## Trabajar en local

Necesitas Node.js 22 o superior.

```bash
npm install
npm run dev       # http://localhost:4321 con recarga en vivo
npm run build     # comprueba tipos y datos, y genera dist/
npm run preview   # sirve dist/ para revisar el resultado final
```

## Publicación

Cada push a `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), que compila el sitio y lo publica en GitHub Pages. Cada pull request ejecuta [`ci.yml`](.github/workflows/ci.yml), que comprueba que compila.

Requisito (una sola vez): en **Settings → Pages → Build and deployment → Source** del repositorio, elegir **GitHub Actions**.

## Estructura

```
public/                 Archivos que se copian tal cual (favicon, robots.txt, imágenes, CV)
src/
  components/           Home (la página), ProjectCard, Icon
  data/projects.json    ← proyectos
  data/profile.ts       ← datos personales, experiencia, formación, skills
  i18n/ui.ts            ← textos de la interfaz en español e inglés
  layouts/Base.astro    <head>: SEO, Open Graph, hreflang, datos estructurados
  pages/                index.astro (es), en/index.astro (en), 404.astro
  styles/global.css     Colores, tipografía y estilos comunes (modo claro y oscuro automáticos)
  content.config.ts     Esquema que valida projects.json
```

## Buenas prácticas incluidas

- **Accesibilidad:** HTML semántico, enlace «Saltar al contenido», foco visible, textos alternativos, contraste AA, respeta `prefers-reduced-motion`.
- **Rendimiento:** 0 KB de JavaScript, sin fuentes externas, imágenes con `loading="lazy"` y tamaño reservado para evitar saltos.
- **SEO:** título y descripción por idioma, URL canónica, `hreflang`, Open Graph, datos estructurados `Person` (JSON-LD), `sitemap-index.xml` y `robots.txt`.
- **Responsive:** diseñado para móvil y escritorio; modo claro u oscuro según el sistema.
