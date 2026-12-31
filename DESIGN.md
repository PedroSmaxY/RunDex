# Design System — RunDex

## Visual World
**PokéNav Tactile + Almanac Soul** — structured, expressive, non-minimalist companion software inspired by Nintendo handheld tools (PokéNav / Pokégear / DS) warmed with the tactile personality of classic Pokémon strategy almanacs.

## Surface Modes
- **Home Hub (`/`):** Launchpad — immediate utility from local data (Quick Start with real starter sprites, Saved Runs with Free Mode vs Live Journey progress, 1-click share, inline delete & direct JSON import, and a generation-grouped Collectible Cartridge Shelf with region filter & search).
- **Planner (`/game/:versionId`):** Operate — fast scanning, clear hierarchy (6-slot party as protagonist with `Suggest Next Member` & `Preset Teams`, supporting catalog, suggestions, coverage matrix, route guide, and mobile bottom quick-nav), preserving all core interactions.

## Color System

### Light Mode — Studio Ivory (Canonical)
Clean, slightly warm porcelain ground that prevents harsh blue-white glare without yellowing, letting official Pokémon sprites and all 18 elemental type colors pop.
- `--rd-bg`: `#F6F5F1` (dot-matrix pattern `rgba(30, 36, 48, 0.065)`)
- `--rd-surface`: `#FFFFFF`
- `--rd-inset`: `#ECEAE3`
- `--rd-border`: `#1E2430` (crisp tactile frame, bridges cleanly to Dark Mode)
- `--rd-border-soft`: `#D8D5CC`
- `--rd-ink`: `#151922`
- `--rd-muted`: `#525B6B`

### Dark Mode — PokéGear Slate
Deep, clean steel-navy inspired by Nintendo DS/3DS dark interfaces—zero muddy brown tints, crisp contrast for sprites and type bands.
- `--rd-bg`: `#0B101B` (dot-matrix pattern `rgba(148, 163, 184, 0.07)`)
- `--rd-surface`: `#131B2C`
- `--rd-inset`: `#0E1524`
- `--rd-border`: `#2A3A57`
- `--rd-border-soft`: `#1F2C45`
- `--rd-ink`: `#F1F5F9`
- `--rd-muted`: `#94A3B8`

### Dynamic Cartridge Accent
- `--rd-accent` and `--rd-accent-fg`: bound to `selectedVersion.accentColor` via `getSafeVersionAccent()` and `getContrastTextForHex()` (default `#DC2626` in Light Mode / `#F87171` in Dark Mode on Home), guaranteeing WCAG AA contrast even for light cartridges like White 2.
- Reserve `#FACC15` (collector gold) strictly for high-merit highlights (e.g., `Rank S`), never scattered across every card.
- Avoid generic `indigo-*` UI accents across chrome and headings.

## Typography
- **Display / Headings / Brand:** `Outfit` (weights 600–800, crisp geometric-humanist voice).
- **UI Body:** `DM Sans` (weights 400–700, high legibility at small sizes).
- **Tabular Data (`#Dex`, `Lv.`, stats, encounter %):** `JetBrains Mono` with `font-variant-numeric: tabular-nums`.

## Surface & Component Craft
- **Tactile framing:** `2px` crisp borders on primary cards/controls with subtle vertical elevation (`0 2px 0` + soft diffused shadow, never harsh brutalist `4px 4px 0`).
- **6-Slot Party Cards:** Vibrant type-colored header band (`#Dex` + Pokémon name) over a structured inset body with generation-authentic sprite (animated GIF in Gen 5), a fixed 3-row info stack (`Types + BST`, `Stage`, `Ability: Name`), and a clean 2×2 move grid (type color dot + full subtle border, never one-sided side-bars on rounded chips).
- **Cartridge Cards (Home):** Grouped chronologically by Generation (Gen 1–5) with region label, version-colored cover band with Pokéball watermark and generation-authentic mascot sprite (animated in Gen 5, including Black/White Kyurem), real starter sprites, preset count, and saved-team counter.
- **Sprites:** Use generation-authentic PokéAPI pixel sprites (`getVersionSpriteUrl`) across Home & Planner, and animated Gen 5 GIFs (`getAnimatedVersionSpriteUrl`, respecting `prefers-reduced-motion` with static fallback) on Gen 5 mascots, 6-slot cards, and the Pokédex modal. Do not apply `image-rendering: pixelated` or clip full-Dex sprites with `scale > 1`.
- **Brand & Metadata Assets (`public/`):** Geometric RunDex SVG/ICO/PNG icons, `site.webmanifest`, and a Studio Ivory `1200×630` Open Graph banner (`og-image.png`) featuring the 7-era handheld cartridge evolution (GB Red → GBC Crystal → GBA Emerald → DS → 3DS → Switch → Switch 2).

## Anti-Slop Rules (Strict)
1. **Zero emojis in UI** (`⚡`, `🎮`, `★`, `⚠️`, `✨`). Use `lucide-vue-next` icons or official Pokémon sprites.
2. **Zero vanity/glowing header pills** (no pulsing green status dots or `Curado` vanity badges in headers).
3. **No eyebrow/kicker labels above headings.** Headings stand on their own hierarchy.
4. **No one-sided accent bars on rounded chips.** Use leading dots, badges, or full tinted borders.
5. **Player-native copy only.** Direct, concise labels without AI marketing hype.
