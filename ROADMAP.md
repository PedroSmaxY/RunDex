# ROADMAP — PokéRoute Planner

Evolution plan for **PokéRoute Planner**, designed for community collaboration.

## Phase 1 — Functional MVP (v0.2.0)
- [x] Vite + Vue 3 + TypeScript + Tailwind CSS v4 architecture (mobile-first, Dark/Light Mode)
- [x] English-standardized codebase and community docs (`AGENTS.md`, `ROADMAP.md`, `CHANGELOG.md`, `CONTRIBUTING.md`)
- [x] Multi-language i18n foundation (`pt-BR` default locale)
- [x] Persistent IndexedDB cache layer + request deduplication for PokéAPI
- [x] Selector with **all main-series versions** (Gen 1–9) grouped by generation
- [x] Curated campaign progression mappings (gyms & routes) for:
  - [x] FireRed
  - [x] LeafGreen
  - [x] Emerald
  - [x] Platinum
- [x] Name/Dex# search, dual-type filters, and campaign stage filter
- [x] Smart next-member suggestion engine covering current team weaknesses
- [x] 6-slot team grid with up to 4 moves and automatic level-up/TM move suggestions
- [x] 18-type coverage panel (defensive alerts at 3+ shared weaknesses + offensive STAB/move coverage)
- [x] Capture guide with location, method, encounter rate, stage, and visual journey timeline
- [x] `localStorage` persistence, JSON export/import, and URL hash sharing
- [x] Dual planning modes: **Free Mode** vs **Live Journey Mode** with verified gym level caps & forward-looking suggestions

## Phase 2 — Version Curation Expansion
| Generation | Version | Curation Status | Notes |
| --- | --- | --- | --- |
| Gen 1 | Red / Blue / Yellow | **Curated** | Full Gen 1 Kanto routes, RB/Yellow exclusives & starter gifts, Yellow level caps, SVG map & presets |
| Gen 2 | Gold / Silver / Crystal | **Curated** | Full GSC Johto/Kanto routes, Gen 2 exclusives & Crystal omissions, Odd Egg, GSC level caps, SVG map & presets |
| Gen 3 | Ruby / Sapphire | **Curated** | Full Hoenn routes, exclusives, gifts/statics, Steven Champion, SVG map & presets |
| Gen 3 | FireRed / LeafGreen | **Curated** | Routes, caves, Safari Zone, gifts, post-game |
| Gen 3 | Emerald | **Curated** | Full Hoenn routes, Emerald-absent list, Juan/Wallace bosses, SVG map & presets |
| Gen 4 | Diamond / Pearl | **Curated** | Full Sinnoh routes (DP gym order), exclusives, gifts/statics, bosses, SVG map & presets |
| Gen 4 | Platinum | **Curated** | Full Sinnoh routes (Pt gym order), expanded Dex gifts, bosses, SVG map & presets |
| Gen 4 | HeartGold / SoulSilver | **Curated** | Full Johto/Kanto routes, exclusives, gifts/statics, bosses, SVG map, HM helpers & presets |
| Gen 5 | Black / White | **Curated** | Full BW1 Unova routes, exclusives, gifts/statics, Drayden/Iris bosses, SVG map, HM helpers & pre-League presets |
| Gen 5 | Black 2 / White 2 | **Curated** | Full Unova routes, exclusives, gifts/statics, bosses, SVG map & presets |
| Gen 6 | X / Y / Omega Ruby / Alpha Sapphire | Pending | Encounters available on PokéAPI |
| Gen 7 | Sun / Moon / Ultra Sun / Ultra Moon | Pending | Partial/available encounters |
| Gen 8–9 | Sword/Shield, BDSP, Scarlet/Violet | Pending | Requires local supplement (PokéAPI incomplete) |

## Phase 3 — Community, PWA & Mobile
- [x] Migrate to **Nuxt 4** + native **`@nuxtjs/i18n`** (`pt-BR` + full `en`), Home Hub (`/`), prerendered localized SEO routes (`/game/:versionId`), and zero-config Vercel deploy
- [ ] Add additional community translations (`es-ES`) and translate supplemental encounter notes in `src/data/progression/`
- [ ] Make installable **PWA** (manifest, service worker, full offline mode)
- [ ] Optional static encounter snapshots for instant loading
- [ ] **Nuzlocke** mode (track caught/lost encounters per route)
- [ ] Team comparator & multiple saved team slots/folders
- [ ] Regional forms (Alola, Galar, Hisui, Paldea) support
- [x] Unit tests (Vitest) for `typeChart`, `suggestions`, `progression`, `presets`, `hms`, `storage`, and `pokeapi`
- [x] CI/CD with GitHub Actions (`npm test` + `npm run build`)
