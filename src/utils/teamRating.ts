import type { KeyBattle } from '../data/progression/bosses';
import type { TeamRank, TeamRatingResult, TeamSlot } from '../types';
import {
  calculateDefensiveCoverage,
  calculateOffensiveCoverage,
  getActiveTypesForGeneration,
  getTypeMultiplier,
} from './typeChart';

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function getRankFromScore(score: number): TeamRank {
  if (score >= 9.0) return 'S';
  if (score >= 7.8) return 'A';
  if (score >= 6.2) return 'B';
  return 'C';
}

export function calculateTeamRating(
  team: TeamSlot[],
  generation: number,
  keyBattles: KeyBattle[] = [],
): TeamRatingResult | null {
  if (team.length === 0) return null;

  const activeTypes = getActiveTypesForGeneration(generation);
  const defRows = calculateDefensiveCoverage(team, activeTypes, generation);
  const offRows = calculateOffensiveCoverage(team, activeTypes, generation);

  // 1. Defense (0 - 2.5)
  const alertCount = defRows.filter((r) => r.isAlert).length;
  const warningCount = defRows.filter((r) => r.isWarning).length;
  const resistedTypesCount = defRows.filter((r) => r.totalResistOrImmune > 0).length;
  const resistRatio = resistedTypesCount / Math.max(activeTypes.length, 1);

  let defense = 1.45 + resistRatio * 1.05 - alertCount * 0.55 - warningCount * 0.25;
  defense = clamp(defense, 0, 2.5);

  // 2. Offense (0 - 2.5)
  const coveredCount = offRows.filter((r) => r.coveredByStab || r.coveredByMoves).length;
  const offenseTarget = Math.max(activeTypes.length - 1, 1);
  const offense = clamp((coveredCount / offenseTarget) * 2.5, 0, 2.5);

  // 3. Key Bosses (0 - 2.5)
  let bosses = (defense + offense) / 2;
  if (keyBattles.length > 0) {
    let bossPoints = 0;
    for (const battle of keyBattles) {
      let bestMatch = 0;
      for (const slot of team) {
        const hitsBoss =
          battle.types.some((bt) =>
            slot.pokemon.types.some((st) => getTypeMultiplier(st, [bt], generation) >= 2),
          ) ||
          slot.selectedMoves.some(
            (m) =>
              m.damageClass !== 'status' &&
              battle.types.some((bt) => getTypeMultiplier(m.type, [bt], generation) >= 2),
          );
        const takesSuperEffective = battle.types.some(
          (bt) => getTypeMultiplier(bt, slot.pokemon.types, generation) >= 2,
        );
        if (hitsBoss && !takesSuperEffective) {
          bestMatch = 1;
          break;
        }
        if (hitsBoss) {
          bestMatch = Math.max(bestMatch, 0.7);
        }
      }
      bossPoints += bestMatch;
    }
    bosses = clamp((bossPoints / keyBattles.length) * 2.5, 0, 2.5);
  }

  // 4. Balance & Power (0 - 2.5)
  const avgBst =
    team.reduce((sum, s) => sum + s.pokemon.baseStatTotal, 0) / team.length;
  const bstScore = clamp(((avgBst - 330) / 200) * 1.1, 0, 1.1);

  // Penalize unevolved / low-BST members (< 380) so partial/early forms don't inflate endgame rating
  const weakMemberCount = team.filter((s) => s.pokemon.baseStatTotal < 380).length;
  const weakMemberPenalty = Math.min(0.75, weakMemberCount * 0.25);

  const combos = new Set(team.map((s) => [...s.pokemon.types].sort().join('/')));
  const duplicateCombos = team.length - combos.size;
  const diversityScore = clamp(0.6 - duplicateCombos * 0.25, 0, 0.6);

  const fastMembers = team.filter((s) => s.pokemon.stats.speed >= 90).length;
  const speedTarget = team.length >= 4 ? 2 : 1;
  const speedScore = fastMembers >= speedTarget ? 0.4 : fastMembers > 0 ? 0.2 : 0;

  const hasPhysical = team.some((s) => s.pokemon.stats.attack >= 85);
  const hasSpecial = team.some((s) => s.pokemon.stats.specialAttack >= 85);
  const splitScore = (hasPhysical ? 0.2 : 0) + (hasSpecial ? 0.2 : 0);

  const balance = clamp(
    bstScore + diversityScore + speedScore + splitScore - weakMemberPenalty,
    0,
    2.5,
  );

  // Partial teams (< 6 slots) scale down and cannot reach Rank S (9.0+)
  const completenessScale = team.length < 6 ? 0.7 + (team.length / 6) * 0.3 : 1;
  const incompleteCap = team.length < 6 ? 3.4 + team.length : 10;
  const rawTotal = clamp(
    Math.min((defense + offense + bosses + balance) * completenessScale, incompleteCap),
    0,
    10,
  );
  const score = round1(rawTotal);

  return {
    score,
    rank: getRankFromScore(score),
    isPartial: team.length < 6,
    pillars: {
      defense: round1(defense),
      offense: round1(offense),
      bosses: round1(bosses),
      balance: round1(balance),
    },
  };
}
