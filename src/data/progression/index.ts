import type { CampaignStageId } from '../../types';
import { STAGE_ORDER } from '../../utils/typeChart';
import { EMERALD_PROGRESSION, EMERALD_STARTERS } from './emerald';
import {
  FIRERED_EXCLUSIVES_EXCLUDED,
  FIRERED_STARTERS,
  getFRLGExclusivityOwner,
  KANTO_FRLG_PROGRESSION,
  LEAFGREEN_EXCLUSIVES_EXCLUDED,
} from './kantoFrlg';
import { PLATINUM_PROGRESSION, PLATINUM_STARTERS } from './platinum';

interface VersionProgressionRule {
  rules: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }>;
  starters: Set<number>;
  starterFamily: Set<number>;
  excludedExclusives?: Set<number>;
  methodMinStage: Partial<Record<string, CampaignStageId>>;
}

const PROGRESSION_BY_VERSION: Record<string, VersionProgressionRule> = {
  firered: {
    rules: KANTO_FRLG_PROGRESSION,
    starters: FIRERED_STARTERS,
    starterFamily: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]),
    excludedExclusives: FIRERED_EXCLUSIVES_EXCLUDED,
    methodMinStage: {
      'old-rod': 'before-gym-3',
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
      'good-rod': 'before-gym-5',
      'super-rod': 'before-gym-5',
      surf: 'before-gym-6',
      'rock-smash': 'before-gym-8',
    },
  },
  emerald: {
    rules: EMERALD_PROGRESSION,
    starters: EMERALD_STARTERS,
    starterFamily: new Set([252, 253, 254, 255, 256, 257, 258, 259, 260]),
    methodMinStage: {
      'old-rod': 'before-gym-2',
      'rock-smash': 'before-gym-3',
      surf: 'before-gym-6',
      'good-rod': 'before-gym-6',
      'super-rod': 'before-gym-7',
    },
  },
  platinum: {
    rules: PLATINUM_PROGRESSION,
    starters: PLATINUM_STARTERS,
    starterFamily: new Set([387, 388, 389, 390, 391, 392, 393, 394, 395]),
    methodMinStage: {
      'old-rod': 'before-gym-2',
      'rock-smash': 'before-gym-2',
      'good-rod': 'before-gym-4',
      surf: 'before-gym-6',
      'super-rod': 'post-game',
    },
  },
};

export function resolveLocationStage(
  versionId: string,
  locationAreaSlug: string,
  method?: string,
): { stageId: CampaignStageId; stageOrder: number; isPostGame: boolean; note?: string } {
  const versionRules = PROGRESSION_BY_VERSION[versionId];
  if (!versionRules) {
    return { stageId: 'unmapped', stageOrder: STAGE_ORDER.unmapped, isPostGame: false };
  }

  // Starter gift encounters in starting towns happen at the very beginning
  if (
    method === 'gift' &&
    /pallet-town|littleroot-town|twinleaf|lake-verity/i.test(locationAreaSlug)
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

  // Enforce method unlock gates (e.g. Surf / Old Rod / Good Rod / Super Rod)
  const methodGate = method ? versionRules.methodMinStage[method] : undefined;
  let finalStage = areaStage;
  if (methodGate) {
    if (areaStage === 'unmapped' || STAGE_ORDER[methodGate] > STAGE_ORDER[areaStage]) {
      finalStage = methodGate;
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

export function getVersionExclusivityOwner(
  versionId: string,
  pokemonId: number,
): 'FireRed' | 'LeafGreen' | null {
  if (versionId !== 'firered' && versionId !== 'leafgreen') return null;
  const owner = getFRLGExclusivityOwner(pokemonId);
  if (!owner) return null;
  if (versionId === 'firered' && owner === 'LeafGreen') return 'LeafGreen';
  if (versionId === 'leafgreen' && owner === 'FireRed') return 'FireRed';
  return null;
}

export function isCuratedVersion(versionId: string): boolean {
  return Boolean(PROGRESSION_BY_VERSION[versionId]);
}
