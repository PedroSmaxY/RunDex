import type { CampaignStageId, EncounterEntry } from '../../types';
import { STAGE_ORDER } from '../../utils/typeChart';
import {
  EMERALD_EXCLUSIVES_EXCLUDED,
  getHoennExclusivityOwner,
  HOENN_EMERALD_PROGRESSION,
  HOENN_RS_PROGRESSION,
  HOENN_RSE_STARTERS,
  RUBY_EXCLUSIVES_EXCLUDED,
  SAPPHIRE_EXCLUSIVES_EXCLUDED,
} from './hoennRse';
import { getHoennRseSupplementalEncounters } from './hoennRseEncounters';
import {
  CRYSTAL_EXCLUSIVES_EXCLUDED,
  getGscExclusivityOwner,
  GOLD_EXCLUSIVES_EXCLUDED,
  JOHTO_CRYSTAL_PROGRESSION,
  JOHTO_GOLD_PROGRESSION,
  JOHTO_GSC_STARTERS,
  JOHTO_SILVER_PROGRESSION,
  SILVER_EXCLUSIVES_EXCLUDED,
} from './johtoGsc';
import { getJohtoGscSupplementalEncounters } from './johtoGscEncounters';
import {
  getHGSSExclusivityOwner,
  HEARTGOLD_EXCLUSIVES_EXCLUDED,
  JOHTO_HG_PROGRESSION,
  JOHTO_HGSS_STARTERS,
  JOHTO_SS_PROGRESSION,
  SOULSILVER_EXCLUSIVES_EXCLUDED,
} from './johtoHgss';
import { getJohtoHgssSupplementalEncounters } from './johtoHgssEncounters';
import {
  FIRERED_EXCLUSIVES_EXCLUDED,
  FIRERED_STARTERS,
  getFRLGExclusivityOwner,
  KANTO_FRLG_PROGRESSION,
  LEAFGREEN_EXCLUSIVES_EXCLUDED,
} from './kantoFrlg';
import { getKantoFrlgSupplementalEncounters } from './kantoFrlgEncounters';
import {
  BLUE_EXCLUSIVES_EXCLUDED,
  getRbyExclusivityOwner,
  KANTO_RB_STARTERS,
  KANTO_RBY_PROGRESSION,
  KANTO_YELLOW_STARTERS,
  RED_EXCLUSIVES_EXCLUDED,
  YELLOW_EXCLUSIVES_EXCLUDED,
} from './kantoRby';
import { getKantoRbySupplementalEncounters } from './kantoRbyEncounters';
import {
  DIAMOND_EXCLUSIVES_EXCLUDED,
  getSinnohExclusivityOwner,
  PEARL_EXCLUSIVES_EXCLUDED,
  PLATINUM_EXCLUSIVES_EXCLUDED,
  SINNOH_DP_PROGRESSION,
  SINNOH_PLATINUM_PROGRESSION,
  SINNOH_STARTERS,
} from './sinnohDpPt';
import { getSinnohDpPtSupplementalEncounters } from './sinnohDpPtEncounters';
import {
  BLACK2_EXCLUSIVES_EXCLUDED,
  getB2W2ExclusivityOwner,
  UNOVA_B2W2_PROGRESSION,
  UNOVA_B2W2_STARTERS,
  WHITE2_EXCLUSIVES_EXCLUDED,
} from './unovaB2w2';
import { getUnovaB2w2SupplementalEncounters } from './unovaB2w2Encounters';
import {
  BLACK_EXCLUSIVES_EXCLUDED,
  getBWExclusivityOwner,
  UNOVA_BW_PROGRESSION,
  UNOVA_BW_STARTERS,
  WHITE_EXCLUSIVES_EXCLUDED,
} from './unovaBw';
import { getUnovaBwSupplementalEncounters } from './unovaBwEncounters';

interface VersionProgressionRule {
  rules: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }>;
  starters: Set<number>;
  starterFamily: Set<number>;
  excludedExclusives?: Set<number>;
  methodMinStage: Partial<Record<string, CampaignStageId>>;
}

