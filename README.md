<div align="center">
  <img src="./public/og-image.png" alt="RunDex | Campaign Team Planner" width="100%" />

  <br /><br />

  <h1>RunDex</h1>

  <p>
    <strong>Campaign team planner for Pokémon games, version by version.</strong><br />
    Plan your 6-slot party around real encounter routes, Gym Level Caps, type coverage, and HMs.
  </p>

  <p>
    <img src="https://img.shields.io/badge/Nuxt-4-00DC82?style=flat-square&logo=nuxt&logoColor=white" alt="Nuxt 4" />
    <img src="https://img.shields.io/badge/Vue-3-4FC08D?style=flat-square&logo=vue.js&logoColor=white" alt="Vue 3" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  </p>
</div>

---

## Features

- **Version-exact catalog:** filters exclusives, post-game encounters, and optional trade evolutions per game.
- **Live Journey Mode:** track your current Gym or League milestone to gate availability and movesets by Level Cap.
- **Generation-accurate type chart:** 18-type defensive and offensive coverage, including Gen 1–5 historical rules and the Gen 1–3 Physical/Special split.
- **Campaign HM tracking:** checks `Surf`, `Fly`, and `Waterfall` coverage and suggests PC HM Helpers per version.
- **Maps & capture timeline:** interactive SVG maps (Kanto, Johto, Hoenn, Sinnoh, Unova) showing where, when, and how to get each team member.
- **Presets, ratings & suggestions:** starter-filtered preset teams, 4-pillar team rating, recommended Natures & Abilities, and boss-aware member picks.
- **Local-first storage:** IndexedDB cache for PokéAPI, per-version `localStorage` saves, JSON import/export, and shareable URL links.

## Supported Games

Full route progression, level caps, exclusives, HM profiles, maps, and preset teams are currently available for **Gen 1 to Gen 5** (20 versions), with more generations planned:

| Generation | Region | Versions |
| --- | --- | --- |
| **Gen 1** | Kanto | Red, Blue, Yellow |
| **Gen 2** | Johto | Gold, Silver, Crystal |
| **Gen 3** | Hoenn / Kanto | Ruby, Sapphire, Emerald, FireRed, LeafGreen |
| **Gen 4** | Sinnoh / Johto | Diamond, Pearl, Platinum, HeartGold, SoulSilver |
| **Gen 5** | Unova | Black, White, Black 2, White 2 |

## Quick Start

```bash
npm install
npm run dev
```

## Project Structure

```text
nuxt.config.ts                # Nuxt 4 config (Tailwind v4, @nuxtjs/i18n, prerender)
public/                       # Brand icons, OG banner & prebuilt static data (public/data/)
scripts/
├── generate-static-catalog.mjs # Precomputes public/data/ Pokédex & Journey stage bundles
└── verify-pokeapi-data.mjs   # PokéAPI move legality verifier
src/
├── pages/                    # Home Hub (index.vue) & Planner (game/[versionId].vue)
├── composables/              # SSR-safe state (useTheme, useVersionCatalog, usePlannerState)
├── components/               # Planner UI, region SVG maps & modals
├── data/
│   ├── versions.ts           # Game version registry & PokéAPI slugs
│   ├── progression/          # Routes, encounters, milestones, bosses, HMs & map coords
│   └── presets/              # Starter-filtered campaign & Legendary/OP preset teams
├── i18n/                     # Localization dictionaries (@nuxtjs/i18n)
├── services/                 # IndexedDB cache & PokéAPI client
└── utils/                    # Type chart, rating, natures, abilities, suggestions & storage
tests/                        # Vitest test suites
```

## Docs

- [ROADMAP.md](./ROADMAP.md): Curation status and upcoming generations
- [CHANGELOG.md](./CHANGELOG.md): Release and change history
- [DESIGN.md](./DESIGN.md): Studio Ivory & PokéGear Slate design system
- [CONTRIBUTING.md](./CONTRIBUTING.md): How to contribute, add games, or run verification scripts
- [AGENTS.md](./AGENTS.md): Repository conventions

## Contributors

<a href="https://github.com/PedroSmaxY/RunDex/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=PedroSmaxY/RunDex" alt="Contributors" />
</a>

## Credits

- **Data & Sprites:** [PokéAPI](https://pokeapi.co/)
- **Icons:** [Lucide](https://lucide.dev/)
- **Framework:** [Nuxt](https://nuxt.com/), [Vue](https://vuejs.org/) & [Tailwind CSS](https://tailwindcss.com/)

Independent, non-commercial fan project. Pokémon and all related names/sprites are © Nintendo / Creatures Inc. / GAME FREAK inc.
