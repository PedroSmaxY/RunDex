# Contributing

Thank you for helping improve **PokéRoute Planner**!

## Getting Started
```bash
npm install
npm run dev
```

## Adding Curated Progression for a New Game Version
1. Create a file in `src/data/progression/<version-slug>.ts` (e.g., `heartgold.ts`).
2. Use exact `location_area` slugs returned by PokéAPI (`/pokemon/{id}/encounters`).
3. Map each area pattern to a `CampaignStageId` defined in `src/types/index.ts`.
4. Register the mapping in `PROGRESSION_BY_VERSION` inside `src/data/progression/index.ts`.
5. Update `ROADMAP.md` and `CHANGELOG.md`.

## Adding a New Language
1. Create `src/i18n/locales/<locale-code>.ts` implementing `TranslationDictionary` from `src/i18n/types.ts`.
2. Register the locale in `src/i18n/index.ts`.

## Pull Request Guidelines
- Follow all conventions in `AGENTS.md`.
- Keep all code, filenames, comments, and docs in English.
- Ensure `npm run build` passes with zero errors.
- Update `CHANGELOG.md` and `ROADMAP.md` when applicable.
