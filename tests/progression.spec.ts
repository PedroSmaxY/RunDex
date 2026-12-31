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

describe('progression — Diamond / Pearl / Platinum Sinnoh curation', () => {
  it('classifies Battle Zone, Stark Mountain, Turnback Cave, and Snowpoint Temple as post-game', () => {
    const postGameSlugs = [
      'fight-area-area',
      'survival-area-area',
      'resort-area-area',
      'stark-mountain-area',
      'sinnoh-route-225-area',
      'sinnoh-route-228-area',
      'sinnoh-route-230-area',
      'snowpoint-temple-b5f',
      'turnback-cave-pillar-room',
      'fullmoon-island-area',
      'pal-park-area',
    ];
    for (const versionId of ['diamond', 'pearl', 'platinum']) {
      for (const slug of postGameSlugs) {
        const res = resolveLocationStage(versionId, slug, 'walk');
        expect(res.stageId, `Expected ${slug} in ${versionId} to be post-game`).toBe('post-game');
        expect(res.isPostGame).toBe(true);
      }
    }
  });

  it('distinguishes Diamond/Pearl vs Platinum middle-gym order and method gates', () => {
    // Starters at Lake Verity & Old Chateau gated by HM01 Cut (before-gym-3)
    expect(resolveLocationStage('diamond', 'lake-verity-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('platinum', 'lake-verity-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('diamond', 'old-chateau-entrance', 'walk').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('platinum', 'old-chateau-entrance', 'walk').stageId).toBe('before-gym-3');

    // Veilstone & Route 209 are before-gym-3 (Maylene) in DP, but before-gym-4 (Maylene) in Platinum
    expect(resolveLocationStage('diamond', 'veilstone-city-area', 'walk').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('pearl', 'sinnoh-route-209-area', 'walk').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('platinum', 'veilstone-city-area', 'walk').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('platinum', 'sinnoh-route-209-area', 'walk').stageId).toBe('before-gym-4');

    // Great Marsh / Pastoria is before-gym-4 (Wake) in DP, before-gym-5 (Wake) in Platinum
    expect(resolveLocationStage('diamond', 'great-marsh-area-1', 'walk').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('platinum', 'great-marsh-area-1', 'walk').stageId).toBe('before-gym-5');

    // Celestic Town is before-gym-5 (Fantina) in DP, before-gym-6 (Byron) in Platinum
    expect(resolveLocationStage('diamond', 'celestic-town-area', 'walk').stageId).toBe('before-gym-5');
    expect(resolveLocationStage('platinum', 'celestic-town-area', 'walk').stageId).toBe('before-gym-6');

    // Surf & Super Rod gates
    expect(resolveLocationStage('diamond', 'twinleaf-town-area', 'surf').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('platinum', 'twinleaf-town-area', 'surf').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('platinum', 'twinleaf-town-area', 'super-rod').stageId).toBe('post-game');
    expect(resolveLocationStage('diamond', 'twinleaf-town-area', 'good-rod').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('platinum', 'twinleaf-town-area', 'good-rod').stageId).toBe('before-gym-4');
  });

  it('maps Diamond, Pearl, and Platinum exclusives and supplemental encounters accurately', () => {
    expect(isStarterInVersion('diamond', 387)).toBe(true);
    expect(isStarterInVersion('pearl', 390)).toBe(true);
    expect(isStarterInVersion('platinum', 393)).toBe(true);

    // Murkrow (#198) / Stunky (#434) / Cranidos (#408) / Dialga (#483) in Diamond vs Pearl
    expect(isVersionExclusiveExcluded('pearl', 198)).toBe(true);
    expect(getVersionExclusivityOwner('pearl', 198)).toBe('Diamond');
    expect(isVersionExclusiveExcluded('diamond', 200)).toBe(true);
    expect(getVersionExclusivityOwner('diamond', 200)).toBe('Pearl');

    // In Platinum, Murkrow, Misdreavus, Stunky, and Glameow are NOT catchable in the wild
    expect(isVersionExclusiveExcluded('platinum', 198)).toBe(true);
    expect(getVersionExclusivityOwner('platinum', 198)).toBe('Diamond');
    expect(isVersionExclusiveExcluded('platinum', 200)).toBe(true);
    expect(getVersionExclusivityOwner('platinum', 200)).toBe('Pearl');
    expect(isVersionExclusiveExcluded('platinum', 431)).toBe(true);
    expect(isVersionExclusiveExcluded('platinum', 434)).toBe(true);
    // Both fossils are available in Platinum
    expect(isVersionExclusiveExcluded('platinum', 408)).toBe(false);
    expect(isVersionExclusiveExcluded('platinum', 410)).toBe(false);

    // Bebe's Eevee & Old Chateau Rotom: pre-league in Platinum, post-game in DP
    expect(getSupplementalEncounters(133, 'platinum')[0]?.stageId).toBe('before-gym-3');
    expect(getSupplementalEncounters(133, 'diamond')[0]?.stageId).toBe('post-game');
    expect(getSupplementalEncounters(479, 'platinum')[0]?.stageId).toBe('before-gym-3');
    expect(getSupplementalEncounters(479, 'pearl')[0]?.stageId).toBe('post-game');

    // Togepi Egg (#175) and Porygon (#137) are Platinum-only gifts
    expect(getSupplementalEncounters(175, 'platinum')[0]?.stageId).toBe('before-gym-3');
    expect(getSupplementalEncounters(175, 'diamond')).toHaveLength(0);
    expect(getSupplementalEncounters(137, 'platinum')[0]?.stageId).toBe('before-gym-4');
    expect(getSupplementalEncounters(137, 'pearl')).toHaveLength(0);

    // Cover Legendaries: Dialga pre-league in Diamond, Palkia in Pearl, Giratina in Platinum
    expect(getSupplementalEncounters(483, 'diamond')[0]?.stageId).toBe('before-gym-8');
    expect(getSupplementalEncounters(483, 'platinum')[0]?.stageId).toBe('post-game');
    expect(getSupplementalEncounters(484, 'pearl')[0]?.stageId).toBe('before-gym-8');
    expect(getSupplementalEncounters(487, 'platinum')[0]?.stageId).toBe('before-gym-8');
    expect(getSupplementalEncounters(487, 'diamond')[0]?.stageId).toBe('post-game');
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

describe('progression — Black / White Unova curation', () => {
  it('classifies Eastern Unova, Giant Chasm, Dreamyard B1F, and Challenger Cave as post-game', () => {
    const postGameSlugs = [
      'unova-route-11-area',
      'unova-route-12-area',
      'unova-route-13-area',
      'unova-route-14-area',
      'unova-route-15-area',
      'village-bridge-area',
      'lacunosa-town-area',
      'giant-chasm-forest-cave',
      'undella-town-area',
      'abundant-shrine-area',
      'black-city-area',
      'white-forest-area',
      'marvelous-bridge-area',
      'challengers-cave-1f',
      'dreamyard-b1f',
    ];
    for (const versionId of ['black', 'white']) {
      for (const slug of postGameSlugs) {
        const res = resolveLocationStage(versionId, slug, 'walk');
        expect(res.stageId, `Expected ${slug} in ${versionId} to be post-game`).toBe('post-game');
        expect(res.isPostGame).toBe(true);
      }
    }
  });

  it('enforces BW1 starter gifts, Pinwheel outside/inside split, Dragonspiral after Brycen, and HM gates', () => {
    expect(resolveLocationStage('black', 'nuvema-town-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('white', 'nuvema-town-area', 'gift').stageId).toBe('starter');
    expect(resolveLocationStage('black', 'dreamyard-area', 'walk').stageId).toBe('before-gym-1');
    expect(resolveLocationStage('black', 'pinwheel-forest-outside', 'walk').stageId).toBe('before-gym-2');
    expect(resolveLocationStage('black', 'pinwheel-forest-inside', 'walk').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('black', 'nacrene-city-dyes-house', 'trade').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('black', 'nacrene-city-nacrene-museum', 'gift').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('black', 'desert-resort-area', 'walk').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('black', 'relic-castle-a', 'walk').stageId).toBe('before-gym-4');
    expect(resolveLocationStage('black', 'relic-castle-b', 'walk').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('black', 'relic-castle-d', 'only-one').stageId).toBe('post-game');
    expect(resolveLocationStage('black', 'cold-storage-area', 'walk').stageId).toBe('before-gym-5');
    expect(resolveLocationStage('black', 'chargestone-cave-1f', 'walk').stageId).toBe('before-gym-6');
    expect(resolveLocationStage('black', 'twist-mountain-b1f-3f', 'walk').stageId).toBe('before-gym-7');
    expect(resolveLocationStage('black', 'mistralton-cave-area', 'walk').stageId).toBe('before-gym-7');
    expect(resolveLocationStage('black', 'unova-route-18-area', 'walk').stageId).toBe('before-gym-7');
    expect(resolveLocationStage('black', 'dragonspiral-tower-1f', 'walk').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('black', 'dragonspiral-tower-7f', 'only-one').stageId).toBe('post-game');
    expect(resolveLocationStage('black', 'unova-route-10-area', 'walk').stageId).toBe('before-league');
    expect(resolveLocationStage('black', 'ns-castle-throne-room', 'only-one').stageId).toBe('before-league');

    // Surf unlocked after Skyla (before-gym-7), Super Rod post-game
    expect(resolveLocationStage('black', 'unova-route-1-area', 'surf').stageId).toBe('before-gym-7');
    expect(resolveLocationStage('white', 'unova-route-1-area', 'super-rod').stageId).toBe('post-game');
  });

  it('maps Black vs White exclusives and supplemental encounters accurately', () => {
    expect(isStarterInVersion('black', 495)).toBe(true);
    expect(isStarterInVersion('black', 498)).toBe(true);
    expect(isStarterInVersion('white', 501)).toBe(true);
    expect(isStarterInVersion('black', 496)).toBe(false);

    // Solosis (#577), Rufflet (#627), Thundurus (#642), Zekrom (#644) are White-exclusive
    for (const id of [577, 627, 642, 644]) {
      expect(isVersionExclusiveExcluded('black', id)).toBe(true);
      expect(getVersionExclusivityOwner('black', id)).toBe('White');
      expect(isVersionExclusiveExcluded('white', id)).toBe(false);
    }

    // Gothita (#574), Vullaby (#629), Tornadus (#641), Reshiram (#643) are Black-exclusive
    for (const id of [574, 629, 641, 643]) {
      expect(isVersionExclusiveExcluded('white', id)).toBe(true);
      expect(getVersionExclusivityOwner('white', id)).toBe('Black');
      expect(isVersionExclusiveExcluded('black', id)).toBe(false);
    }

    // Cottonee (#546) & Petilil (#548) are both obtainable via Nacrene City in-game trade (before-gym-3)
    expect(isVersionExclusiveExcluded('black', 548)).toBe(false);
    expect(isVersionExclusiveExcluded('white', 546)).toBe(false);
    expect(getSupplementalEncounters(548, 'black')[0]?.stageId).toBe('before-gym-3');
    expect(getSupplementalEncounters(546, 'white')[0]?.stageId).toBe('before-gym-3');

    // Fossils before-gym-4, Larvesta Egg before-gym-7, Reshiram/Zekrom before-league, Volcarona post-game
    expect(getSupplementalEncounters(564, 'black')[0]?.stageId).toBe('before-gym-4');
    expect(getSupplementalEncounters(566, 'white')[0]?.stageId).toBe('before-gym-4');
    expect(getSupplementalEncounters(636, 'black')[0]?.stageId).toBe('before-gym-7');
    expect(getSupplementalEncounters(643, 'black')[0]?.stageId).toBe('before-league');
    expect(getSupplementalEncounters(643, 'white')).toHaveLength(0);
    expect(getSupplementalEncounters(644, 'white')[0]?.stageId).toBe('before-league');
    expect(getSupplementalEncounters(644, 'black')).toHaveLength(0);
    expect(getSupplementalEncounters(637, 'black')[0]?.stageId).toBe('post-game');
  });
});

describe('progression — Gold / Silver / Crystal Johto Gen 2 curation', () => {
  it('classifies Kanto & Mt. Silver as post-game and enforces GSC legendary/dungeon splits', () => {
    for (const versionId of ['gold', 'silver', 'crystal']) {
      expect(resolveLocationStage(versionId, 'mt-silver-top', 'walk').stageId).toBe('post-game');
      expect(resolveLocationStage(versionId, 'kanto-route-1-area', 'walk').stageId).toBe('post-game');
      expect(resolveLocationStage(versionId, 'new-bark-town-area', 'gift').stageId).toBe('starter');
      expect(resolveLocationStage(versionId, 'goldenrod-city-bills-house', 'gift').stageId).toBe('before-gym-4');
      expect(resolveLocationStage(versionId, 'union-cave-b2f', 'only-one').stageId).toBe('before-gym-5');
      expect(resolveLocationStage(versionId, 'mt-mortar-lower-cave', 'gift').stageId).toBe('before-league');
      expect(resolveLocationStage(versionId, 'dragons-den-area', 'gift').stageId).toBe('before-league');
      expect(resolveLocationStage(versionId, 'new-bark-town-area', 'surf').stageId).toBe('before-gym-5');
      expect(resolveLocationStage(versionId, 'new-bark-town-area', 'super-rod').stageId).toBe('post-game');
    }

    // Ho-Oh (Tin Tower) & Lugia (Whirl Islands B3F) & Suicune (Crystal Tin Tower 1F) splits
    expect(resolveLocationStage('gold', 'bell-tower-roof', 'only-one').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('gold', 'whirl-islands-b3f', 'only-one').stageId).toBe('post-game');
    expect(resolveLocationStage('silver', 'whirl-islands-b3f', 'only-one').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('silver', 'bell-tower-roof', 'only-one').stageId).toBe('post-game');
    expect(resolveLocationStage('crystal', 'bell-tower-1f', 'only-one').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('crystal', 'bell-tower-roof', 'only-one').stageId).toBe('before-gym-8');
    expect(resolveLocationStage('crystal', 'whirl-islands-b3f', 'only-one').stageId).toBe('post-game');
    expect(resolveLocationStage('gold', 'national-park-area', 'walk').stageId).toBe('before-gym-3');
    expect(resolveLocationStage('gold', 'johto-route-35-area', 'walk').stageId).toBe('before-gym-3');
  });

  it('maps Gold vs Silver vs Crystal exclusives (including Teddiursa/Phanpy Gen 2 split & Crystal-absent Mareep)', () => {
    // Teddiursa (#216) is Gold/Crystal (excluded in Silver); Phanpy (#231) is Silver/Crystal (excluded in Gold)
    expect(isVersionExclusiveExcluded('silver', 216)).toBe(true);
    expect(isVersionExclusiveExcluded('gold', 216)).toBe(false);
    expect(isVersionExclusiveExcluded('crystal', 216)).toBe(false);

    expect(isVersionExclusiveExcluded('gold', 231)).toBe(true);
    expect(isVersionExclusiveExcluded('silver', 231)).toBe(false);
    expect(isVersionExclusiveExcluded('crystal', 231)).toBe(false);

    // Mareep (#179), Girafarig (#203), Remoraid (#223) absent in Crystal
    for (const id of [179, 180, 181, 203, 223, 224]) {
      expect(isVersionExclusiveExcluded('crystal', id)).toBe(true);
      expect(getVersionExclusivityOwner('crystal', id)).toBe('Gold / Silver');
      expect(isVersionExclusiveExcluded('gold', id)).toBe(false);
      expect(isVersionExclusiveExcluded('silver', id)).toBe(false);
    }

    // Crystal Odd Egg & ExtremeSpeed Dratini & Static Suicune
    expect(getSupplementalEncounters(239, 'crystal')[0]?.stageId).toBe('before-gym-3');
    expect(getSupplementalEncounters(239, 'gold')).toHaveLength(0);
    expect(getSupplementalEncounters(147, 'crystal')[0]?.stageId).toBe('before-league');
    expect(getSupplementalEncounters(245, 'crystal')[0]?.stageId).toBe('before-gym-8');
    expect(getSupplementalEncounters(245, 'gold')[0]?.stageId).toBe('before-gym-4');
  });
});

describe('progression — Red / Blue / Yellow Kanto Gen 1 curation', () => {
  it('classifies Cerulean Cave as post-game and maps Gen 1 routes, fossils, and HM/Rod gates', () => {
    for (const versionId of ['red', 'blue', 'yellow']) {
      expect(resolveLocationStage(versionId, 'cerulean-cave-b1f', 'only-one').stageId).toBe('post-game');
      expect(resolveLocationStage(versionId, 'pallet-town-area', 'gift').stageId).toBe('starter');
      expect(resolveLocationStage(versionId, 'kanto-sea-route-20-area', 'surf').stageId).toBe('before-gym-7');
      expect(resolveLocationStage(versionId, 'kanto-power-plant-area', 'only-one').stageId).toBe('before-gym-7');
      expect(resolveLocationStage(versionId, 'kanto-victory-road-2-2f', 'only-one').stageId).toBe('before-league');
      expect(resolveLocationStage(versionId, 'pallet-town-area', 'old-rod').stageId).toBe('before-gym-3');
      expect(resolveLocationStage(versionId, 'pallet-town-area', 'surf').stageId).toBe('before-gym-6');
    }
  });

  it('maps Red vs Blue vs Yellow exclusives, Yellow starter Pikachu, and starter gifts accurately', () => {
    expect(isStarterInVersion('red', 1)).toBe(true);
    expect(isStarterInVersion('blue', 4)).toBe(true);
    expect(isStarterInVersion('yellow', 25)).toBe(true);
    expect(isStarterInVersion('yellow', 1)).toBe(false);

    // Growlithe (#58) & Electabuzz (#125) excluded in Blue; Vulpix (#37) & Magmar (#126) excluded in Red
    expect(isVersionExclusiveExcluded('blue', 58)).toBe(true);
    expect(isVersionExclusiveExcluded('blue', 125)).toBe(true);
    expect(isVersionExclusiveExcluded('red', 37)).toBe(true);
    expect(isVersionExclusiveExcluded('red', 126)).toBe(true);

    // Yellow omits Weedle (#13), Ekans (#23), Raichu (#26), Meowth (#52), Koffing (#109), Jynx (#124), Electabuzz (#125), Magmar (#126)
    for (const id of [13, 23, 26, 52, 109, 124, 125, 126]) {
      expect(isVersionExclusiveExcluded('yellow', id), `Expected #${id} excluded in Yellow`).toBe(true);
    }

    // Yellow starter gifts (Bulbasaur/Charmander before-gym-2, Squirtle before-gym-4) & Lv. 30 Cinnabar fossils
    expect(getSupplementalEncounters(1, 'yellow')[0]?.stageId).toBe('before-gym-2');
    expect(getSupplementalEncounters(4, 'yellow')[0]?.stageId).toBe('before-gym-2');
    expect(getSupplementalEncounters(7, 'yellow')[0]?.stageId).toBe('before-gym-4');
    expect(getSupplementalEncounters(138, 'red')[0]?.minLevel).toBe(30);
    expect(getSupplementalEncounters(146, 'red')[0]?.stageId).toBe('before-league');
  });
});
