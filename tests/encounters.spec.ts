import { describe, expect, it } from 'vitest';
import { resolveLocationStage } from '../src/data/progression';
import { aggregateMethodEncounters } from '../src/services/pokeapi';
import { formatMoveName, localizeEncounterNote } from '../src/utils/format';

describe('aggregateMethodEncounters', () => {
  it('strips Gen 4 default flags and optional Dual-Slot duplicates for normal encounters (Pearl Starly)', () => {
    const result = aggregateMethodEncounters([
      { chance: 20, min_level: 2, max_level: 2, condition_values: [{ name: 'swarm-no' }] },
      { chance: 10, min_level: 3, max_level: 3, condition_values: [{ name: 'time-morning' }] },
      { chance: 10, min_level: 3, max_level: 3, condition_values: [{ name: 'time-day' }] },
      { chance: 10, min_level: 3, max_level: 3, condition_values: [{ name: 'radar-off' }] },
      { chance: 5, min_level: 3, max_level: 3, condition_values: [] },
      { chance: 4, min_level: 2, max_level: 2, condition_values: [{ name: 'slot2-none' }] },
      { chance: 4, min_level: 2, max_level: 2, condition_values: [{ name: 'slot2-ruby' }] },
      { chance: 4, min_level: 2, max_level: 2, condition_values: [{ name: 'slot2-sapphire' }] },
      { chance: 4, min_level: 2, max_level: 2, condition_values: [{ name: 'slot2-emerald' }] },
      { chance: 4, min_level: 2, max_level: 2, condition_values: [{ name: 'slot2-leafgreen' }] },
      { chance: 1, min_level: 2, max_level: 2, condition_values: [{ name: 'radar-off' }] },
    ]);

    expect(result).toEqual({
      chance: 50,
      minLevel: 2,
      maxLevel: 3,
      conditions: [],
    });
  });

  it('keeps required time-only conditions and sums matching slots (Pearl Misdreavus)', () => {
    const result = aggregateMethodEncounters([
      { chance: 10, min_level: 10, max_level: 10, condition_values: [{ name: 'time-night' }] },
      { chance: 10, min_level: 11, max_level: 11, condition_values: [{ name: 'time-night' }] },
    ]);

    expect(result).toEqual({
      chance: 20,
      minLevel: 10,
      maxLevel: 11,
      conditions: ['time-night'],
    });
  });

  it('keeps Dual-Slot / Radar / Swarm requirements when no normal slot exists (Pearl Growlithe)', () => {
    const result = aggregateMethodEncounters([
      { chance: 4, min_level: 2, max_level: 2, condition_values: [{ name: 'slot2-firered' }] },
      { chance: 4, min_level: 2, max_level: 2, condition_values: [{ name: 'slot2-firered' }] },
    ]);

    expect(result).toEqual({
      chance: 8,
      minLevel: 2,
      maxLevel: 2,
      conditions: ['slot2-firered'],
    });
  });

  it('strips radio-off and avoids summing mutually exclusive Morning + Day chances (HGSS Pidgey)', () => {
    const result = aggregateMethodEncounters([
      { chance: 20, min_level: 2, max_level: 2, condition_values: [{ name: 'time-morning' }] },
      { chance: 20, min_level: 2, max_level: 2, condition_values: [{ name: 'time-day' }] },
      { chance: 30, min_level: 3, max_level: 3, condition_values: [{ name: 'time-morning' }, { name: 'radio-off' }] },
      { chance: 30, min_level: 3, max_level: 3, condition_values: [{ name: 'time-day' }, { name: 'radio-off' }] },
      { chance: 5, min_level: 4, max_level: 4, condition_values: [{ name: 'time-morning' }] },
      { chance: 5, min_level: 4, max_level: 4, condition_values: [{ name: 'time-day' }] },
    ]);

    expect(result).toEqual({
      chance: 55,
      minLevel: 2,
      maxLevel: 4,
      conditions: ['time-morning', 'time-day'],
    });
  });

  it('collapses full 3-time or 4-season sets into unconditional encounters', () => {
    const allTimes = aggregateMethodEncounters([
      { chance: 15, min_level: 2, max_level: 2, condition_values: [{ name: 'time-morning' }] },
      { chance: 15, min_level: 2, max_level: 2, condition_values: [{ name: 'time-day' }] },
      { chance: 15, min_level: 2, max_level: 2, condition_values: [{ name: 'time-night' }] },
    ]);
    expect(allTimes).toEqual({ chance: 15, minLevel: 2, maxLevel: 2, conditions: [] });

    const allSeasons = aggregateMethodEncounters([
      { chance: 20, min_level: 22, max_level: 24, condition_values: [{ name: 'season-spring' }] },
      { chance: 20, min_level: 22, max_level: 24, condition_values: [{ name: 'season-summer' }] },
      { chance: 20, min_level: 22, max_level: 24, condition_values: [{ name: 'season-autumn' }] },
      { chance: 20, min_level: 22, max_level: 24, condition_values: [{ name: 'season-winter' }] },
    ]);
    expect(allSeasons).toEqual({ chance: 20, minLevel: 22, maxLevel: 24, conditions: [] });
  });
});

describe('formatMoveName & localizeEncounterNote', () => {
  it('preserves official hyphenated move names', () => {
    expect(formatMoveName('x-scissor')).toBe('X-Scissor');
    expect(formatMoveName('u-turn')).toBe('U-turn');
    expect(formatMoveName('will-o-wisp')).toBe('Will-O-Wisp');
    expect(formatMoveName('double-edge')).toBe('Double-Edge');
    expect(formatMoveName('thunderbolt')).toBe('Thunderbolt');
  });

  it('localizes common English encounter notes in pt-BR while keeping EN verbatim', () => {
    expect(localizeEncounterNote('Starter Pokémon received from Bianca', 'pt-BR')).toBe(
      'Pokémon inicial recebido de Bianca',
    );
    expect(localizeEncounterNote('Starter Pokémon received from Bianca', 'en')).toBe(
      'Starter Pokémon received from Bianca',
    );
    expect(localizeEncounterNote('Trade a Cottonee in Black 2', 'pt-BR')).toBe(
      'Troque um Cottonee em Black 2',
    );
  });
});

describe('resolveLocationStage condition & method gates', () => {
  it('gates Gen 4 Dual-Slot, Poké Radar, Radio, and Swarm encounters on early routes to post-game', () => {
    expect(
      resolveLocationStage('pearl', 'sinnoh-route-201-area', 'walk', ['slot2-firered']).stageId,
    ).toBe('post-game');
    expect(
      resolveLocationStage('platinum', 'sinnoh-route-202-area', 'walk', ['radar-on']).stageId,
    ).toBe('post-game');
    expect(
      resolveLocationStage('pearl', 'sinnoh-route-201-area', 'walk', ['swarm-yes']).stageId,
    ).toBe('post-game');
    expect(
      resolveLocationStage('heartgold', 'johto-route-29-area', 'walk', ['radio-hoenn']).stageId,
    ).toBe('post-game');
  });

  it('keeps Gen 2 Swarms in main-game and enforces Honey Tree / SquirtBottle / Surf gates', () => {
    expect(
      resolveLocationStage('crystal', 'dark-cave-violet-city-entrance', 'walk', ['swarm-yes']).stageId,
    ).toBe('before-gym-1');
    expect(resolveLocationStage('platinum', 'sinnoh-route-205-south-towards-floaroma-town', 'honey-tree').stageId).toBe(
      'before-gym-2',
    );
    expect(resolveLocationStage('firered', 'pallet-town-area', 'surf').stageId).toBe('before-gym-6');
  });
});
