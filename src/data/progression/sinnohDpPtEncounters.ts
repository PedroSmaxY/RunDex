import type { CampaignStageId, EncounterEntry } from '../../types';
import { STAGE_ORDER } from '../../utils/typeChart';

type SinnohVersionId = 'diamond' | 'pearl' | 'platinum';

interface SupplementalEncounterDef {
  pokemonId: number;
  versions?: SinnohVersionId[];
  locationAreaSlug: string;
  locationName: string;
  method: string;
  minLevel: number;
  maxLevel: number;
  stageId: CampaignStageId;
  note?: string;
}

const SINNOH_DPPT_SUPPLEMENTAL_ENCOUNTERS: SupplementalEncounterDef[] = [
  // Starters (Lake Verity — Prof. Rowan's Briefcase)
  {
    pokemonId: 387,
    locationAreaSlug: 'lake-verity-area',
    locationName: 'Lake Verity (Briefcase)',
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: "Starter Pokémon chosen from Prof. Rowan's briefcase",
  },
  {
    pokemonId: 390,
    locationAreaSlug: 'lake-verity-area',
    locationName: 'Lake Verity (Briefcase)',
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: "Starter Pokémon chosen from Prof. Rowan's briefcase",
  },
  {
    pokemonId: 393,
    locationAreaSlug: 'lake-verity-area',
    locationName: 'Lake Verity (Briefcase)',
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: "Starter Pokémon chosen from Prof. Rowan's briefcase",
  },

  // Oreburgh City — In-Game Trade (Kazza the Abra for Machop)
  {
    pokemonId: 63,
    locationAreaSlug: 'oreburgh-city-area',
    locationName: 'Oreburgh City (In-Game Trade)',
    method: 'trade',
    minLevel: 5,
    maxLevel: 10,
    stageId: 'before-gym-1',
    note: 'Trade a Machop (Route 207) for Abra with boosted EXP',
  },

  // Eterna City — In-Game Trade (Charap the Chatot for Buizel)
  {
    pokemonId: 441,
    locationAreaSlug: 'eterna-city-area',
    locationName: 'Eterna City (In-Game Trade)',
    method: 'trade',
    minLevel: 10,
    maxLevel: 15,
    stageId: 'before-gym-2',
    note: 'Trade a Buizel (Route 205) for Chatot in Eterna Condominiums',
  },

  // Fossils (Underground Mining -> Oreburgh Mining Museum, unlocked after Explorer Kit in Eterna City)
  {
    pokemonId: 408,
    versions: ['diamond', 'platinum'],
    locationAreaSlug: 'oreburgh-city-area',
    locationName: 'Oreburgh Mining Museum',
    method: 'fossil',
    minLevel: 20,
    maxLevel: 20,
    stageId: 'before-gym-2',
    note: 'Revive Skull Fossil mined in the Sinnoh Underground (in Platinum, requires an odd Trainer ID)',
  },
  {
    pokemonId: 410,
    versions: ['pearl', 'platinum'],
    locationAreaSlug: 'oreburgh-city-area',
    locationName: 'Oreburgh Mining Museum',
    method: 'fossil',
    minLevel: 20,
    maxLevel: 20,
    stageId: 'before-gym-2',
    note: 'Revive Armor Fossil mined in the Sinnoh Underground (in Platinum, requires an even Trainer ID)',
  },

  // Eterna City — Togepi Egg from Cynthia (Platinum only)
  {
    pokemonId: 175,
    versions: ['platinum'],
    locationAreaSlug: 'eterna-city-area',
    locationName: 'Eterna City (Cynthia Gift Egg)',
    method: 'gift-egg',
    minLevel: 1,
    maxLevel: 1,
    stageId: 'before-gym-3',
    note: 'Egg received from Cynthia after clearing Team Galactic Eterna Building (Platinum)',
  },

  // Old Chateau — Static Rotom (Night TV)
  {
    pokemonId: 479,
    versions: ['platinum'],
    locationAreaSlug: 'old-chateau-2f-leftmost-room',
    locationName: 'Old Chateau (2F TV — Night)',
    method: 'only-one',
    minLevel: 20,
    maxLevel: 20,
    stageId: 'before-gym-3',
    note: 'Static encounter at night (20:00–03:59) after learning HM01 Cut (Platinum)',
  },
  {
    pokemonId: 479,
    versions: ['diamond', 'pearl'],
    locationAreaSlug: 'old-chateau-2f-leftmost-room',
    locationName: 'Old Chateau (2F TV — Night)',
    method: 'only-one',
    minLevel: 15,
    maxLevel: 15,
    stageId: 'post-game',
    note: 'Static encounter at night (20:00–03:59) after obtaining the National Pokédex (DP)',
  },

  // Hearthome City — Happiny Egg (DP) & Bebe's Eevee (Pre-League in Platinum, Post-Game in DP)
  {
    pokemonId: 440,
    versions: ['diamond', 'pearl'],
    locationAreaSlug: 'hearthome-city-area',
    locationName: 'Hearthome City (Gift Egg)',
    method: 'gift-egg',
    minLevel: 1,
    maxLevel: 1,
    stageId: 'before-gym-3',
    note: 'Egg received from the Hiker at Hearthome East Gate (Diamond & Pearl)',
  },
  {
    pokemonId: 133,
    versions: ['platinum'],
    locationAreaSlug: 'hearthome-city-area',
    locationName: "Hearthome City (Bebe's House)",
    method: 'gift',
    minLevel: 20,
    maxLevel: 20,
    stageId: 'before-gym-3',
    note: 'Gift from Bebe on your first visit to Hearthome City (Platinum)',
  },
  {
    pokemonId: 133,
    versions: ['diamond', 'pearl'],
    locationAreaSlug: 'hearthome-city-area',
    locationName: "Hearthome City (Bebe's House)",
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'post-game',
    note: 'Gift from Bebe after obtaining the National Pokédex (Diamond & Pearl)',
  },

  // Route 209 — Hallowed Tower Spiritomb
  {
    pokemonId: 442,
    versions: ['diamond', 'pearl'],
    locationAreaSlug: 'sinnoh-route-209-area',
    locationName: 'Route 209 (Hallowed Tower)',
    method: 'only-one',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-3',
    note: 'Place Odd Keystone in Hallowed Tower and meet 32 players Underground',
  },
  {
    pokemonId: 442,
    versions: ['platinum'],
    locationAreaSlug: 'sinnoh-route-209-area',
    locationName: 'Route 209 (Hallowed Tower)',
    method: 'only-one',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-4',
    note: 'Place Odd Keystone in Hallowed Tower and meet 32 players Underground',
  },

  // Veilstone City — Porygon Gift (Platinum only)
  {
    pokemonId: 137,
    versions: ['platinum'],
    locationAreaSlug: 'veilstone-city-area',
    locationName: 'Veilstone City (Gift)',
    method: 'gift',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-4',
    note: 'Gift from the man in the house northeast of the Pokémon Center (Platinum)',
  },

  // Iron Island — Riolu Egg from Riley
  {
    pokemonId: 447,
    locationAreaSlug: 'iron-island-area',
    locationName: 'Iron Island (Riley Gift Egg)',
    method: 'gift-egg',
    minLevel: 1,
    maxLevel: 1,
    stageId: 'before-gym-6',
    note: 'Egg received from Riley after clearing Team Galactic on Iron Island',
  },

  // Snowpoint City — In-Game Trade (Mindy's Haunter holding Everstone)
  {
    pokemonId: 93,
    locationAreaSlug: 'snowpoint-city-area',
    locationName: 'Snowpoint City (In-Game Trade)',
    method: 'trade',
    minLevel: 32,
    maxLevel: 35,
    stageId: 'before-gym-7',
    note: 'Trade a Medicham to Mindy (holds an Everstone — does NOT evolve into Gengar)',
  },

  // Spear Pillar / Distortion World — Cover Legendaries (Pre-League)
  {
    pokemonId: 483,
    versions: ['diamond'],
    locationAreaSlug: 'spear-pillar-area',
    locationName: 'Spear Pillar',
    method: 'only-one',
    minLevel: 47,
    maxLevel: 47,
    stageId: 'before-gym-8',
    note: 'Static story Legendary encounter (Diamond exclusive in DP)',
  },
  {
    pokemonId: 484,
    versions: ['pearl'],
    locationAreaSlug: 'spear-pillar-area',
    locationName: 'Spear Pillar',
    method: 'only-one',
    minLevel: 47,
    maxLevel: 47,
    stageId: 'before-gym-8',
    note: 'Static story Legendary encounter (Pearl exclusive in DP)',
  },
  {
    pokemonId: 487,
    versions: ['platinum'],
    locationAreaSlug: 'distortion-world-area',
    locationName: 'Distortion World',
    method: 'only-one',
    minLevel: 47,
    maxLevel: 47,
    stageId: 'before-gym-8',
    note: 'Static story Legendary encounter in Origin Forme (Platinum)',
  },

  // Lake Guardians (Pre-League after Spear Pillar / Distortion World)
  {
    pokemonId: 480,
    locationAreaSlug: 'lake-acuity-area',
    locationName: 'Lake Acuity (Acuity Cavern)',
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-gym-8',
    note: 'Static Lake Guardian encounter after Spear Pillar / Distortion World',
  },
  {
    pokemonId: 481,
    locationAreaSlug: 'lake-verity-area',
    locationName: 'Lake Verity (Verity Cavern -> Roaming)',
    method: 'roaming',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-gym-8',
    note: 'Roams Sinnoh after interacting at Verity Cavern',
  },
  {
    pokemonId: 482,
    locationAreaSlug: 'lake-valor-area',
    locationName: 'Lake Valor (Valor Cavern)',
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-gym-8',
    note: 'Static Lake Guardian encounter after Spear Pillar / Distortion World',
  },

  // Post-Game Legendaries
  {
    pokemonId: 487,
    versions: ['diamond', 'pearl'],
    locationAreaSlug: 'turnback-cave-pillar-room',
    locationName: 'Turnback Cave',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter in Turnback Cave (Diamond & Pearl)',
  },
  {
    pokemonId: 483,
    versions: ['platinum'],
    locationAreaSlug: 'spear-pillar-area',
    locationName: 'Spear Pillar (Post-Game)',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter with Adamant Orb from Mt. Coronet (Platinum)',
  },
  {
    pokemonId: 484,
    versions: ['platinum'],
    locationAreaSlug: 'spear-pillar-area',
    locationName: 'Spear Pillar (Post-Game)',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter with Lustrous Orb from Mt. Coronet (Platinum)',
  },
  {
    pokemonId: 485,
    versions: ['diamond', 'pearl'],
    locationAreaSlug: 'stark-mountain-area',
    locationName: 'Stark Mountain',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter after Stark Mountain quest with Buck (DP)',
  },
  {
    pokemonId: 485,
    versions: ['platinum'],
    locationAreaSlug: 'stark-mountain-area',
    locationName: 'Stark Mountain',
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'post-game',
    note: 'Post-Game static encounter after Stark Mountain quest with Buck (Platinum)',
  },
  {
    pokemonId: 486,
    versions: ['diamond', 'pearl'],
    locationAreaSlug: 'snowpoint-temple-b5f',
    locationName: 'Snowpoint Temple',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter (requires Regirock, Regice, and Registeel in party)',
  },
  {
    pokemonId: 486,
    versions: ['platinum'],
    locationAreaSlug: 'snowpoint-temple-b5f',
    locationName: 'Snowpoint Temple',
    method: 'only-one',
    minLevel: 1,
    maxLevel: 1,
    stageId: 'post-game',
    note: 'Post-Game static encounter (requires Regirock, Regice, and Registeel in party)',
  },
  {
    pokemonId: 488,
    locationAreaSlug: 'fullmoon-island-area',
    locationName: 'Fullmoon Island (-> Roaming)',
    method: 'roaming',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'post-game',
    note: 'Post-Game roaming Legendary after visiting Fullmoon Island from Canalave City',
  },
];

export function getSinnohDpPtSupplementalEncounters(
  pokemonId: number,
  versionId: SinnohVersionId,
): EncounterEntry[] {
  return SINNOH_DPPT_SUPPLEMENTAL_ENCOUNTERS.filter(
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
