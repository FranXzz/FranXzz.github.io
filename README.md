# Franco Milazzo · Portfolio

Portfolio personal de **Franco Milazzo**, desarrollador de software junior en Cantabria (España). Reúne mis proyectos (videojuegos con Unity, aplicaciones con Java y APIs con Python), mi experiencia, formación y habilidades, con versión en español, inglés y portugués.

🔗 **https://franxzz.github.io**

## Tecnologías

- **[Astro](https://astro.build)**: generador de sitios estáticos. Cada página se compila a HTML en el momento del build.
- **TypeScript**: datos tipados y validación de contenido con colecciones de Astro y Zod.
- **CSS moderno** sin frameworks: variables, `color-mix()`, grid, animaciones con `@keyframes` y modo claro u oscuro automático.
- **JavaScript mínimo**, solo para las animaciones al hacer scroll, el brillo de las tarjetas y copiar el email al portapapeles.
- **GitHub Actions + GitHub Pages**: cada push a `main` compila y publica el sitio automáticamente.

## Cómo está hecho

- **Contenido separado del diseño**: los proyectos viven en un único JSON validado con un esquema, y los datos personales, la experiencia y las habilidades en un módulo TypeScript. Los textos de la interfaz están centralizados por idioma.
- **Multilingüe**: una sola plantilla genera `/` (español), `/en/` (inglés) y `/pt/` (portugués), enlazadas con `hreflang` y un selector de idioma desplegable.
- **Accesibilidad**: HTML semántico, enlace para saltar al contenido, foco visible, textos alternativos, contraste AA y respeto a `prefers-reduced-motion`. Sin JavaScript, todo el contenido sigue visible.
- **Rendimiento**: tipografía Hanken Grotesk autoalojada (sin depender de Google Fonts), sin librerías de UI, imágenes con carga diferida y tamaño reservado.
- **SEO**: metadatos por idioma, Open Graph, datos estructurados `Person` (JSON-LD), sitemap y `robots.txt`.
- **Calidad**: `astro check` comprueba tipos y datos en cada build, y un workflow de CI compila cada pull request.

## Estructura

```
src/
  components/   Página principal, tarjeta de proyecto e iconos SVG
  data/         Proyectos (JSON) y perfil (experiencia, formación, habilidades)
  i18n/         Textos de la interfaz en español, inglés y portugués
  layouts/      <head> común: SEO, Open Graph y datos estructurados
  pages/        Rutas: /, /en/, /pt/ y 404
  styles/       Estilos globales y tokens de diseño
public/         Favicon, CV en PDF y robots.txt
```

## Ejecutar en local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # comprobación de tipos y build de producción en dist/
```
