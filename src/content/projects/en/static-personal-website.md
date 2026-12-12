---
title: 'Static Personal Website (CV, Portfolio & Blog)'
summary: 'Bilingual (ES/EN) static architecture built with Astro, native CSS, light/dark mode, printable CV, and GitHub Pages CI.'
year: 2026
role: 'Architecture & Development'
stack: ['Astro', 'TypeScript', 'Native CSS', 'GitHub Actions']
repoUrl: 'https://github.com/diego-contreras-jimenez/Web_Vitae_DCJ'
demoUrl: 'https://diego-contreras-jimenez.github.io/Web_Vitae_DCJ/en/'
featured: true
translationKey: 'static-personal-website'
---

## Goal

Build a clean, fast, low-maintenance personal website that brings together a CV, project portfolio, and technical blog in a single static repository.

## Key technical decisions

- **No unnecessary CSS/JS frameworks:** layout and theming powered by semantic HTML and CSS custom properties.
- **Subpath-safe routing:** all internal links and static assets respect `BASE_URL` so GitHub Pages subpath deployment works seamlessly.
- **Bilingual by default:** Spanish at `/` and English under `/en/` with direct cross-language navigation.
- **Printable CV:** dedicated print stylesheet (`print.css`) for clean PDF export directly from the browser.
