---
title: "Academic Personal Website & Portfolio"
summary: "Bilingual (ES/EN) static personal website bringing together a printable CV, scientific publications, an energy blog, technical projects, and contact form, deployed on GitHub Pages."
year: "2026"
role: "Design & Development"
status: "active"
currentVersion: "v2.0.0"
stack:
  - Astro
  - TypeScript
  - Native CSS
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
    notes: "Complete academic/engineering redesign, dedicated Research and Contact (Web3Forms) sections, wider desktop layout, accessible mobile navigation, and Pages CMS support."
  - version: "v1.0.0"
    date: "2026"
    notes: "Initial static bilingual ES/EN Astro site with light/dark theme, printable CV, and GitHub Pages deployment."
---

## Project goal

Build a fast, long-lasting personal platform to organize my curriculum vitae, peer-reviewed publications, energy transition articles, and personal software projects without relying on closed platforms or bloated frameworks.

## Key technical decisions

- **100% static Astro build:** outputs clean semantic HTML with minimal client-side JavaScript limited to theme switching, mobile navigation, publication filtering, and contact form submission.
- **Native CSS with semantic tokens:** sober engineering visual identity, high-contrast light/dark themes (WCAG AA), wide desktop layout with comfortable `70ch` article reading width, and a dedicated print stylesheet (`print.css`) for the CV.
- **Native ES/EN bilingual routing:** equivalent localized routes, `hreflang` SEO metadata, and separate RSS feeds.
- **Browser-based editing:** structured JSON and Markdown content wired to **Pages CMS** via `.pages.yml` so new articles, publications, or CV updates can be published without opening an IDE.
