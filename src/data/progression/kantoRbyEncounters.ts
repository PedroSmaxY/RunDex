import type { CampaignStageId, EncounterEntry } from '../../types';
import { STAGE_ORDER } from '../../utils/typeChart';

interface SupplementalEncounterDef {
  pokemonId: number;
  versions?: Array<'red' | 'blue' | 'yellow'>;
  locationAreaSlug: string;
  locationName: string;
  method: string;
  minLevel: number;
  maxLevel: number;
  stageId: CampaignStageId;
  note?: string;
}

const KANTO_RBY_SUPPLEMENTAL_ENCOUNTERS: SupplementalEncounterDef[] = [
  // Red / Blue Starters (Pallet Town — Prof. Oak's Lab)
  ...[1, 4, 7].map((pokemonId) => ({
    pokemonId,
    versions: ['red', 'blue'] as Array<'red' | 'blue'>,
    locationAreaSlug: 'pallet-town-area',
    locationName: "Pallet Town (Prof. Oak's Lab)",
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter' as CampaignStageId,
    note: 'Starter Pokémon received from Professor Oak',
  })),

  // Yellow Starter (Pikachu) + All 3 Kanto Starter Gifts
  {
    pokemonId: 25,
    versions: ['yellow'],
    locationAreaSlug: 'pallet-town-area',
    locationName: "Pallet Town (Prof. Oak's Lab)",
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: 'Partner Pikachu received from Professor Oak (refuses Thunder Stone)',
  },
  {
    pokemonId: 1,
    versions: ['yellow'],
    locationAreaSlug: 'cerulean-city-area',
    locationName: 'Cerulean City (Gift House)',
    method: 'gift',
    minLevel: 10,
    maxLevel: 10,
    stageId: 'before-gym-2',
    note: 'Gifted by Melanie in Cerulean City when Pikachu has high friendship (Yellow)',
  },
  {
    pokemonId: 4,
    versions: ['yellow'],
    locationAreaSlug: 'kanto-route-24-area',
    locationName: 'Route 24 (Gift)',
    method: 'gift',
    minLevel: 10,
    maxLevel: 10,
    stageId: 'before-gym-2',
    note: 'Gifted by Damian on the northern ledge of Route 24 (Yellow)',
  },
  {
    pokemonId: 7,
    versions: ['yellow'],
    locationAreaSlug: 'vermilion-city-area',
    locationName: 'Vermilion City (Officer Jenny)',
    method: 'gift',
    minLevel: 10,
    maxLevel: 10,
    stageId: 'before-gym-4',
    note: 'Gifted by Officer Jenny in Vermilion City after defeating Lt. Surge (Yellow)',
  },

  // Route 4 Pokémon Center — Magikarp Purchase
  {
    pokemonId: 129,
    locationAreaSlug: 'kanto-route-4-pokemon-center',
    locationName: 'Route 4 (Pokémon Center)',
    method: 'purchase',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'before-gym-2',
    note: 'Sold by the Magikarp Salesman for ₽500 before Mt. Moon',
  },

  // In-Game Trades (Before Gym 3 & Before Gym 5)
  {
    pokemonId: 122,
    versions: ['red', 'blue'],
    locationAreaSlug: 'kanto-route-2-south-towards-viridian-city',
    locationName: 'Route 2 (In-Game Trade)',
    method: 'trade',
    minLevel: 10,
    maxLevel: 15,
    stageId: 'before-gym-3',
    note: 'Trade an Abra in the Route 2 house (requires HM01 Cut)',
  },
  {
    pokemonId: 122,
    versions: ['yellow'],
    locationAreaSlug: 'kanto-route-2-south-towards-viridian-city',
    locationName: 'Route 2 (In-Game Trade)',
    method: 'trade',
    minLevel: 10,
    maxLevel: 15,
    stageId: 'before-gym-3',
    note: 'Trade a Clefairy in the Route 2 house (requires HM01 Cut — Yellow)',
  },
  {
    pokemonId: 83,
    versions: ['red', 'blue'],
    locationAreaSlug: 'vermilion-city-area',
    locationName: 'Vermilion City (In-Game Trade)',
    method: 'trade',
    minLevel: 10,
    maxLevel: 15,
    stageId: 'before-gym-3',
    note: "Trade a Spearow for Dux the Farfetch'd (great Cut/Fly helper)",
  },
  {
    pokemonId: 68,
    versions: ['yellow'],
    locationAreaSlug: 'kanto-underground-path-area',
    locationName: 'Route 5 Underground Path (In-Game Trade)',
    method: 'trade',
    minLevel: 16,
    maxLevel: 20,
    stageId: 'before-gym-4',
    note: 'Trade a Cubone (Pokémon Tower) for Machoke, which evolves into Machamp on arrival (Yellow)',
  },
  {
    pokemonId: 124,
    versions: ['red', 'blue'],
    locationAreaSlug: 'cerulean-city-area',
    locationName: 'Cerulean City (In-Game Trade)',
    method: 'trade',
    minLevel: 15,
    maxLevel: 25,
    stageId: 'before-gym-5',
    note: 'Trade a Poliwhirl (Super Rod) for Lola the Jynx (Red / Blue)',
  },
  {
    pokemonId: 108,
    versions: ['red', 'blue'],
    locationAreaSlug: 'kanto-route-18-area',
    locationName: 'Route 18 (In-Game Trade)',
    method: 'trade',
    minLevel: 15,
    maxLevel: 25,
    stageId: 'before-gym-5',
    note: 'Trade a Slowbro on Route 18 Gate 2F for Marc the Lickitung (Red / Blue)',
  },

  // Celadon City — Eevee Gift & Game Corner Prizes (Before Gym 4)
  {
    pokemonId: 133,
    locationAreaSlug: 'celadon-city-celadon-mansion',
    locationName: 'Celadon Mansion (Roof)',
    method: 'gift',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-4',
    note: 'Free Eevee in Poké Ball on the top floor of Celadon Mansion',
  },
  {
    pokemonId: 63,
    locationAreaSlug: 'celadon-city-prize-corner',
    locationName: 'Celadon Game Corner',
    method: 'game-corner',
    minLevel: 6,
    maxLevel: 15,
    stageId: 'before-gym-4',
    note: '180 Coins (Red) / 120 Coins (Blue) / 230 Coins (Yellow)',
  },
  {
    pokemonId: 123,
    versions: ['red', 'yellow'],
    locationAreaSlug: 'celadon-city-prize-corner',
    locationName: 'Celadon Game Corner',
    method: 'game-corner',
    minLevel: 25,
    maxLevel: 30,
    stageId: 'before-gym-4',
    note: '5,500 Coins (Red) / 6,500 Coins (Yellow)',
  },
  {
    pokemonId: 127,
    versions: ['blue', 'yellow'],
    locationAreaSlug: 'celadon-city-prize-corner',
    locationName: 'Celadon Game Corner',
    method: 'game-corner',
    minLevel: 20,
    maxLevel: 30,
    stageId: 'before-gym-4',
    note: '2,500 Coins (Blue) / 6,500 Coins (Yellow)',
  },
  {
    pokemonId: 147,
    versions: ['red', 'blue'],
    locationAreaSlug: 'celadon-city-prize-corner',
    locationName: 'Celadon Game Corner',
    method: 'game-corner',
    minLevel: 18,
    maxLevel: 24,
    stageId: 'before-gym-4',
    note: '2,800 Coins (Red) / 4,600 Coins (Blue)',
  },
  {
    pokemonId: 137,
    locationAreaSlug: 'celadon-city-prize-corner',
    locationName: 'Celadon Game Corner',
    method: 'game-corner',
    minLevel: 18,
    maxLevel: 26,
    stageId: 'before-gym-4',
    note: '9,999 Coins (Red / Yellow) / 6,500 Coins (Blue)',
  },

  // Before Gym 5 — Snorlax
  {
    pokemonId: 143,
    locationAreaSlug: 'kanto-route-12-area',
    locationName: 'Route 12 / Route 16 (Snorlax)',
    method: 'pokeflute',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-5',
    note: 'Awaken with Poké Flute obtained from Mr. Fuji in Lavender Town',
  },

  // Before Gym 6 — Saffron Fighting Dojo & Silph Co. Lapras
  {
    pokemonId: 106,
    locationAreaSlug: 'saffron-city-fighting-dojo',
    locationName: 'Saffron City (Fighting Dojo)',
    method: 'gift',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-6',
    note: 'Choose Hitmonlee or Hitmonchan after defeating Karate Master',
  },
  {
    pokemonId: 107,
    locationAreaSlug: 'saffron-city-fighting-dojo',
    locationName: 'Saffron City (Fighting Dojo)',
    method: 'gift',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-6',
    note: 'Choose Hitmonlee or Hitmonchan after defeating Karate Master',
  },
  {
    pokemonId: 131,
    locationAreaSlug: 'saffron-city-silph-co-7f',
    locationName: 'Silph Co. (7F Gift)',
    method: 'gift',
    minLevel: 15,
    maxLevel: 15,
    stageId: 'before-gym-6',
    note: 'Gifted by Silph Co. employee after defeating Rival Blue',
  },

  // Before Gym 7 — Cinnabar Lab Fossils (Lv. 30 in Gen 1!) & Articuno / Zapdos
  {
    pokemonId: 138,
    locationAreaSlug: 'cinnabar-island-cinnabar-lab',
    locationName: 'Cinnabar Lab (Helix Fossil)',
    method: 'fossil',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-7',
    note: 'Revive Helix Fossil (Mt. Moon) at Cinnabar Lab (requires Surf)',
  },
  {
    pokemonId: 140,
    locationAreaSlug: 'cinnabar-island-cinnabar-lab',
    locationName: 'Cinnabar Lab (Dome Fossil)',
    method: 'fossil',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-7',
    note: 'Revive Dome Fossil (Mt. Moon) at Cinnabar Lab (requires Surf)',
  },
  {
    pokemonId: 142,
    locationAreaSlug: 'cinnabar-island-cinnabar-lab',
    locationName: 'Cinnabar Lab (Old Amber)',
    method: 'fossil',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-7',
    note: 'Revive Old Amber (Pewter Museum back room) at Cinnabar Lab',
  },
  {
    pokemonId: 144,
    locationAreaSlug: 'seafoam-islands-b4f',
    locationName: 'Seafoam Islands (B4F)',
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-gym-7',
    note: 'Static Legendary Bird encounter (requires Surf & Strength)',
  },
  {
    pokemonId: 145,
    locationAreaSlug: 'kanto-power-plant-area',
    locationName: 'Power Plant',
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-gym-7',
    note: 'Static Legendary Bird encounter (requires Surf from Route 10)',
  },

  // Before League — Moltres (Victory Road in Gen 1!)
  {
    pokemonId: 146,
    locationAreaSlug: 'kanto-victory-road-2-2f',
    locationName: 'Victory Road (2F)',
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-league',
    note: 'Static Legendary Bird encounter inside Victory Road (Gen 1)',
  },

  // Post-Game — Mewtwo (Cerulean Cave)
  {
    pokemonId: 150,
    locationAreaSlug: 'cerulean-cave-b1f',
    locationName: 'Cerulean Cave (B1F)',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static Legendary encounter after entering Hall of Fame',
  },
];

export function getKantoRbySupplementalEncounters(
  pokemonId: number,
  versionId: 'red' | 'blue' | 'yellow',
): EncounterEntry[] {
  return KANTO_RBY_SUPPLEMENTAL_ENCOUNTERS.filter(
    (item) => item.pokemonId === pokemonId && (!item.versions || item.versions.includes(versionId)),
  ).map((item) => ({
    locationAreaSlug: item.locationAreaSlug,
    locationName: item.locationName,
    method: item.method,
    chance: 100,
    minLevel: item.minLevel,
    maxLevel: Math.max(item.minLevel, item.maxLevel),
    stageId: item.stageId,
    stageOrder: STAGE_ORDER[item.stageId],
    stageLabelKey: item.stageId,
    note: item.note,
    isPostGame: item.stageId === 'post-game',
    isGiftOrSpecial: true,
    conditions: [],
  }));
}
