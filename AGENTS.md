# AGENTS.md — Guide for AI Agents & Contributors

This file defines the rules and best practices for any AI agent or developer contributing to **PokéRoute Planner**.

## Before Making Any Changes
1. **Read `CHANGELOG.md`** to understand the current state and recent project decisions.
2. **Read `ROADMAP.md`** to check what is completed, in progress, and prioritized.
3. **Follow English-only code & file standards:** Keep all file names, symbols, comments, and documentation in **English**. Never hardcode UI strings in components; add all translation keys to `src/i18n/types.ts` and `src/i18n/locales/pt-BR.ts` (plus any other locale files).

## Architecture & Conventions
- `src/data/versions.ts`: Registry of all supported game versions (exact PokéAPI `version` and `version_group` slugs).
- `src/data/progression/`: Curated route/area -> campaign stage mappings (`starter`, `before-gym-1` through `post-game`).
  - Curated regions/versions have dedicated modules (e.g. `kantoFrlg.ts`, `emerald.ts`, `platinum.ts`).
  - Uncurated versions automatically fall back to `unmapped`.
- `src/services/cache.ts`: Persistent **IndexedDB** cache layer (with TTL and in-memory fallback).
- `src/services/pokeapi.ts`: PokéAPI HTTP client with in-flight request deduplication and cache integration.
- `src/utils/typeChart.ts`: Official 18-type effectiveness chart (defensive & offensive), STAB, and weakness analysis.
- `src/utils/storage.ts`: `localStorage` persistence for saved teams, theme, locale, and selected version + JSON export/import and URL hash sharing.

## After Completing Any Change
1. **Update `CHANGELOG.md`** following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), recording changes under `[Unreleased]` or a new version.
2. **Update `ROADMAP.md`** marking completed items (`[x]`) or adding newly discovered technical debt/enhancements.
3. If you add or update a curated route progression mapping in `src/data/progression/`, update the coverage status table in `ROADMAP.md`.
4. Run `npm.cmd run build` (or `npm run build`) and confirm there are zero TypeScript (`vue-tsc`) or Vite build errors.
5. Never add unnecessary dependencies without clear justification.
