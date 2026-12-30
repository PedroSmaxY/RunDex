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

describe('progression — HeartGold / SoulSilver Johto curation', () => {
  it('classifies Kanto post-game areas, Mt. Silver, and opposite-version box legendary chambers as post-game', () => {
    const postGameSlugs = [
      'pallet-town-area',
      'kanto-route-1-area',
      'kanto-route-25-area',
      'kanto-route-28-area',
      'cerulean-cave-b1f',
      'seafoam-islands-b4f',
      'mt-silver-cave-area',
      'embedded-tower-area',
      'roaming-kanto-area',
    ];
    for (const slug of postGameSlugs) {
      const res = resolveLocationStage('heartgold', slug, 'walk');
      expect(res.stageId, `Expected ${slug} to be post-game`).toBe('post-game');
      expect(res.isPostGame).toBe(true);
    }

    // Ho-Oh (Bell Tower) is pre-League in HeartGold and post-game in SoulSilver
    expect(resolveLocationStage('heartgold', 'bell-tower-roof', 'static').stageId).toBe('before-league');
    expect(resolveLocationStage('soulsilver', 'bell-tower-roof', 'static').stageId).toBe('post-game');

    // Lugia (Whirl Islands B3F) is pre-League in SoulSilver and post-game in HeartGold
    expect(resolveLocationStage('soulsilver', 'whirl-islands-b3f', 'static').stageId).toBe('before-league');
    expect(resolveLocationStage('heartgold', 'whirl-islands-b3f', 'static').stageId).toBe('post-game');
  });

  it('enforces HGSS starter gifts, route progression, and HM/Rod method gates', () => {
    expect(resolveLocationStage('heartgold', 'new-bark-town-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('heartgold', 'sprout-tower-2f', 'walk').stageId).toBe('before-gym-1');
    expect(resolveLocationStage('heartgold', 'union-cave-1f', 'walk').stageId).toBe('before-gym-2');
    expect(resolveLocationStage('heartgold', 'union-cave-b2f', 'static').stageId).toBe('before-gym-5');
    expect(resolveLocationStage('heartgold', 'ilex-forest-area', 'walk').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('heartgold', 'burned-tower-1f', 'walk').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('heartgold', 'roaming-johto-area', 'roaming-grass').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('heartgold', 'johto-safari-zone-savannah', 'walk').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('heartgold', 'lake-of-rage-area', 'walk').stageId).toBe('before-gym-7');
    expect(resolveLocationStage('heartgold', 'ice-path-1f', 'walk').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('heartgold', 'dragons-den-area', 'surf').stageId).toBe('before-league');
    expect(resolveLocationStage('heartgold', 'kanto-route-26-area', 'walk').stageId).toBe('before-league');
    expect(resolveLocationStage('heartgold', 'kanto-victory-road-2-1f', 'walk').stageId).toBe('before-league');

    // Method gates on starting town
    expect(resolveLocationStage('heartgold', 'new-bark-town-area', 'old-rod').stageId).toBe('before-gym-2');
    expect(resolveLocationStage('heartgold', 'new-bark-town-area', 'headbutt').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('heartgold', 'new-bark-town-area', 'surf').stageId).toBe('before-gym-5');
    expect(resolveLocationStage('heartgold', 'new-bark-town-area', 'super-rod').stageId).toBe('post-game');
  });

  it('maps HeartGold vs SoulSilver exclusives and supplemental encounters accurately', () => {
    expect(isStarterInVersion('heartgold', 152)).toBe(true);
    expect(isStarterInVersion('heartgold', 155)).toBe(true);
    expect(isStarterInVersion('soulsilver', 158)).toBe(true);
    expect(isStarterInVersion('heartgold', 153)).toBe(false);

    // Growlithe (#58), Phanpy (#231) & Omanyte (#138) are HeartGold-exclusive; Vulpix (#37), Skarmory (#227) & Kabuto (#140) are SoulSilver-exclusive
    expect(isVersionExclusiveExcluded('heartgold', 37)).toBe(true);
    expect(getVersionExclusivityOwner('heartgold', 37)).toBe('SoulSilver');
    expect(isVersionExclusiveExcluded('heartgold', 227)).toBe(true);
    expect(isVersionExclusiveExcluded('heartgold', 140)).toBe(true);
    expect(isVersionExclusiveExcluded('heartgold', 345)).toBe(true);
    expect(isVersionExclusiveExcluded('heartgold', 58)).toBe(false);
    expect(isVersionExclusiveExcluded('heartgold', 138)).toBe(false);

    expect(isVersionExclusiveExcluded('soulsilver', 58)).toBe(true);
    expect(getVersionExclusivityOwner('soulsilver', 58)).toBe('HeartGold');
    expect(isVersionExclusiveExcluded('soulsilver', 231)).toBe(true);
    expect(isVersionExclusiveExcluded('soulsilver', 138)).toBe(true);
    expect(isVersionExclusiveExcluded('soulsilver', 347)).toBe(true);
    expect(isVersionExclusiveExcluded('soulsilver', 227)).toBe(false);
    expect(isVersionExclusiveExcluded('soulsilver', 140)).toBe(false);

    // Mt. Mortar Tyrogue & Dragon's Den Dratini are before-league; Raikou/Entei roam before-gym-4
    expect(getSupplementalEncounters(236, 'heartgold')[0]?.stageId).toBe('before-league');
    expect(getSupplementalEncounters(243, 'heartgold')[0]?.stageId).toBe('before-gym-4');

    // Box legendaries stage differences & Game Corner version splits
    expect(getSupplementalEncounters(250, 'heartgold')[0]?.stageId).toBe('before-league');
    expect(getSupplementalEncounters(250, 'soulsilver')[0]?.stageId).toBe('post-game');
    expect(getSupplementalEncounters(249, 'soulsilver')[0]?.stageId).toBe('before-league');
    expect(getSupplementalEncounters(249, 'heartgold')[0]?.stageId).toBe('post-game');
    expect(getSupplementalEncounters(23, 'heartgold')).toHaveLength(1);
    expect(getSupplementalEncounters(23, 'soulsilver')).toHaveLength(0);
    expect(getSupplementalEncounters(27, 'soulsilver')).toHaveLength(1);
    expect(getSupplementalEncounters(27, 'heartgold')).toHaveLength(0);
  });
});
