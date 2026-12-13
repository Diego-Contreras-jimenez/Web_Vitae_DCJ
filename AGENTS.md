# AGENTS.md — Web Personal Académica y de Portfolio

## 1. Propósito del proyecto
Sitio web personal estático de **Diego Contreras Jiménez** (Ingeniero Industrial e Investigador Predoctoral en Energía, Oxicombustión y Captura de Carbono en el Instituto CMT–UPV) que reúne inicio, currículum vitae, investigación científica, blog, proyectos y contacto.
- **Publicación principal:** GitHub Pages en subruta `https://diego-contreras-jimenez.github.io/Web_Vitae_DCJ/` mediante `.github/workflows/deploy.yml`.
- **Espejo en GitLab:** únicamente espejo de código Git (no incluir `.gitlab-ci.yml`).
- **Privacidad:** no publicar nunca dirección postal exacta ni teléfono móvil.

## 2. Stack y principios técnicos
- **Generador:** Astro (salida 100 % estática en `dist/`).
- **Estilos:** CSS nativo con Custom Properties en `src/styles/tokens.css`, `src/styles/global.css` y `src/styles/print.css`. No añadir frameworks CSS (Tailwind, Bootstrap, etc.) salvo decisión explícita.
- **Ancho de pantalla:** contenedor amplio en escritorio (`--container-max: 1180px`, `--container-gutter: clamp(1.25rem, 4vw, 3rem)`), reservando el ancho de lectura cómodo (`--prose-max: 70ch`) para el cuerpo de los artículos (`.prose`).
- **JavaScript en cliente:** mínimo y autocontenido (cero frameworks en cliente). Solo se permite JS ligero para:
  1. Gestión del tema claro/oscuro (incluyendo script inline en `<head>` para evitar FOUC).
  2. Menú de navegación móvil accesible.
  3. Filtrado progresivo en la sección de Investigación (con secciones siempre visibles sin JS).
  4. Envío asíncrono (`fetch`) del formulario de contacto mediante Web3Forms sin recargar la página.
- **Dependencias:** mantener `package.json` al mínimo.

## 3. Rutas y compatibilidad con subdirectorio (`base`)
- La configuración en `astro.config.mjs` define:
  - `site: 'https://diego-contreras-jimenez.github.io'`
  - `base: '/Web_Vitae_DCJ'`
- **Regla estricta:** todo enlace interno (`<a href=...>`) y referencia a activos en `public/` debe construirse a través de los helpers de `src/i18n/utils.ts` (`withBase`, `getLocalizedPath`, `getRssPath`) o usando `import.meta.env.BASE_URL`. Nunca hardcodear rutas absolutas a la raíz (`/cv`, `/images/profile.jpg`, `/cv-es.pdf`) sin prefijar `BASE_URL`.

## 4. Convenciones bilingües (i18n nativo de Astro)
- **Idiomas soportados:** español (`es`, idioma por defecto en `/`) e inglés (`en`, prefijado bajo `/en/`).
- **Configuración i18n:** `defaultLocale: 'es'`, `locales: ['es', 'en']`, `routing: { prefixDefaultLocale: false }`.
- **Mapa de rutas equivalentes (6 secciones + RSS):**
  - Inicio: `/` ↔ `/en/`
  - CV: `/cv/` ↔ `/en/cv/`
  - Investigación: `/investigacion/` ↔ `/en/research/`
  - Blog: `/blog/` ↔ `/en/blog/`
  - Detalle de artículo: `/blog/<slug>/` ↔ `/en/blog/<slug>/`
  - Proyectos: `/proyectos/` ↔ `/en/projects/`
  - Detalle de proyecto: `/proyectos/<slug>/` ↔ `/en/projects/<slug>/`
  - Contacto: `/contacto/` ↔ `/en/contact/`
  - RSS: `/rss.xml` ↔ `/en/rss.xml`
