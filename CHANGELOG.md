# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- **Prebuilt Static Pokédex & Journey Stage Bundles (`public/data/`):** Added `scripts/generate-static-catalog.mjs` and `src/services/staticCatalog.ts` to serve all 649 Gen 1–5 Pokémon summaries (including historical `past_types` and `past_abilities`) and precomputed Journey Mode stage maps for all 20 curated versions from two lightweight static JSON bundles, cutting first-load catalog and Journey hydration from 300–600 PokéAPI requests down to instant load (< 50ms) with seamless PokéAPI fallback.

### Changed
- **Default Theme (Studio Ivory):** Switched the initial default theme in `src/composables/useTheme.ts` from `dark` (PokéGear Slate) to `light` (Studio Ivory), preserving user overrides in `localStorage`.
- **Team Rating Calibration (`src/utils/teamRating.ts`):** Tightened Defense base score and BST power curve, added a low-BST / unevolved member penalty (`BST < 380`), and capped incomplete teams (`< 6` slots) so partial or unevolved rosters can no longer reach Rank S.
- **Mobile & iOS Safari Planner UX Overhaul:**
  - Replaced the fixed bottom navigation bar with a **Sticky Top Segmented Tab Bar** (`Team`, `Catalog`, `Coverage`, `Routes`) on `< lg` viewports, eliminating iOS Safari double-tap conflicts, dynamic toolbar overlap, and virtual keyboard collisions while keeping desktop (`lg:`) unchanged.
  - Removed the `max-h-[400px]` inner scroll trap from `CatalogPanel.vue` on mobile so the catalog uses full-page natural scrolling, paired with a compact active team strip, removable filter chips, and a dedicated **Filters Bottom Sheet** (`useBodyScrollLock`).
  - Decluttered `HeaderBar.vue` on mobile by grouping secondary utility actions (`Share`, `Export`, `Import`, `Theme`, `Language`, `Clear Team`) into a clean overflow (`⋯`) menu.
  - Made empty `TeamSlots.vue` cards compact and tap-to-open the Catalog on mobile, upgraded mobile touch targets to 44px Apple HIG ergonomics, and converted `PokemonDetailModal`, `MovePickerModal`, and `PresetTeamsModal` into `92svh` Bottom Sheets with `overscroll-contain`, body scroll lock, and `env(safe-area-inset-bottom)` padding.
  - Replaced the horizontally scrolling defensive table in `CoverageMatrix.vue` with zero-scroll stacked type cards on `< sm`, and turned the mobile `RouteGuide.vue` timeline into a vertical connected step list so stage badges stay cleanly aligned.
  - Unified the Home and Planner footers into a shared `AppFooter.vue` component with anchored brand lockup, subtle `PedroSmaxY` authorship signature, and editorial GitHub & PokéAPI links.
  - Refined the Home hero highlights (`src/pages/index.vue`) into a clean non-clickable feature strip to eliminate false button affordances.
  - Added a direct **Region Map** view toggle inside `RouteGuide.vue` displaying all active team capture locations on one interactive map (with sticky pin hover, pre-evolution display, and shared-coordinate grouping), an expand-map toggle in `PokemonDetailModal.vue`, a scalable **Sub-Region Map Switcher** (`Johto | Kanto` in `JohtoMap.vue` rendering the full interactive `KantoMap.vue` for GSC/HGSS post-game encounters with auto-switching), and upgraded all 5 region SVG maps (`Kanto`, `Johto`, `Hoenn`, `Sinnoh`, `Unova`) to a unified theme-aware Tactical Atlas design (`--rd-map-*` tokens for Studio Ivory Light & PokéGear Slate Dark, dual-stroke roads, clean coastlines, and generous mobile touch targets).
  - Added native **Web Share API** (`navigator.share` via `src/utils/share.ts`) for iPhone/iOS and Android share sheets on both the Planner and Home saved teams, with automatic clipboard fallback on desktop and silent cancel handling.
  - Added `viewport-fit=cover` in `nuxt.config.ts` and synced reactive `<meta name="theme-color">` (`#FFFFFF` Light / `#131B2C` Dark) in `useTheme.ts` so the iPhone Safari status bar blends cleanly with headers and sticky tabs; refined the Home Import button (`FolderInput` + visible label on mobile), single-row Quick Start chips on iPhone, Planner tab scroll offset, and mobile `AppFooter` bottom clearance for iOS floating URL bars.

