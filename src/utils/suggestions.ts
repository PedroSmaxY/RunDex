import type { KeyBattle } from '../data/progression/bosses';
import type {
  CampaignStageId,
  EvolutionProfile,
  PlannerMode,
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
  STAGE_ORDER,
} from './typeChart';

interface SuggestionOptions {
  generation?: number;
  mode?: PlannerMode;
  considerHms?: boolean;
  currentStageOrder?: number;
  levelCap?: number;
  stageByPokemonId?: Record<number, { stageId: CampaignStageId; stageOrder: number }>;
  evolutionByPokemonId?: Record<number, EvolutionProfile>;
  starterFamilyIds?: Set<number>;
  keyBattles?: KeyBattle[];
}

export function suggestNextMembers(
  team: TeamSlot[],
  candidates: PokemonSummary[],
  limit = 6,
  options?: SuggestionOptions,
): SuggestionResult[] {
  if (team.length === 0 || team.length >= 6) return [];

  const isFreeMode = (options?.mode ?? 'free') === 'free';
  const gen = options?.generation ?? 9;
  const teamIds = new Set(team.map((s) => s.pokemon.id));
  const evoMap = options?.evolutionByPokemonId ?? {};
  const teamChainIds = new Set<number>();
  const teamFamilyMemberIds = new Set<number>();
  for (const s of team) {
    teamFamilyMemberIds.add(s.pokemon.id);
    const evo = evoMap[s.pokemon.id];
    if (evo) {
      teamChainIds.add(evo.chainId);
      for (const m of evo.members) teamFamilyMemberIds.add(m.id);
    }
  }

  const starterSet = options?.starterFamilyIds ?? new Set<number>();
  const hasStarterInTeam = team.some((s) => starterSet.has(s.pokemon.id));

  // Team type & stat profile analysis
  const teamTypeCounts = new Map<PokemonTypeName, number>();
  const teamTypeCombos = new Set<string>();
  let totalAtk = 0;
  let totalSpA = 0;
  let totalBulk = 0;
  let fastCount = 0;

  for (const s of team) {
    teamTypeCombos.add([...s.pokemon.types].sort().join('/'));
    for (const t of s.pokemon.types) {
      teamTypeCounts.set(t, (teamTypeCounts.get(t) ?? 0) + 1);
    }
    totalAtk += s.pokemon.stats.attack;
    totalSpA += s.pokemon.stats.specialAttack;
    totalBulk +=
      s.pokemon.stats.hp + s.pokemon.stats.defense + s.pokemon.stats.specialDefense;
    if (s.pokemon.stats.speed >= 95) fastCount++;
  }

  const avgAtk = totalAtk / team.length;
  const avgSpA = totalSpA / team.length;
  const avgBulk = totalBulk / team.length;
  const considerHms = options?.considerHms ?? true;
  const hasEquippedSurf = team.some((s) => s.selectedMoves.some((m) => m.slug === 'surf'));
  const hasEquippedFly = team.some((s) => s.selectedMoves.some((m) => m.slug === 'fly'));
  const needsWaterHm = considerHms && gen <= 6 && !hasEquippedSurf && !teamTypeCounts.has('water');
  const needsFlyingHm = considerHms && gen <= 6 && !hasEquippedFly && !teamTypeCounts.has('flying');

  const activeTypes = getActiveTypesForGeneration(gen);
  const candidateById = new Map(candidates.map((c) => [c.id, c]));
  const defRows = calculateDefensiveCoverage(team, activeTypes, gen);
  const offRows = calculateOffensiveCoverage(team, activeTypes, gen);

  const urgentWeaknesses = defRows
    .filter((r) => r.totalWeak >= 2)
    .sort((a, b) => b.totalWeak - a.totalWeak);

  const uncoveredOffense = new Set<PokemonTypeName>(
    offRows.filter((r) => !r.coveredByStab && !r.coveredByMoves).map((r) => r.type),
  );

  // Identify relevant key battles (Gym Leaders + Elite 4 + Champion) where the team is vulnerable
  const relevantBattles = (options?.keyBattles ?? []).filter((b) => {
    if (isFreeMode) return true;
    if (options?.currentStageOrder === undefined) return true;
    return STAGE_ORDER[b.stageId] >= options.currentStageOrder;
  });

  const priorityBattles = relevantBattles.filter((battle) => {
    const teamWeakToBoss = team.filter((slot) =>
      battle.types.some((bt) => getTypeMultiplier(bt, slot.pokemon.types, gen) >= 2),
    ).length;
    const teamSuperEffective = team.filter((slot) =>
      battle.types.some((bt) =>
        slot.pokemon.types.some((st) => getTypeMultiplier(st, [bt], gen) >= 2),
      ),
    ).length;
    return battle.isLeague || teamWeakToBoss >= 2 || teamSuperEffective < 2;
  });

  const rawResults: SuggestionResult[] = [];

  for (const mon of candidates) {
    if (teamFamilyMemberIds.has(mon.id)) continue;
    if (hasStarterInTeam && starterSet.has(mon.id)) continue;

    const evo = evoMap[mon.id];
    if (evo && teamChainIds.has(evo.chainId)) continue;

    // In Free Mode, skip unevolved forms if an evolution exists in the candidate pool
    if (isFreeMode && evo) {
      const selfNode = evo.members.find((m) => m.id === mon.id);
      const hasEvolvedInPool = selfNode?.nextIds.some((nid) => candidateById.has(nid));
      if (hasEvolvedInPool) continue;
    }

    // In Journey Mode, skip evolutions whose minLevel exceeds the current level cap
    if (options?.levelCap !== undefined && evo && evo.minLevel > options.levelCap) {
      continue;
    }

    let score = 0;
    const coversWeaknesses: PokemonTypeName[] = [];
    const addsOffensiveCoverage: PokemonTypeName[] = [];

    // 1. Type diversity & redundancy penalties
    const monCombo = [...mon.types].sort().join('/');
    if (teamTypeCombos.has(monCombo)) continue;
    for (const t of mon.types) {
      const existingCount = teamTypeCounts.get(t) ?? 0;
      if (existingCount === 0) {
        score += 2;
      } else {
        score -= 1.5 * existingCount;
      }
    }

    // 2. Defensive synergy against team weaknesses
    for (const weak of urgentWeaknesses) {
      const mult = getTypeMultiplier(weak.type, mon.types, gen);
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

    // 3. Offensive STAB coverage for missing types
    for (const defType of activeTypes) {
      if (!uncoveredOffense.has(defType)) continue;
      if (mon.types.some((t) => getTypeMultiplier(t, [defType], gen) >= 2)) {
        score += 1.4;
        addsOffensiveCoverage.push(defType);
      }
    }

    // 4. Key Boss Matchups (Gyms + Elite 4 + Champion)
    const monStageInfo = options?.stageByPokemonId?.[mon.id];
    const monStageOrder = monStageInfo && monStageInfo.stageOrder < 99 ? monStageInfo.stageOrder : undefined;

    const bossMatches: Array<{ name: string; role: string; isCurrentGym: boolean; weight: number }> = [];
    for (const battle of priorityBattles) {
      const battleOrder = STAGE_ORDER[battle.stageId];
      // Do not credit a future Pokémon for bosses that already happened before it can be caught
      if (monStageOrder !== undefined && battleOrder < monStageOrder) continue;

      const isCurrentGym =
        !isFreeMode &&
        options?.currentStageOrder !== undefined &&
        battleOrder === options.currentStageOrder;

      const hitsBoss = battle.types.some((bt) =>
        mon.types.some((mt) => getTypeMultiplier(mt, [bt], gen) >= 2),
      );
      const takesSuperEffective = battle.types.some(
        (bt) => getTypeMultiplier(bt, mon.types, gen) >= 2,
      );
      const resistsBoss = battle.types.some(
        (bt) => getTypeMultiplier(bt, mon.types, gen) <= 0.5,
      );

      if (hitsBoss && !takesSuperEffective) {
        const w = isCurrentGym ? 3.2 : battle.isLeague ? 2.2 : 1.3;
        score += w;
        bossMatches.push({
          name: battle.name,
          role: battle.role,
          isCurrentGym,
          weight: w + (resistsBoss ? 0.6 : 0),
        });
      } else if (resistsBoss && !takesSuperEffective && (isCurrentGym || battle.isLeague)) {
        const w = isCurrentGym ? 1.8 : 1.1;
        score += w;
        bossMatches.push({ name: battle.name, role: battle.role, isCurrentGym, weight: w });
      }
    }
    bossMatches.sort((a, b) => Number(b.isCurrentGym) - Number(a.isCurrentGym) || b.weight - a.weight);
    const helpsAgainstBosses = bossMatches.slice(0, 2).map((b) => ({
      name: b.name,
      role: b.role,
      isCurrentGym: b.isCurrentGym,
    }));

    // 5. Stat profile balance & viability
    score += Math.min(mon.baseStatTotal, 600) / 220;
    if (isFreeMode) {
      if (mon.baseStatTotal < 380) score -= 9;
      else if (mon.baseStatTotal < 440) score -= 3.5;
    } else if (mon.baseStatTotal <= 220) {
      // Penalize cocoon / helpless forms (e.g. Metapod, Kakuna, Magikarp) in Journey Mode too
      score -= 6;
    }

    if (fastCount < 2 && mon.stats.speed >= 95) {
      score += 1.5;
    }
    if (avgAtk > avgSpA + 12 && mon.stats.specialAttack >= 95) {
      score += 1.2;
    } else if (avgSpA > avgAtk + 12 && mon.stats.attack >= 95) {
      score += 1.2;
    }
    const monBulk = mon.stats.hp + mon.stats.defense + mon.stats.specialDefense;
    if (avgBulk < 250 && monBulk >= 275) {
      score += 1.1;
    }

    // 6. Campaign HM utility (Surf / Fly in Gen 1-6 when enabled)
    if (needsWaterHm && mon.types.includes('water')) score += 1.6;
    if (needsFlyingHm && mon.types.includes('flying')) score += 1.4;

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

    if (
      score > 0 &&
      (coversWeaknesses.length > 0 ||
        addsOffensiveCoverage.length > 0 ||
        helpsAgainstBosses.length > 0)
    ) {
      rawResults.push({
        pokemon: mon,
        score,
        coversWeaknesses: coversWeaknesses.slice(0, 4),
        addsOffensiveCoverage: addsOffensiveCoverage.slice(0, 4),
        helpsAgainstBosses,
        earliestStage,
        availabilityDelta,
      });
    }
  }

  rawResults.sort((a, b) => b.score - a.score);

  const rawById = new Map(rawResults.map((r) => [r.pokemon.id, r]));

  function pickDiverse(
    source: SuggestionResult[],
    maxCount: number,
    usedChains: Set<number>,
    usedCombos: Set<string>,
  ): SuggestionResult[] {
    const chosen: SuggestionResult[] = [];

    for (const item of source) {
      const evo = evoMap[item.pokemon.id];
      let resolvedItem = item;

      if (evo) {
        if (usedChains.has(evo.chainId)) continue;

        const eligibleMembers = evo.members
          .filter((m) => {
            if (!candidateById.has(m.id) || teamIds.has(m.id)) return false;
            if (options?.levelCap !== undefined && m.minLevel > options.levelCap) return false;
            if (isFreeMode) {
              const hasNext = m.nextIds.some((nid) => candidateById.has(nid));
              if (hasNext) return false;
            }
            return true;
          })
          .sort((a, b) => {
            const scoreDiff =
              (rawById.get(b.id)?.score ?? -999) - (rawById.get(a.id)?.score ?? -999);
            if (Math.abs(scoreDiff) > 0.01) return scoreDiff;
            return b.minLevel - a.minLevel;
          });

        const chosenMember = eligibleMembers[0]
          ? candidateById.get(eligibleMembers[0].id) ?? item.pokemon
          : item.pokemon;

        resolvedItem =
          rawById.get(chosenMember.id) ?? {
            ...item,
            pokemon: chosenMember,
          };
      }

      const combo = [...resolvedItem.pokemon.types].sort().join('/');
      if (usedCombos.has(combo)) continue;

      if (evo) usedChains.add(evo.chainId);
      usedCombos.add(combo);
      chosen.push(resolvedItem);
      if (chosen.length >= maxCount) break;
    }

    return chosen;
  }

  const usedChains = new Set<number>();
  const usedCombos = new Set<string>();

  // In Live Journey Mode, split recommendations into "available now" and "upcoming"
  if (options?.currentStageOrder !== undefined && options.stageByPokemonId) {
    const nowPool = rawResults.filter((r) => r.availabilityDelta === 0);
    const upcomingPool = rawResults.filter(
      (r) => r.availabilityDelta !== undefined && r.availabilityDelta > 0,
    );
    const nowMax = Math.ceil(limit / 2);
    const nowPicks = pickDiverse(nowPool, nowMax, usedChains, usedCombos);
    const upcomingPicks = pickDiverse(
      upcomingPool,
      limit - nowPicks.length,
      usedChains,
      usedCombos,
    );
    return [...nowPicks, ...upcomingPicks];
  }

  return pickDiverse(rawResults, limit, usedChains, usedCombos);
}

export function suggestGymCounters(
  team: TeamSlot[],
  candidates: PokemonSummary[],
  boss: KeyBattle,
  limit = 3,
  options?: Pick<
    SuggestionOptions,
    'generation' | 'currentStageOrder' | 'levelCap' | 'stageByPokemonId' | 'evolutionByPokemonId' | 'starterFamilyIds'
  >,
): SuggestionResult[] {
  if (team.length >= 6) return [];

  const gen = options?.generation ?? 9;
  const evoMap = options?.evolutionByPokemonId ?? {};
  const teamChainIds = new Set<number>();
  const teamFamilyMemberIds = new Set<number>();
  for (const s of team) {
    teamFamilyMemberIds.add(s.pokemon.id);
    const evo = evoMap[s.pokemon.id];
    if (evo) {
      teamChainIds.add(evo.chainId);
      for (const m of evo.members) teamFamilyMemberIds.add(m.id);
    }
  }

  const starterSet = options?.starterFamilyIds ?? new Set<number>();
  const hasStarterInTeam = team.some((s) => starterSet.has(s.pokemon.id));

  const scored: SuggestionResult[] = [];

  for (const mon of candidates) {
    if (teamFamilyMemberIds.has(mon.id)) continue;
    if (hasStarterInTeam && starterSet.has(mon.id)) continue;

    const evo = evoMap[mon.id];
    if (evo && teamChainIds.has(evo.chainId)) continue;
    if (options?.levelCap !== undefined && evo && evo.minLevel > options.levelCap) continue;

    // Must be obtainable at or before the current campaign milestone
    if (options?.currentStageOrder !== undefined && options.stageByPokemonId) {
      const info = options.stageByPokemonId[mon.id];
      if (!info || info.stageOrder > options.currentStageOrder) continue;
    }

    const primaryBossType = boss.types[0];
    const weakToPrimary = getTypeMultiplier(primaryBossType, mon.types, gen) >= 2;
    if (weakToPrimary) continue;

    // Never suggest a same-type mirror (e.g. Magikarp vs Misty or Pikachu vs Lt. Surge)
    if (mon.types.includes(primaryBossType) && !mon.types.some((mt) => getTypeMultiplier(mt, [primaryBossType], gen) >= 2)) {
      continue;
    }

    const hitsBossTypes = boss.types.filter((bt) =>
      mon.types.some((mt) => getTypeMultiplier(mt, [bt], gen) >= 2),
    );
    const resistsBossTypes = boss.types.filter(
      (bt) => getTypeMultiplier(bt, mon.types, gen) <= 0.5,
    );
    const weakToBoss = boss.types.some((bt) => getTypeMultiplier(bt, mon.types, gen) >= 2);

    // A true gym counter must hit the gym super-effectively
    if (hitsBossTypes.length === 0) continue;

    let score = 0;
    score += hitsBossTypes.length * 4;
    score += resistsBossTypes.length * 2.5;
    if (weakToBoss) score -= 4;
    score += Math.min(mon.baseStatTotal, 550) / 250;

    if (score <= 0) continue;

    scored.push({
      pokemon: mon,
      score,
      coversWeaknesses: resistsBossTypes,
      addsOffensiveCoverage: hitsBossTypes,
      helpsAgainstBosses: [{ name: boss.name, role: boss.role, isCurrentGym: true }],
      availabilityDelta: 0,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  const picked: SuggestionResult[] = [];
  const usedChains = new Set<number>();
  for (const item of scored) {
    const evo = evoMap[item.pokemon.id];
    if (evo) {
      if (usedChains.has(evo.chainId)) continue;
      usedChains.add(evo.chainId);
    }
    picked.push(item);
    if (picked.length >= limit) break;
  }

  return picked;
}
