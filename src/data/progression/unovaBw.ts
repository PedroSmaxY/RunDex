import type { CampaignStageId } from '../../types';

// Curated Unova route/area progression for Pokémon Black & White (BW1)
export const UNOVA_BW_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  // Post-game areas (checked first to avoid generic route/location collisions)
  {
    pattern:
      /unova-route-11-|unova-route-12-|unova-route-13-|unova-route-14-|unova-route-15-|village-bridge|lacunosa-town|giant-chasm|undella-town|undella-bay|abundant-shrine|black-city|white-forest|marvelous-bridge|challengers-cave|dreamyard-b1f|relic-castle-c|relic-castle-d|dragonspiral-tower-7f|liberty-garden|castelia-city-game-freak-hq-1f/i,
    stage: 'post-game',
  },

  // Specific Nacrene City sub-locations gated later than Gym 2 (checked before generic nacrene-city)
  {
    pattern: /nacrene-city-dyes-house/i,
    stage: 'before-gym-3',
  },
  {
    pattern: /nacrene-city-nacrene-museum/i,
    stage: 'before-gym-4',
  },

  // Before Gym 1 (Cilan / Chili / Cress - Striaton City)
  {
    pattern: /nuvema-town|unova-route-1-|accumula-town|unova-route-2-|striaton-city|dreamyard-area/i,
    stage: 'before-gym-1',
  },

  // Before Gym 2 (Lenora - Nacrene City)
  {
    pattern: /unova-route-3-|wellspring-cave|nacrene-city|pinwheel-forest-outside/i,
    stage: 'before-gym-2',
  },

  // Before Gym 3 (Burgh - Castelia City)
  {
    pattern: /pinwheel-forest-inside|skyarrow-bridge|castelia-city/i,
    stage: 'before-gym-3',
  },

  // Before Gym 4 (Elesa - Nimbasa City)
  {
    pattern: /unova-route-4-|desert-resort|relic-castle-a|nimbasa-city|unova-route-16-|lostlorn-forest|unova-route-5-/i,
    stage: 'before-gym-4',
  },

  // Before Gym 5 (Clay - Driftveil City)
  {
    pattern: /driftveil-drawbridge|driftveil-city|cold-storage/i,
    stage: 'before-gym-5',
  },

  // Before Gym 6 (Skyla - Mistralton City)
  {
    pattern: /unova-route-6-|chargestone-cave|mistralton-city|unova-route-7-|celestial-tower/i,
    stage: 'before-gym-6',
  },

  // Before Gym 7 (Brycen - Icirrus City; HM03 Surf unlocked after Skyla)
  {
    pattern:
      /twist-mountain|icirrus-city|mistralton-cave|guidance-chamber|pinwheel-forest-rumination-field|unova-route-17-|unova-route-18-|p2-laboratory/i,
    stage: 'before-gym-7',
  },

  // Before Gym 8 (Drayden in Black / Iris in White - Opelucid City)
  {
    pattern: /dragonspiral-tower|relic-castle-b|unova-route-8-|moor-of-icirrus|unova-route-9-|opelucid-city/i,
    stage: 'before-gym-8',
  },

  // Before Pokémon League (Elite 4, N & Ghetsis)
  {
    pattern: /unova-route-10-|unova-victory-road|trial-chamber|pokemon-league|ns-castle/i,
    stage: 'before-league',
  },
];

// Only base starter forms are obtainable in Nuvema Town
export const UNOVA_BW_STARTERS = new Set([495, 498, 501]);

// White-exclusive Unova Pokémon (unavailable in Black without trading)
// Note: Petilil (548) is obtainable in Black via Nacrene City in-game trade (Cottonee -> Petilil)
export const BLACK_EXCLUSIVES_EXCLUDED = new Set([
  577, 578, 579, // Solosis -> Duosion -> Reuniclus
  627, 628, // Rufflet -> Braviary
  642, // Thundurus
  644, // Zekrom
]);

// Black-exclusive Unova Pokémon (unavailable in White without trading)
// Note: Cottonee (546) is obtainable in White via Nacrene City in-game trade (Petilil -> Cottonee)
export const WHITE_EXCLUSIVES_EXCLUDED = new Set([
  574, 575, 576, // Gothita -> Gothorita -> Gothitelle
  629, 630, // Vullaby -> Mandibuzz
  641, // Tornadus
  643, // Reshiram
]);

export function getBWExclusivityOwner(pokemonId: number): 'Black' | 'White' | null {
  if (WHITE_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'Black';
  if (BLACK_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'White';
  return null;
}
