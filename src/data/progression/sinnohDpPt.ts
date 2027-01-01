import type { CampaignStageId } from '../../types';

// Curated Sinnoh route/area progression for Pokémon Diamond & Pearl
// Gym order: 1 Roark -> 2 Gardenia -> 3 Maylene -> 4 Crasher Wake -> 5 Fantina -> 6 Byron -> 7 Candice -> 8 Volkner
export const SINNOH_DP_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  // Post-game areas (checked first to avoid generic route/cave collisions)
  {
    pattern:
      /sinnoh-route-224-|sinnoh-route-225-|sinnoh-route-226-|sinnoh-route-227-|sinnoh-route-228-|sinnoh-route-229-|sinnoh-route-230-|stark-mountain|survival-area|resort-area|fight-area|battle-park|battle-frontier|fullmoon-island|newmoon-island|flower-paradise|snowpoint-temple|pal-park|sendoff-spring|turnback-cave|spring-path|seabreak-path/i,
    stage: 'post-game',
  },

  // Specific sub-areas gated by Rock Smash / Bike (checked before generic oreburgh-gate)
  {
    pattern: /oreburgh-gate-b1f/i,
    stage: 'before-gym-2',
    note: 'Requires Rock Smash (B1F)',
  },

  // Before Gym 1 (Roark - Rock)
  {
    pattern:
      /twinleaf-town|sandgem-town|jubilife-city|sinnoh-route-201-|sinnoh-route-202-|sinnoh-route-203-|sinnoh-route-204-|oreburgh-city|oreburgh-gate|oreburgh-mine|sinnoh-route-207-/i,
    stage: 'before-gym-1',
  },

  // Before Gym 2 (Gardenia - Grass)
  {
    pattern:
      /ravaged-path|floaroma|valley-windworks|sinnoh-route-205-|eterna-forest|eterna-city|sinnoh-route-211-/i,
    stage: 'before-gym-2',
  },

  // Before Gym 3 (Maylene - Fighting in Diamond & Pearl; Old Chateau requires HM01 Cut)
  {
    pattern:
      /old-chateau|sinnoh-route-206-|wayward-cave|sinnoh-route-208-|mt-coronet-1f-route-207|hearthome|amity-square|sinnoh-route-209-|lost-tower|solaceon|sinnoh-route-210-|sinnoh-route-215-|veilstone/i,
    stage: 'before-gym-3',
  },

  // Before Gym 4 (Crasher Wake - Water in Diamond & Pearl)
  {
    pattern:
      /sinnoh-route-214-|maniac-tunnel|ruin-maniac|sinnoh-route-213-|valor-lakefront|sinnoh-route-212-|great-marsh|pastoria|trophy-garden/i,
    stage: 'before-gym-4',
  },

  // Before Gym 5 (Fantina - Ghost in Diamond & Pearl; Celestic Town reached via Defog before Relic Badge)
  { pattern: /celestic/i, stage: 'before-gym-5' },

  // Before Gym 6 (Byron - Steel; HM03 Surf unlocked after Fantina)
  {
    pattern:
      /fuego-ironworks|sinnoh-route-218-|sinnoh-route-219-|sinnoh-route-220-|sinnoh-route-221-|iron-island|canalave|lake-verity/i,
    stage: 'before-gym-6',
  },

  // Before Gym 7 (Candice - Ice)
  {
    pattern:
      /lake-valor|sinnoh-route-216-|sinnoh-route-217-|acuity-lakefront|lake-acuity|snowpoint-city/i,
    stage: 'before-gym-7',
  },

  // Before Gym 8 (Volkner - Electric)
  {
    pattern: /mt-coronet|spear-pillar|sinnoh-route-222-|sunyshore/i,
    stage: 'before-gym-8',
  },

  // Before Pokemon League (Elite 4 & Champion Cynthia)
  { pattern: /sinnoh-route-223-|sinnoh-victory-road|pokemon-league/i, stage: 'before-league' },
];

