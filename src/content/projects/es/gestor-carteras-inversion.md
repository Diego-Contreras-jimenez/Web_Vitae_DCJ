---
title: "Gestor de Carteras de Inversión"
summary: "Aplicación de escritorio en Python conectada a la API de Yahoo Finance para el seguimiento, análisis de rentabilidad, diversificación y evolución histórica de carteras de inversión."
year: "2025 – Actualidad"
role: "Autor y desarrollador principal"
status: "in-development"
currentVersion: "v0.1.0-alpha"
stack:
  - Python
  - Yahoo Finance API
  - Pandas
  - Matplotlib
  - Desktop UI
repoUrl: "https://github.com/diego-contreras-jimenez"
releasesUrl: "https://github.com/diego-contreras-jimenez"
featured: true
translationKey: portfolio-manager
draft: false
releases:
  - version: "v0.1.0-alpha"
    date: "2026"
    notes: "Versión inicial en desarrollo: importación de activos mediante Yahoo Finance, cálculo de posiciones y métricas básicas de rentabilidad."
---

## Descripción general

Proyecto personal de ingeniería de software orientado a centralizar el control de carteras de inversión (acciones, ETFs e índices) desde una aplicación de escritorio ligera en **Python**, evitando hojas de cálculo frágiles y manteniendo los datos bajo control local.

## Funcionalidades principales (en desarrollo)

- **Conexión automatizada con Yahoo Finance:** descarga y actualización de cotizaciones históricas, dividendos y tipos de cambio.
- **Análisis de cartera:** cálculo de rentabilidad ponderada por tiempo y dinero, exposición por sector/divisa y evolución frente a índices de referencia.
- **Visualización clara:** gráficas interactivas de evolución del capital, distribución de activos y drawdown histórico.
- **Arquitectura modular:** separación entre ingesta de datos, motor de cálculo financiero e interfaz gráfica para facilitar futuras versiones empaquetadas.

## Hoja de ruta

1. Consolidar el registro de operaciones (compras, ventas, comisiones y dividendos).
2. Añadir exportación de informes resumidos en CSV y PDF.
3. Publicar ejecutables multiplataforma a través de **GitHub Releases**.
