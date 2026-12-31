# Contributing

Thank you for helping improve **RunDex**!

## Getting Started
```bash
npm install
npm run dev
```

## Verification Scripts
Before opening a pull request, make sure all checks pass:

```bash
npm test                              # Unit & data integrity tests (Vitest)
npm run build                         # Typecheck + production build & prerender
npm run generate:catalog              # Regenerate public/data/ static Pokédex & Journey stages
node scripts/verify-pokeapi-data.mjs  # Verify preset & HM moves against PokéAPI
```

> **Windows PowerShell note:** if execution policies block `npm`, run `npm.cmd` instead.

## Adding Curated Progression for a New Game Version
1. Create region modules in `src/data/progression/` (route progression, supplemental encounters, map coordinates) and presets in `src/data/presets/` (e.g., `kantoRby.ts`, `johtoGsc.ts`, `unovaBw.ts`).
2. Use exact `location_area` slugs returned by PokéAPI (`/pokemon/{id}/encounters`) and map each pattern to a `CampaignStageId` in `src/types/index.ts`.
3. Register the version in `src/data/progression/index.ts`, `milestones.ts`, `bosses.ts`, `hms.ts`, and `src/data/presets/index.ts`, then set `curated: true` in `src/data/versions.ts`.
4. Add all preset titles/descriptions and HM helper tips to `src/i18n/types.ts`, `src/i18n/locales/pt-BR.ts`, and `src/i18n/locales/en.ts`.
5. Run `npm run generate:catalog`, `node scripts/verify-pokeapi-data.mjs`, `npm test`, and `npm run build`, then update `ROADMAP.md` and `CHANGELOG.md`.

## Adding a New Language
1. Create `src/i18n/locales/<locale-code>.ts` implementing `TranslationDictionary` from `src/i18n/types.ts`.
2. Register the locale in `nuxt.config.ts` (`i18n.locales`) and `src/i18n/index.ts`.

## Pull Request Guidelines
- Follow all conventions in `AGENTS.md`.
- Keep all code, filenames, comments, and docs in English.
- Ensure `npm test` and `npm run build` pass with zero errors.
- Update `CHANGELOG.md` and `ROADMAP.md` when applicable.
