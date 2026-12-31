# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed
- **README Contributors Badge:** Updated the Contributors link and `contrib.rocks` image URL from `PedroSmaxY/pokeroute-planner` to `PedroSmaxY/RunDex`.

## [1.0.0] - 2026-12-31

### Added
- **RunDex Rebrand & Design System:** Launched the **RunDex** identity with the *PokéNav Tactile + Almanac Soul* design system (**Studio Ivory** Light + **PokéGear Slate** Dark, `Outfit` / `DM Sans` / `JetBrains Mono`, dynamic per-cartridge `--rd-accent`, brand icons, `site.webmanifest`, and `1200×630` Open Graph banner).
- **Nuxt 4, Home Hub & Native i18n (`pt-BR` + `en`):** Migrated to Nuxt 4 with `@nuxtjs/i18n` (`prefix_except_default`, automatic `hreflang`/SEO, `PT | EN` switcher), prerendered `/game/:versionId` routes (86 routes across both locales), a local-first Home Hub (Quick Start, Saved Runs, Collectible Cartridge Shelf), Vercel zero-config deployment, and `@vercel/analytics`.
- **100% Gen 1–5 Curation (20 Games):** Full route progression, version exclusives, gifts/fossils/trades/statics, verified Gym & League level caps, key bosses, and HM helpers for **Red, Blue, Yellow, Gold, Silver, Crystal, Ruby, Sapphire, Emerald, FireRed, LeafGreen, Diamond, Pearl, Platinum, HeartGold, SoulSilver, Black, White, Black 2, and White 2**.
- **Interactive SVG Region Maps:** Hand-crafted interactive SVG maps for **Kanto** (RBY & FRLG modes), **Johto** (GSC & HGSS modes), **Hoenn**, **Sinnoh**, and **Unova** (BW1 & B2W2 modes) with pulsing encounter pins.
- **135 Curated Preset Teams & Team Rating:** Starter-filtered campaign presets (Balanced, Early-Pace, Version-Exclusive, and Legendary/OP) with 100% PokéAPI-verified movesets, single-use TM hygiene, `Surf + Fly` coverage, and a 4-pillar Campaign Team Rating (`Rank S–C` / `0–10`).
- **Live Journey Mode & Campaign Logistics:** Milestone-gated catalog, level-cap-aware movesets, one-click step-by-step team evolution, Campaign HM checklist (`Surf`, `Fly`, `Waterfall`) with PC HM Helper tips, Recommended Natures, and a real-time team-aware **Ability Synergy Engine** (defensive immunities, weather, and move combos).
- **Historical Battle Engine & Coverage Matrix:** Generation-accurate 18-type chart (Gen 1–5 historical types & Gen 1–3 Physical/Special split), sprite-based defensive threat alerts, deduplicated offensive coverage with STAB highlights, and boss-aware next-member suggestions.
- **Automated Quality Pipeline:** 10 Vitest suites (54 tests), `scripts/verify-pokeapi-data.mjs` (5,040+ moves verified against PokéAPI), and GitHub Actions CI on Node 24 LTS.

## [0.2.0] - 2026-12-29

### Changed
- Migrated frontend from React 19 to **Vue 3** (`<script setup lang="ts">`, `vue-tsc`, `lucide-vue-next`).
- Standardized all filenames, code comments, and documentation to **English**, keeping `pt-BR` strictly inside `src/i18n/locales/pt-BR.ts`.

### Removed
- Removed React dependencies and `.tsx` component files.

## [0.1.0] - 2026-12-29

### Added
- Initial MVP setup with Vite, TypeScript, Tailwind CSS v4, PokéAPI IndexedDB cache, and governance docs.
