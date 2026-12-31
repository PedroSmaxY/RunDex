import type { CampaignStageId } from '../../types';

// Shared Johto + Kanto route/area progression for Pokémon Gold, Silver & Crystal (Gen 2)
const JOHTO_GSC_SHARED_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  // Post-game Kanto & Mt. Silver areas (checked first to avoid generic route regex collisions)
  {
    pattern:
      /kanto-route-(?:[1-9]|1\d|2[0-5]|28)-|pallet-town|viridian-city|pewter-city|mt-moon|cerulean-city|vermilion-city|digletts-cave|rock-tunnel|kanto-power-plant|lavender-town|celadon-city|saffron-city|fuchsia-city|kanto-sea-route-19|kanto-sea-route-20|kanto-sea-route-21|cinnabar-island|mt-silver/i,
    stage: 'post-game',
  },

  // Specific sub-locations gated later than their parent city/dungeon (checked before generic slugs)
  { pattern: /goldenrod-city-bills-house/i, stage: 'before-gym-4' },
  { pattern: /union-cave-b2f/i, stage: 'before-gym-5', note: 'Requires Surf (Fog Badge)' },
  { pattern: /dark-cave-blackthorn/i, stage: 'before-gym-8' },
  { pattern: /mt-mortar-lower-cave/i, stage: 'before-league', note: 'Requires Surf & Waterfall (Karate King)' },

  // Before Gym 1 (Falkner - Flying, Lv. 9)
  {
    pattern:
      /new-bark-town|johto-route-29|cherrygrove-city|johto-route-30|johto-route-31|johto-route-46|dark-cave|violet-city|sprout-tower/i,
    stage: 'before-gym-1',
  },

  // Before Gym 2 (Bugsy - Bug, Lv. 16)
  {
    pattern: /johto-route-32|ruins-of-alph|union-cave|johto-route-33|azalea-town|slowpoke-well/i,
    stage: 'before-gym-2',
  },

  // Before Gym 3 (Whitney - Normal, Lv. 20; Route 35, National Park & Route 36 west grass are accessible before Whitney)
  {
    pattern: /ilex-forest|johto-route-34|goldenrod-city|johto-route-35|national-park|johto-route-36/i,
    stage: 'before-gym-3',
  },

  // Before Gym 4 (Morty - Ghost, Lv. 25)
  {
    pattern: /johto-route-37|ecruteak-city|burned-tower|roaming-johto/i,
    stage: 'before-gym-4',
  },

  // Before Gym 5 (Chuck - Fighting, Lv. 30)
  {
    pattern:
      /johto-route-38|johto-route-39|olivine-city|johto-sea-route-40|johto-sea-route-41|cianwood-city/i,
    stage: 'before-gym-5',
  },

  // Before Gym 7 (Pryce - Ice, Lv. 31)
  {
    pattern: /johto-route-42|mt-mortar|mahogany-town|johto-route-43|lake-of-rage|team-rocket-hq/i,
    stage: 'before-gym-7',
  },

  // Before Gym 8 (Clair - Dragon, Lv. 40)
  {
    pattern: /johto-route-44|ice-path|blackthorn-city|johto-route-45|whirl-islands/i,
    stage: 'before-gym-8',
  },

  // Before Pokémon League (Elite 4 & Champion Lance, Lv. 50)
  {
    pattern: /dragons-den|tohjo-falls|kanto-route-27|kanto-route-26|kanto-victory-road|indigo-plateau/i,
    stage: 'before-league',
  },
];

// Gold: Ho-Oh (Tin Tower Roof, Lv. 40) is before-gym-8 after Radio Tower; Lugia (Whirl Islands B3F, Lv. 70) is post-game
export const JOHTO_GOLD_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  { pattern: /whirl-islands-b3f/i, stage: 'post-game', note: 'Requires Silver Wing from Pewter City (Post-Game)' },
  { pattern: /bell-tower/i, stage: 'before-gym-8', note: 'Requires Rainbow Wing from Radio Tower Director' },
  ...JOHTO_GSC_SHARED_PROGRESSION,
];

