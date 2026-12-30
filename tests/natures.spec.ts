import { describe, expect, it } from 'vitest';
import { getRecommendedNatures } from '../src/utils/natures';

describe('natures — generation-aware campaign nature recommendations', () => {
  it('returns empty list for Gen 1 and Gen 2 where Natures did not exist', () => {
    const stats = { hp: 80, attack: 100, defense: 80, specialAttack: 60, specialDefense: 80, speed: 100 };
    expect(getRecommendedNatures(stats, 1)).toEqual([]);
    expect(getRecommendedNatures(stats, 2)).toEqual([]);
  });

  it('recommends Jolly/Adamant for fast physical attackers (e.g. Aerodactyl, Krookodile)', () => {
    const aerodactyl = { hp: 80, attack: 105, defense: 65, specialAttack: 60, specialDefense: 75, speed: 130 };
    const nats = getRecommendedNatures(aerodactyl, 3).map((n) => n.name);
    expect(nats).toEqual(['Jolly', 'Adamant']);
  });

  it('recommends Timid/Modest for fast special attackers (e.g. Starmie, Alakazam)', () => {
    const starmie = { hp: 60, attack: 75, defense: 85, specialAttack: 100, specialDefense: 85, speed: 115 };
    const nats = getRecommendedNatures(starmie, 5).map((n) => n.name);
    expect(nats).toEqual(['Timid', 'Modest']);
  });

  it('recommends Adamant/Careful for bulky slow physical tanks (e.g. Snorlax)', () => {
    const snorlax = { hp: 160, attack: 110, defense: 65, specialAttack: 65, specialDefense: 110, speed: 30 };
    const nats = getRecommendedNatures(snorlax, 3).map((n) => n.name);
    expect(nats).toEqual(['Adamant', 'Careful']);
  });

  it('avoids lowering secondary offensive stat on fast mixed attackers (e.g. Lucario)', () => {
    const lucario = { hp: 70, attack: 110, defense: 70, specialAttack: 115, specialDefense: 70, speed: 90 };
    const nats = getRecommendedNatures(lucario, 5);
    expect(nats[0].plus).toBe('SPE');
    expect(nats.every((n) => n.minus !== 'ATK' && n.minus !== 'SPA')).toBe(true);
  });
});
