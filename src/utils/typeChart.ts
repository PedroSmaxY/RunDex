import type {
  CampaignStageId,
  DefensiveCoverageRow,
  OffensiveCoverageRow,
  PokemonTypeName,
  TeamSlot,
} from '../types';

export const ALL_TYPES: PokemonTypeName[] = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
];

export function getActiveTypesForGeneration(generation: number): PokemonTypeName[] {
  if (generation === 1) {
    return ALL_TYPES.filter((t) => t !== 'dark' && t !== 'steel' && t !== 'fairy');
  }
  if (generation < 6) {
    return ALL_TYPES.filter((t) => t !== 'fairy');
  }
  return ALL_TYPES;
}

const GEN1_TO_3_SPECIAL_TYPES = new Set<PokemonTypeName>([
  'fire',
  'water',
  'grass',
  'electric',
  'ice',
  'psychic',
  'dragon',
  'dark',
]);

export function getEffectiveDamageClass(
  moveType: PokemonTypeName,
  damageClass: 'physical' | 'special' | 'status',
  generation: number,
): 'physical' | 'special' | 'status' {
  if (damageClass === 'status' || generation >= 4) return damageClass;
  return GEN1_TO_3_SPECIAL_TYPES.has(moveType) ? 'special' : 'physical';
}

export const TYPE_COLORS: Record<PokemonTypeName, { bg: string; text: string; ring: string }> = {
  normal: { bg: '#9099A1', text: '#ffffff', ring: '#9099A1' },
  fire: { bg: '#FF9C54', text: '#1a1106', ring: '#FF9C54' },
  water: { bg: '#4D90D5', text: '#ffffff', ring: '#4D90D5' },
  electric: { bg: '#F3D23B', text: '#1d1904', ring: '#F3D23B' },
  grass: { bg: '#63BB5B', text: '#0a1c08', ring: '#63BB5B' },
  ice: { bg: '#74CEC0', text: '#071d1a', ring: '#74CEC0' },
  fighting: { bg: '#CE4069', text: '#ffffff', ring: '#CE4069' },
  poison: { bg: '#AB6AC8', text: '#ffffff', ring: '#AB6AC8' },
  ground: { bg: '#D97746', text: '#ffffff', ring: '#D97746' },
  flying: { bg: '#8FA8DD', text: '#0d1526', ring: '#8FA8DD' },
  psychic: { bg: '#F97176', text: '#ffffff', ring: '#F97176' },
  bug: { bg: '#90C12C', text: '#121b04', ring: '#90C12C' },
  rock: { bg: '#C7B78B', text: '#1d190e', ring: '#C7B78B' },
  ghost: { bg: '#5269AC', text: '#ffffff', ring: '#5269AC' },
  dragon: { bg: '#0A6DC4', text: '#ffffff', ring: '#0A6DC4' },
  dark: { bg: '#5A5366', text: '#ffffff', ring: '#5A5366' },
  steel: { bg: '#5A8EA1', text: '#ffffff', ring: '#5A8EA1' },
  fairy: { bg: '#EC8FE6', text: '#240b22', ring: '#EC8FE6' },
};

// Attacking type -> Defending type -> Multiplier (only non-1 entries stored)
const CHART: Record<PokemonTypeName, Partial<Record<PokemonTypeName, number>>> = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass: {
    fire: 0.5,
    water: 2,
    grass: 0.5,
    poison: 0.5,
    ground: 2,
    flying: 0.5,
    bug: 0.5,
    rock: 2,
    dragon: 0.5,
    steel: 0.5,
  },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: {
    normal: 2,
    ice: 2,
    poison: 0.5,
    flying: 0.5,
    psychic: 0.5,
    bug: 0.5,
    rock: 2,
    ghost: 0,
    dark: 2,
    steel: 2,
    fairy: 0.5,
  },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: {
    fire: 0.5,
    grass: 2,
    fighting: 0.5,
    poison: 0.5,
    flying: 0.5,
    psychic: 2,
    ghost: 0.5,
    dark: 2,
    steel: 0.5,
    fairy: 0.5,
  },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

export function getTypeMultiplier(
  attacking: PokemonTypeName,
  defendingTypes: PokemonTypeName[],
  generation = 9,
): number {
  return defendingTypes.reduce((acc, defType) => {
    let mod = CHART[attacking][defType];
    // Historical Gen 2–5: Steel resisted Ghost and Dark
    if (generation >= 2 && generation <= 5 && defType === 'steel' && (attacking === 'ghost' || attacking === 'dark')) {
      mod = 0.5;
    }
    // Historical Gen 1 quirks
    if (generation === 1) {
      if (attacking === 'ghost' && defType === 'psychic') mod = 0;
      else if (attacking === 'ice' && defType === 'fire') mod = 1;
      else if (attacking === 'bug' && defType === 'poison') mod = 2;
      else if (attacking === 'poison' && defType === 'bug') mod = 2;
    }
    return acc * (mod === undefined ? 1 : mod);
  }, 1);
}

