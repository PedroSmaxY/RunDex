# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Main-series Pokémon players (casual playthroughs, classic Gen 1–5 replayers, and level-cap / challenge-run planners) who want to plan a balanced 6-Pokémon campaign team in one place.

## Product Purpose
**RunDex** helps players build generation-accurate Pokémon campaign teams from starter selection through the Pokémon League and post-game—showing exact capture routes, gym level caps, type coverage, HM logistics, abilities, natures, and curated preset squads.

## Positioning
Every Gen 1–5 main-series game (20 curated versions across Kanto, Johto, Hoenn, Sinnoh, and Unova) is curated with version-accurate exclusives, historical type charts, Gen 1–3 Physical/Special split, single-use TM hygiene, Gym/Elite 4 boss counters, and hand-crafted interactive region SVG maps—paired with a Live Journey mode that locks suggestions, catalog, and movesets to the player's current gym milestone.

## Operating Context
Desktop and mobile web browsers (Nuxt 4 SSR/prerendered, bilingual PT-BR and EN, client-side `localStorage` per-version team persistence, IndexedDB PokéAPI caching, JSON export/import, and `#team=` URL hash sharing).

## Capabilities and Constraints
- 20 curated Gen 1–5 versions (`GAME_VERSIONS`), 100+ local curated preset teams (`ALL_PRESETS`), verified milestones/level caps, bosses, HM profiles, and 5 interactive SVG maps.
- Wild encounter catalogs are fetched on demand from PokéAPI inside each version's planner; the Home Hub must remain instant and rely strictly on local static data + `localStorage` (no bulk PokéAPI fetches on Home).
- Planner functionality and workflows are stable and must be preserved during visual updates; the Home Hub serves as an instant local-data launchpad (Quick Start, Saved Runs with inline delete/share, and Generation-grouped Cartridge Shelf).
- All UI copy must live in `src/i18n/types.ts`, `src/i18n/locales/pt-BR.ts`, and `src/i18n/locales/en.ts` (never hardcoded in components).
- Keep `localStorage` backward-compatible with existing saves and `#team=` links.

## Brand Commitments
- **Name:** **RunDex** (rebranded from PokéRoute Planner).
- **Voice:** Direct, player-native, helpful, zero marketing hype or AI-slop filler.
- **Visual Direction:** Expressive, tactile, non-minimalist—fusing Nintendo handheld software ergonomics (*PokéNav Tactile*) with collector-guide warmth (*Official Almanac*), using official Pokémon sprites and cartridge colors as authentic visual anchors.

## Evidence on Hand
- Curated progression, encounter, boss, milestone, HM, preset, and SVG map modules in `src/data/` and `src/components/maps/`.
- Automated Vitest suites in `tests/` and PokéAPI move legality verification in `scripts/verify-pokeapi-data.mjs`.

## Product Principles
1. **Everything in one workspace:** Team building, boss matchups, HM readiness, and capture routes live together cleanly.
2. **Generation accuracy first:** Historical types, splits, exclusives, and level caps are never fudged.
3. **Instant Home, deep Planner:** Home Hub delivers immediate value from local data; Planner handles deep PokéAPI exploration.
4. **Authentic over generic:** Official sprites, cartridge accents, and type colors lead—never SaaS/AI templates or emoji clutter.
