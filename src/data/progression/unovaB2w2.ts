import type { CampaignStageId } from '../../types';

// Curated Unova route/area progression for Pokémon Black 2 & White 2
export const UNOVA_B2W2_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  // Post-game areas (checked first to avoid generic route regex collisions)
  {
    pattern:
      /unova-route-1-|unova-route-2-|unova-route-3-|unova-route-8-|unova-route-15-|unova-route-17-|unova-route-18-|twist-mountain|pinwheel-forest|dreamyard|dragonspiral-tower|clay-tunnel|underground-ruins|wellspring-cave|striaton-city|nacrene-city|nuvema-town|black-city|white-forest|nature-preserve|marvelous-bridge|p2-laboratory|moor-of-icirrus|icirrus-city|accumula-town|anville-town/i,
    stage: 'post-game',
  },

  // Before Gym 1 (Cheren - Normal)
  { pattern: /aspertia-city|unova-route-19-|unova-route-20-|floccesy-ranch|floccesy-town/i, stage: 'before-gym-1' },

  // Before Gym 2 (Roxie - Poison)
  { pattern: /virbank-city|virbank-complex/i, stage: 'before-gym-2' },

  // Before Gym 3 (Burgh - Bug)
  { pattern: /castelia-city|castelia-sewers|castelia-park/i, stage: 'before-gym-3' },

  // Before Gym 4 (Elesa - Electric)
  {
    pattern: /unova-route-4-|desert-resort|relic-castle|unova-route-16-|lostlorn-forest|nimbasa-city|join-avenue/i,
    stage: 'before-gym-4',
  },

  // Before Gym 5 (Clay - Ground)
  { pattern: /unova-route-5-|driftveil-drawbridge|driftveil-city|relic-passage/i, stage: 'before-gym-5' },

  // Before Gym 6 (Skyla - Flying)
  {
    pattern: /unova-route-6-|chargestone-cave|mistralton-cave|unova-route-7-|celestial-tower|mistralton-city/i,
    stage: 'before-gym-6',
  },

  // Before Gym 7 (Drayden - Dragon)
  {
    pattern:
      /lentimas-town|reversal-mountain|strange-house|undella-town|undella-bay|unova-route-13-|unova-route-12-|unova-route-11-|unova-route-14-|unova-route-9-|village-bridge|lacunosa-town|opelucid-city/i,
    stage: 'before-gym-7',
  },

  // Before Gym 8 (Marlon - Water)
  { pattern: /marine-tube|humilau-city|unova-route-21-|seaside-cave|unova-route-22-/i, stage: 'before-gym-8' },

  // Before Pokemon League (Elite 4 & Champion Iris)
  { pattern: /giant-chasm|abundant-shrine|unova-route-23-|unova-victory-road|pokemon-league/i, stage: 'before-league' },
];

// Only base starter forms are obtainable in Aspertia City
export const UNOVA_B2W2_STARTERS = new Set([495, 498, 501]);

// White 2-exclusive Pokémon (unavailable in Black 2 without trading)
export const BLACK2_EXCLUSIVES_EXCLUDED = new Set([
  10, 11, 12, // Caterpie line
  122, 439, // Mr. Mime / Mime Jr.
  125, 239, 466, // Elekid -> Electabuzz -> Electivire
  127, // Pinsir
  165, 166, // Ledyba / Ledian
  300, 301, // Skitty / Delcatty
  312, 314, // Minun / Illumise
  322, 323, // Numel / Camerupt
  378, // Regice (Iceberg Key)
  380, // Latias
  577, 578, 579, // Solosis -> Duosion -> Reuniclus
  627, 628, // Rufflet -> Braviary
  643, // Reshiram
]);

// Black 2-exclusive Pokémon (unavailable in White 2 without trading)
export const WHITE2_EXCLUSIVES_EXCLUDED = new Set([
  13, 14, 15, // Weedle line
  126, 240, 467, // Magby -> Magmar -> Magmortar
  167, 168, // Spinarak / Ariados
  185, 438, // Sudowoodo / Bonsly
  214, // Heracross
  311, 313, // Plusle / Volbeat
  325, 326, // Spoink / Grumpig
  379, // Registeel (Iron Key)
  381, // Latios
  427, 428, // Buneary / Lopunny
  443, 444, 445, // Shiny Gible gift line
  574, 575, 576, // Gothita -> Gothorita -> Gothitelle
  629, 630, // Vullaby -> Mandibuzz
  644, // Zekrom
]);

export function getB2W2ExclusivityOwner(pokemonId: number): 'Black 2' | 'White 2' | null {
  if (WHITE2_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'Black 2';
  if (BLACK2_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'White 2';
  return null;
}