const PROGRESSION_BY_VERSION: Record<string, VersionProgressionRule> = {
  red: {
    rules: KANTO_RBY_PROGRESSION,
    starters: KANTO_RB_STARTERS,
    starterFamily: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]),
    excludedExclusives: RED_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-3',
      pokeflute: 'before-gym-4',
      'good-rod': 'before-gym-5',
      'super-rod': 'before-gym-5',
      surf: 'before-gym-6',
    },
  },
  blue: {
    rules: KANTO_RBY_PROGRESSION,
    starters: KANTO_RB_STARTERS,
    starterFamily: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]),
    excludedExclusives: BLUE_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-3',
      pokeflute: 'before-gym-4',
      'good-rod': 'before-gym-5',
      'super-rod': 'before-gym-5',
      surf: 'before-gym-6',
    },
  },
  yellow: {
    rules: KANTO_RBY_PROGRESSION,
    starters: KANTO_YELLOW_STARTERS,
    starterFamily: new Set([25]),
    excludedExclusives: YELLOW_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-3',
      pokeflute: 'before-gym-4',
      'good-rod': 'before-gym-5',
      'super-rod': 'before-gym-5',
      surf: 'before-gym-6',
    },
  },
  firered: {
    rules: KANTO_FRLG_PROGRESSION,
    starters: FIRERED_STARTERS,
    starterFamily: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]),
    excludedExclusives: FIRERED_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-3',
      pokeflute: 'before-gym-4',
      'good-rod': 'before-gym-5',
      'super-rod': 'before-gym-5',
      surf: 'before-gym-6',
      'rock-smash': 'before-gym-8',
    },
  },
  leafgreen: {
    rules: KANTO_FRLG_PROGRESSION,
    starters: FIRERED_STARTERS,
    starterFamily: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]),
    excludedExclusives: LEAFGREEN_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-3',
      pokeflute: 'before-gym-4',
      'good-rod': 'before-gym-5',
      'super-rod': 'before-gym-5',
      surf: 'before-gym-6',
      'rock-smash': 'before-gym-8',
    },
  },
  ruby: {
    rules: HOENN_RS_PROGRESSION,
    starters: HOENN_RSE_STARTERS,
    starterFamily: new Set([252, 253, 254, 255, 256, 257, 258, 259, 260]),
    excludedExclusives: RUBY_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      'rock-smash': 'before-gym-4',
      surf: 'before-gym-6',
      'good-rod': 'before-gym-6',
      'devon-scope': 'before-gym-6',
      'feebas-tile-fishing': 'before-gym-6',
      'super-rod': 'before-gym-7',
      dive: 'before-gym-8',
      seaweed: 'before-gym-8',
      waterfall: 'before-league',
      'wailmer-pail': 'post-game',
    },
  },
  sapphire: {
    rules: HOENN_RS_PROGRESSION,
    starters: HOENN_RSE_STARTERS,
    starterFamily: new Set([252, 253, 254, 255, 256, 257, 258, 259, 260]),
    excludedExclusives: SAPPHIRE_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      'rock-smash': 'before-gym-4',
      surf: 'before-gym-6',
      'good-rod': 'before-gym-6',
      'devon-scope': 'before-gym-6',
      'feebas-tile-fishing': 'before-gym-6',
      'super-rod': 'before-gym-7',
      dive: 'before-gym-8',
      seaweed: 'before-gym-8',
      waterfall: 'before-league',
      'wailmer-pail': 'post-game',
    },
  },
  emerald: {
    rules: HOENN_EMERALD_PROGRESSION,
    starters: HOENN_RSE_STARTERS,
    starterFamily: new Set([252, 253, 254, 255, 256, 257, 258, 259, 260]),
    excludedExclusives: EMERALD_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      'rock-smash': 'before-gym-4',
      surf: 'before-gym-6',
      'good-rod': 'before-gym-6',
      'devon-scope': 'before-gym-6',
      'feebas-tile-fishing': 'before-gym-6',
      'super-rod': 'before-gym-7',
      dive: 'before-gym-8',
      seaweed: 'before-gym-8',
      waterfall: 'before-league',
      'wailmer-pail': 'post-game',
    },
  },
  diamond: {
    rules: SINNOH_DP_PROGRESSION,
    starters: SINNOH_STARTERS,
    starterFamily: new Set([387, 388, 389, 390, 391, 392, 393, 394, 395]),
    excludedExclusives: DIAMOND_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-1',
      'rock-smash': 'before-gym-2',
      'honey-tree': 'before-gym-2',
      'good-rod': 'before-gym-3',
      surf: 'before-gym-6',
      'feebas-tile-fishing': 'before-gym-7',
      'super-rod': 'post-game',
    },
  },
  pearl: {
    rules: SINNOH_DP_PROGRESSION,
    starters: SINNOH_STARTERS,
    starterFamily: new Set([387, 388, 389, 390, 391, 392, 393, 394, 395]),
    excludedExclusives: PEARL_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-1',
      'rock-smash': 'before-gym-2',
      'honey-tree': 'before-gym-2',
      'good-rod': 'before-gym-3',
      surf: 'before-gym-6',
      'feebas-tile-fishing': 'before-gym-7',
      'super-rod': 'post-game',
    },
  },
  platinum: {
    rules: SINNOH_PLATINUM_PROGRESSION,
    starters: SINNOH_STARTERS,
    starterFamily: new Set([387, 388, 389, 390, 391, 392, 393, 394, 395]),
    excludedExclusives: PLATINUM_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-1',
      'rock-smash': 'before-gym-2',
      'honey-tree': 'before-gym-2',
      'good-rod': 'before-gym-4',
      surf: 'before-gym-6',
      'feebas-tile-fishing': 'before-gym-7',
      'super-rod': 'post-game',
    },
  },
  gold: {
    rules: JOHTO_GOLD_PROGRESSION,
    starters: JOHTO_GSC_STARTERS,
    starterFamily: new Set([152, 153, 154, 155, 156, 157, 158, 159, 160]),
    excludedExclusives: GOLD_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      headbutt: 'before-gym-3',
      'headbutt-normal': 'before-gym-3',
      'headbutt-low': 'before-gym-3',
      'headbutt-high': 'before-gym-3',
      'rock-smash': 'before-gym-4',
      'squirt-bottle': 'before-gym-4',
      'good-rod': 'before-gym-5',
      surf: 'before-gym-5',
      whirlpool: 'before-gym-8',
      'super-rod': 'post-game',
    },
  },
  silver: {
    rules: JOHTO_SILVER_PROGRESSION,
    starters: JOHTO_GSC_STARTERS,
    starterFamily: new Set([152, 153, 154, 155, 156, 157, 158, 159, 160]),
    excludedExclusives: SILVER_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      headbutt: 'before-gym-3',
      'headbutt-normal': 'before-gym-3',
      'headbutt-low': 'before-gym-3',
      'headbutt-high': 'before-gym-3',
      'rock-smash': 'before-gym-4',
      'squirt-bottle': 'before-gym-4',
      'good-rod': 'before-gym-5',
      surf: 'before-gym-5',
      whirlpool: 'before-gym-8',
      'super-rod': 'post-game',
    },
  },
  crystal: {
    rules: JOHTO_CRYSTAL_PROGRESSION,
    starters: JOHTO_GSC_STARTERS,
    starterFamily: new Set([152, 153, 154, 155, 156, 157, 158, 159, 160]),
    excludedExclusives: CRYSTAL_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      headbutt: 'before-gym-3',
      'headbutt-normal': 'before-gym-3',
      'headbutt-low': 'before-gym-3',
      'headbutt-high': 'before-gym-3',
      'rock-smash': 'before-gym-4',
      'squirt-bottle': 'before-gym-4',
      'good-rod': 'before-gym-5',
      surf: 'before-gym-5',
      whirlpool: 'before-gym-8',
      'super-rod': 'post-game',
    },
  },
  heartgold: {
    rules: JOHTO_HG_PROGRESSION,
    starters: JOHTO_HGSS_STARTERS,
    starterFamily: new Set([152, 153, 154, 155, 156, 157, 158, 159, 160]),
    excludedExclusives: HEARTGOLD_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      headbutt: 'before-gym-3',
      'headbutt-normal': 'before-gym-3',
      'headbutt-low': 'before-gym-3',
      'headbutt-high': 'before-gym-3',
      'rock-smash': 'before-gym-4',
      'squirt-bottle': 'before-gym-4',
      'good-rod': 'before-gym-5',
      surf: 'before-gym-5',
      whirlpool: 'before-gym-8',
      'super-rod': 'post-game',
    },
  },
  soulsilver: {
    rules: JOHTO_SS_PROGRESSION,
    starters: JOHTO_HGSS_STARTERS,
    starterFamily: new Set([152, 153, 154, 155, 156, 157, 158, 159, 160]),
    excludedExclusives: SOULSILVER_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-2',
      headbutt: 'before-gym-3',
      'headbutt-normal': 'before-gym-3',
      'headbutt-low': 'before-gym-3',
      'headbutt-high': 'before-gym-3',
      'rock-smash': 'before-gym-4',
      'squirt-bottle': 'before-gym-4',
      'good-rod': 'before-gym-5',
      surf: 'before-gym-5',
      whirlpool: 'before-gym-8',
      'super-rod': 'post-game',
    },
  },
  black: {
    rules: UNOVA_BW_PROGRESSION,
    starters: UNOVA_BW_STARTERS,
    starterFamily: new Set([495, 496, 497, 498, 499, 500, 501, 502, 503]),
    excludedExclusives: BLACK_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      surf: 'before-gym-7',
      'surf-spots': 'before-gym-7',
      'super-rod': 'post-game',
      'super-rod-spots': 'post-game',
    },
  },
  white: {
    rules: UNOVA_BW_PROGRESSION,
    starters: UNOVA_BW_STARTERS,
    starterFamily: new Set([495, 496, 497, 498, 499, 500, 501, 502, 503]),
    excludedExclusives: WHITE_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      surf: 'before-gym-7',
      'surf-spots': 'before-gym-7',
      'super-rod': 'post-game',
      'super-rod-spots': 'post-game',
    },
  },
  'black-2': {
    rules: UNOVA_B2W2_PROGRESSION,
    starters: UNOVA_B2W2_STARTERS,
    starterFamily: new Set([495, 496, 497, 498, 499, 500, 501, 502, 503]),
    excludedExclusives: BLACK2_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'hidden-grotto': 'before-gym-5',
      surf: 'before-gym-6',
      'surf-spots': 'before-gym-6',
      'super-rod': 'post-game',
      'super-rod-spots': 'post-game',
    },
  },
  'white-2': {
    rules: UNOVA_B2W2_PROGRESSION,
    starters: UNOVA_B2W2_STARTERS,
    starterFamily: new Set([495, 496, 497, 498, 499, 500, 501, 502, 503]),
    excludedExclusives: WHITE2_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'hidden-grotto': 'before-gym-5',
      surf: 'before-gym-6',
      'surf-spots': 'before-gym-6',
      'super-rod': 'post-game',
      'super-rod-spots': 'post-game',
    },
  },
};

