import type { CampaignStageId, EncounterEntry } from '../../types';
import { STAGE_ORDER } from '../../utils/typeChart';

interface SupplementalEncounterDef {
  pokemonId: number;
  versions?: Array<'black-2' | 'white-2'>;
  locationAreaSlug: string;
  locationName: string;
  method: string;
  minLevel: number;
  maxLevel: number;
  stageId: CampaignStageId;
  note?: string;
}

const UNOVA_B2W2_SUPPLEMENTAL_ENCOUNTERS: SupplementalEncounterDef[] = [
  // Starters (Aspertia City Lookout — Bianca)
  {
    pokemonId: 495,
    locationAreaSlug: 'aspertia-city-area',
    locationName: 'Aspertia City (Lookout)',
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: 'Starter Pokémon received from Bianca',
  },
  {
    pokemonId: 498,
    locationAreaSlug: 'aspertia-city-area',
    locationName: 'Aspertia City (Lookout)',
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: 'Starter Pokémon received from Bianca',
  },
  {
    pokemonId: 501,
    locationAreaSlug: 'aspertia-city-area',
    locationName: 'Aspertia City (Lookout)',
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: 'Starter Pokémon received from Bianca',
  },

  // Route 4 Static Overworld Birds (Day-of-week Hidden Ability)
  {
    pokemonId: 630,
    versions: ['black-2'],
    locationAreaSlug: 'unova-route-4-area',
    locationName: 'Route 4 (Overworld Static)',
    method: 'only-one',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-4',
    note: 'Appears on Thursdays (Black 2 exclusive, Hidden Ability)',
  },
  {
    pokemonId: 628,
    versions: ['white-2'],
    locationAreaSlug: 'unova-route-4-area',
    locationName: 'Route 4 (Overworld Static)',
    method: 'only-one',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-4',
    note: 'Appears on Mondays (White 2 exclusive, Hidden Ability)',
  },

  // Route 4 In-Game Trades (Petilil <-> Cottonee)
  {
    pokemonId: 548,
    versions: ['black-2'],
    locationAreaSlug: 'unova-route-4-area',
    locationName: 'Route 4 (In-Game Trade)',
    method: 'trade',
    minLevel: 20,
    maxLevel: 20,
    stageId: 'before-gym-4',
    note: 'Trade a Cottonee in Black 2',
  },
  {
    pokemonId: 546,
    versions: ['white-2'],
    locationAreaSlug: 'unova-route-4-area',
    locationName: 'Route 4 (In-Game Trade)',
    method: 'trade',
    minLevel: 20,
    maxLevel: 20,
    stageId: 'before-gym-4',
    note: 'Trade a Petilil in White 2',
  },

  // Route 5 Scripted Hidden Grotto Minccino
  {
    pokemonId: 572,
    locationAreaSlug: 'unova-route-5-area',
    locationName: 'Route 5 (Hidden Grotto)',
    method: 'only-one',
    minLevel: 20,
    maxLevel: 20,
    stageId: 'before-gym-5',
    note: 'Guaranteed Hidden Ability (Skill Link) tutorial encounter',
  },

  // Driftveil City — N's Zorua Gift
  {
    pokemonId: 570,
    locationAreaSlug: 'driftveil-city-area',
    locationName: 'Driftveil City (Ex-Plasma House)',
    method: 'gift',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-5',
    note: "N's Zorua (Hasty nature, boosted EXP)",
  },

  // Relic Castle — Static Volcarona (accessible via Relic Passage after Clay)
  {
    pokemonId: 637,
    locationAreaSlug: 'relic-castle-area',
    locationName: 'Relic Castle (Lower Chamber)',
    method: 'only-one',
    minLevel: 35,
    maxLevel: 35,
    stageId: 'before-gym-6',
    note: 'Static encounter reached through Relic Passage from Driftveil/PWT',
  },

  // Route 6 — Weather Institute Deerling Gift
  {
    pokemonId: 585,
    locationAreaSlug: 'unova-route-6-area',
    locationName: 'Route 6 (Weather Institute)',
    method: 'gift',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-6',
    note: 'Gift from scientist (Hidden Ability: Serene Grace)',
  },

  // Route 7 — Gigalith In-Game Trade (No Link Trade needed!)
  {
    pokemonId: 526,
    locationAreaSlug: 'unova-route-7-area',
    locationName: 'Route 7 (House)',
    method: 'trade',
    minLevel: 31,
    maxLevel: 34,
    stageId: 'before-gym-6',
    note: 'Trade an Emolga (no Link Trade required; matches traded level)',
  },

  // Swords of Justice Static Encounters (Pre-League)
  {
    pokemonId: 638,
    locationAreaSlug: 'unova-route-13-area',
    locationName: 'Route 13',
    method: 'only-one',
    minLevel: 45,
    maxLevel: 45,
    stageId: 'before-gym-7',
    note: 'Static Legendary encounter on Route 13',
  },
  {
    pokemonId: 640,
    locationAreaSlug: 'unova-route-11-area',
    locationName: 'Route 11',
    method: 'only-one',
    minLevel: 45,
    maxLevel: 45,
    stageId: 'before-gym-7',
    note: 'Static Legendary encounter on Route 11',
  },
  {
    pokemonId: 639,
    locationAreaSlug: 'unova-route-22-area',
    locationName: 'Route 22',
    method: 'only-one',
    minLevel: 45,
    maxLevel: 45,
    stageId: 'before-gym-8',
    note: 'Static Legendary encounter on Route 22',
  },

  // Humilau City — Tangrowth In-Game Trade
  {
    pokemonId: 465,
    locationAreaSlug: 'humilau-city-area',
    locationName: 'Humilau City',
    method: 'trade',
    minLevel: 45,
    maxLevel: 45,
    stageId: 'before-gym-8',
    note: 'Trade a Mantine in Humilau City',
  },

  // Post-Game Gifts, Fossils & Legendaries
  {
    pokemonId: 564,
    locationAreaSlug: 'nacrene-city-area',
    locationName: 'Nacrene Museum',
    method: 'fossil',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'post-game',
    note: 'Choose Cover Fossil from Lenora (Post-Game)',
  },
  {
    pokemonId: 566,
    locationAreaSlug: 'nacrene-city-area',
    locationName: 'Nacrene Museum',
    method: 'fossil',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'post-game',
    note: 'Choose Plume Fossil from Lenora (Post-Game)',
  },
  {
    pokemonId: 644,
    versions: ['black-2'],
    locationAreaSlug: 'dragonspiral-tower-area',
    locationName: 'Dragonspiral Tower',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter (Black 2 exclusive)',
  },
  {
    pokemonId: 643,
    versions: ['white-2'],
    locationAreaSlug: 'dragonspiral-tower-area',
    locationName: 'Dragonspiral Tower',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter (White 2 exclusive)',
  },
  {
    pokemonId: 646,
    locationAreaSlug: 'giant-chasm-area',
    locationName: 'Giant Chasm (Inner Cave)',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter after catching Zekrom/Reshiram',
  },
  {
    pokemonId: 381,
    versions: ['black-2'],
    locationAreaSlug: 'dreamyard-area',
    locationName: 'Dreamyard',
    method: 'only-one',
    minLevel: 68,
    maxLevel: 68,
    stageId: 'post-game',
    note: 'Post-Game static encounter (Black 2 exclusive)',
  },
  {
    pokemonId: 380,
    versions: ['white-2'],
    locationAreaSlug: 'dreamyard-area',
    locationName: 'Dreamyard',
    method: 'only-one',
    minLevel: 68,
    maxLevel: 68,
    stageId: 'post-game',
    note: 'Post-Game static encounter (White 2 exclusive)',
  },
  {
    pokemonId: 443,
    versions: ['black-2'],
    locationAreaSlug: 'black-city-area',
    locationName: 'Black Tower (Benga Gift)',
    method: 'gift',
    minLevel: 1,
    maxLevel: 1,
    stageId: 'post-game',
    note: 'Guaranteed Shiny Gible after defeating Benga (Black 2)',
  },
  {
    pokemonId: 147,
    versions: ['white-2'],
    locationAreaSlug: 'white-forest-area',
    locationName: 'White Treehollow (Benga Gift)',
    method: 'gift',
    minLevel: 1,
    maxLevel: 1,
    stageId: 'post-game',
    note: 'Guaranteed Shiny Dratini after defeating Benga (White 2)',
  },
];

export function getUnovaB2w2SupplementalEncounters(
  pokemonId: number,
  versionId: 'black-2' | 'white-2',
): EncounterEntry[] {
  return UNOVA_B2W2_SUPPLEMENTAL_ENCOUNTERS.filter(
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
