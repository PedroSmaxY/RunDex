import { describe, expect, it } from 'vitest';
import {
  getActiveTypesForGeneration,
  getEffectiveDamageClass,
  getTypeMultiplier,
} from '../src/utils/typeChart';

describe('typeChart — historical generation rules & Physical/Special split', () => {
  it('excludes dark, steel, and fairy in Gen 1 and fairy in Gen 2–5', () => {
    const gen1 = getActiveTypesForGeneration(1);
    expect(gen1).toHaveLength(15);
    expect(gen1).not.toContain('dark');
    expect(gen1).not.toContain('steel');
    expect(gen1).not.toContain('fairy');

    const gen3 = getActiveTypesForGeneration(3);
    expect(gen3).toHaveLength(17);
    expect(gen3).toContain('dark');
    expect(gen3).toContain('steel');
    expect(gen3).not.toContain('fairy');

    const gen6 = getActiveTypesForGeneration(6);
    expect(gen6).toHaveLength(18);
    expect(gen6).toContain('fairy');
  });

  it('applies Gen 2–5 Steel resistances to Ghost and Dark, and Gen 6+ neutral', () => {
    expect(getTypeMultiplier('ghost', ['steel'], 3)).toBe(0.5);
    expect(getTypeMultiplier('dark', ['steel'], 5)).toBe(0.5);
    expect(getTypeMultiplier('ghost', ['steel'], 6)).toBe(1);
    expect(getTypeMultiplier('dark', ['steel'], 9)).toBe(1);
  });

  it('applies Gen 1 historical type quirks', () => {
    expect(getTypeMultiplier('ghost', ['psychic'], 1)).toBe(0);
    expect(getTypeMultiplier('ice', ['fire'], 1)).toBe(1);
    expect(getTypeMultiplier('bug', ['poison'], 1)).toBe(2);
    expect(getTypeMultiplier('poison', ['bug'], 1)).toBe(2);
  });

  it('resolves Gen 1–3 Physical/Special split by type and Gen 4+ by move class', () => {
    expect(getEffectiveDamageClass('ghost', 'special', 3)).toBe('physical');
    expect(getEffectiveDamageClass('ground', 'special', 3)).toBe('physical');
    expect(getEffectiveDamageClass('water', 'physical', 3)).toBe('special');
    expect(getEffectiveDamageClass('dark', 'physical', 3)).toBe('special');
    expect(getEffectiveDamageClass('psychic', 'status', 3)).toBe('status');

    expect(getEffectiveDamageClass('ghost', 'special', 4)).toBe('special');
    expect(getEffectiveDamageClass('water', 'physical', 4)).toBe('physical');
  });
});
