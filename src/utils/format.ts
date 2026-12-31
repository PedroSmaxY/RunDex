export function formatSlugTitle(slug: string): string {
  return slug
    .replace(/-area$/i, '')
    .split('-')
    .filter(Boolean)
    .map((part) => {
      if (part === 'mt') return 'Mt.';
      if (part === 'ss') return 'S.S.';
      if (/^[0-9]+f$/i.test(part)) return part.toUpperCase();
      if (/^b[0-9]+f$/i.test(part)) return part.toUpperCase();
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(' ');
}

export function formatPokemonName(name: string): string {
  const special: Record<string, string> = {
    'nidoran-f': 'Nidoran♀',
    'nidoran-m': 'Nidoran♂',
    'mr-mime': 'Mr. Mime',
    'mime-jr': 'Mime Jr.',
    'farfetchd': "Farfetch'd",
    'ho-oh': 'Ho-Oh',
    'porygon-z': 'Porygon-Z',
    'porygon2': 'Porygon2',
    'sirfetchd': "Sirfetch'd",
    'mr-rime': 'Mr. Rime',
    'jangmo-o': 'Jangmo-o',
    'hakamo-o': 'Hakamo-o',
    'kommo-o': 'Kommo-o',
    'type-null': 'Type: Null',
    'tapu-koko': 'Tapu Koko',
    'tapu-lele': 'Tapu Lele',
    'tapu-bulu': 'Tapu Bulu',
    'tapu-fini': 'Tapu Fini',
  };
  if (special[name]) return special[name];
  return formatSlugTitle(name);
}

export function extractIdFromUrl(url: string): number {
  const match = url.match(/\/([0-9]+)\/?$/);
  return match ? Number(match[1]) : 0;
}

export function getOfficialSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

export function getPixelSpriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

const VERSION_SPRITE_PATH: Record<string, string> = {
  red: 'versions/generation-i/red-blue/transparent',
  blue: 'versions/generation-i/red-blue/transparent',
  yellow: 'versions/generation-i/yellow/transparent',
  gold: 'versions/generation-ii/gold/transparent',
  silver: 'versions/generation-ii/silver/transparent',
  crystal: 'versions/generation-ii/crystal/transparent',
  ruby: 'versions/generation-iii/ruby-sapphire',
  sapphire: 'versions/generation-iii/ruby-sapphire',
  emerald: 'versions/generation-iii/emerald',
  firered: 'versions/generation-iii/firered-leafgreen',
  leafgreen: 'versions/generation-iii/firered-leafgreen',
  diamond: 'versions/generation-iv/diamond-pearl',
  pearl: 'versions/generation-iv/diamond-pearl',
  platinum: 'versions/generation-iv/platinum',
  heartgold: 'versions/generation-iv/heartgold-soulsilver',
  soulsilver: 'versions/generation-iv/heartgold-soulsilver',
  black: 'versions/generation-v/black-white',
  white: 'versions/generation-v/black-white',
  'black-2': 'versions/generation-v/black-white',
  'white-2': 'versions/generation-v/black-white',
};

export function getVersionSpriteUrl(id: number, versionId: string): string {
  const path = VERSION_SPRITE_PATH[versionId];
  if (!path) return getPixelSpriteUrl(id);
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${path}/${id}.png`;
}

const GEN5_ANIMATED_VERSIONS = new Set(['black', 'white', 'black-2', 'white-2']);

export function getAnimatedVersionSpriteUrl(id: number, versionId: string): string {
  if (!GEN5_ANIMATED_VERSIONS.has(versionId)) {
    return getVersionSpriteUrl(id, versionId);
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return getVersionSpriteUrl(id, versionId);
  }
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`;
}

/**
 * Safe scale for full-Dex sprites (always 1.0x so large Legendaries and tightly
 * cropped Gen 5 animated GIFs are never clipped).
 */
export function getGenerationSpriteScaleClass(_generation: number): string {
  return 'scale-100';
}

function getRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 0.5;
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const r = toLinear(parseInt(clean.slice(0, 2), 16));
  const g = toLinear(parseInt(clean.slice(2, 4), 16));
  const b = toLinear(parseInt(clean.slice(4, 6), 16));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastTextForHex(hex: string): '#0F172A' | '#FFFFFF' {
  const L = getRelativeLuminance(hex);
  const whiteContrast = 1.05 / (L + 0.05);
  const darkContrast = (L + 0.05) / 0.058;
  return darkContrast >= whiteContrast ? '#0F172A' : '#FFFFFF';
}

/**
 * Returns a WCAG-legible UI accent color for text, icons, and active pills
 * across both Studio Ivory (light) and PokéGear Slate (dark) themes.
 * Prevents very light versions (White, White 2, Yellow, Silver) from vanishing
 * in Light Mode and very dark versions (Black, Black 2) from vanishing in Dark Mode.
 */
export function getSafeVersionAccent(hex: string, theme: 'light' | 'dark'): string {
  const clean = hex.toLowerCase();
  if (theme === 'light') {
    if (clean === '#facc15' || clean === '#eab308') return '#B45309'; // Rich gold-amber for Yellow / HeartGold
    if (clean === '#e2e8f0' || clean === '#cbd5e1' || clean === '#94a3b8') return '#475569'; // Crisp steel for White / White 2 / Silver
    if (clean === '#38bdf8') return '#0284C7'; // Deeper sky for Diamond
    if (clean === '#e879f9') return '#A21CAF'; // Deeper magenta for Pearl
    if (clean === '#22c55e' || clean === '#10b981') return '#047857'; // Deeper emerald for LeafGreen / Emerald
    if (clean === '#06b6d4') return '#0E7490'; // Deeper cyan for Crystal
    return hex;
  }
  // Dark theme
  if (clean === '#0f172a' || clean === '#334155') return '#94A3B8'; // Crisp ice-steel for Black / Black 2
  if (clean === '#dc2626' || clean === '#ef4444') return '#F87171'; // Legible crimson on dark navy
  if (clean === '#2563eb') return '#60A5FA'; // Legible cobalt on dark navy
  return hex;
}