const POST_GAME_ALWAYS_CONDITION_PATTERN =
  /^(radar-on|slot2-|radio-hoenn|radio-sinnoh|defeated-ghetsis|story-progress-hall-of-fame|story-progress-national-dex|story-progress-beat-red|story-progress-beat-elite-four-round-two)/;
const GEN2_VERSIONS = new Set(['gold', 'silver', 'crystal']);

export function resolveLocationStage(
  versionId: string,
  locationAreaSlug: string,
  method?: string,
  conditions?: string[],
): { stageId: CampaignStageId; stageOrder: number; isPostGame: boolean; note?: string } {
  const versionRules = PROGRESSION_BY_VERSION[versionId];
  if (!versionRules) {
    return { stageId: 'unmapped', stageOrder: STAGE_ORDER.unmapped, isPostGame: false };
  }

  // Starter gift encounters in starting towns happen at the very beginning
  if (
    method === 'gift' &&
    /pallet-town|littleroot-town|twinleaf|lake-verity|aspertia-city|new-bark-town|nuvema-town/i.test(locationAreaSlug)
  ) {
    return { stageId: 'starter', stageOrder: STAGE_ORDER.starter, isPostGame: false };
  }

  let areaStage: CampaignStageId = 'unmapped';
  let note: string | undefined;

  for (const rule of versionRules.rules) {
    if (rule.pattern.test(locationAreaSlug)) {
      areaStage = rule.stage;
      note = rule.note;
      break;
    }
  }

  // Enforce method unlock gates (e.g. Surf / Old Rod / Good Rod / Super Rod / Rock Smash / Headbutt)
  const methodGate = method ? versionRules.methodMinStage[method] : undefined;
  let finalStage = areaStage;
  if (methodGate) {
    if (areaStage === 'unmapped' || STAGE_ORDER[methodGate] > STAGE_ORDER[areaStage]) {
      finalStage = methodGate;
    }
  }

  // Enforce post-game condition gates (Poké Radar, Dual-Slot GBA, Hoenn/Sinnoh Radio, Gen 4+ Swarms)
  if (conditions && conditions.length > 0) {
    const isPostGameCondition = conditions.some(
      (c) =>
        POST_GAME_ALWAYS_CONDITION_PATTERN.test(c) ||
        (c === 'swarm-yes' && !GEN2_VERSIONS.has(versionId)),
    );
    if (isPostGameCondition) {
      finalStage = 'post-game';
    }
  }

  if (finalStage === 'unmapped' && (method === 'gift' || method === 'gift-egg')) {
    return { stageId: 'unmapped', stageOrder: 50, isPostGame: false };
  }

  return {
    stageId: finalStage,
    stageOrder: STAGE_ORDER[finalStage],
    isPostGame: finalStage === 'post-game',
    note,
  };
}

