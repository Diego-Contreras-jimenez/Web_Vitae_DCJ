---
title: "Investment Portfolio Manager"
summary: "Desktop application built in Python connected to the Yahoo Finance API for tracking holdings, analyzing returns, monitoring diversification, and visualizing portfolio history."
year: "2025 – Present"
role: "Author & Lead Developer"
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
    notes: "Early development build: asset data retrieval via Yahoo Finance, holdings tracking, and core return calculations."
---

## Overview

A personal software project designed to centralize tracking and analysis of investment portfolios (equities, ETFs, and benchmarks) inside a lightweight **Python** desktop application, keeping all personal records local while automating market data updates.

## Key features (in progress)

- **Automated Yahoo Finance integration:** fetches historical prices, dividends, and currency exchange rates.
- **Portfolio analytics:** computes time-weighted and money-weighted returns, sector/currency allocation, and benchmark comparisons.
- **Clear visualizations:** charts for equity curve evolution, allocation breakdown, and historical drawdown.
- **Modular architecture:** decouples market data retrieval, financial analytics, and the desktop UI to streamline packaged releases.

## Roadmap

1. Finalize transaction ledger support (buys, sells, fees, and dividends).
2. Add summary report exports in CSV and PDF formats.
3. Distribute standalone installers via **GitHub Releases**.
