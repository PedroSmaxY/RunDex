import type {
  PokemonAbilitySummary,
  PokemonMoveOption,
  PokemonTypeName,
  TeamSlot,
} from '../types';
import { getTypeMultiplier } from './typeChart';

export type AbilitySynergyKey =
  | 'fire'
  | 'water'
  | 'electric'
  | 'ground'
  | 'grass'
  | 'ice'
  | 'rain'
  | 'sun'
  | 'sand'
  | 'moves';

export interface RecommendedAbility {
  slug: string;
  name: string;
  isHidden: boolean;
  recommended: boolean;
  synergyKey?: AbilitySynergyKey;
}

export interface AbilitySynergyContext {
  team?: TeamSlot[];
  selectedMoves?: PokemonMoveOption[];
  pokemonId?: number;
}

// Base campaign-impact priority scores for ranking between 2 normal abilities
const ABILITY_CAMPAIGN_SCORE: Record<string, number> = {
  'huge-power': 100,
  'pure-power': 100,
  intimidate: 96,
  moxie: 95,
  'magic-guard': 95,
  'sheer-force': 94,
  'compound-eyes': 93,
  levitate: 92,
  adaptability: 92,
  technician: 91,
  'speed-boost': 91,
  'poison-heal': 90,
  'wonder-guard': 90,
  multiscale: 90,
  'magic-bounce': 89,
  guts: 88,
  'no-guard': 88,
  'serene-grace': 87,
  'skill-link': 87,
  'mold-breaker': 86,
  'water-absorb': 86,
  'volt-absorb': 86,
  'flash-fire': 86,
  'storm-drain': 86,
  'lightning-rod': 85,
  'sap-sipper': 85,
  'motor-drive': 85,
  'dry-skin': 84,
  regenerator: 84,
  prankster: 84,
  contrary: 84,
  drizzle: 84,
  drought: 84,
  'sand-stream': 83,
  'snow-warning': 83,
  'natural-cure': 82,
  'thick-fat': 82,
  sturdy: 82,
  'rock-head': 81,
  unaware: 81,
  'tinted-lens': 81,
  'iron-fist': 80,
  reckless: 80,
  'sand-rush': 80,
  'swift-swim': 79,
  chlorophyll: 79,
  defiant: 79,
  competitive: 79,
  'clear-body': 78,
  'marvel-scale': 78,
  filter: 78,
  'solid-rock': 78,
  'battle-armor': 74,
  'shell-armor': 74,
  static: 74,
  'flame-body': 74,
  synchronize: 74,
  'shed-skin': 73,
  'effect-spore': 72,
  'inner-focus': 72,
  'poison-point': 70,
  'keen-eye': 66,
  swarm: 65,
  blaze: 65,
  torrent: 65,
  overgrow: 65,
  pickup: 45,
  'run-away': 30,
  illuminate: 25,
  'honey-gather': 25,
  'ball-fetch': 25,
  unnerve: 35,
  rivalry: 35,
  klutz: 15,
  stall: 15,
  normalize: 20,
  truant: 5,
  'slow-start': 5,
  defeatist: 5,
};

const LOW_ACCURACY_MOVES = new Set([
  'thunder',
  'blizzard',
  'focus-blast',
  'hurricane',
  'fire-blast',
  'hydro-pump',
  'stone-edge',
  'sleep-powder',
  'hypnosis',
  'will-o-wisp',
  'dynamic-punch',
  'megahorn',
  'cross-chop',
  'high-jump-kick',
]);

const RECOIL_MOVES = new Set([
  'flare-blitz',
  'brave-bird',
  'double-edge',
  'head-smash',
  'take-down',
  'wild-charge',
  'wood-hammer',
  'high-jump-kick',
  'volt-tackle',
]);

const PUNCH_MOVES = new Set([
  'ice-punch',
  'fire-punch',
  'thunder-punch',
  'drain-punch',
  'mach-punch',
  'hammer-arm',
  'sky-uppercut',
  'shadow-punch',
  'dynamic-punch',
  'focus-punch',
  'mega-punch',
  'bullet-punch',
  'meteor-mash',
]);

const MULTI_HIT_MOVES = new Set([
  'rock-blast',
  'icicle-spear',
  'bullet-seed',
  'tail-slap',
  'pin-missile',
  'bone-rush',
  'fury-swipes',
  'double-slap',
]);