export function isStarterInVersion(versionId: string, pokemonId: number): boolean {
  return PROGRESSION_BY_VERSION[versionId]?.starters.has(pokemonId) ?? false;
}

export function getStarterFamilyIds(versionId: string): Set<number> {
  return PROGRESSION_BY_VERSION[versionId]?.starterFamily ?? new Set();
}

export function isVersionExclusiveExcluded(versionId: string, pokemonId: number): boolean {
  return PROGRESSION_BY_VERSION[versionId]?.excludedExclusives?.has(pokemonId) ?? false;
}

// Event-only mythical Pokémon that are not obtainable through normal campaign gameplay
export const EVENT_ONLY_MYTHICAL_IDS = new Set([
  151, 251, 385, 386, 489, 490, 491, 492, 493, 494, 647, 648, 649, 719, 720, 721, 801, 802, 807,
  893, 1025,
]);

// Pokémon whose final evolution is locked behind Link/Online Trade
// (includes pre-evolutions for linear trade lines like Abra, Machop, Geodude, Gastly,
// while excluding branched lines that have non-trade finals like Poliwrath/Slowbro)
export const TRADE_EVOLUTION_IDS = new Set([
  63, 64, 65, // Abra -> Kadabra -> Alakazam
  66, 67, 68, // Machop -> Machoke -> Machamp
  74, 75, 76, // Geodude -> Graveler -> Golem
  92, 93, 94, // Gastly -> Haunter -> Gengar
  186, 199, 208, 212, 230, 233, 367, 368, 464, 466, 467, 474, 477,
  524, 525, 526, // Roggenrola -> Boldore -> Gigalith
  532, 533, 534, // Timburr -> Gurdurr -> Conkeldurr
  588, 589, 616, 617, 682, 683, 684, 685, 708, 709, 710, 711,
]);

