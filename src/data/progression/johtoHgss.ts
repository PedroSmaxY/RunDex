import type { CampaignStageId } from '../../types';

// Shared Johto + Kanto route/area progression for Pokémon HeartGold & SoulSilver
const JOHTO_HGSS_SHARED_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  // Post-game Kanto & Mt. Silver areas (checked first to avoid generic route regex collisions)
  {
    pattern:
      /kanto-route-(?:[1-9]|1\d|2[0-5]|28)-|pallet-town|viridian-city|viridian-forest|pewter-city|mt-moon|cerulean-city|cerulean-cave|vermilion-city|ss-aqua|digletts-cave|rock-tunnel|kanto-power-plant|lavender-town|celadon-city|saffron-city|fuchsia-city|kanto-safari-zone|kanto-sea-route-19|kanto-sea-route-20|kanto-sea-route-21|seafoam-islands|cinnabar-island|roaming-kanto|mt-silver|embedded-tower|sinjoh-ruins|frontier-access/i,
    stage: 'post-game',
  },

  // Specific deep/late dungeon floors that require later HMs (checked before generic dungeon slugs)
  { pattern: /union-cave-b2f/i, stage: 'before-gym-5', note: 'Requires Surf (Fog Badge)' },
  { pattern: /dark-cave-blackthorn/i, stage: 'before-gym-8' },

  // Before Gym 1 (Falkner - Flying)
  {
    pattern:
      /new-bark-town|johto-route-29|cherrygrove-city|johto-route-30|johto-route-31|johto-route-46|dark-cave|violet-city|sprout-tower/i,
    stage: 'before-gym-1',
  },

  // Before Gym 2 (Bugsy - Bug)
  {
    pattern: /johto-route-32|ruins-of-alph|union-cave|johto-route-33|azalea-town|slowpoke-well/i,
    stage: 'before-gym-2',
  },

  // Before Gym 3 (Whitney - Normal)
  { pattern: /ilex-forest|johto-route-34|goldenrod-city|goldenrod-tunnel/i, stage: 'before-gym-3' },

  // Before Gym 4 (Morty - Ghost)
  {
    pattern:
      /johto-route-35|national-park|pokeathlon-dome|johto-route-36|johto-route-37|ecruteak-city|burned-tower|roaming-johto/i,
    stage: 'before-gym-4',
  },

  // Before Gym 5 (Chuck - Fighting)
  {
    pattern:
      /johto-route-38|johto-route-39|olivine-city|johto-lighthouse|johto-sea-route-40|johto-sea-route-41|cianwood-city/i,
    stage: 'before-gym-5',
  },

  // Before Gym 6 (Jasmine - Steel; Safari Zone opens after Chuck & curing Amphy)
  {
    pattern:
      /cliff-edge-gate|johto-route-47|cliff-cave|johto-route-48|safari-zone-gate|johto-safari-zone/i,
    stage: 'before-gym-6',
  },

  // Before Gym 7 (Pryce - Ice)
  {
    pattern: /johto-route-42|mt-mortar|mahogany-town|johto-route-43|lake-of-rage|team-rocket-hq/i,
    stage: 'before-gym-7',
  },

  // Before Gym 8 (Clair - Dragon)
  {
    pattern:
      /radio-tower|johto-route-44|ice-path|blackthorn-city|johto-route-45|whirl-islands/i,
    stage: 'before-gym-8',
  },

  // Before Pokémon League (Elite 4 & Champion Lance)
  {
    pattern:
      /dragons-den|tohjo-falls|kanto-route-27|kanto-route-26|kanto-victory-road|indigo-plateau|bellchime-trail/i,
    stage: 'before-league',
  },
];

// HeartGold: Ho-Oh (Bell Tower) is pre-League; Lugia (Whirl Islands B3F) is post-game
export const JOHTO_HG_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  { pattern: /whirl-islands-b3f/i, stage: 'post-game', note: 'Requires Silver Wing in Pewter City (Post-Game)' },
  { pattern: /bell-tower/i, stage: 'before-league', note: 'Ho-Oh static encounter after Radio Tower' },
  ...JOHTO_HGSS_SHARED_PROGRESSION,
];

// SoulSilver: Lugia (Whirl Islands B3F) is pre-League; Ho-Oh (Bell Tower) is post-game
export const JOHTO_SS_PROGRESSION: Array<{
  pattern: RegExp;
  stage: CampaignStageId;
  note?: string;
}> = [
  { pattern: /bell-tower/i, stage: 'post-game', note: 'Requires Rainbow Wing in Pewter City (Post-Game)' },
  { pattern: /whirl-islands-b3f/i, stage: 'before-league', note: 'Lugia static encounter after Radio Tower' },
  ...JOHTO_HGSS_SHARED_PROGRESSION,
];

// Only base starter forms are obtainable in New Bark Town
export const JOHTO_HGSS_STARTERS = new Set([152, 155, 158]);

// SoulSilver-exclusive Pokémon (unavailable in HeartGold without trading)
export const HEARTGOLD_EXCLUSIVES_EXCLUDED = new Set([
  37, 38, // Vulpix -> Ninetales
  52, 53, // Meowth -> Persian
  140, 141, // Kabuto -> Kabutops (Dome Fossil)
  165, 166, // Ledyba -> Ledian
  216, 217, // Teddiursa -> Ursaring
  225, // Delibird
  227, // Skarmory
  303, // Mawile
  316, 317, // Gulpin -> Swalot
  345, 346, // Lileep -> Cradily (Root Fossil)
  381, // Latios (roams Kanto in SoulSilver)
  383, // Groudon (Embedded Tower in SoulSilver)
]);

// HeartGold-exclusive Pokémon (unavailable in SoulSilver without trading)
export const SOULSILVER_EXCLUSIVES_EXCLUDED = new Set([
  56, 57, // Mankey -> Primeape
  58, 59, // Growlithe -> Arcanine
  138, 139, // Omanyte -> Omastar (Helix Fossil)
  167, 168, // Spinarak -> Ariados
  207, 472, // Gligar -> Gliscor
  226, 458, // Mantine / Mantyke
  231, 232, // Phanpy -> Donphan
  302, // Sableye
  343, 344, // Baltoy -> Claydol
  347, 348, // Anorith -> Armaldo (Claw Fossil)
  380, // Latias (roams Kanto in HeartGold)
  382, // Kyogre (Embedded Tower in HeartGold)
]);

export function getHGSSExclusivityOwner(pokemonId: number): 'HeartGold' | 'SoulSilver' | null {
  if (SOULSILVER_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'HeartGold';
  if (HEARTGOLD_EXCLUSIVES_EXCLUDED.has(pokemonId)) return 'SoulSilver';
  return null;
}
