# AGENTS.md — Guide for AI Agents & Contributors

This file defines the rules and best practices for any AI agent or developer contributing to **RunDex**.

## Before Making Any Changes
1. **Read `CHANGELOG.md`** to understand the current state and recent project decisions.
2. **Read `ROADMAP.md`** to check what is completed, in progress, and prioritized.
3. **Read `DESIGN.md` and `PRODUCT.md`** before making UI/UX changes to stay aligned with the Studio Ivory / PokéGear Slate design system and anti-slop rules.
4. **Follow English-only code & file standards:** Keep all file names, symbols, comments, and documentation in **English**. Never hardcode UI strings in components; add all translation keys to `src/i18n/types.ts`, `src/i18n/locales/pt-BR.ts`, and `src/i18n/locales/en.ts` (and any other registered locale files).

## Architecture & Conventions
- **Nuxt 4 (`nuxt.config.ts`):** Uses `srcDir: 'src/'`, `@tailwindcss/vite`, and native `@nuxtjs/i18n` (`pt-BR` default + `en`, `prefix_except_default`). Keep browser-only APIs (`localStorage`, `window`, `document`, `indexedDB`) guarded behind `import.meta.client` or `onMounted` for SSR/prerender safety.
- `src/pages/`: File-based routes (`index.vue` Home Hub and `game/[versionId].vue` Planner). Curated versions in `GAME_VERSIONS` are automatically prerendered across all locales.
- `src/composables/`: SSR-safe application state (`useTheme`, `useVersionCatalog`, `usePlannerState`).
- `src/data/versions.ts`: Registry of all supported game versions (exact PokéAPI `version` and `version_group` slugs).
- `src/data/progression/`: Curated route/area -> campaign stage mappings (`starter`, `before-gym-1` through `post-game`), supplemental encounters, milestones, bosses, HMs (`hms.ts`), and SVG map coordinates.
  - Curated regions have dedicated modules (e.g. `kantoFrlg.ts`, `hoennRse.ts`, `sinnohDpPt.ts`, `johtoHgss.ts`, `unovaB2w2.ts`).
  - Uncurated versions automatically fall back to `unmapped`.
- `src/data/presets/`: Curated campaign and Legendary/OP preset teams per region, verified for move legality and single-use TM hygiene.
- `src/services/cache.ts`: Persistent **IndexedDB** cache layer (with TTL and in-memory fallback).
- `src/services/pokeapi.ts`: PokéAPI HTTP client with in-flight request deduplication and cache integration.
- `src/utils/typeChart.ts`: Generation-accurate 18-type effectiveness chart (defensive & offensive), STAB, Gen 1–3 Physical/Special split, and weakness analysis.
- `public/`: Brand icons (`favicon.svg`, `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), `site.webmanifest`, and Open Graph banner (`og-image.png`).
- `src/utils/format.ts`: Generation-authentic PokéAPI sprite URL helpers (`getVersionSpriteUrl`, `getAnimatedVersionSpriteUrl`), WCAG accent contrast (`getSafeVersionAccent`, `getContrastTextForHex`), and formatting utilities.
- `src/utils/storage.ts`: Per-version `localStorage` persistence for saved teams, milestones, theme, and HM planning toggle + JSON export/import and URL hash sharing.

## After Completing Any Change
1. **Update `CHANGELOG.md`** following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), recording changes under `[Unreleased]` or a new version.
2. **Update `ROADMAP.md`** marking completed items (`[x]`) or adding newly discovered technical debt/enhancements.
3. If you add or update a curated route progression mapping in `src/data/progression/`, update the coverage status table in `ROADMAP.md` and run `node scripts/verify-pokeapi-data.mjs` to verify 100% PokéAPI move legality.
4. Run `npm.cmd test` and `npm.cmd run build` (or `npm test` / `npm run build` — executes `nuxt typecheck && nuxt build`) and confirm zero test, TypeScript, or build errors.
5. Never add unnecessary dependencies without clear justification.
