import type {
  CampaignStageId,
  EvolutionProfile,
  PokemonSummary,
  PokemonTypeName,
  SuggestionResult,
  TeamSlot,
} from '../types';
import {
  calculateDefensiveCoverage,
  calculateOffensiveCoverage,
  getActiveTypesForGeneration,
  getTypeMultiplier,
} from './typeChart';

interface SuggestionOptions {
  generation?: number;
  currentStageOrder?: number;
  levelCap?: number;
  stageByPokemonId?: Record<number, { stageId: CampaignStageId; stageOrder: number }>;
  evolutionByPokemonId?: Record<number, EvolutionProfile>;
  starterFamilyIds?: Set<number>;
}

export function suggestNextMembers(
  team: TeamSlot[],
  candidates: PokemonSummary[],
  limit = 6,
  options?: SuggestionOptions,
): SuggestionResult[] {
  if (team.length === 0 || team.length >= 6) return [];

  const teamIds = new Set(team.map((s) => s.pokemon.id));
  const evoMap = options?.evolutionByPokemonId ?? {};
  const teamChainIds = new Set<number>();
  for (const s of team) {
    const evo = evoMap[s.pokemon.id];
    if (evo) teamChainIds.add(evo.chainId);
  }

  const starterSet = options?.starterFamilyIds ?? new Set<number>();
  const hasStarterInTeam = team.some((s) => starterSet.has(s.pokemon.id));

  const teamTypeCounts = new Map<PokemonTypeName, number>();
  const teamTypeCombos = new Set<string>();
  for (const s of team) {
    teamTypeCombos.add([...s.pokemon.types].sort().join('/'));
    for (const t of s.pokemon.types) {
      teamTypeCounts.set(t, (teamTypeCounts.get(t) ?? 0) + 1);
    }
  }

  const activeTypes = getActiveTypesForGeneration(options?.generation ?? 9);
  const candidateById = new Map(candidates.map((c) => [c.id, c]));
  const defRows = calculateDefensiveCoverage(team, activeTypes);
  const offRows = calculateOffensiveCoverage(team, activeTypes);

  const urgentWeaknesses = defRows
    .filter((r) => r.totalWeak >= 2)
    .sort((a, b) => b.totalWeak - a.totalWeak);

  const uncoveredOffense = new Set<PokemonTypeName>(
    offRows.filter((r) => !r.coveredByStab && !r.coveredByMoves).map((r) => r.type),
  );

  const rawResults: SuggestionResult[] = [];

  for (const mon of candidates) {
    if (teamIds.has(mon.id)) continue;
    if (hasStarterInTeam && starterSet.has(mon.id)) continue;

    const evo = evoMap[mon.id];
    if (evo && teamChainIds.has(evo.chainId)) continue;

    // In Journey Mode, skip evolutions whose minLevel exceeds the current level cap
    if (options?.levelCap !== undefined && evo && evo.minLevel > options.levelCap) {
      continue;
    }

    let score = 0;
    const coversWeaknesses: PokemonTypeName[] = [];
    const addsOffensiveCoverage: PokemonTypeName[] = [];

    // Reward new STAB types and strongly penalize redundant / stacked types (e.g. Flareon with Arcanine)
    const monCombo = [...mon.types].sort().join('/');
    if (teamTypeCombos.has(monCombo)) {
      score -= 7;
    }
    for (const t of mon.types) {
      const existingCount = teamTypeCounts.get(t) ?? 0;
      if (existingCount === 0) {
        score += 2;
      } else {
        score -= 1.5 * existingCount;
      }
    }

    for (const weak of urgentWeaknesses) {
      const mult = getTypeMultiplier(weak.type, mon.types);
      if (mult === 0) {
        score += weak.isAlert ? 6 : 4;
        coversWeaknesses.push(weak.type);
      } else if (mult <= 0.5) {
        score += weak.isAlert ? 4 : 2.5;
        coversWeaknesses.push(weak.type);
      } else if (mult >= 4) {
        score -= 5;
      } else if (mult >= 2) {
        score -= weak.isAlert ? 4.5 : 3.5;
      }
    }

    for (const defType of activeTypes) {
      if (!uncoveredOffense.has(defType)) continue;
      if (mon.types.some((t) => getTypeMultiplier(t, [defType]) >= 2)) {
        score += 1.4;
        addsOffensiveCoverage.push(defType);
      }
    }

    score += Math.min(mon.baseStatTotal, 600) / 300;

    let availabilityDelta: number | undefined;
    let earliestStage: CampaignStageId | undefined;
    if (
      options?.currentStageOrder !== undefined &&
      options.stageByPokemonId &&
      options.stageByPokemonId[mon.id]
    ) {
      const info = options.stageByPokemonId[mon.id];
      earliestStage = info.stageId;
      if (info.stageOrder < 99) {
        availabilityDelta = Math.max(0, info.stageOrder - options.currentStageOrder);
        if (availabilityDelta === 0) score += 1.5;
        else if (availabilityDelta <= 2) score += 0.5;
      }
    }

    if (coversWeaknesses.length > 0 || addsOffensiveCoverage.length > 0) {
      rawResults.push({
        pokemon: mon,
        score,
        coversWeaknesses: coversWeaknesses.slice(0, 4),
        addsOffensiveCoverage: addsOffensiveCoverage.slice(0, 4),
        earliestStage,
        availabilityDelta,
      });
    }
  }

  rawResults.sort((a, b) => b.score - a.score);

  // Deduplicate by evolutionary chain: keep only 1 representative per family,
  // preferring the highest-scoring eligible stage within levelCap (so branched
  // evolutions like Eevee pick Vaporeon/Jolteon instead of Flareon by ID).
  const picked: SuggestionResult[] = [];
  const usedChains = new Set<number>();
  const rawById = new Map(rawResults.map((r) => [r.pokemon.id, r]));

  for (const item of rawResults) {
    const evo = evoMap[item.pokemon.id];
    if (!evo) {
      picked.push(item);
      if (picked.length >= limit) break;
      continue;
    }

    if (usedChains.has(evo.chainId)) continue;
    usedChains.add(evo.chainId);

    const eligibleMembers = evo.members
      .filter((m) => {
        if (!candidateById.has(m.id) || teamIds.has(m.id)) return false;
        if (options?.levelCap !== undefined && m.minLevel > options.levelCap) return false;
        return true;
      })
      .sort((a, b) => {
        const scoreDiff = (rawById.get(b.id)?.score ?? -999) - (rawById.get(a.id)?.score ?? -999);
        if (Math.abs(scoreDiff) > 0.01) return scoreDiff;
        return b.minLevel - a.minLevel;
      });

    const chosenMember = eligibleMembers[0]
      ? candidateById.get(eligibleMembers[0].id) ?? item.pokemon
      : item.pokemon;

    const chosenItem =
      rawById.get(chosenMember.id) ?? {
        ...item,
        pokemon: chosenMember,
      };

    picked.push(chosenItem);
    if (picked.length >= limit) break;
  }

  return picked;
}
