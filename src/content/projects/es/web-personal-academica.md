---
title: "Web Personal Académica y de Portfolio"
summary: "Sitio web personal estático y bilingüe (ES/EN) para centralizar CV imprimible, publicaciones científicas, blog sobre energía, proyectos y contacto, desplegado en GitHub Pages."
year: "2026"
role: "Diseño y desarrollo"
status: "active"
currentVersion: "v2.0.0"
stack:
  - Astro
  - TypeScript
  - CSS Nativo
  - Pages CMS
  - GitHub Pages
repoUrl: "https://github.com/diego-contreras-jimenez/Web_Vitae_DCJ"
demoUrl: "https://diego-contreras-jimenez.github.io/Web_Vitae_DCJ/"
featured: true
translationKey: personal-website
draft: false
releases:
  - version: "v2.0.0"
    date: "2026"
    notes: "Rediseño integral académico/ingenieril, nuevas secciones de Investigación y Contacto con Web3Forms, contenedor amplio, menú móvil accesible e integración con Pages CMS."
  - version: "v1.0.0"
    date: "2026"
    notes: "Versión inicial estática en Astro bilingüe ES/EN con modo claro/oscuro, vista de CV imprimible y despliegue en GitHub Pages."
---

## Objetivo del proyecto

Construir un espacio web propio, rápido y duradero donde reunir mi currículum vitae, producción científica, artículos de divulgación energética y proyectos personales sin depender de plataformas cerradas ni plantillas pesadas.

## Decisiones técnicas clave

- **Astro 100 % estático:** genera HTML limpio con rendimiento óptimo y JavaScript mínimo únicamente para el selector de tema, el menú móvil, el filtro de publicaciones y el envío del formulario.
- **CSS nativo con tokens semánticos:** diseño sobrio con modo claro/oscuro de alto contraste (WCAG AA), contenedor amplio en escritorio y hoja de estilos dedicada a impresión (`print.css`) para el CV.
- **Bilingüe ES/EN de raíz:** rutas equivalentes en ambos idiomas, `hreflang` para SEO internacional y feeds RSS independientes.
- **Edición sencilla sin IDE:** datos estructurados en JSON/Markdown conectados a **Pages CMS** mediante `.pages.yml`, permitiendo actualizar publicaciones, artículos o CV directamente desde el navegador.
