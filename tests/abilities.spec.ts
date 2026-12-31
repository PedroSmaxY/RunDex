import { describe, expect, it } from 'vitest';
import type { PokemonMoveOption, TeamSlot } from '../src/types';
import { getRecommendedAbilities, getTopRecommendedAbility } from '../src/utils/abilities';

function makeSlot(
  id: number,
  types: TeamSlot['pokemon']['types'],
  abilities: TeamSlot['pokemon']['abilities'] = [],
  selectedMoves: PokemonMoveOption[] = [],
): TeamSlot {
  return {
    pokemon: {
      id,
      name: `poke-${id}`,
      displayName: `Poke ${id}`,
      sprite: '',
      types,
      abilities,
      stats: { hp: 80, attack: 80, defense: 80, specialAttack: 80, specialDefense: 80, speed: 80 },
      baseStatTotal: 480,
    },
    selectedMoves,
    encounters: [],
    earliestStage: 'before-gym-1',
    earliestStageOrder: 1,
    isPostGameOnly: false,
  };
}

describe('getRecommendedAbilities & team synergy', () => {
  const azumarill = [
    { slug: 'thick-fat', name: 'Thick Fat', isHidden: false },
    { slug: 'huge-power', name: 'Huge Power', isHidden: false },
    { slug: 'sap-sipper', name: 'Sap Sipper', isHidden: true },
  ];

  const arcanine = [
    { slug: 'intimidate', name: 'Intimidate', isHidden: false },
    { slug: 'flash-fire', name: 'Flash Fire', isHidden: false },
  ];

  const excadrill = [
    { slug: 'sand-rush', name: 'Sand Rush', isHidden: false },
    { slug: 'sand-force', name: 'Sand Force', isHidden: false },
    { slug: 'mold-breaker', name: 'Mold Breaker', isHidden: true },
  ];

  const scizor = [
    { slug: 'swarm', name: 'Swarm', isHidden: false },
    { slug: 'technician', name: 'Technician', isHidden: false },
  ];

  it('returns empty array for Gen 1 and Gen 2 where Abilities did not exist', () => {
    expect(getRecommendedAbilities(azumarill, 1)).toEqual([]);
    expect(getRecommendedAbilities(azumarill, 2)).toEqual([]);
    expect(getTopRecommendedAbility(azumarill, 2)).toBeNull();
  });

  it('hides Hidden Abilities in Gen 3–4 and recommends Huge Power over Thick Fat', () => {
    const res = getRecommendedAbilities(azumarill, 3);
    expect(res).toHaveLength(2);
    expect(res[0]).toMatchObject({ slug: 'huge-power', recommended: true, isHidden: false });
  });

  it('flips Arcanine from Intimidate to Flash Fire when 2+ teammates are weak to Fire', () => {
    // Baseline: Intimidate wins
    expect(getTopRecommendedAbility(arcanine, 5)?.slug).toBe('intimidate');

    // Team with 2 Fire-weak teammates (Grass + Steel) -> Flash Fire wins with 'fire' synergy
    const fireWeakTeam = [makeSlot(497, ['grass']), makeSlot(530, ['ground', 'steel'])];
    const top = getTopRecommendedAbility(arcanine, 5, { team: fireWeakTeam, pokemonId: 59 });
    expect(top).toMatchObject({ slug: 'flash-fire', synergyKey: 'fire' });
  });

  it('boosts Sand Rush when a teammate sets Sandstorm / Sand Stream', () => {
    const sandTeam = [
      makeSlot(248, ['rock', 'dark'], [{ slug: 'sand-stream', name: 'Sand Stream', isHidden: false }]),
    ];
    const top = getTopRecommendedAbility(excadrill, 5, { team: sandTeam, pokemonId: 530 });
    expect(top).toMatchObject({ slug: 'sand-rush', synergyKey: 'sand' });
  });

  it('flags move-combo synergy for Technician with low-BP moves like Bullet Punch', () => {
    const bulletPunch: PokemonMoveOption = {
      slug: 'bullet-punch',
      name: 'Bullet Punch',
      type: 'steel',
      power: 40,
      accuracy: 100,
      damageClass: 'physical',
      learnMethod: 'level-up',
      levelLearnedAt: 1,
    };
    const top = getTopRecommendedAbility(scizor, 4, { selectedMoves: [bulletPunch], pokemonId: 212 });
    expect(top).toMatchObject({ slug: 'technician', synergyKey: 'moves' });
  });
});
