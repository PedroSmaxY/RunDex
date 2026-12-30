import type { PokemonSummary } from '../types';

export interface RecommendedNature {
  name: string;
  plus: 'ATK' | 'DEF' | 'SPA' | 'SPD' | 'SPE';
  minus: 'ATK' | 'DEF' | 'SPA' | 'SPD' | 'SPE';
}

export function getRecommendedNatures(
  stats: PokemonSummary['stats'],
  generation: number,
): RecommendedNature[] {
  // Natures were introduced in Generation 3 (Ruby/Sapphire/FireRed/LeafGreen/Emerald)
  if (generation < 3) return [];

  const { attack, specialAttack, defense, specialDefense, speed } = stats;
  const diff = attack - specialAttack;

  // Clearly Physical attacker
  if (diff >= 15) {
    if (speed >= 85) {
      return [
        { name: 'Jolly', plus: 'SPE', minus: 'SPA' },
        { name: 'Adamant', plus: 'ATK', minus: 'SPA' },
      ];
    }
    return [
      { name: 'Adamant', plus: 'ATK', minus: 'SPA' },
      defense >= specialDefense
        ? { name: 'Impish', plus: 'DEF', minus: 'SPA' }
        : { name: 'Careful', plus: 'SPD', minus: 'SPA' },
    ];
  }

  // Clearly Special attacker
  if (diff <= -15) {
    if (speed >= 85) {
      return [
        { name: 'Timid', plus: 'SPE', minus: 'ATK' },
        { name: 'Modest', plus: 'SPA', minus: 'ATK' },
      ];
    }
    return [
      { name: 'Modest', plus: 'SPA', minus: 'ATK' },
      defense >= specialDefense
        ? { name: 'Bold', plus: 'DEF', minus: 'ATK' }
        : { name: 'Calm', plus: 'SPD', minus: 'ATK' },
    ];
  }

  // Mixed attacker (avoid lowering the secondary offensive stat)
  if (speed >= 80) {
    const speedNature: RecommendedNature =
      defense >= specialDefense
        ? { name: 'Naive', plus: 'SPE', minus: 'SPD' }
        : { name: 'Hasty', plus: 'SPE', minus: 'DEF' };
    const offenseNature: RecommendedNature =
      attack >= specialAttack
        ? { name: 'Naughty', plus: 'ATK', minus: 'SPD' }
        : { name: 'Mild', plus: 'SPA', minus: 'DEF' };
    return [speedNature, offenseNature];
  }

  // Bulky / slower mixed Pokémon
  return attack >= specialAttack
    ? [
        { name: 'Adamant', plus: 'ATK', minus: 'SPA' },
        { name: 'Brave', plus: 'ATK', minus: 'SPE' },
      ]
    : [
        { name: 'Modest', plus: 'SPA', minus: 'ATK' },
        { name: 'Quiet', plus: 'SPA', minus: 'SPE' },
      ];
}
