# PokéRoute Planner

Campaign-focused Pokémon team planner built with **Nuxt 4**, **Vue 3**, **TypeScript**, **Tailwind CSS v4**, and **`@nuxtjs/i18n`** — tailored to the **exact game version** you are playing.

## Features
- **Home Hub (`/`) & Version Planner (`/game/:versionId`)** with 12 fully curated Gen 3–5 games (FireRed/LeafGreen, Ruby/Sapphire/Emerald, Diamond/Pearl/Platinum, HeartGold/SoulSilver, Black 2/White 2) and prerendered SEO routes.
- **Free Mode vs Live Journey Mode** with verified Gym Leader / Elite 4 / Champion level caps and milestone-gated movesets & availability.
- **Smart Catalog & Filters** by name, Pokédex #, visual 2-type grid, and campaign stage.
- **Boss-Aware Next-Member Suggestions** analyzing team weaknesses, offensive gaps, upcoming gym matchups, and evolution lines.
- **6-Slot Team Grid, Movepool & Campaign Rating** (`Rank S–C` / `0–10`) with auto-suggested level-up/TM moves, Campaign HM checklist (`Surf`, `Fly`, `Waterfall`) + PC HM Helper tips, and curated **Preset Teams** (Starter variations, Early-Pace, No-Trade, Legendary/OP).
- **18-Type Generation-Accurate Coverage Matrix** (Gen 1–5 historical types & Gen 1–3 Physical/Special split) with defensive alerts and offensive STAB/move coverage.
- **Capture Guide, Pokédex Modal & Interactive SVG Region Maps** (Kanto, Hoenn, Sinnoh, Johto, Unova) showing where, how, and when to catch each member plus recommended Natures.
- **IndexedDB cache** + per-version `localStorage` persistence + JSON export/import + URL hash sharing.
- **Dark / Light Mode** and native **`@nuxtjs/i18n`** (`pt-BR` + `en`) with automatic `hreflang` and localized SEO.

## Architecture
```text
nuxt.config.ts         # Nuxt 4 config (srcDir: 'src/', @tailwindcss/vite, @nuxtjs/i18n, prerender)
scripts/
└── verify-pokeapi-data.mjs  # Zero-hallucination PokéAPI move legality verifier
src/
├── app.vue            # Root shell (theme + useLocaleHead SEO)
├── pages/             # File-based routes (index.vue, game/[versionId].vue)
├── composables/       # SSR-safe state (useTheme, useVersionCatalog, usePlannerState)
├── components/        # Vue 3 SFCs (HeaderBar, TeamSlots, CatalogPanel, CoverageMatrix, Maps, Modals)
├── data/
│   ├── versions.ts    # Game version registry (version + version_group + pokedex)
│   ├── progression/   # Curated routes, encounters, milestones, bosses, HMs & map coordinates
│   └── presets/       # Curated campaign & Legendary/OP preset teams per region
├── i18n/              # @nuxtjs/i18n wrapper + pt-BR and en locale dictionaries
├── services/
│   ├── cache.ts       # Persistent IndexedDB cache
│   └── pokeapi.ts     # PokéAPI client with deduplication & version filtering
├── types/             # Shared TypeScript interfaces
└── utils/             # Generation-accurate type chart, rating, natures, suggestions & storage
tests/                 # Vitest suites (typeChart, suggestions, progression, presets, HMs, storage)
```

## Running Locally
```bash
npm install
npm run dev            # Start Nuxt dev server
npm test               # Run Vitest unit & data integrity suites
npm run build          # Run nuxt typecheck && nuxt build
node scripts/verify-pokeapi-data.mjs  # Verify all preset & HM moves against PokéAPI
```
> On Windows PowerShell, if execution policy blocks `npm`, use `npm.cmd`.

## Documentation
- [ROADMAP.md](./ROADMAP.md) — Evolution plan & version curation status
- [CHANGELOG.md](./CHANGELOG.md) — Change history
- [AGENTS.md](./AGENTS.md) — Guidelines for AI agents and contributors
- [CONTRIBUTING.md](./CONTRIBUTING.md) — Community contribution guide