const SUPPLEMENTAL_ENCOUNTERS_BY_VERSION: Record<
  string,
  (pokemonId: number) => EncounterEntry[]
> = {
  red: (id) => getKantoRbySupplementalEncounters(id, 'red'),
  blue: (id) => getKantoRbySupplementalEncounters(id, 'blue'),
  yellow: (id) => getKantoRbySupplementalEncounters(id, 'yellow'),
  firered: (id) => getKantoFrlgSupplementalEncounters(id, 'firered'),
  leafgreen: (id) => getKantoFrlgSupplementalEncounters(id, 'leafgreen'),
  ruby: (id) => getHoennRseSupplementalEncounters(id, 'ruby'),
  sapphire: (id) => getHoennRseSupplementalEncounters(id, 'sapphire'),
  emerald: (id) => getHoennRseSupplementalEncounters(id, 'emerald'),
  diamond: (id) => getSinnohDpPtSupplementalEncounters(id, 'diamond'),
  pearl: (id) => getSinnohDpPtSupplementalEncounters(id, 'pearl'),
  platinum: (id) => getSinnohDpPtSupplementalEncounters(id, 'platinum'),
  gold: (id) => getJohtoGscSupplementalEncounters(id, 'gold'),
  silver: (id) => getJohtoGscSupplementalEncounters(id, 'silver'),
  crystal: (id) => getJohtoGscSupplementalEncounters(id, 'crystal'),
  heartgold: (id) => getJohtoHgssSupplementalEncounters(id, 'heartgold'),
  soulsilver: (id) => getJohtoHgssSupplementalEncounters(id, 'soulsilver'),
  black: (id) => getUnovaBwSupplementalEncounters(id, 'black'),
  white: (id) => getUnovaBwSupplementalEncounters(id, 'white'),
  'black-2': (id) => getUnovaB2w2SupplementalEncounters(id, 'black-2'),
  'white-2': (id) => getUnovaB2w2SupplementalEncounters(id, 'white-2'),
};

