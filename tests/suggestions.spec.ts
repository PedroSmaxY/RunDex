import { describe, expect, it } from 'vitest';
import { getKeyBattlesForVersion } from '../src/data/progression/bosses';
import type { EvolutionProfile, PokemonSummary, TeamSlot } from '../src/types';
import { suggestGymCounters, suggestNextMembers } from '../src/utils/suggestions';

function makeMon(
  id: number,
  name: string,
  types: PokemonSummary['types'],
  bst = 480,
): PokemonSummary {
  const avg = Math.round(bst / 6);
  return {
    id,
    name: name.toLowerCase(),
    displayName: name,
    sprite: '',
    types,
    stats: {
      hp: avg,
      attack: avg,
      defense: avg,
      specialAttack: avg,
      specialDefense: avg,
      speed: avg,
    },
    baseStatTotal: bst,
  };
}

function makeSlot(mon: PokemonSummary): TeamSlot {
  return {
    pokemon: mon,
    selectedMoves: [],
    encounters: [],
    earliestStage: 'before-gym-1',
    earliestStageOrder: 1,
  };
}

describe('suggestions — team synergy, family blocking & gym counters', () => {
  it('blocks identical type combos, same evolutionary family, and duplicate starters', () => {
    const arcanine = makeMon(59, 'Arcanine', ['fire'], 555);
    const fearow = makeMon(22, 'Fearow', ['normal', 'flying'], 442);
    const venusaur = makeMon(3, 'Venusaur', ['grass', 'poison'], 525);

    const team = [makeSlot(venusaur), makeSlot(arcanine), makeSlot(fearow)];
    const candidates = [
      makeMon(136, 'Flareon', ['fire'], 525), // identical mono-fire combo -> blocked
      makeMon(21, 'Spearow', ['normal', 'flying'], 262), // same family as Fearow -> blocked
      makeMon(16, 'Pidgey', ['normal', 'flying'], 251), // identical normal/flying combo -> blocked
      makeMon(9, 'Blastoise', ['water'], 530), // second starter -> blocked
      makeMon(134, 'Vaporeon', ['water'], 525), // valid!
      makeMon(82, 'Magneton', ['electric', 'steel'], 465), // valid!
    ];

    const evoMap: Record<number, EvolutionProfile> = {
      22: {
        chainId: 8,
        pokemonId: 22,
        minLevel: 20,
        members: [
          { id: 21, name: 'Spearow', minLevel: 1, nextIds: [22] },
          { id: 22, name: 'Fearow', minLevel: 20, parentId: 21, nextIds: [] },
        ],
      },
    };

    const results = suggestNextMembers(team, candidates, 6, {
      generation: 3,
      mode: 'free',
      evolutionByPokemonId: evoMap,
      starterFamilyIds: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9]),
      keyBattles: getKeyBattlesForVersion('firered'),
    });

    const ids = results.map((r) => r.pokemon.id);
    expect(ids).not.toContain(136); // Flareon
    expect(ids).not.toContain(21); // Spearow
    expect(ids).not.toContain(16); // Pidgey
    expect(ids).not.toContain(9); // Blastoise
    expect(ids).toContain(134); // Vaporeon
    expect(ids).toContain(82); // Magneton
  });

  it('never suggests weak or same-type mirror Pokémon as Gym counters', () => {
    const brock = getKeyBattlesForVersion('firered').find((b) => b.id === 'brock')!;
    const misty = getKeyBattlesForVersion('firered').find((b) => b.id === 'misty')!;

    const brockCandidates = [
      makeMon(56, 'Mankey', ['fighting'], 305),
      makeMon(16, 'Pidgey', ['normal', 'flying'], 251), // 2x weak to Rock!
      makeMon(21, 'Spearow', ['normal', 'flying'], 262), // 2x weak to Rock!
    ];
    const brockCounters = suggestGymCounters([], brockCandidates, brock, 3, { generation: 3 });
    expect(brockCounters.map((c) => c.pokemon.id)).toEqual([56]);

    const mistyCandidates = [
      makeMon(43, 'Oddish', ['grass', 'poison'], 320),
      makeMon(129, 'Magikarp', ['water'], 200), // same-type mirror!
    ];
    const mistyCounters = suggestGymCounters([], mistyCandidates, misty, 3, { generation: 3 });
    expect(mistyCounters.map((c) => c.pokemon.id)).toEqual([43]);
  });
});
