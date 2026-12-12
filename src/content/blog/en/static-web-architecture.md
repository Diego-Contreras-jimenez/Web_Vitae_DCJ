---
title: 'Why choose a static architecture for a personal website'
description: 'How Astro, Markdown, and native CSS keep a CV, portfolio, and blog fast and easy to maintain over time.'
pubDate: 2026-12-12
tags: ['architecture', 'astro', 'css']
translationKey: 'static-web-architecture'
---

A personal website has three simple goals: **load fast**, **age gracefully**, and **stay effortless to update** even after months away from the codebase.

## Fewer moving parts

By compiling everything down to static HTML and CSS:

- There are no servers, runtimes, or databases to patch.
- Deployment to **GitHub Pages** runs automatically in seconds through GitHub Actions.
- The source repository stays clean, portable, and straightforward to mirror on **GitLab**.

## Content decoupled from layout

Every blog post and project case study lives in a schema-validated Markdown file. You can focus on writing while Astro verifies dates, frontmatter fields, and routes at build time.

> The best architecture for a personal site is one you can still understand effortlessly two years from now.
