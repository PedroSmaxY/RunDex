import { describe, expect, it } from 'vitest';
import { evaluateTeamHmCoverage, getVersionHmProfile } from '../src/data/progression/hms';
import type { TeamSlot } from '../src/types';

function makeSlot(id: number, name: string, moveSlugs: string[] = []): TeamSlot {
  return {
    pokemon: {
      id,
      name: name.toLowerCase(),
      displayName: name,
      sprite: '',
      types: ['normal'],
      stats: { hp: 80, attack: 80, defense: 80, specialAttack: 80, specialDefense: 80, speed: 80 },
      baseStatTotal: 480,
    },
    selectedMoves: moveSlugs.map((slug) => ({
      slug,
      name: slug,
      type: 'normal',
      power: 80,
      accuracy: 100,
      damageClass: 'physical',
      learnMethod: 'machine',
      levelLearnedAt: 0,
    })),
    encounters: [],
    earliestStage: 'before-gym-1',
    earliestStageOrder: 1,
  };
}

describe('hms — campaign HM profiles, coverage evaluation, and HM Helpers', () => {
  it('enables Surf + Fly for FRLG and B2W2, adds Waterfall for Hoenn/Sinnoh/HGSS, and disables HMs for Gen 7+', () => {
    const fr = getVersionHmProfile('firered');
    expect(fr.hasHms).toBe(true);
    expect(fr.coreHms).toEqual(['surf', 'fly']);
    expect(fr.helpers.length).toBeGreaterThanOrEqual(2);

    const b2 = getVersionHmProfile('black-2');
    expect(b2.hasHms).toBe(true);
    expect(b2.coreHms).toEqual(['surf', 'fly']);
    expect(b2.helpers.some((h) => h.pokemonName === 'Watchog')).toBe(true);

    const emerald = getVersionHmProfile('emerald');
    expect(emerald.coreHms).toEqual(['surf', 'fly', 'waterfall']);

    for (const sinnohId of ['diamond', 'pearl', 'platinum']) {
      const sinnoh = getVersionHmProfile(sinnohId);
      expect(sinnoh.hasHms).toBe(true);
      expect(sinnoh.coreHms).toEqual(['surf', 'fly', 'waterfall']);
      expect(sinnoh.helpers.some((h) => h.pokemonName === 'Bibarel')).toBe(true);
      expect(sinnoh.helpers.some((h) => h.pokemonName === 'Staravia')).toBe(true);
    }

    const crystal = getVersionHmProfile('crystal');
    expect(crystal.coreHms).toEqual(['surf', 'fly', 'waterfall']);

    const scarlet = getVersionHmProfile('scarlet');
    expect(scarlet.hasHms).toBe(false);
    expect(scarlet.coreHms).toEqual([]);
  });

  it('distinguishes equipped, learnable, and missing HMs accurately', () => {
    const team: TeamSlot[] = [
      makeSlot(131, 'Lapras', ['surf', 'ice-beam']),
      makeSlot(637, 'Volcarona', ['quiver-dance', 'flamethrower']),
    ];

    const coverageWithLearnable = evaluateTeamHmCoverage(team, 'white-2', {
      131: new Set(['surf']),
      637: new Set(['fly']),
    });
    expect(coverageWithLearnable).toEqual([
      { slug: 'surf', status: 'equipped', ownerId: 131, ownerName: 'Lapras' },
      { slug: 'fly', status: 'learnable', ownerId: 637, ownerName: 'Volcarona' },
    ]);

    const coverageMissingFly = evaluateTeamHmCoverage([makeSlot(131, 'Lapras', ['surf'])], 'firered', {
      131: new Set(['surf']),
    });
    expect(coverageMissingFly).toEqual([
      { slug: 'surf', status: 'equipped', ownerId: 131, ownerName: 'Lapras' },
      { slug: 'fly', status: 'missing' },
    ]);
  });
});