// Silver: Lugia (Whirl Islands B3F, Lv. 40) is before-gym-8 after Radio Tower; Ho-Oh (Tin Tower Roof, Lv. 70) is post-game
export const JOHTO_SILVER_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  { pattern: /bell-tower/i, stage: 'post-game', note: 'Requires Rainbow Wing from Pewter City (Post-Game)' },
  { pattern: /whirl-islands-b3f/i, stage: 'before-gym-8', note: 'Requires Silver Wing from Radio Tower Director' },
  ...JOHTO_GSC_SHARED_PROGRESSION,
];

// Crystal: Suicune (Tin Tower 1F, Lv. 40) & Ho-Oh (Roof, Lv. 60 after catching all 3 Beasts) are before-gym-8; Lugia (Whirl B3F, Lv. 60) is post-game
export const JOHTO_CRYSTAL_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  { pattern: /whirl-islands-b3f/i, stage: 'post-game', note: 'Requires Silver Wing from Pewter City (Post-Game)' },
  { pattern: /bell-tower-roof/i, stage: 'before-gym-8', note: 'Requires catching Raikou, Entei & Suicune for Rainbow Wing' },
  { pattern: /bell-tower/i, stage: 'before-gym-8', note: 'Suicune static encounter with Clear Bell after Radio Tower' },
  ...JOHTO_GSC_SHARED_PROGRESSION,
];

// Only base starter forms are obtainable in New Bark Town
export const JOHTO_GSC_STARTERS = new Set([152, 155, 158]);

// Unavailable in Gold without trading (Silver / Crystal exclusives)
export const GOLD_EXCLUSIVES_EXCLUDED = new Set([
  27, 28, // Sandshrew -> Sandslash (Silver / Crystal)
  37, 38, // Vulpix -> Ninetales (Silver only)
  52, 53, // Meowth -> Persian (Silver / Crystal)
  165, 166, // Ledyba -> Ledian (Silver / Crystal)
  225, // Delibird (Silver / Crystal)
  227, // Skarmory (Silver / Crystal)
  231, 232, // Phanpy -> Donphan (Silver / Crystal)
]);

// Unavailable in Silver without trading (Gold / Crystal exclusives)
export const SILVER_EXCLUSIVES_EXCLUDED = new Set([
  23, 24, // Ekans -> Arbok (Gold / Crystal)
  56, 57, // Mankey -> Primeape (Gold only)
  58, 59, // Growlithe -> Arcanine (Gold / Crystal)
  167, 168, // Spinarak -> Ariados (Gold / Crystal)
  207, // Gligar (Gold / Crystal)
  216, 217, // Teddiursa -> Ursaring (Gold / Crystal)
  226, // Mantine (Gold / Crystal)
]);

// Unavailable in Crystal without trading (Gold / Silver exclusives & Crystal omissions)
export const CRYSTAL_EXCLUSIVES_EXCLUDED = new Set([
  37, 38, // Vulpix -> Ninetales (Silver only)
  56, 57, // Mankey -> Primeape (Gold only)
  179, 180, 181, // Mareep -> Flaaffy -> Ampharos (Gold / Silver)
  203, // Girafarig (Gold / Silver)
  223, 224, // Remoraid -> Octillery (Gold / Silver)
]);

export function getGscExclusivityOwner(
  versionId: 'gold' | 'silver' | 'crystal',
  pokemonId: number,
): string | null {
  if (versionId === 'gold' && GOLD_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    if (pokemonId === 37 || pokemonId === 38) return 'Silver';
    return 'Silver / Crystal';
  }
  if (versionId === 'silver' && SILVER_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    if (pokemonId === 56 || pokemonId === 57) return 'Gold';
    return 'Gold / Crystal';
  }
  if (versionId === 'crystal' && CRYSTAL_EXCLUSIVES_EXCLUDED.has(pokemonId)) {
    if (pokemonId === 37 || pokemonId === 38) return 'Silver';
    if (pokemonId === 56 || pokemonId === 57) return 'Gold';
    return 'Gold / Silver';
  }
  return null;
}