function evaluateSynergyBonus(
  slug: string,
  generation: number,
  ctx?: AbilitySynergyContext,
): { bonus: number; synergyKey?: AbilitySynergyKey } {
  if (!ctx) return { bonus: 0 };

  let bonus = 0;
  let synergyKey: AbilitySynergyKey | undefined;
  const teammates = (ctx.team ?? []).filter((s) => s.pokemon.id !== ctx.pokemonId);

  // 1. Defensive Pivot / Immunity Synergy (2+ teammates weak to a type)
  if (teammates.length > 0) {
    const countWeakTo = (attackType: PokemonTypeName): number =>
      teammates.filter((t) => getTypeMultiplier(attackType, t.pokemon.types, generation) >= 2)
        .length;

    if (slug === 'flash-fire' && countWeakTo('fire') >= 2) {
      bonus += 24;
      synergyKey = 'fire';
    } else if (
      (slug === 'water-absorb' || slug === 'storm-drain' || slug === 'dry-skin') &&
      countWeakTo('water') >= 2
    ) {
      bonus += 24;
      synergyKey = 'water';
    } else if (
      (slug === 'volt-absorb' || slug === 'lightning-rod' || slug === 'motor-drive') &&
      countWeakTo('electric') >= 2
    ) {
      bonus += 24;
      synergyKey = 'electric';
    } else if (slug === 'levitate' && countWeakTo('ground') >= 2) {
      bonus += 24;
      synergyKey = 'ground';
    } else if (slug === 'sap-sipper' && countWeakTo('grass') >= 2) {
      bonus += 22;
      synergyKey = 'grass';
    } else if (slug === 'thick-fat' && (countWeakTo('fire') >= 2 || countWeakTo('ice') >= 2)) {
      bonus += 16;
      synergyKey = countWeakTo('ice') >= 2 ? 'ice' : 'fire';
    }

    // 2. Weather Synergy (teammate has weather-setting ability or weather move)
    const hasRain = teammates.some(
      (t) =>
        t.pokemon.abilities?.some((a) => !a.isHidden && a.slug === 'drizzle') ||
        t.selectedMoves.some((m) => m.slug === 'rain-dance'),
    );
    const hasSun = teammates.some(
      (t) =>
        t.pokemon.abilities?.some((a) => !a.isHidden && a.slug === 'drought') ||
        t.selectedMoves.some((m) => m.slug === 'sunny-day'),
    );
    const hasSand = teammates.some(
      (t) =>
        t.pokemon.abilities?.some((a) => !a.isHidden && a.slug === 'sand-stream') ||
        t.selectedMoves.some((m) => m.slug === 'sandstorm'),
    );

    if (hasRain && (slug === 'swift-swim' || slug === 'dry-skin' || slug === 'rain-dish')) {
      bonus += slug === 'swift-swim' ? 25 : 18;
      synergyKey = 'rain';
    } else if (hasSun && (slug === 'chlorophyll' || slug === 'solar-power')) {
      bonus += slug === 'chlorophyll' ? 25 : 18;
      synergyKey = 'sun';
    } else if (hasSand && (slug === 'sand-rush' || slug === 'sand-force' || slug === 'sand-veil')) {
      bonus += slug === 'sand-rush' ? 25 : 18;
      synergyKey = 'sand';
    }
  }

  // 3. Move-Ability Combos on the Pokémon's own selected moves
  const moves = ctx.selectedMoves ?? [];
  if (moves.length > 0) {
    if (
      (slug === 'compound-eyes' || slug === 'no-guard') &&
      moves.some((m) => LOW_ACCURACY_MOVES.has(m.slug))
    ) {
      bonus += 18;
      synergyKey ??= 'moves';
    } else if (
      (slug === 'rock-head' || slug === 'reckless') &&
      moves.some((m) => RECOIL_MOVES.has(m.slug))
    ) {
      bonus += 18;
      synergyKey ??= 'moves';
    } else if (
      slug === 'technician' &&
      moves.some((m) => m.damageClass !== 'status' && m.power !== null && m.power <= 60)
    ) {
      bonus += 18;
      synergyKey ??= 'moves';
    } else if (slug === 'iron-fist' && moves.some((m) => PUNCH_MOVES.has(m.slug))) {
      bonus += 18;
      synergyKey ??= 'moves';
    } else if (slug === 'skill-link' && moves.some((m) => MULTI_HIT_MOVES.has(m.slug))) {
      bonus += 20;
      synergyKey ??= 'moves';
    }
  }

  return { bonus, synergyKey };
}

/**
 * Returns generation-accurate abilities for a Pokémon, dynamically adapting to
 * team weaknesses, weather setters, and selected moves when context is provided.
 * - Gen 1–2: returns [] (Abilities were introduced in Gen 3)
 * - Gen 3–4: excludes Hidden Abilities (introduced in Gen 5)
 * - Gen 5+: shows ranked normal abilities first, followed by Hidden Ability tagged separately
 */
export function getRecommendedAbilities(
  abilities: PokemonAbilitySummary[] | undefined,
  generation: number,
  ctx?: AbilitySynergyContext,
): RecommendedAbility[] {
  if (generation < 3 || !abilities || abilities.length === 0) {
    return [];
  }

  const scoredNormal = abilities
    .filter((a) => !a.isHidden)
    .map((a) => {
      const base = ABILITY_CAMPAIGN_SCORE[a.slug] ?? 60;
      const syn = evaluateSynergyBonus(a.slug, generation, ctx);
      return { ability: a, score: base + syn.bonus, synergyKey: syn.synergyKey };
    })
    .sort((a, b) => b.score - a.score);

  const hidden = generation >= 5 ? abilities.filter((a) => a.isHidden) : [];
  const hasMultipleNormal = scoredNormal.length > 1;

  const result: RecommendedAbility[] = scoredNormal.map((item, idx) => ({
    slug: item.ability.slug,
    name: item.ability.name,
    isHidden: false,
    recommended: hasMultipleNormal && idx === 0,
    synergyKey: item.synergyKey,
  }));

  for (const h of hidden) {
    result.push({
      slug: h.slug,
      name: h.name,
      isHidden: true,
      recommended: false,
    });
  }

  return result;
}

/**
 * Returns the single top normal ability for compact badges in TeamSlots and SuggestionsPanel.
 */
export function getTopRecommendedAbility(
  abilities: PokemonAbilitySummary[] | undefined,
  generation: number,
  ctx?: AbilitySynergyContext,
): RecommendedAbility | null {
  const list = getRecommendedAbilities(abilities, generation, ctx);
  return list.find((a) => !a.isHidden) ?? null;
}
