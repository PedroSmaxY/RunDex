import type { CampaignStageId } from '../../types';

// Shared Hoenn route/area progression base for Ruby, Sapphire, and Emerald
const HOENN_SHARED_PRE_SKY_PILLAR: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }> = [
  // Post-game areas (checked first to avoid generic route/zone regex collisions)
  {
    pattern:
      /artisan-cave|desert-underpass|altering-cave|terra-cave|marine-cave|southern-island|birth-island|faraway-island|navel-rock|mirage-island|battle-frontier|battle-tower|safari-zone.*expansion/i,
    stage: 'post-game',
  },

  // Before Gym 1 (Roxanne - Rock)
  {
    pattern:
      /littleroot-town|oldale-town|petalburg-city|hoenn-route-101-|hoenn-route-102-|hoenn-route-103-|hoenn-route-104-|petalburg-woods|rustboro-city|hoenn-route-116-|rusturf-tunnel/i,
    stage: 'before-gym-1',
  },

  // Before Gym 2 (Brawly - Fighting)
  {
    pattern: /hoenn-route-106-|dewford-town|granite-cave/i,
    stage: 'before-gym-2',
  },

  // Before Gym 3 (Wattson - Electric)
  {
    pattern: /hoenn-route-109-|slateport-city|hoenn-route-110-|mauville-city/i,
    stage: 'before-gym-3',
  },

  // Before Pokemon League (checked before generic meteor-falls): Bagon's Meteor Falls rooms require Surf + Waterfall
  {
    pattern: /meteor-falls-(1f-2r|b1f)/i,
    stage: 'before-league',
  },

  // Before Gym 5 (Norman - Normal): Route 111 Desert & Mirage Tower require Go-Goggles (after Flannery)
  {
    pattern: /hoenn-route-111-desert|mirage-tower/i,
    stage: 'before-gym-5',
  },

  // Before Gym 4 (Flannery - Fire)
  {
    pattern:
      /hoenn-route-117-|verdanturf-town|hoenn-route-111-|hoenn-route-112-|fiery-path|hoenn-route-113-|fallarbor-town|hoenn-route-114-|meteor-falls|jagged-pass|mt-chimney|lavaridge-town/i,
    stage: 'before-gym-4',
  },

  // Before Gym 6 (Winona - Flying): Surf unlocked after Norman
  {
    pattern:
      /hoenn-route-105-|hoenn-route-107-|hoenn-route-108-|hoenn-route-115-|abandoned-ship|new-mauville|hoenn-route-118-|hoenn-route-119-|weather-institute|fortree-city|hoenn-route-120-|scorched-slab/i,
    stage: 'before-gym-6',
  },

  // Before Gym 8 (Dive / Underwater checked before before-gym-7 routes like Route 124)
  {
    pattern: /underwater/i,
    stage: 'before-gym-8',
  },

  // Before Gym 7 (Tate & Liza - Psychic)
  {
    pattern:
      /hoenn-route-121-|hoenn-route-122-|mt-pyre|hoenn-route-123-|lilycove|aqua-hideout|magma-hideout|safari-zone|hoenn-route-124-|hoenn-route-125-|shoal-cave|mossdeep/i,
    stage: 'before-gym-7',
  },

  // Before Gym 8 (Wallace in RS / Juan in Emerald - Water): Dive unlocked after Tate & Liza
  {
    pattern:
      /hoenn-route-126-|hoenn-route-127-|hoenn-route-128-|hoenn-route-129-|hoenn-route-130-|hoenn-route-131-|hoenn-route-132-|hoenn-route-133-|hoenn-route-134-|seafloor-cavern|cave-of-origin|sootopolis|pacifidlog|sealed-chamber|desert-ruins|island-cave|ancient-tomb/i,
    stage: 'before-gym-8',
  },

  // Before Pokemon League (Ever Grande City & Victory Road)
  {
    pattern: /ever-grande|hoenn-victory-road|pokemon-league/i,
    stage: 'before-league',
  },
];

// Ruby & Sapphire: Sky Pillar only opens after entering the Hall of Fame (post-game)
export const HOENN_RS_PROGRESSION: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }> = [
  { pattern: /sky-pillar/i, stage: 'post-game' },
  ...HOENN_SHARED_PRE_SKY_PILLAR,
];

// Emerald: Sky Pillar is mandatory during the main story before Gym 8
export const HOENN_EMERALD_PROGRESSION: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }> = [
  { pattern: /sky-pillar/i, stage: 'before-gym-8' },
  ...HOENN_SHARED_PRE_SKY_PILLAR,
];

// Only base starter forms are obtainable from Prof. Birch
export const HOENN_RSE_STARTERS = new Set([252, 255, 258]);

// Sapphire-exclusive Pokémon (unavailable in Ruby without trading)
export const RUBY_EXCLUSIVES_EXCLUDED = new Set([
  270, 271, 272, // Lotad -> Lombre -> Ludicolo
  302, // Sableye
  336, // Seviper
  337, // Lunatone
  380, // Latias (roaming in Sapphire; Eon Ticket only in Ruby)
  382, // Kyogre
]);

// Ruby-exclusive Pokémon (unavailable in Sapphire without trading)
export const SAPPHIRE_EXCLUSIVES_EXCLUDED = new Set([
  273, 274, 275, // Seedot -> Nuzleaf -> Shiftry
  303, // Mawile
  335, // Zangoose
  338, // Solrock
  381, // Latios (roaming in Ruby; Eon Ticket only in Sapphire)
  383, // Groudon
]);

// Pokémon natively absent from Emerald (must be traded from Ruby/Sapphire)
export const EMERALD_EXCLUSIVES_EXCLUDED = new Set([
  283, 284, // Surskit -> Masquerain (Ruby & Sapphire)
  307, 308, // Meditite -> Medicham (Ruby & Sapphire)
  315, // Roselia (Ruby & Sapphire)
  335, // Zangoose (Ruby)
  337, // Lunatone (Sapphire)
]);

export function getHoennExclusivityOwner(
  versionId: 'ruby' | 'sapphire' | 'emerald',
  pokemonId: number,
): string | null {
  if (versionId === 'ruby' && RUBY_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    return pokemonId === 337 ? 'Sapphire' : 'Sapphire / Emerald';
  }
  if (versionId === 'sapphire' && SAPPHIRE_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    return pokemonId === 335 ? 'Ruby' : 'Ruby / Emerald';
  }
  if (versionId === 'emerald' && EMERALD_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    if (pokemonId === 335) return 'Ruby';
    if (pokemonId === 337) return 'Sapphire';
    return 'Ruby / Sapphire';
  }
  return null;
}
