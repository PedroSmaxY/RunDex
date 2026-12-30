# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Pre-Evolution Route Resolution (`pokeapi.ts` & `RouteGuide.vue`):** When an evolved Pokémon (e.g., Venusaur, Jolteon, Dragonite) has no direct wild encounters, the route guide and timeline automatically trace its pre-evolutions to find the earliest capture route (e.g., `Capturar: Bulbasaur`, `Capturar: Eevee`, `Capturar: Dratini`) and order the journey timeline accordingly.
- **One-Click Team Evolution (`TeamSlots.vue` & `App.vue`):** Team slots now show an `Evoluir → <NextForm>` button whenever the current milestone's level cap allows evolving a party member, preserving selected moves in-place.
- **Evolution-Aware Recommendations (`suggestions.ts` & `pokeapi.ts`):** Integrated PokéAPI `/pokemon-species` + `/evolution-chain` lookups to deduplicate suggestions to 1 Pokémon per evolutionary family, exclude families already in the party, and align the suggested stage to the active level cap.
- **Empty-Map State & Active Pin Callout (`KantoMap.vue`):** Dimmed the map with a clear unavailable-in-wild overlay when a Pokémon has no wild encounters (e.g., Mew), added a direct callout pill above/below the active pin, and tightened town label offsets so pins and names never collide.
- **Interactive Pokédex Detail Modal (`PokemonDetailModal.vue`):** Clicking any Pokémon in the catalog or team slots opens a detailed modal with Base Stats, version-specific encounter locations, time-of-day/weather/special conditions (`condition_values` from PokéAPI), and quick add-to-team action.
- **Interactive Kanto Region Map (`KantoMap.vue` & `kantoCoordinates.ts`):** Custom SVG map of Kanto and Sevii Islands with pulsing pins highlighting exact capture locations and synchronized selection with encounter cards.
- **Free Mode vs Live Journey Mode (`Modo Livre` / `Jornada ao Vivo`):** Global mode switcher in `HeaderBar.vue` allowing players to plan freely or lock the planner to their exact current campaign milestone.
- **Milestone & Level Cap Registry (`src/data/progression/milestones.ts`):** Verified Gym Leader/Champion level caps and story unlock notes for FireRed, LeafGreen, Emerald, and Platinum, with generic fallback for other versions.
- **Milestone-Aware Movesets:** `autoSuggestBestMoves` and `MovePickerModal.vue` filter level-up moves by the active milestone's level cap when in Live Journey Mode.
- **Live Journey Catalog & Forward-Looking Suggestions:** `CatalogPanel.vue` and `suggestNextMembers` hydrate encounter stages in the background and show whether recommended Pokémon are available right now or in upcoming stages.

