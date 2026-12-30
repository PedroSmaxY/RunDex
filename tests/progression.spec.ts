import { describe, expect, it } from 'vitest';
import {
  getSupplementalEncounters,
  getVersionExclusivityOwner,
  isStarterInVersion,
  isVersionExclusiveExcluded,
  resolveLocationStage,
} from '../src/data/progression';

describe('progression — FireRed/LeafGreen routes, post-game & method gates', () => {
  it('classifies Sevii Islands 4–7 and Cerulean Cave as post-game (never before-gym-8)', () => {
    const postGameSlugs = [
      'cerulean-cave-b1f',
      'four-island-area',
      'five-isle-meadow-area',
      'six-island-area',
      'seven-island-area',
      'sevii-isle-6-area',
      'sevii-isle-7-area',
      'icefall-cave-1f',
      'tanoby-ruins-area',
    ];
    for (const slug of postGameSlugs) {
      const res = resolveLocationStage('firered', slug, 'walk');
      expect(res.stageId, `Expected ${slug} to be post-game`).toBe('post-game');
      expect(res.isPostGame).toBe(true);
    }
  });

  it('enforces HM and Rod method gates on early areas like Pallet Town', () => {
    expect(resolveLocationStage('firered', 'pallet-town-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('firered', 'pallet-town-area', 'old-rod').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('firered', 'pallet-town-area', 'good-rod').stageId).toBe('before-gym-5');
    expect(resolveLocationStage('firered', 'pallet-town-area', 'surf').stageId).toBe('before-gym-6');
  });

  it('maps starters and FireRed/LeafGreen version exclusives accurately', () => {
    expect(isStarterInVersion('firered', 1)).toBe(true);
    expect(isStarterInVersion('firered', 4)).toBe(true);
    expect(isStarterInVersion('firered', 7)).toBe(true);
    expect(isStarterInVersion('firered', 2)).toBe(false);

    // Growlithe (#58) is FireRed-exclusive; Vulpix (#37) is LeafGreen-exclusive
    expect(isVersionExclusiveExcluded('firered', 37)).toBe(true);
    expect(getVersionExclusivityOwner('firered', 37)).toBe('LeafGreen');
    expect(isVersionExclusiveExcluded('firered', 58)).toBe(false);
    expect(getVersionExclusivityOwner('firered', 58)).toBeNull();

    expect(isVersionExclusiveExcluded('leafgreen', 58)).toBe(true);
    expect(getVersionExclusivityOwner('leafgreen', 58)).toBe('FireRed');
    expect(isVersionExclusiveExcluded('leafgreen', 37)).toBe(false);
  });

  it('returns version-specific supplemental encounters via generic registry', () => {
    const frDratini = getSupplementalEncounters(147, 'firered');
    const lgDratini = getSupplementalEncounters(147, 'leafgreen');
    expect(frDratini[0]?.minLevel).toBe(18);
    expect(lgDratini[0]?.minLevel).toBe(24);

    // Scyther only in FireRed Game Corner; Pinsir only in LeafGreen Game Corner
    expect(getSupplementalEncounters(123, 'firered')).toHaveLength(1);
    expect(getSupplementalEncounters(123, 'leafgreen')).toHaveLength(0);
    expect(getSupplementalEncounters(127, 'leafgreen')).toHaveLength(1);
    expect(getSupplementalEncounters(127, 'firered')).toHaveLength(0);
  });
});