export function getSupplementalEncounters(
  pokemonId: number,
  versionId: string,
): EncounterEntry[] {
  return SUPPLEMENTAL_ENCOUNTERS_BY_VERSION[versionId]?.(pokemonId) ?? [];
}

const EXCLUSIVITY_OWNER_BY_VERSION: Record<string, (pokemonId: number) => string | null> = {
  red: (id) => getRbyExclusivityOwner('red', id),
  blue: (id) => getRbyExclusivityOwner('blue', id),
  yellow: (id) => getRbyExclusivityOwner('yellow', id),
  firered: (id) => (getFRLGExclusivityOwner(id) === 'LeafGreen' ? 'LeafGreen' : null),
  leafgreen: (id) => (getFRLGExclusivityOwner(id) === 'FireRed' ? 'FireRed' : null),
  ruby: (id) => getHoennExclusivityOwner('ruby', id),
  sapphire: (id) => getHoennExclusivityOwner('sapphire', id),
  emerald: (id) => getHoennExclusivityOwner('emerald', id),
  diamond: (id) => getSinnohExclusivityOwner('diamond', id),
  pearl: (id) => getSinnohExclusivityOwner('pearl', id),
  platinum: (id) => getSinnohExclusivityOwner('platinum', id),
  gold: (id) => getGscExclusivityOwner('gold', id),
  silver: (id) => getGscExclusivityOwner('silver', id),
  crystal: (id) => getGscExclusivityOwner('crystal', id),
  heartgold: (id) => (getHGSSExclusivityOwner(id) === 'SoulSilver' ? 'SoulSilver' : null),
  soulsilver: (id) => (getHGSSExclusivityOwner(id) === 'HeartGold' ? 'HeartGold' : null),
  black: (id) => (getBWExclusivityOwner(id) === 'White' ? 'White' : null),
  white: (id) => (getBWExclusivityOwner(id) === 'Black' ? 'Black' : null),
  'black-2': (id) => (getB2W2ExclusivityOwner(id) === 'White 2' ? 'White 2' : null),
  'white-2': (id) => (getB2W2ExclusivityOwner(id) === 'Black 2' ? 'Black 2' : null),
};

export function getVersionExclusivityOwner(
  versionId: string,
  pokemonId: number,
): string | null {
  return EXCLUSIVITY_OWNER_BY_VERSION[versionId]?.(pokemonId) ?? null;
}

export function isCuratedVersion(versionId: string): boolean {
  return Boolean(PROGRESSION_BY_VERSION[versionId]);
}

export function getStarterIdsForVersion(versionId: string): number[] {
  const starters = PROGRESSION_BY_VERSION[versionId]?.starters;
  return starters ? Array.from(starters) : [];
}
