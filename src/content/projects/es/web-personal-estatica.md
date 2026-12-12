---
title: 'Web Personal Estática (CV, Portfolio y Blog)'
summary: 'Arquitectura estática bilingüe (ES/EN) con Astro, CSS nativo, tema claro/oscuro, CV imprimible y despliegue en GitHub Pages.'
year: 2026
role: 'Arquitectura y Desarrollo'
stack: ['Astro', 'TypeScript', 'CSS nativo', 'GitHub Actions']
repoUrl: 'https://github.com/diego-contreras-jimenez/Web_Vitae_DCJ'
demoUrl: 'https://diego-contreras-jimenez.github.io/Web_Vitae_DCJ/'
featured: true
translationKey: 'static-personal-website'
---

## Objetivo

Construir una web personal sobria, rápida y fácil de mantener que integre currículum vitae, portfolio de proyectos y blog en un único repositorio estático.

## Decisiones técnicas

- **Cero frameworks CSS/JS innecesarios:** diseño basado en variables CSS y HTML semántico.
- **Compatibilidad con subruta:** todas las rutas internas y recursos respetan `BASE_URL` para desplegar en `/Web_Vitae_DCJ/`.
- **Bilingüe desde el inicio:** español en `/` e inglés en `/en/` con enlace directo entre traducciones.
- **CV imprimible:** hoja de estilos dedicada (`print.css`) para generar un PDF limpio directamente desde el navegador.
