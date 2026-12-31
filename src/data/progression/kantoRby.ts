import type { CampaignStageId } from '../../types';

// Curated Kanto route/area progression for Pokémon Red, Blue & Yellow (Gen 1)
export const KANTO_RBY_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  // Post-game (Cerulean Cave — unlocked after becoming Champion)
  { pattern: /cerulean-cave/i, stage: 'post-game' },

  // Before Gym 1 (Brock - Rock)
  {
    pattern: /pallet-town|kanto-route-1-|viridian-city|kanto-route-2-|kanto-route-22-|viridian-forest/i,
    stage: 'before-gym-1',
  },

  // Before Gym 2 (Misty - Water)
  {
    pattern: /kanto-route-3-|mt-moon|kanto-route-4-|cerulean-city|kanto-route-24-|kanto-route-25-/i,
    stage: 'before-gym-2',
  },

  // Before Gym 3 (Lt. Surge - Electric)
  {
    pattern: /kanto-route-5-|kanto-route-6-|kanto-route-11-|digletts-cave|vermilion-city|ss-anne|kanto-underground-path/i,
    stage: 'before-gym-3',
  },

  // Before Gym 4 (Erika - Grass)
  {
    pattern: /kanto-route-9-|kanto-route-10-|rock-tunnel|kanto-route-8-|kanto-route-7-|celadon-city|pokemon-tower/i,
    stage: 'before-gym-4',
  },

  // Before Gym 5 (Koga - Poison)
  {
    pattern:
      /kanto-route-12-|kanto-route-13-|kanto-route-14-|kanto-route-15-|kanto-route-16-|kanto-route-17-|kanto-route-18-|safari-zone|fuchsia-city/i,
    stage: 'before-gym-5',
  },

  // Before Gym 6 (Sabrina - Psychic)
  { pattern: /silph-co|saffron-city|fighting-dojo/i, stage: 'before-gym-6' },

  // Before Gym 7 (Blaine - Fire; HM03 Surf unlocked after Koga)
  {
    pattern:
      /kanto-(?:sea-)?route-(?:19|20|21)|seafoam-islands|pokemon-mansion|cinnabar-island|kanto-power-plant|power-plant/i,
    stage: 'before-gym-7',
  },

  // Before Pokémon League (Elite 4 & Champion Blue)
  { pattern: /kanto-route-23-|kanto-victory-road|indigo-plateau/i, stage: 'before-league' },
];

// Starters at Prof. Oak's Lab
export const KANTO_RB_STARTERS = new Set([1, 4, 7]);
export const KANTO_YELLOW_STARTERS = new Set([25]);

// Unavailable in Red without trading (Blue / Yellow exclusives)
export const RED_EXCLUSIVES_EXCLUDED = new Set([
  27, 28, // Sandshrew -> Sandslash (Blue / Yellow)
  37, 38, // Vulpix -> Ninetales (Blue / Yellow)
  52, 53, // Meowth -> Persian (Blue only)
  69, 70, 71, // Bellsprout -> Weepinbell -> Victreebel (Blue / Yellow)
  126, // Magmar (Blue only)
  127, // Pinsir (Blue / Yellow)
]);

// Unavailable in Blue without trading (Red / Yellow exclusives)
export const BLUE_EXCLUSIVES_EXCLUDED = new Set([
  23, 24, // Ekans -> Arbok (Red only)
  43, 44, 45, // Oddish -> Gloom -> Vileplume (Red / Yellow)
  56, 57, // Mankey -> Primeape (Red / Yellow)
  58, 59, // Growlithe -> Arcanine (Red / Yellow)
  123, // Scyther (Red / Yellow)
  125, // Electabuzz (Red only)
]);

// Unavailable in Yellow without trading (Red / Blue exclusives & Yellow omissions)
export const YELLOW_EXCLUSIVES_EXCLUDED = new Set([
  13, 14, 15, // Weedle -> Kakuna -> Beedrill (Red / Blue)
  23, 24, // Ekans -> Arbok (Red only)
  26, // Raichu (Red / Blue — starter Pikachu refuses Thunder Stone & no wild Pikachu)
  52, 53, // Meowth -> Persian (Blue only)
  109, 110, // Koffing -> Weezing (Red / Blue)
  124, // Jynx (Red / Blue)
  125, // Electabuzz (Red only)
  126, // Magmar (Blue only)
]);

export function getRbyExclusivityOwner(
  versionId: 'red' | 'blue' | 'yellow',
  pokemonId: number,
): string | null {
  if (versionId === 'red' && RED_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    if (pokemonId === 52 || pokemonId === 53 || pokemonId === 126) return 'Blue';
    return 'Blue / Yellow';
  }
  if (versionId === 'blue' && BLUE_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    if (pokemonId === 23 || pokemonId === 24 || pokemonId === 125) return 'Red';
    return 'Red / Yellow';
  }
  if (versionId === 'yellow' && YELLOW_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    if (pokemonId === 23 || pokemonId === 24 || pokemonId === 125) return 'Red';
    if (pokemonId === 52 || pokemonId === 53 || pokemonId === 126) return 'Blue';
    return 'Red / Blue';
  }
  return null;
}