export function getDefensiveProfile(types: PokemonTypeName[]) {
  const weaknesses: PokemonTypeName[] = [];
  const resistances: PokemonTypeName[] = [];
  const immunities: PokemonTypeName[] = [];

  for (const atk of ALL_TYPES) {
    const mult = getTypeMultiplier(atk, types);
    if (mult >= 2) weaknesses.push(atk);
    else if (mult === 0) immunities.push(atk);
    else if (mult <= 0.5) resistances.push(atk);
  }
  return { weaknesses, resistances, immunities };
}

export function calculateDefensiveCoverage(
  team: TeamSlot[],
  types: PokemonTypeName[] = ALL_TYPES,
  generation = 9,
): DefensiveCoverageRow[] {
  return types.map((atkType) => {
    let weak4x = 0;
    let weak2x = 0;
    let neutral = 0;
    let resistHalf = 0;
    let resistQuarter = 0;
    let immune = 0;
    const weakMembers: DefensiveCoverageRow['weakMembers'] = [];
    const resistMembers: DefensiveCoverageRow['resistMembers'] = [];

    for (const slot of team) {
      const mult = getTypeMultiplier(atkType, slot.pokemon.types, generation);
      const memberBase = {
        id: slot.pokemon.id,
        name: slot.pokemon.displayName,
        sprite: slot.pokemon.sprite,
      };
      if (mult === 0) {
        immune++;
        resistMembers.push({ ...memberBase, mult: 0 });
      } else if (mult === 0.25) {
        resistQuarter++;
        resistMembers.push({ ...memberBase, mult: 0.25 });
      } else if (mult === 0.5) {
        resistHalf++;
        resistMembers.push({ ...memberBase, mult: 0.5 });
      } else if (mult === 2) {
        weak2x++;
        weakMembers.push({ ...memberBase, mult: 2 });
      } else if (mult === 4) {
        weak4x++;
        weakMembers.push({ ...memberBase, mult: 4 });
      } else {
        neutral++;
      }
    }

    const totalWeak = weak2x + weak4x;
    const totalResistOrImmune = resistHalf + resistQuarter + immune;
    return {
      type: atkType,
      weak4x,
      weak2x,
      neutral,
      resistHalf,
      resistQuarter,
      immune,
      totalWeak,
      totalResistOrImmune,
      isAlert: totalWeak >= 3,
      isWarning: totalWeak === 2 && totalResistOrImmune === 0,
      weakMembers,
      resistMembers,
    };
  });
}

export function calculateOffensiveCoverage(
  team: TeamSlot[],
  types: PokemonTypeName[] = ALL_TYPES,
  generation = 9,
): OffensiveCoverageRow[] {
  return types.map((defType) => {
    const coveredBy: OffensiveCoverageRow['coveredBy'] = [];
    let coveredByStab = false;
    let coveredByMoves = false;

    for (const slot of team) {
      let matchingStab: PokemonTypeName | null = null;
      for (const stabType of slot.pokemon.types) {
        if (getTypeMultiplier(stabType, [defType], generation) >= 2) {
          coveredByStab = true;
          matchingStab = stabType;
          break;
        }
      }

      let matchingMoveName: string | null = null;
      let matchingMoveIsStab = false;
      for (const move of slot.selectedMoves) {
        if (move.damageClass === 'status') continue;
        if (getTypeMultiplier(move.type, [defType], generation) >= 2) {
          coveredByMoves = true;
          const moveIsStab = slot.pokemon.types.includes(move.type);
          // Prefer a STAB super-effective move over a non-STAB coverage move
          if (!matchingMoveName || (moveIsStab && !matchingMoveIsStab)) {
            matchingMoveName = move.name;
            matchingMoveIsStab = moveIsStab;
          }
        }
      }

      // Push at most one entry per Pokémon (prefer specific move name over generic STAB)
      if (matchingMoveName) {
        coveredBy.push({
          pokemonId: slot.pokemon.id,
          pokemonName: slot.pokemon.displayName,
          sprite: slot.pokemon.sprite,
          source: matchingMoveName,
          kind: 'move',
          isStab: matchingMoveIsStab || Boolean(matchingStab),
        });
      } else if (matchingStab) {
        coveredBy.push({
          pokemonId: slot.pokemon.id,
          pokemonName: slot.pokemon.displayName,
          sprite: slot.pokemon.sprite,
          source: matchingStab,
          kind: 'stab',
          isStab: true,
        });
      }
    }

    // Sort STAB attackers first for quick visual scanning
    coveredBy.sort((a, b) => Number(Boolean(b.isStab)) - Number(Boolean(a.isStab)));

    return { type: defType, coveredByStab, coveredByMoves, coveredBy };
  });
}

export const STAGE_ORDER: Record<CampaignStageId, number> = {
  starter: 0,
  'before-gym-1': 1,
  'before-gym-2': 2,
  'before-gym-3': 3,
  'before-gym-4': 4,
  'before-gym-5': 5,
  'before-gym-6': 6,
  'before-gym-7': 7,
  'before-gym-8': 8,
  'before-league': 9,
  'post-game': 10,
  unmapped: 99,
};

export const CAMPAIGN_STAGES: CampaignStageId[] = [
  'starter',
  'before-gym-1',
  'before-gym-2',
  'before-gym-3',
  'before-gym-4',
  'before-gym-5',
  'before-gym-6',
  'before-gym-7',
  'before-gym-8',
  'before-league',
  'post-game',
];
