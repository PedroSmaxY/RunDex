import type { CampaignStageId, EncounterEntry } from '../../types';
import { STAGE_ORDER } from '../../utils/typeChart';

interface SupplementalEncounterDef {
  pokemonId: number;
  versions?: Array<'black' | 'white'>;
  locationAreaSlug: string;
  locationName: string;
  method: string;
  minLevel: number;
  maxLevel: number;
  stageId: CampaignStageId;
  note?: string;
}

const UNOVA_BW_SUPPLEMENTAL_ENCOUNTERS: SupplementalEncounterDef[] = [
  // Starters (Nuvema Town — Prof. Juniper's Gift Box)
  {
    pokemonId: 495,
    locationAreaSlug: 'nuvema-town-area',
    locationName: "Nuvema Town (Prof. Juniper's Gift)",
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: 'Starter Pokémon received in Nuvema Town',
  },
  {
    pokemonId: 498,
    locationAreaSlug: 'nuvema-town-area',
    locationName: "Nuvema Town (Prof. Juniper's Gift)",
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: 'Starter Pokémon received in Nuvema Town',
  },
  {
    pokemonId: 501,
    locationAreaSlug: 'nuvema-town-area',
    locationName: "Nuvema Town (Prof. Juniper's Gift)",
    method: 'gift',
    minLevel: 5,
    maxLevel: 5,
    stageId: 'starter',
    note: 'Starter Pokémon received in Nuvema Town',
  },

  // Dreamyard — Elemental Monkey Gift (counters the Striaton leader who counters your starter)
  {
    pokemonId: 511,
    locationAreaSlug: 'dreamyard-area',
    locationName: 'Dreamyard (Gift)',
    method: 'gift',
    minLevel: 10,
    maxLevel: 10,
    stageId: 'before-gym-1',
    note: 'Gifted by a girl in the Dreamyard if you chose Tepig',
  },
  {
    pokemonId: 513,
    locationAreaSlug: 'dreamyard-area',
    locationName: 'Dreamyard (Gift)',
    method: 'gift',
    minLevel: 10,
    maxLevel: 10,
    stageId: 'before-gym-1',
    note: 'Gifted by a girl in the Dreamyard if you chose Oshawott',
  },
  {
    pokemonId: 515,
    locationAreaSlug: 'dreamyard-area',
    locationName: 'Dreamyard (Gift)',
    method: 'gift',
    minLevel: 10,
    maxLevel: 10,
    stageId: 'before-gym-1',
    note: 'Gifted by a girl in the Dreamyard if you chose Snivy',
  },

  // Nacrene City — Version-Counterpart In-Game Trade (requires Pinwheel Forest Inside -> before-gym-3)
  {
    pokemonId: 548,
    versions: ['black'],
    locationAreaSlug: 'nacrene-city-dyes-house',
    locationName: 'Nacrene City (In-Game Trade)',
    method: 'trade',
    minLevel: 15,
    maxLevel: 15,
    stageId: 'before-gym-3',
    note: 'Trade a Cottonee (Pinwheel Forest Inside) to Lass Dye in Nacrene City (Black)',
  },
  {
    pokemonId: 546,
    versions: ['white'],
    locationAreaSlug: 'nacrene-city-dyes-house',
    locationName: 'Nacrene City (In-Game Trade)',
    method: 'trade',
    minLevel: 15,
    maxLevel: 15,
    stageId: 'before-gym-3',
    note: 'Trade a Petilil (Pinwheel Forest Inside) to Lass Dye in Nacrene City (White)',
  },

  // Relic Castle Fossils -> Revived at Nacrene Museum (Before Gym 4)
  {
    pokemonId: 564,
    locationAreaSlug: 'nacrene-city-nacrene-museum',
    locationName: 'Nacrene Museum (Cover Fossil)',
    method: 'fossil',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-4',
    note: 'Choose Cover Fossil inside Relic Castle and revive at Nacrene Museum',
  },
  {
    pokemonId: 566,
    locationAreaSlug: 'nacrene-city-nacrene-museum',
    locationName: 'Nacrene Museum (Plume Fossil)',
    method: 'fossil',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-4',
    note: 'Choose Plume Fossil inside Relic Castle and revive at Nacrene Museum',
  },

  // Driftveil City — Basculin In-Game Trade
  {
    pokemonId: 550,
    locationAreaSlug: 'driftveil-city-area',
    locationName: 'Driftveil City (In-Game Trade)',
    method: 'trade',
    minLevel: 25,
    maxLevel: 25,
    stageId: 'before-gym-5',
    note: 'Trade a Minccino near the Pokémon Center',
  },

  // Route 7 — Emolga In-Game Trade
  {
    pokemonId: 587,
    locationAreaSlug: 'unova-route-7-area',
    locationName: 'Route 7 (In-Game Trade)',
    method: 'trade',
    minLevel: 30,
    maxLevel: 30,
    stageId: 'before-gym-6',
    note: 'Trade a Boldore in the house on Route 7',
  },

  // Route 18 — Larvesta Egg (requires HM03 Surf after Skyla)
  {
    pokemonId: 636,
    locationAreaSlug: 'unova-route-18-area',
    locationName: 'Route 18 (Treasure Hunter Egg)',
    method: 'gift-egg',
    minLevel: 1,
    maxLevel: 1,
    stageId: 'before-gym-7',
    note: 'Larvesta Egg gifted in the Route 18 house (requires Surf from Route 1)',
  },

  // Swords of Justice Static Encounters (Pre-League)
  {
    pokemonId: 638,
    locationAreaSlug: 'guidance-chamber-area',
    locationName: 'Mistralton Cave (Guidance Chamber)',
    method: 'only-one',
    minLevel: 42,
    maxLevel: 42,
    stageId: 'before-gym-7',
    note: 'Static Legendary encounter (requires Surf, Strength & Flash)',
  },
  {
    pokemonId: 640,
    locationAreaSlug: 'pinwheel-forest-rumination-field',
    locationName: 'Pinwheel Forest (Rumination Field)',
    method: 'only-one',
    minLevel: 42,
    maxLevel: 42,
    stageId: 'before-gym-7',
    note: 'Static Legendary encounter unlocked after meeting Cobalion',
  },
  {
    pokemonId: 639,
    locationAreaSlug: 'trial-chamber-area',
    locationName: 'Victory Road (Trial Chamber)',
    method: 'only-one',
    minLevel: 42,
    maxLevel: 42,
    stageId: 'before-league',
    note: 'Static Legendary encounter unlocked after meeting Cobalion',
  },

  // Roaming Forces of Nature (Unlocked on Route 7 after Gym 8)
  {
    pokemonId: 641,
    versions: ['black'],
    locationAreaSlug: 'unova-route-7-area',
    locationName: 'Unova Roaming (Triggered on Route 7)',
    method: 'roaming',
    minLevel: 40,
    maxLevel: 40,
    stageId: 'before-league',
    note: 'Roams Unova after visiting the Route 7 house post-8th Badge (Black exclusive)',
  },
  {
    pokemonId: 642,
    versions: ['white'],
    locationAreaSlug: 'unova-route-7-area',
    locationName: 'Unova Roaming (Triggered on Route 7)',
    method: 'roaming',
    minLevel: 40,
    maxLevel: 40,
    stageId: 'before-league',
    note: 'Roams Unova after visiting the Route 7 house post-8th Badge (White exclusive)',
  },

  // Box Legendaries (Mandatory story capture at N's Castle before final battles)
  {
    pokemonId: 643,
    versions: ['black'],
    locationAreaSlug: 'ns-castle-throne-room',
    locationName: "N's Castle (Throne Room)",
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-league',
    note: "Story capture at N's Castle before facing N & Ghetsis (Black exclusive)",
  },
  {
    pokemonId: 644,
    versions: ['white'],
    locationAreaSlug: 'ns-castle-throne-room',
    locationName: "N's Castle (Throne Room)",
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'before-league',
    note: "Story capture at N's Castle before facing N & Ghetsis (White exclusive)",
  },

  // Post-Game Static Encounters
  {
    pokemonId: 518,
    locationAreaSlug: 'dreamyard-b1f',
    locationName: 'Dreamyard (B1F — Fridays)',
    method: 'only-one',
    minLevel: 50,
    maxLevel: 50,
    stageId: 'post-game',
    note: 'Weekly Friday static encounter with Hidden Ability Telepathy (Post-Game)',
  },
  {
    pokemonId: 555,
    locationAreaSlug: 'desert-resort-area',
    locationName: 'Desert Resort (Zen Statues)',
    method: 'only-one',
    minLevel: 35,
    maxLevel: 35,
    stageId: 'post-game',
    note: 'Awaken with RageCandyBar from Prof. Juniper (Zen Mode, Post-Game)',
  },
  {
    pokemonId: 637,
    locationAreaSlug: 'relic-castle-d',
    locationName: 'Relic Castle (Deepest Chamber)',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Post-Game static encounter at the bottom of Relic Castle',
  },
  {
    pokemonId: 646,
    locationAreaSlug: 'giant-chasm-forest-cave',
    locationName: 'Giant Chasm (Inner Cave)',
    method: 'only-one',
    minLevel: 75,
    maxLevel: 75,
    stageId: 'post-game',
    note: 'Post-Game static Legendary encounter in Giant Chasm',
  },
  {
    pokemonId: 645,
    locationAreaSlug: 'abundant-shrine-area',
    locationName: 'Abundant Shrine',
    method: 'only-one',
    minLevel: 70,
    maxLevel: 70,
    stageId: 'post-game',
    note: 'Requires both Tornadus and Thundurus in your party (Post-Game)',
  },
];

export function getUnovaBwSupplementalEncounters(
  pokemonId: number,
  versionId: 'black' | 'white',
): EncounterEntry[] {
  return UNOVA_BW_SUPPLEMENTAL_ENCOUNTERS.filter(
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