- **Textos de interfaz:** todos los literales de UI viven tipados en `src/i18n/ui.ts`. No dejar textos visibles sin traducir en componentes compartidos.
- **Selector de idioma:** la cabecera enlaza siempre a la ruta equivalente en el otro idioma (usando `translationKey` en artículos/proyectos cuando exista traducción directa).
- **SEO multilingüe:** cada página emite `lang` correcto en `<html>` y etiquetas `<link rel="alternate" hreflang="es|en|x-default" ...>`.

## 5. Contenido editorial, datos estructurados y Pages CMS
El contenido está estructurado para poder editarse sin tocar código Astro a través de **Pages CMS** (`.pages.yml`) o directamente en GitHub:
- **Datos estructurados (JSON + wrappers tipados en TypeScript):**
  - `src/data/profile.json` + `src/data/profile.ts`: perfil bilingüe, foto, enlaces científicos/profesionales, rutas de PDF del CV y clave de Web3Forms.
  - `src/data/cv.json` + `src/data/cv.ts`: currículum bilingüe (experiencia, titulaciones con tesis/TFM/TFG, premios, idiomas, habilidades y cursos).
  - `src/data/publications.json` + `src/data/publications.ts`: artículos en revistas (`journal`) y congresos (`conference`) con autores, revista/congreso, año, ubicación/fecha, DOI y abstract.
- **Content Collections (`src/content/` + `src/content.config.ts`):**
  - **Nombres de archivo y slugs:** siempre en `kebab-case`, minúsculas, sin tildes ni espacios.
  - **Blog (`src/content/blog/{es,en}/`):** `title`, `description`, `pubDate`, `updatedDate?`, `tags`, `translationKey?`, `draft`.
  - **Proyectos (`src/content/projects/{es,en}/`):** `title`, `summary`, `year`, `role`, `status` (`in-development` | `active` | `completed` | `archived`), `currentVersion?`, `stack`, `repoUrl?`, `releasesUrl?`, `demoUrl?`, `releases?`, `featured`, `translationKey?`, `draft`.
  - Los elementos con `draft: true` no se publican ni aparecen en listados ni RSS en producción.
- Si se añaden campos nuevos a los esquemas o JSON, mantener sincronizado `.pages.yml`.

## 6. Tema claro / oscuro y diseño
- Los tokens de color viven en `src/styles/tokens.css` diferenciando `:root` (claro por defecto), `@media (prefers-color-scheme: dark)` y `html[data-theme="light"]` / `html[data-theme="dark"]`.
- La preferencia manual se guarda en `localStorage` bajo la clave `theme`.
- Mantener estética sobria, académica/ingenieril y contraste mínimo WCAG AA en ambos temas.

## 7. Accesibilidad, rendimiento e impresión
- HTML5 semántico (`header`, `nav`, `main`, `article`, `section`, `footer`) y un único `<h1>` por página.
- Enlace de salto al contenido principal y foco visible en navegación por teclado.
- Todas las imágenes deben tener `alt` descriptivo (o `alt=""` si son decorativas).
- Mantener `/cv/` y `/en/cv/` optimizadas para imprimir con `src/styles/print.css` y con descarga directa de `public/cv-es.pdf` y `public/cv-en.pdf`.

## 8. Estructura de componentes y páginas
- **Componentes y layouts:** `PascalCase.astro` en `src/components/` y `src/layouts/`.
- **Vistas compartidas por idioma:** centralizadas en `src/components/views/` recibiendo `lang: Locale` para evitar duplicar lógica entre `src/pages/*` y `src/pages/en/*`.

## 9. Flujo de trabajo y verificación
- Antes de dar por terminada cualquier modificación relevante, ejecutar:
  - `npm run check` (`astro check`)
  - `npm run build`
- **Nunca** subir artefactos generados (`dist/`, `.astro/`, `node_modules/`) ni secretos/tokens al repositorio.
- **No** alterar `.github/workflows/deploy.yml` sin confirmar compatibilidad con GitHub Pages y Node.js LTS.

## 10. Idioma y estilo editorial
- Documentación del repositorio y comentarios principales en **español** (los identificadores de código pueden estar en inglés por convención).
- Tono claro, sobrio, directo y profesional tanto en español como en inglés.