### Fixed
- **Historical Types & Generation-Aware Type Chart (`pokeapi.ts`, `typeChart.ts`, `CoverageMatrix.vue`, `CatalogPanel.vue`):** Parsed PokéAPI `past_types` so Gen 1–5 games display historical types (e.g., Normal for Clefairy/Clefable/Jigglypuff/Wigglytuff, Psychic for Mr. Mime), and excluded the Fairy type from the coverage matrix and type filters in Gen 1–5 games.
- **Starter Exclusivity in Suggestions (`suggestions.ts` & `progression/index.ts`):** Prevented `suggestNextMembers` from recommending other starter families when the team already includes a starter.
- **Sequential Team Evolution (`App.vue` & `pokeapi.ts`):** Restricted the one-click `Evoluir` button to direct next-stage evolutions (`nextIds`) so Pokémon always evolve step-by-step (e.g., Caterpie → Metapod → Butterfree) instead of skipping intermediate stages.
- **Starter Gift Stage (`progression/index.ts`):** Fixed `gift` encounters in starting towns (`pallet-town`, `littleroot-town`, `lake-verity`) resolving as `starter` instead of inheriting late-game Surf/Fishing stage mappings.
- **Non-Campaign Encounter Filtering (`pokeapi.ts`):** Excluded real-world distribution and bonus-disc entries (`poke-center`, `colosseum`, `bonus-disc`, `pokemon-box`, `e-card`, `mystery-gift`) from version encounter lists.
- **Kanto Map Footer & Landmarks (`KantoMap.vue`):** Moved the active location/encounter-rate bar out of the SVG overlay into a dedicated footer strip so it never covers Cinnabar Island, replaced unlabeled diamonds with labeled cave/dungeon markers (`Mt. Moon`, `Rock Tunnel`, `V. Forest`, `Victory Rd`), and added a compact map legend.
- **SVG Pin Pulse & Map Label Spacing (`KantoMap.vue` & `kantoCoordinates.ts`):** Fixed `transform-box: fill-box; transform-origin: center;` with a smooth custom keyframe animation (`kanto-pin-pulse`) so pins pulse cleanly in place instead of scaling from the SVG origin, and adjusted city/town/Sevii Island label positions and font sizing to prevent overlap.
- **Starter & Method Gating:** Restricted starter stage strictly to base starter forms (`Bulbasaur`, `Charmander`, `Squirtle`, etc.) and enforced HM/Rod method gates (`old-rod`, `good-rod`, `super-rod`, `surf`, `rock-smash`) in `resolveLocationStage` so water/fishing encounters in starting towns no longer leak into the `starter` milestone.
- **Journey Mode Movesets:** Added `includeTms` toggle (disabled by default in Live Journey Mode) to `MovePickerModal.vue` so early-game Pokémon only display level-up moves within the active level cap unless TMs are explicitly toggled on.

### Changed
- **Kanto SVG Map Redesign (`KantoMap.vue` & `kantoCoordinates.ts`):** Rebuilt the interactive Kanto + Sevii Islands map on a 560×350 Town Map grid with land/sea route styling, cave landmarks, non-overlapping city/town labels, and live hover/click encounter tooltips.
- **Version-Accurate Time/Weather Gating (`versions.ts` & `PokemonDetailModal.vue`):** Added `hasTimeOrWeatherEncounters` flag to game versions; games without day/night or overworld weather wild encounter mechanics (e.g., FireRed, LeafGreen, Emerald) now hide irrelevant time/weather badges.

## [0.2.0] - 2026-12-29

### Changed
- Migrated frontend from React 19 to **Vue 3** (`<script setup lang="ts">`, `vue-tsc`, `@vitejs/plugin-vue`, `lucide-vue-next`).
- Standardized all filenames, code comments, version group labels, and documentation (`AGENTS.md`, `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `README.md`) to **English**, keeping `pt-BR` strictly inside `src/i18n/locales/pt-BR.ts`.

### Removed
- Removed React dependencies and `.tsx` component files.

## [0.1.0] - 2026-12-29

### Added
- Initial **PokéRoute Planner** setup with Vite, TypeScript, and Tailwind CSS v4.
- Community governance docs: `AGENTS.md`, `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `README.md`.
- i18n infrastructure (`src/i18n/`) with `pt-BR` as the default locale.
- Persistent **IndexedDB** cache (`src/services/cache.ts`) for PokéAPI responses.
- PokéAPI client (`src/services/pokeapi.ts`) cross-referencing `version`, `version_group`, `pokedex`, and `/pokemon/{id}/encounters`.
- Main-series game version registry from Gen 1 to Gen 9 (`src/data/versions.ts`).
- Curated campaign progression mappings (routes -> gyms/stages) for **FireRed**, **LeafGreen**, **Emerald**, and **Platinum**.
- Official 18-type matrix (defensive & offensive), critical weakness alerts (3+ shared weaknesses), and next-member suggestion engine.
- Main planner view with version selector, dark/light mode toggle, smart filters, 6-slot team grid with move picker & auto-suggest, 18-type coverage panel, and capture route guide with journey timeline.
