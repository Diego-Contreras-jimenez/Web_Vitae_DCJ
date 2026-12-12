---
title: 'Diseño bilingüe (ES/EN) y modo claro/oscuro sin frameworks'
description: 'Notas prácticas sobre i18n nativo en Astro, tokens CSS y prevención del parpadeo de tema inicial.'
pubDate: 2026-12-10
tags: ['i18n', 'accesibilidad', 'css']
translationKey: 'bilingual-dark-mode'
---

Implementar soporte bilingüe y cambio de tema no requiere añadir megabytes de JavaScript ni librerías externas.

## Internacionalización limpia

Con el enrutamiento i18n nativo de Astro:

1. El español se sirve en la raíz (`/`) sin prefijo redundante.
2. El inglés vive bajo `/en/` con sus propios textos, rutas y feed RSS.
3. Cada contenido puede enlazar a su traducción mediante `translationKey`, de modo que el selector de idioma te lleva a la página equivalente exacta.

## Tema claro y oscuro sin parpadeos

Las variables CSS en `src/styles/tokens.css` responden tanto a `prefers-color-scheme` como al atributo `data-theme`. Un pequeño script síncrono en `<head>` aplica la preferencia guardada antes del primer pintado, evitando destellos visuales al navegar.
