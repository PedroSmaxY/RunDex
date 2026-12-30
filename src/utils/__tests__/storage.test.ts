import { describe, expect, it } from 'vitest';
import { getVersionsGroupedByGeneration } from '../../data/versions';
import type { SavedStateV1 } from '../../types';
import { normalizeSavedVersions } from '../storage';

describe('curated version grouping & per-version storage', () => {
  it('filters out uncurated games when curatedOnly is true and separates Sinnoh from Johto', () => {
    const groups = getVersionsGroupedByGeneration(true);
    expect(groups.length).toBeGreaterThanOrEqual(5);

    const allVersions = groups.flatMap((g) => g.versions);
    expect(allVersions.every((v) => v.curated)).toBe(true);

    const labels = groups.map((g) => g.label);
    expect(labels).toContain('Gen 4 · Sinnoh');
    expect(labels).toContain('Gen 4 · Johto');
    expect(labels).not.toContain('Generation 4 — Sinnoh / Johto');
  });

  it('migrates legacy SavedStateV1 without versions map into per-version storage', () => {
    const legacy: SavedStateV1 = {
      versionId: 'firered',
      currentStage: 'before-gym-4',
      team: [{ pokemonId: 6, moveSlugs: ['flamethrower', 'fly'] }],
      theme: 'dark',
      locale: 'pt-BR',
    };

    const normalized = normalizeSavedVersions(legacy);
    expect(normalized.firered).toEqual({
      team: [{ pokemonId: 6, moveSlugs: ['flamethrower', 'fly'] }],
      currentStage: 'before-gym-4',
    });
    expect(normalized.emerald).toBeUndefined();
  });

  it('keeps independent teams per version intact', () => {
    const multi: SavedStateV1 = {
      versionId: 'emerald',
      currentStage: 'before-gym-3',
      team: [{ pokemonId: 260, moveSlugs: ['surf', 'earthquake'] }],
      versions: {
        firered: {
          team: [{ pokemonId: 6, moveSlugs: ['flamethrower'] }],
          currentStage: 'before-league',
        },
        emerald: {
          team: [{ pokemonId: 260, moveSlugs: ['surf', 'earthquake'] }],
          currentStage: 'before-gym-3',
        },
      },
      theme: 'dark',
      locale: 'pt-BR',
    };

    const normalized = normalizeSavedVersions(multi);
    expect(normalized.firered.team[0].pokemonId).toBe(6);
    expect(normalized.emerald.team[0].pokemonId).toBe(260);
    expect(normalized.firered.currentStage).toBe('before-league');
    expect(normalized.emerald.currentStage).toBe('before-gym-3');
  });
});