// Curated Sinnoh route/area progression for Pokémon Platinum
// Gym order: 1 Roark -> 2 Gardenia -> 3 Fantina -> 4 Maylene -> 5 Crasher Wake -> 6 Byron -> 7 Candice -> 8 Volkner
export const SINNOH_PLATINUM_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  // Post-game areas (checked first to avoid generic route/cave collisions)
  {
    pattern:
      /sinnoh-route-224-|sinnoh-route-225-|sinnoh-route-226-|sinnoh-route-227-|sinnoh-route-228-|sinnoh-route-229-|sinnoh-route-230-|stark-mountain|survival-area|resort-area|fight-area|battle-park|battle-frontier|fullmoon-island|newmoon-island|flower-paradise|snowpoint-temple|pal-park|sendoff-spring|turnback-cave|spring-path|seabreak-path/i,
    stage: 'post-game',
  },

  // Specific sub-areas gated by Rock Smash / Bike (checked before generic oreburgh-gate)
  {
    pattern: /oreburgh-gate-b1f/i,
    stage: 'before-gym-2',
    note: 'Requires Rock Smash (B1F)',
  },

  // Before Gym 1 (Roark - Rock)
  {
    pattern:
      /twinleaf-town|sandgem-town|jubilife-city|sinnoh-route-201-|sinnoh-route-202-|sinnoh-route-203-|sinnoh-route-204-|oreburgh-city|oreburgh-gate|oreburgh-mine|sinnoh-route-207-/i,
    stage: 'before-gym-1',
  },

  // Before Gym 2 (Gardenia - Grass)
  {
    pattern:
      /ravaged-path|floaroma|valley-windworks|sinnoh-route-205-|eterna-forest|eterna-city|sinnoh-route-211-/i,
    stage: 'before-gym-2',
  },

  // Before Gym 3 (Fantina - Ghost in Platinum; Old Chateau requires HM01 Cut)
  {
    pattern:
      /old-chateau|sinnoh-route-206-|wayward-cave|sinnoh-route-208-|mt-coronet-1f-route-207|hearthome|amity-square/i,
    stage: 'before-gym-3',
  },

  // Before Gym 4 (Maylene - Fighting in Platinum)
  {
    pattern: /sinnoh-route-209-|lost-tower|solaceon|sinnoh-route-210-|sinnoh-route-215-|veilstone/i,
    stage: 'before-gym-4',
  },

  // Before Gym 5 (Crasher Wake - Water in Platinum)
  {
    pattern:
      /sinnoh-route-214-|maniac-tunnel|ruin-maniac|sinnoh-route-213-|valor-lakefront|sinnoh-route-212-|great-marsh|pastoria|trophy-garden/i,
    stage: 'before-gym-5',
  },

  // Before Gym 6 (Byron - Steel; HM03 Surf unlocked after Crasher Wake)
  {
    pattern:
      /celestic|fuego-ironworks|sinnoh-route-218-|sinnoh-route-219-|sinnoh-route-220-|sinnoh-route-221-|iron-island|canalave|lake-verity/i,
    stage: 'before-gym-6',
  },

  // Before Gym 7 (Candice - Ice)
  {
    pattern:
      /lake-valor|sinnoh-route-216-|sinnoh-route-217-|acuity-lakefront|lake-acuity|snowpoint-city/i,
    stage: 'before-gym-7',
  },

  // Before Gym 8 (Volkner - Electric)
  {
    pattern: /mt-coronet|spear-pillar|distortion-world|sinnoh-route-222-|sunyshore/i,
    stage: 'before-gym-8',
  },

  // Before Pokemon League (Elite 4 & Champion Cynthia)
  { pattern: /sinnoh-route-223-|sinnoh-victory-road|pokemon-league/i, stage: 'before-league' },
];

// Only base starter forms are obtainable at Lake Verity
export const SINNOH_STARTERS = new Set([387, 390, 393]);

// Pearl-exclusive Pokémon (unavailable in Diamond without trading)
export const DIAMOND_EXCLUSIVES_EXCLUDED = new Set([
  79, 80, 199, // Slowpoke -> Slowbro / Slowking
  127, // Pinsir
  200, 429, // Misdreavus -> Mismagius
  228, 229, // Houndour -> Houndoom
  234, // Stantler
  363, 364, 365, // Spheal -> Sealeo -> Walrein
  371, 372, 373, // Bagon -> Shelgon -> Salamence
  410, 411, // Shieldon -> Bastiodon (Armor Fossil)
  431, 432, // Glameow -> Purugly
  484, // Palkia
]);

// Diamond-exclusive Pokémon (unavailable in Pearl without trading)
export const PEARL_EXCLUSIVES_EXCLUDED = new Set([
  86, 87, // Seel -> Dewgong
  123, 212, // Scyther -> Scizor
  198, 430, // Murkrow -> Honchkrow
  246, 247, 248, // Larvitar -> Pupitar -> Tyranitar
  261, 262, // Poochyena -> Mightyena
  304, 305, 306, // Aron -> Lairon -> Aggron
  352, // Kecleon
  408, 409, // Cranidos -> Rampardos (Skull Fossil)
  434, 435, // Stunky -> Skuntank
  483, // Dialga
]);

// DP-only wild Pokémon absent from Pokémon Platinum without trading
export const PLATINUM_EXCLUSIVES_EXCLUDED = new Set([
  198, 430, // Murkrow -> Honchkrow (Diamond)
  200, 429, // Misdreavus -> Mismagius (Pearl)
  328, 329, 330, // Trapinch -> Vibrava -> Flygon (DP Poké Radar)
  366, 367, 368, // Clamperl -> Huntail / Gorebyss (DP)
  431, 432, // Glameow -> Purugly (Pearl)
  434, 435, // Stunky -> Skuntank (Diamond)
]);

const PLATINUM_DIAMOND_ONLY = new Set([198, 430, 434, 435]);
const PLATINUM_PEARL_ONLY = new Set([200, 429, 431, 432]);

export function getSinnohExclusivityOwner(
  versionId: 'diamond' | 'pearl' | 'platinum',
  pokemonId: number,
): string | null {
  if (versionId === 'diamond') {
    return DIAMOND_EXCLUSIVES_EXCLUDED.has(pokemonId) ? 'Pearl' : null;
  }
  if (versionId === 'pearl') {
    return PEARL_EXCLUSIVES_EXCLUDED.has(pokemonId) ? 'Diamond' : null;
  }
  if (PLATINUM_DIAMOND_ONLY.has(pokemonId)) return 'Diamond';
  if (PLATINUM_PEARL_ONLY.has(pokemonId)) return 'Pearl';
  if (PLATINUM_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'Diamond / Pearl';
  return null;
}
