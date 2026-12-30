import type { CampaignStageId } from '../../types';

// Curated Kanto route/area progression (FireRed / LeafGreen)
export const KANTO_FRLG_PROGRESSION: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }> = [
  // Before Gym 1 (Brock - Rock) — includes Pallet Town so Old Rod (before-gym-3) and Surf (before-gym-6) resolve via methodMinStage
  { pattern: /pallet-town|kanto-route-1-|kanto-route-2-|kanto-route-22-|viridian-forest/i, stage: 'before-gym-1' },

  // Before Gym 2 (Misty - Water)
  { pattern: /kanto-route-3-|mt-moon|kanto-route-4-|kanto-route-24-|kanto-route-25-/i, stage: 'before-gym-2' },

  // Before Gym 3 (Lt. Surge - Electric)
  { pattern: /kanto-route-5-|kanto-route-6-|kanto-route-11-|digletts-cave|vermilion-city|ss-anne/i, stage: 'before-gym-3' },

  // Before Gym 4 (Erika - Grass)
  { pattern: /kanto-route-9-|kanto-route-10-|rock-tunnel|kanto-route-8-|kanto-route-7-|celadon-city|pokemon-tower/i, stage: 'before-gym-4' },

  // Before Gym 5 (Koga - Poison)
  { pattern: /kanto-route-12-|kanto-route-13-|kanto-route-14-|kanto-route-15-|kanto-route-16-|kanto-route-17-|kanto-route-18-|safari-zone|fuchsia-city/i, stage: 'before-gym-5' },

  // Before Gym 6 (Sabrina - Psychic)
  { pattern: /silph-co|saffron-city|fighting-dojo/i, stage: 'before-gym-6' },

  // Before Gym 7 (Blaine - Fire)
  { pattern: /kanto-route-19-|kanto-route-20-|kanto-route-21-|seafoam-islands|pokemon-mansion|cinnabar-island|power-plant/i, stage: 'before-gym-7' },

  // Post-game (must be checked BEFORE generic Sevii Islands 1-3 rule!)
  {
    pattern:
      /cerulean-cave|four-island|five-island|five-isle|six-island|seven-island|sevii-isle-[4-9]|icefall-cave|lost-cave|water-labyrinth|resort-gorgeous|memorial-pillar|water-path|ruin-valley|dotted-hole|pattern-bush|altering-cave|outcast-island|tanoby|sevault-canyon|canyon-entrance|trainer-tower|green-path/i,
    stage: 'post-game',
  },

  // Before Gym 8 (Giovanni - Ground — Sevii Islands 1-3)
  { pattern: /sevii|one-island|two-island|three-island|kindle-road|mt-ember|berry-forest|cape-brink|bond-bridge|treasure-beach/i, stage: 'before-gym-8' },

  // Before Pokemon League
  { pattern: /kanto-route-23-|kanto-victory-road|indigo-plateau/i, stage: 'before-league' },
];

// Only base starter forms are obtainable at Prof. Oak's Lab
export const FIRERED_STARTERS = new Set([1, 4, 7]);

// LeafGreen-exclusive Pokémon (unavailable in FireRed without trading)
export const FIRERED_EXCLUSIVES_EXCLUDED = new Set([
  27, 28, 37, 38, 69, 70, 71, 79, 80, 120, 121, 126, 127,
  183, 184, 199, 200, 215, 223, 224, 226, 240, 298,
]);

// FireRed-exclusive Pokémon (unavailable in LeafGreen without trading)
export const LEAFGREEN_EXCLUSIVES_EXCLUDED = new Set([
  23, 24, 43, 44, 45, 54, 55, 58, 59, 90, 91, 123, 125,
  182, 194, 195, 198, 211, 212, 225, 227, 239,
]);

export function getFRLGExclusivityOwner(pokemonId: number): 'FireRed' | 'LeafGreen' | null {
  if (LEAFGREEN_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'FireRed';
  if (FIRERED_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'LeafGreen';
  return null;
}
