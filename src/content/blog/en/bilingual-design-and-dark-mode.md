---
title: 'Bilingual design (ES/EN) and light/dark mode without frameworks'
description: 'Practical notes on Astro native i18n, CSS custom properties, and preventing initial theme flicker.'
pubDate: 2026-12-10
tags: ['i18n', 'accessibility', 'css']
translationKey: 'bilingual-dark-mode'
---

Supporting two languages and a responsive color theme does not require heavy client frameworks or external libraries.

## Clean internationalization

With Astro's native i18n routing:

1. Spanish is served from the root (`/`) without a redundant prefix.
2. English lives under `/en/` with its own localized routes, UI strings, and RSS feed.
3. Markdown entries link to their counterparts through `translationKey`, so the language switcher always navigates to the matching page.

## Flicker-free light and dark themes

CSS custom properties in `src/styles/tokens.css` respond to both `prefers-color-scheme` and an explicit `data-theme` attribute. A tiny inline script in `<head>` restores any saved user preference before first paint, eliminating theme flash during navigation.