### Fixed
- **Resilient Team Share Links & Clipboard Fallback:** Switched `encodeStateToHash` to URL-safe unpadded Base64 so chat apps (WhatsApp, Discord, Telegram) never corrupt `=`/`+`/`/` characters, made `decodeStateFromHash` tolerant of legacy Base64, missing padding, and URL-encoded hashes, fixed a Nuxt hydration race where `route.params.versionId` could default to `firered` before resolving on incognito first-load (dropping `#team=...`), added a `hashchange` listener and move-fetch error isolation in `usePlannerState.ts`, and added an `execCommand('copy')` fallback in `src/utils/share.ts`.
- **Region-Aware Evolution Locations, Base-Form Tie-Break & Full-Team Suggestions:** Picked the region-matching PokéAPI `evolution_details` entry in `fetchEvolutionProfile` (e.g., `Chargestone Cave` for Magnezone/Probopass and `Pinwheel Forest`/`Twist Mountain` for Leafeon/Glaceon in Unova instead of Sinnoh's `Mt. Coronet`), prioritized base forms over middle evolutions when tied on the same earliest capture stage (preserving Sandile over Krokorok when evolving), and automatically hid `SuggestionsPanel` when the team reaches 6/6.
- **Route Pluralization, Preset Overwrite Guard & Localized Map Legends:** Fixed singular/plural `"Ver mais 1 local"` / `"Show 1 more location"` in `RouteGuide.vue`, added a 2-click inline confirmation (`"Substituir time atual?"` / `"Replace current team?"`) in `PresetTeamsModal.vue` when a team already exists, and localized map legend labels (`City`, `Town`, `Landmark`, `Cave`) across all 5 region SVG maps.
- **Cross-Generation Encounter Audit Fixes:** Gated `hidden-grotto` (`before-gym-5` in B2W2), `devon-scope` / `feebas-tile-fishing` / `wailmer-pail`, `oreburgh-gate-b1f` (`before-gym-2` in DPPt so Golbat no longer leaks into Gym 1), and PokéAPI post-game story conditions (`defeated-ghetsis`, `story-progress-hall-of-fame`, `story-progress-national-dex`, `story-progress-beat-red`); fixed `npc-trade` deduplication so Kanto Route 2 East Mr. Mime correctly resolves to `before-gym-3`.
- **Post-Game Condition Gating, Method Gates & RouteGuide Level Range:** Gated Gen 4+ post-game encounter conditions (`radar-on`, `slot2-*`, `radio-hoenn`, `radio-sinnoh`, and Gen 4+ `swarm-yes`) to `post-game` in `resolveLocationStage` (while keeping Gen 2 Swarms in main-game), added `honey-tree`, `squirt-bottle`, and `pokeflute` to `methodMinStage`, fixed asymmetric `Lv. 3 –15` whitespace in `RouteGuide.vue`, and updated `AGENTS.md`, `CONTRIBUTING.md`, and `README.md` with `npm run generate:catalog`.
- **Platinum Starter Pins & Headbutt Method Gating:** Split Sinnoh starter locations (`Lake Verity` for Diamond/Pearl, `Route 201` for Platinum) to eliminate duplicate pins on Platinum starters, added `headbutt-normal/low/high` to Johto `methodMinStage`, and kept capture timelines (`RouteGuide`) strictly ordered by base-form capture stage (starters always #1) while Live Journey catalog gating stays level-cap aware.
- **PT-BR / EN Encounter Methods, Notes & Move Formatting:** Added missing Gen 4/5 encounter method translations (`Dark Grass`, `Cave Spots`, `Fishing`, `Bridge Spots`, etc.) in `pt-BR.ts` and `en.ts`, added `localizeEncounterNote()` for PT-BR supplemental encounter notes, added `formatMoveName()` to preserve official move hyphens (`X-Scissor`, `U-turn`, `Will-O-Wisp`, `Double-Edge`, etc.), and clarified pre-evolution capture origin on `TeamSlots.vue` cards (e.g., `Riolu · Antes do 1º Ginásio` on Lucario).
- **PokéAPI Encounter Conditions & Chance Aggregation:** Filtered out default/negated PokéAPI condition flags (`swarm-no`, `radar-off`, `slot2-none`, `radio-off`, etc.) in `src/services/pokeapi.ts`, ignored optional `Dual-Slot` / `Radar` / `Swarm` / `Radio` branches whenever a Pokémon already has standard encounter slots in the same route, collapsed full all-day / all-season sets, and fixed chance aggregation across mutually exclusive condition branches (e.g. Gen 4 Sinnoh/Johto routes no longer show noisy tags or inflated encounter rates).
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
