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

describe('progression — Black 2 / White 2 Unova curation', () => {
  it('classifies eastern/southern Unova post-game areas as post-game', () => {
    const postGameSlugs = [
      'nuvema-town-area',
      'nacrene-city-area',
      'striaton-city-area',
      'pinwheel-forest-area',
      'dreamyard-area',
      'dragonspiral-tower-1f',
      'twist-mountain-area',
      'black-city-area',
      'white-forest-area',
      'unova-route-1-area',
    ];
    for (const slug of postGameSlugs) {
      const res = resolveLocationStage('black-2', slug, 'walk');
      expect(res.stageId, `Expected ${slug} to be post-game`).toBe('post-game');
      expect(res.isPostGame).toBe(true);
    }
  });

  it('enforces B2W2 starter gifts, early routes, Surf/Super Rod & spots gates', () => {
    expect(resolveLocationStage('black-2', 'aspertia-city-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('black-2', 'floccesy-ranch-area', 'walk').stageId).toBe('before-gym-1');
    expect(resolveLocationStage('black-2', 'virbank-complex-area', 'walk').stageId).toBe('before-gym-2');
    expect(resolveLocationStage('black-2', 'castelia-sewers-area', 'walk').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('black-2', 'desert-resort-area', 'walk').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('black-2', 'mistralton-cave-guidance-chamber', 'walk').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('black-2', 'unova-route-14-area', 'walk').stageId).toBe('before-gym-7');
    expect(resolveLocationStage('black-2', 'abundant-shrine-area', 'walk').stageId).toBe('before-league');
    expect(resolveLocationStage('black-2', 'unova-route-8-area', 'walk').stageId).toBe('post-game');
    expect(resolveLocationStage('black-2', 'aspertia-city-area', 'surf').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('black-2', 'aspertia-city-area', 'surf-spots').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('black-2', 'aspertia-city-area', 'super-rod').stageId).toBe('post-game');
    expect(resolveLocationStage('black-2', 'aspertia-city-area', 'super-rod-spots').stageId).toBe('post-game');
  });

  it('maps Black 2 vs White 2 exclusives and supplemental encounters accurately', () => {
    expect(isStarterInVersion('black-2', 495)).toBe(true);
    expect(isStarterInVersion('white-2', 501)).toBe(true);

    // Gothita (#574) is Black 2-exclusive; Solosis (#577) is White 2-exclusive
    expect(isVersionExclusiveExcluded('black-2', 577)).toBe(true);
    expect(getVersionExclusivityOwner('black-2', 577)).toBe('White 2');
    expect(isVersionExclusiveExcluded('white-2', 574)).toBe(true);
    expect(getVersionExclusivityOwner('white-2', 574)).toBe('Black 2');

    // Static Mandibuzz (#630) in B2, Braviary (#628) in W2, Volcarona (#637) in both
    expect(getSupplementalEncounters(630, 'black-2')[0]?.stageId).toBe('before-gym-4');
    expect(getSupplementalEncounters(630, 'white-2')).toHaveLength(0);
    expect(getSupplementalEncounters(628, 'white-2')[0]?.stageId).toBe('before-gym-4');
    expect(getSupplementalEncounters(628, 'black-2')).toHaveLength(0);
    expect(getSupplementalEncounters(637, 'black-2')[0]?.stageId).toBe('before-gym-6');
  });
});
