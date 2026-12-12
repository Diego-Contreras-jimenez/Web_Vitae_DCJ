---
title: 'Por qué elegir una arquitectura estática para una web personal'
description: 'Cómo Astro, Markdown y CSS nativo permiten mantener un CV, portfolio y blog con cero complejidad innecesaria.'
pubDate: 2026-12-12
tags: ['arquitectura', 'astro', 'css']
translationKey: 'static-web-architecture'
---

Una web personal tiene tres requisitos muy claros: **cargar rápido**, **envejecer bien** y **resultar cómoda de actualizar** cuando pasan varios meses entre cambios.

## Menos piezas móviles

Al compilar todo a HTML y CSS estático:

- No dependes de servidores ni bases de datos que mantener.
- El despliegue en **GitHub Pages** se automatiza en unos segundos con GitHub Actions.
- El código fuente permanece limpio, portable y fácil de reflejar en un espejo de **GitLab**.

## Contenido separado de la presentación

Cada artículo del blog y cada ficha de proyecto vive en un archivo Markdown validado mediante esquemas de Astro. Así puedes centrarte en escribir, sabiendo que las fechas, metadatos y enlaces se comprueban automáticamente al compilar.

> La mejor arquitectura para un sitio personal es aquella que todavía entiendes sin esfuerzo dentro de dos años.
