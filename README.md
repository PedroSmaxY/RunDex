# PokéRoute Planner

Campaign-focused Pokémon team planner tailored to the **exact game version** you are playing.

## Features
- **Version-specific selector** (FireRed, LeafGreen, Emerald, Platinum, and all main-series versions from Gen 1–9).
- **Smart search & filters** by name, Pokédex #, up to 2 types, and campaign stage.
- **Suggest Next Member** analyzing your current team's defensive weaknesses and offensive gaps.
- **6-slot Team Grid + Movepool** (select up to 4 moves or auto-suggest best level-up/TM moves for that version).
- **18-Type Coverage Matrix** (defensive table with red alerts for 3+ shared weaknesses + offensive STAB/move coverage).
- **Capture Guide & Journey Timeline** showing where, how, and when to catch each member.
- **IndexedDB cache** + `localStorage` persistence + JSON export/import + URL hash sharing.
- **Dark Mode** default with Light Mode toggle and community-ready `i18n` (`pt-BR` included).

## Architecture
```text
src/
├── components/        # Vue 3 SFCs (HeaderBar, TeamSlots, CatalogPanel, CoverageMatrix, RouteGuide, MovePickerModal)
├── data/
│   ├── versions.ts    # Game version registry (version + version_group + pokedex)
│   └── progression/   # Curated route -> gym progression mappings per version
├── i18n/              # Reactive i18n composable and locale dictionaries
├── services/
│   ├── cache.ts       # Persistent IndexedDB cache
│   └── pokeapi.ts     # PokéAPI client with deduplication & version filtering
├── types/             # Shared TypeScript interfaces
└── utils/             # 18-type chart, team suggestions, persistence & formatting
```

## Running Locally
```bash
npm install
npm run dev
```
> On Windows PowerShell, if execution policy blocks `npm`, use `npm.cmd`.

## Documentation
- [ROADMAP.md](./ROADMAP.md) — Evolution plan & version curation status
- [CHANGELOG.md](./CHANGELOG.md) — Change history
- [AGENTS.md](./AGENTS.md) — Guidelines for AI agents and contributors
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Community contribution guide
