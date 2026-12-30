import { describe, expect, it } from 'vitest';
import { ALL_PRESETS } from '../src/data/presets';
import {
  EVENT_ONLY_MYTHICAL_IDS,
  isVersionExclusiveExcluded,
  TRADE_EVOLUTION_IDS,
} from '../src/data/progression';
import { getVersionById } from '../src/data/versions';
import { ptBR } from '../src/i18n/locales/pt-BR';

// Single-use Gen 3 FR/LG TMs and Move Tutors (non-repeatable per save)
const GEN3_SINGLE_USE_MOVES = new Set([
  'earthquake',
  'rock-slide',
  'dragon-claw',
  'steel-wing',
  'aerial-ace',
  'giga-drain',
  'sludge-bomb',
  'dig',
  'calm-mind',
  'bulk-up',
  'shock-wave',
  'water-pulse',
  'double-edge',
  'return',
]);

describe('presetsIntegrity — automated audit of all curated preset teams', () => {
  it('validates every preset across all versions for team size, uniqueness, dex bounds, and i18n', () => {
    expect(ALL_PRESETS.length).toBeGreaterThan(0);

    for (const preset of ALL_PRESETS) {
      expect(preset.members, `${preset.id} must have 6 members`).toHaveLength(6);

      const ids = preset.members.map((m) => m.pokemonId);
      expect(new Set(ids).size, `${preset.id} has duplicate Pokémon`).toBe(6);

      expect(ptBR.presets.titles[preset.titleKey], `Missing titleKey ${preset.titleKey}`).toBeTruthy();
      expect(
        ptBR.presets.descriptions[preset.descriptionKey],
        `Missing descriptionKey ${preset.descriptionKey}`,
      ).toBeTruthy();

      for (const versionId of preset.versionIds) {
        const ver = getVersionById(versionId);
        for (const member of preset.members) {
          expect(
            member.pokemonId <= ver.maxDexId,
            `${preset.id}: #${member.pokemonId} exceeds ${versionId} maxDexId ${ver.maxDexId}`,
          ).toBe(true);
          expect(
            isVersionExclusiveExcluded(versionId, member.pokemonId),
            `${preset.id}: #${member.pokemonId} is excluded in ${versionId}`,
          ).toBe(false);
          expect(
            EVENT_ONLY_MYTHICAL_IDS.has(member.pokemonId),
            `${preset.id}: #${member.pokemonId} is an event-only mythical`,
          ).toBe(false);

          if (preset.noTrade) {
            expect(
              TRADE_EVOLUTION_IDS.has(member.pokemonId),
              `${preset.id} is marked noTrade but includes trade-evo #${member.pokemonId}`,
            ).toBe(false);
          }
        }
      }
    }
  });

  it('has zero duplicate single-use TMs/Tutors within the same Gen 1–4 preset team', () => {
    for (const preset of ALL_PRESETS) {
      const isReusableTmGen = preset.versionIds.every((vid) => getVersionById(vid).generation >= 5);
      if (isReusableTmGen) continue;

      const seenSingleUse = new Map<string, number>();
      for (const member of preset.members) {
        for (const move of member.moves ?? []) {
          if (!GEN3_SINGLE_USE_MOVES.has(move)) continue;
          const prevOwner = seenSingleUse.get(move);
          expect(
            prevOwner,
            `${preset.id}: single-use move "${move}" duplicated on #${prevOwner} and #${member.pokemonId}`,
          ).toBeUndefined();
          seenSingleUse.set(move, member.pokemonId);
        }
      }
    }
  });

  it('prevents known post-game-only TMs in campaign (non-legendary) presets', () => {
    const postGameOnlyMovesByVersion: Record<string, Set<string>> = {
      firered: new Set(['facade']),
      leafgreen: new Set(['facade']),
      'black-2': new Set(['focus-blast']),
      'white-2': new Set(['focus-blast']),
    };

    for (const preset of ALL_PRESETS) {
      if (preset.hasLegendary) continue;
      for (const versionId of preset.versionIds) {
        const forbidden = postGameOnlyMovesByVersion[versionId];
        if (!forbidden) continue;
        for (const member of preset.members) {
          for (const move of member.moves ?? []) {
            expect(
              forbidden.has(move),
              `${preset.id} (${versionId}): post-game TM "${move}" on #${member.pokemonId}`,
            ).toBe(false);
          }
        }
      }
    }
  });

  it('ensures every Gen 1–6 preset team covers both Surf and Fly', () => {
    for (const preset of ALL_PRESETS) {
      const isHmGen = preset.versionIds.some((vid) => getVersionById(vid).generation <= 6);
      if (!isHmGen) continue;

      const allMoves = new Set(preset.members.flatMap((m) => m.moves ?? []));
      expect(allMoves.has('surf'), `${preset.id} is missing Surf coverage`).toBe(true);
      expect(allMoves.has('fly'), `${preset.id} is missing Fly coverage`).toBe(true);
    }
  });
});
