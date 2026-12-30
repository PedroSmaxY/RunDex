import { afterEach, describe, expect, it, vi } from 'vitest';
import { getVersionById } from '../src/data/versions';
import {
  autoSuggestBestMoves,
  fetchCampaignEncountersWithPreEvolutions,
} from '../src/services/pokeapi';
import type { PokemonSummary } from '../src/types';

describe('evolutionAndMoves — branched ancestors & Gen 3 smart auto-moves', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('walks only true ancestors in branched chains (Vaporeon traces Eevee, not Jolteon/Flareon)', async () => {
    const fr = getVersionById('firered');

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/pokemon/134/encounters')) {
        return new Response(JSON.stringify([]), { status: 200 });
      }
      if (url.endsWith('/pokemon-species/134')) {
        return new Response(
          JSON.stringify({ evolution_chain: { url: 'https://pokeapi.co/api/v2/evolution-chain/67/' } }),
          { status: 200 },
        );
      }
      if (url.endsWith('/evolution-chain/67/')) {
        return new Response(
          JSON.stringify({
            id: 67,
            chain: {
              species: { name: 'eevee', url: 'https://pokeapi.co/api/v2/pokemon-species/133/' },
              evolution_details: [],
              evolves_to: [
                {
                  species: { name: 'vaporeon', url: 'https://pokeapi.co/api/v2/pokemon-species/134/' },
                  evolution_details: [{ min_level: null, item: { name: 'water-stone' } }],
                  evolves_to: [],
                },
                {
                  species: { name: 'jolteon', url: 'https://pokeapi.co/api/v2/pokemon-species/135/' },
                  evolution_details: [{ min_level: null, item: { name: 'thunder-stone' } }],
                  evolves_to: [],
                },
              ],
            },
          }),
          { status: 200 },
        );
      }
      if (url.endsWith('/pokemon/133/encounters')) {
        return new Response(JSON.stringify([]), { status: 200 });
      }
      return new Response(JSON.stringify({}), { status: 404 });
    });

    const resolved = await fetchCampaignEncountersWithPreEvolutions(134, fr);
    expect(resolved.obtainedFromName).toBe('Eevee');
    expect(resolved.stageId).toBe('before-gym-4');
    expect(resolved.encounters.every((e) => e.obtainedPokemonId === 133)).toBe(true);
  });

  it('penalizes drawback moves and aligns Gen 3 moves with ATK vs SPA', async () => {
    const fr = getVersionById('firered');
    const gengar: PokemonSummary = {
      id: 94,
      name: 'gengar',
      displayName: 'Gengar',
      sprite: '',
      types: ['ghost', 'poison'],
      stats: { hp: 60, attack: 65, defense: 60, specialAttack: 130, specialDefense: 75, speed: 110 },
      baseStatTotal: 500,
    };

    const movePayload: Record<string, { type: string; power: number; accuracy: number; damage_class: string }> = {
      explosion: { type: 'normal', power: 250, accuracy: 100, damage_class: 'physical' },
      'hyper-beam': { type: 'normal', power: 150, accuracy: 90, damage_class: 'special' },
      'focus-punch': { type: 'fighting', power: 150, accuracy: 100, damage_class: 'physical' },
      psychic: { type: 'psychic', power: 90, accuracy: 100, damage_class: 'special' },
      thunderbolt: { type: 'electric', power: 90, accuracy: 100, damage_class: 'special' },
      'giga-drain': { type: 'grass', power: 75, accuracy: 100, damage_class: 'special' },
      'shadow-ball': { type: 'ghost', power: 80, accuracy: 100, damage_class: 'special' },
    };

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/pokemon/94')) {
        return new Response(
          JSON.stringify({
            id: 94,
            name: 'gengar',
            sprites: { front_default: '' },
            types: [
              { slot: 1, type: { name: 'ghost' } },
              { slot: 2, type: { name: 'poison' } },
            ],
            stats: [
              { base_stat: 60, stat: { name: 'hp' } },
              { base_stat: 65, stat: { name: 'attack' } },
              { base_stat: 60, stat: { name: 'defense' } },
              { base_stat: 130, stat: { name: 'special-attack' } },
              { base_stat: 75, stat: { name: 'special-defense' } },
              { base_stat: 110, stat: { name: 'speed' } },
            ],
            moves: Object.keys(movePayload).map((slug) => ({
              move: { name: slug, url: '' },
              version_group_details: [
                {
                  level_learned_at: 0,
                  move_learn_method: { name: 'machine' },
                  version_group: { name: 'firered-leafgreen' },
                },
              ],
            })),
          }),
          { status: 200 },
        );
      }
      if (url.endsWith('/pokemon/94/encounters')) {
        return new Response(JSON.stringify([]), { status: 200 });
      }
      const moveMatch = url.match(/\/move\/([a-z-]+)$/);
      if (moveMatch && movePayload[moveMatch[1]]) {
        const m = movePayload[moveMatch[1]];
        return new Response(
          JSON.stringify({
            name: moveMatch[1],
            type: { name: m.type },
            power: m.power,
            accuracy: m.accuracy,
            damage_class: { name: m.damage_class },
          }),
          { status: 200 },
        );
      }
      return new Response(JSON.stringify({}), { status: 404 });
    });

    const picked = await autoSuggestBestMoves(gengar, fr);
    const slugs = picked.map((m) => m.slug);
    expect(slugs).toContain('psychic');
    expect(slugs).toContain('thunderbolt');
    expect(slugs).not.toContain('explosion');
    expect(slugs).not.toContain('hyper-beam');
    expect(slugs).not.toContain('focus-punch');
  });
});
