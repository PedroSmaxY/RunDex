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

describe('progression — Ruby / Sapphire / Emerald Hoenn curation', () => {
  it('distinguishes Ruby/Sapphire vs Emerald Sky Pillar and post-game areas accurately', () => {
    expect(resolveLocationStage('ruby', 'sky-pillar-1f', 'walk').stageId).toBe('post-game');
    expect(resolveLocationStage('sapphire', 'sky-pillar-1f', 'walk').stageId).toBe('post-game');
    expect(resolveLocationStage('emerald', 'sky-pillar-1f', 'walk').stageId).toBe('before-gym-8');

    const postGameSlugs = [
      'artisan-cave-b1f',
      'desert-underpass-area',
      'altering-cave-area',
      'terra-cave-area',
      'marine-cave-area',
      'battle-frontier-area',
      'hoenn-safari-zone-expansion-north',
    ];
    for (const slug of postGameSlugs) {
      const res = resolveLocationStage('emerald', slug, 'walk');
      expect(res.stageId, `Expected ${slug} to be post-game`).toBe('post-game');
      expect(res.isPostGame).toBe(true);
    }
  });

  it('enforces Hoenn campaign gates (Desert Go-Goggles, New Mauville Surf, Bagon Waterfall, Underwater Dive, Rods)', () => {
    expect(resolveLocationStage('emerald', 'littleroot-town-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('ruby', 'petalburg-woods-area', 'walk').stageId).toBe('before-gym-1');
    expect(resolveLocationStage('ruby', 'petalburg-city-area', 'walk').stageId).toBe('before-gym-1');
    expect(resolveLocationStage('ruby', 'granite-cave-1f', 'walk').stageId).toBe('before-gym-2');
    expect(resolveLocationStage('ruby', 'hoenn-route-111-desert', 'walk').stageId).toBe('before-gym-5');
    expect(resolveLocationStage('ruby', 'hoenn-route-107-area', 'surf').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('ruby', 'new-mauville-area', 'walk').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('ruby', 'hoenn-route-124-underwater', 'seaweed').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('emerald', 'meteor-falls-1f-1r', 'walk').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('emerald', 'meteor-falls-b1f-2r', 'walk').stageId).toBe('before-league');
    expect(resolveLocationStage('ruby', 'littleroot-town-area', 'old-rod').stageId).toBe('before-gym-2');
    expect(resolveLocationStage('ruby', 'littleroot-town-area', 'rock-smash').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('ruby', 'littleroot-town-area', 'surf').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('ruby', 'littleroot-town-area', 'super-rod').stageId).toBe('before-gym-7');
    expect(resolveLocationStage('ruby', 'littleroot-town-area', 'dive').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('ruby', 'littleroot-town-area', 'seaweed').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('ruby', 'littleroot-town-area', 'waterfall').stageId).toBe('before-league');
  });

  it('maps Ruby, Sapphire, and Emerald version exclusives and Emerald-absent Pokémon accurately', () => {
    expect(isStarterInVersion('ruby', 252)).toBe(true);
    expect(isStarterInVersion('sapphire', 255)).toBe(true);
    expect(isStarterInVersion('emerald', 258)).toBe(true);

    // Lotad (#270) excluded in Ruby; Seedot (#273) excluded in Sapphire; both available in Emerald
    expect(isVersionExclusiveExcluded('ruby', 270)).toBe(true);
    expect(isVersionExclusiveExcluded('sapphire', 273)).toBe(true);
    expect(isVersionExclusiveExcluded('emerald', 270)).toBe(false);
    expect(isVersionExclusiveExcluded('emerald', 273)).toBe(false);

    // Lunatone (#337) is Sapphire-only (absent in Ruby & Emerald); Zangoose (#335) is Ruby-only (absent in Sapphire & Emerald)
    expect(getVersionExclusivityOwner('ruby', 337)).toBe('Sapphire');
    expect(getVersionExclusivityOwner('sapphire', 335)).toBe('Ruby');
    expect(getVersionExclusivityOwner('ruby', 270)).toBe('Sapphire / Emerald');
    expect(getVersionExclusivityOwner('sapphire', 273)).toBe('Ruby / Emerald');

    // Surskit (#283), Meditite (#307), Roselia (#315), Zangoose (#335), Lunatone (#337) absent in Emerald
    for (const id of [283, 307, 315, 335, 337]) {
      expect(isVersionExclusiveExcluded('emerald', id), `Expected #${id} excluded in Emerald`).toBe(true);
    }
    expect(getVersionExclusivityOwner('emerald', 335)).toBe('Ruby');
    expect(getVersionExclusivityOwner('emerald', 337)).toBe('Sapphire');
    expect(getVersionExclusivityOwner('emerald', 315)).toBe('Ruby / Sapphire');
  });

  it('returns version-accurate Hoenn supplemental encounters (Castform, Beldum, Super-Ancients)', () => {
    expect(getSupplementalEncounters(351, 'emerald')[0]?.stageId).toBe('before-gym-6');
    expect(getSupplementalEncounters(374, 'ruby')[0]?.stageId).toBe('post-game');

    // Groudon: pre-Gym 8 in Ruby, post-game in Emerald, absent in Sapphire
    expect(getSupplementalEncounters(383, 'ruby')[0]?.stageId).toBe('before-gym-8');
    expect(getSupplementalEncounters(383, 'emerald')[0]?.stageId).toBe('post-game');
    expect(getSupplementalEncounters(383, 'sapphire')).toHaveLength(0);

    // Rayquaza: pre-Gym 8 in Emerald, post-game in Ruby/Sapphire
    expect(getSupplementalEncounters(384, 'emerald')[0]?.stageId).toBe('before-gym-8');
    expect(getSupplementalEncounters(384, 'ruby')[0]?.stageId).toBe('post-game');
    expect(getSupplementalEncounters(384, 'sapphire')[0]?.stageId).toBe('post-game');
  });
});
