import { describe, expect, it } from 'vitest';
import { getKeyBattlesForVersion } from '../src/data/progression/bosses';
import type { PokemonSummary, TeamSlot } from '../src/types';
import { calculateTeamRating, getRankFromScore } from '../src/utils/teamRating';

function makeSlot(
  id: number,
  name: string,
  types: PokemonSummary['types'],
  stats: PokemonSummary['stats'],
): TeamSlot {
  const bst =
    stats.hp + stats.attack + stats.defense + stats.specialAttack + stats.specialDefense + stats.speed;
  return {
    pokemon: { id, name, displayName: name, sprite: '', types, stats, baseStatTotal: bst },
    selectedMoves: [],
    encounters: [],
    earliestStage: 'before-gym-1',
    earliestStageOrder: 1,
  };
}

describe('teamRating — campaign 0–10 score & S/A/B/C rank', () => {
  it('returns null for an empty team and marks teams < 6 as partial', () => {
    expect(calculateTeamRating([], 3)).toBeNull();

    const single = [
      makeSlot(6, 'Charizard', ['fire', 'flying'], {
        hp: 78,
        attack: 84,
        defense: 78,
        specialAttack: 109,
        specialDefense: 85,
        speed: 100,
      }),
    ];
    const rating = calculateTeamRating(single, 3, getKeyBattlesForVersion('firered'))!;
    expect(rating.isPartial).toBe(true);
    expect(rating.score).toBeGreaterThan(0);
    expect(rating.score).toBeLessThanOrEqual(10);
  });

  it('scores a balanced 6-Pokémon campaign team significantly higher than a redundant weak team', () => {
    const battles = getKeyBattlesForVersion('firered');

    const balancedTeam: TeamSlot[] = [
      makeSlot(6, 'Charizard', ['fire', 'flying'], { hp: 78, attack: 84, defense: 78, specialAttack: 109, specialDefense: 85, speed: 100 }),
      makeSlot(134, 'Vaporeon', ['water'], { hp: 130, attack: 65, defense: 60, specialAttack: 110, specialDefense: 95, speed: 65 }),
      makeSlot(34, 'Nidoking', ['poison', 'ground'], { hp: 81, attack: 102, defense: 77, specialAttack: 85, specialDefense: 75, speed: 85 }),
      makeSlot(135, 'Jolteon', ['electric'], { hp: 65, attack: 65, defense: 60, specialAttack: 110, specialDefense: 95, speed: 130 }),
      makeSlot(143, 'Snorlax', ['normal'], { hp: 160, attack: 110, defense: 65, specialAttack: 65, specialDefense: 110, speed: 30 }),
      makeSlot(124, 'Jynx', ['ice', 'psychic'], { hp: 65, attack: 50, defense: 35, specialAttack: 115, specialDefense: 95, speed: 95 }),
    ];

    const redundantWeakTeam: TeamSlot[] = [
      makeSlot(10, 'Caterpie', ['bug'], { hp: 45, attack: 30, defense: 35, specialAttack: 20, specialDefense: 20, speed: 45 }),
      makeSlot(11, 'Metapod', ['bug'], { hp: 50, attack: 20, defense: 55, specialAttack: 25, specialDefense: 25, speed: 30 }),
      makeSlot(13, 'Weedle', ['bug', 'poison'], { hp: 40, attack: 35, defense: 30, specialAttack: 20, specialDefense: 20, speed: 50 }),
      makeSlot(14, 'Kakuna', ['bug', 'poison'], { hp: 45, attack: 25, defense: 50, specialAttack: 25, specialDefense: 25, speed: 35 }),
      makeSlot(46, 'Paras', ['bug', 'grass'], { hp: 35, attack: 70, defense: 55, specialAttack: 45, specialDefense: 55, speed: 25 }),
      makeSlot(48, 'Venonat', ['bug', 'poison'], { hp: 60, attack: 55, defense: 50, specialAttack: 40, specialDefense: 55, speed: 45 }),
    ];

    const goodRating = calculateTeamRating(balancedTeam, 3, battles)!;
    const badRating = calculateTeamRating(redundantWeakTeam, 3, battles)!;

    expect(goodRating.isPartial).toBe(false);
    expect(goodRating.score).toBeGreaterThanOrEqual(7.8);
    expect(['S', 'A']).toContain(goodRating.rank);
    expect(goodRating.score).toBeGreaterThan(badRating.score + 3);
    expect(badRating.rank).toBe('C');
  });

  it('prevents incomplete teams (< 6) or teams with unevolved members from reaching Rank S', () => {
    const battles = getKeyBattlesForVersion('black-2');
    const partialWithUnevolved: TeamSlot[] = [
      makeSlot(501, 'Oshawott', ['water'], { hp: 55, attack: 55, defense: 45, specialAttack: 63, specialDefense: 45, speed: 45 }),
      makeSlot(448, 'Lucario', ['fighting', 'steel'], { hp: 70, attack: 110, defense: 70, specialAttack: 115, specialDefense: 70, speed: 90 }),
      makeSlot(181, 'Ampharos', ['electric'], { hp: 90, attack: 75, defense: 85, specialAttack: 115, specialDefense: 90, speed: 55 }),
      makeSlot(553, 'Krookodile', ['ground', 'dark'], { hp: 95, attack: 117, defense: 80, specialAttack: 65, specialDefense: 70, speed: 92 }),
      makeSlot(561, 'Sigilyph', ['psychic', 'flying'], { hp: 72, attack: 58, defense: 80, specialAttack: 103, specialDefense: 80, speed: 97 }),
    ];

    const rating = calculateTeamRating(partialWithUnevolved, 5, battles)!;
    expect(rating.isPartial).toBe(true);
    expect(rating.rank).not.toBe('S');
    expect(rating.score).toBeLessThanOrEqual(8.4);
  });

  it('maps score thresholds to S / A / B / C ranks', () => {
    expect(getRankFromScore(9.2)).toBe('S');
    expect(getRankFromScore(8.1)).toBe('A');
    expect(getRankFromScore(6.5)).toBe('B');
    expect(getRankFromScore(5.0)).toBe('C');
  });
});
