# AGENTS.md — Web Personal (CV, Portfolio y Blog)

## 1. Propósito del proyecto
Sitio web personal estático de Diego Contreras Jiménez que reúne currículum vitae, portfolio de proyectos y un blog técnico/personal.
- **Publicación principal:** GitHub Pages en subruta `https://diego-contreras-jimenez.github.io/Web_Vitae_DCJ/` mediante `.github/workflows/deploy.yml`.
- **Espejo en GitLab:** únicamente espejo de código Git (no incluir `.gitlab-ci.yml`).

## 2. Stack y principios técnicos
- **Generador:** Astro (salida 100 % estática en `dist/`).
- **Estilos:** CSS nativo con Custom Properties en `src/styles/tokens.css`, `src/styles/global.css` y `src/styles/print.css`. No añadir frameworks CSS (Tailwind, Bootstrap, etc.) salvo decisión explícita.
- **JavaScript en cliente:** cero JS por defecto. Solo se permite JS mínimo y autocontenido para:
  1. Gestión del tema claro/oscuro (incluyendo script inline en `<head>` para evitar parpadeo inicial / FOUC).
  2. Interacciones ligeras imprescindibles (por ejemplo, menú de navegación móvil accesible).
- **Dependencias:** mantener `package.json` al mínimo. No instalar librerías pesadas para problemas resolubles con HTML/CSS nativo o utilidades estándar de Astro.

## 3. Rutas y compatibilidad con subdirectorio (`base`)
- La configuración en `astro.config.mjs` define:
  - `site: 'https://diego-contreras-jimenez.github.io'`
  - `base: '/Web_Vitae_DCJ'`
- **Regla estricta:** todo enlace interno (`<a href=...>`) y referencia a activos en `public/` debe construirse a través de los helpers de `src/i18n/utils.ts` (o usando `import.meta.env.BASE_URL`). Nunca hardcodear rutas absolutas a la raíz (`/cv`, `/favicon.svg`) sin prefijar `BASE_URL`.

## 4. Convenciones bilingües (i18n nativo de Astro)
- **Idiomas soportados:** español (`es`, idioma por defecto en la raíz `/`) e inglés (`en`, prefijado bajo `/en/`).
- **Configuración i18n:** `defaultLocale: 'es'`, `locales: ['es', 'en']`, `routing: { prefixDefaultLocale: false }`.
- **Mapa de rutas equivalentes:**
  - Inicio: `/` ↔ `/en/`
  - CV: `/cv/` ↔ `/en/cv/`
  - Proyectos: `/proyectos/` ↔ `/en/projects/`
  - Detalle de proyecto: `/proyectos/<slug>/` ↔ `/en/projects/<slug>/`
  - Blog: `/blog/` ↔ `/en/blog/`
  - Detalle de artículo: `/blog/<slug>/` ↔ `/en/blog/<slug>/`
  - RSS: `/rss.xml` ↔ `/en/rss.xml`
- **Textos de interfaz:** todos los literales de UI viven tipados en `src/i18n/ui.ts`. No dejar textos visibles sin traducir en componentes compartidos.
- **Datos estructurados:** `src/data/profile.ts` y `src/data/cv.ts` deben proporcionar contenido para ambos idiomas (`es` y `en`).
- **Selector de idioma:** la cabecera debe incluir un selector que enlace siempre a la ruta equivalente en el otro idioma (usando `translationKey` en artículos/proyectos cuando exista traducción directa, o redirigiendo al listado de la sección si no existe).
- **SEO multilingüe:** cada página debe emitir el atributo `lang` correcto en `<html>` y etiquetas `<link rel="alternate" hreflang="es|en|x-default" ...>`.

## 5. Convenciones de contenido (Content Collections)
Todo contenido editorial en `src/content/` se organiza por idioma en subcarpetas `es/` y `en/` y se valida mediante `src/content.config.ts`:
- **Nombres de archivo y slugs:** siempre en `kebab-case`, en minúsculas, sin tildes ni espacios (ej. `src/content/blog/es/arquitectura-web-estatica.md`).
- **Blog (`src/content/blog/{es,en}/`):**
  - `title` (string)
  - `description` (string)
  - `pubDate` (`YYYY-MM-DD`)
  - `updatedDate` (`YYYY-MM-DD`, opcional)
  - `tags` (array de strings)
  - `translationKey` (string, opcional, para enlazar traducciones entre idiomas)
  - `draft` (boolean, por defecto `false`)
- **Proyectos (`src/content/projects/{es,en}/`):**
  - `title` (string)
  - `summary` (string)
  - `year` (number o string)
  - `role` (string)
  - `stack` (array de strings)
  - `repoUrl` (URL opcional)
  - `demoUrl` (URL opcional)
  - `featured` (boolean, por defecto `false`)
  - `translationKey` (string, opcional)
  - `draft` (boolean, por defecto `false`)
- Los elementos con `draft: true` no deben publicarse ni aparecer en listados ni feeds RSS en producción.

## 6. Tema claro / oscuro y diseño
- Los tokens de color viven en `src/styles/tokens.css` diferenciando `:root` (claro por defecto), `@media (prefers-color-scheme: dark)` y el atributo explícito `html[data-theme="light"]` / `html[data-theme="dark"]`.
- La preferencia manual del usuario se guarda en `localStorage` bajo la clave `theme`.
- El botón de cambio de tema en la cabecera debe ser accesible por teclado, actualizar `aria-label` y `aria-pressed`, y funcionar de forma consistente en ambos idiomas.
- Mantener contraste mínimo WCAG AA en ambos temas (claro y oscuro).

## 7. Accesibilidad, rendimiento e impresión
- HTML5 semántico (`header`, `nav`, `main`, `article`, `section`, `footer`) y un único `<h1>` por página.
- Incluir enlace de salto al contenido principal ("Saltar al contenido" / "Skip to content") y foco visible en navegación por teclado.
- Todas las imágenes deben tener `alt` descriptivo (o `alt=""` si son puramente decorativas).
- Mantener las páginas de CV (`/cv/` y `/en/cv/`) optimizadas para imprimir o guardar a PDF mediante `src/styles/print.css` (ocultando cabecera interactiva, botones y fondos oscuros al imprimir).

## 8. Estructura de componentes y páginas
- **Componentes y layouts:** `PascalCase.astro` en `src/components/` y `src/layouts/`.
- **Vistas compartidas por idioma:** evitar duplicar lógica entre `src/pages/*` y `src/pages/en/*`; centralizar vistas reutilizables en `src/components/views/` o componentes compartidos que reciban `lang: Locale`.

## 9. Flujo de trabajo y verificación
- Antes de dar por terminada cualquier modificación relevante, ejecutar:
  - `npm run check` (`astro check`)
  - `npm run build` (verifica compilación estática, rutas y esquemas de contenido)
- **Nunca** subir artefactos generados (`dist/`, `.astro/`, `node_modules/`) ni secretos/tokens al repositorio.
- **No** alterar `.github/workflows/deploy.yml` sin confirmar compatibilidad con GitHub Pages y Node.js LTS.

## 10. Idioma y estilo editorial
- Documentación del repositorio y comentarios principales en **español** (los identificadores de código pueden estar en inglés por convención).
- Tono claro, sobrio, directo y profesional tanto en español como en inglés.
