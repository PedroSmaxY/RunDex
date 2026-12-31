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

const SPECIAL_MOVE_NAMES: Record<string, string> = {
  'x-scissor': 'X-Scissor',
  'u-turn': 'U-turn',
  'v-create': 'V-create',
  'will-o-wisp': 'Will-O-Wisp',
  'double-edge': 'Double-Edge',
  'self-destruct': 'Self-Destruct',
  'mud-slap': 'Mud-Slap',
  'lock-on': 'Lock-On',
  'soft-boiled': 'Soft-Boiled',
  'wake-up-slap': 'Wake-Up Slap',
  'freeze-dry': 'Freeze-Dry',
  'power-up-punch': 'Power-Up Punch',
  'baby-doll-eyes': 'Baby-Doll Eyes',
  'topsy-turvy': 'Topsy-Turvy',
  'trick-or-treat': 'Trick-or-Treat',
  'forests-curse': "Forest's Curse",
  'kings-shield': "King's Shield",
  'lands-wrath': "Land's Wrath",
  'natures-madness': "Nature's Madness",
  'multi-attack': 'Multi-Attack',
  'hi-jump-kick': 'High Jump Kick',
  'roar-of-time': 'Roar of Time',
  'faint-attack': 'Feint Attack',
};

export function formatMoveName(slug: string): string {
  return SPECIAL_MOVE_NAMES[slug] ?? formatSlugTitle(slug);
}

/**
 * Localizes English supplemental encounter notes for PT-BR users while keeping
 * English notes verbatim in the EN locale.
 */
export function localizeEncounterNote(note: string | undefined, locale: string): string | undefined {
  if (!note || locale !== 'pt-BR') return note;

  return note
    .replace(/^Starter Pokémon received from (.+)$/i, 'Pokémon inicial recebido de $1')
    .replace(/^Starter Pokémon chosen from (.+)$/i, 'Pokémon inicial escolhido em $1')
    .replace(/^Starter Pokémon received at (.+)$/i, 'Pokémon inicial recebido em $1')
    .replace(/^Starter Pokémon from (.+)$/i, 'Pokémon inicial de $1')
    .replace(/^Starter Pokémon \((.+)\)$/i, 'Pokémon inicial ($1)')
    .replace(/^Gift Pokémon from (.+)$/i, 'Pokémon de presente de $1')
    .replace(/^Gift egg from (.+)$/i, 'Ovo de presente de $1')
    .replace(/^Egg gift from (.+)$/i, 'Ovo de presente de $1')
    .replace(/^Trade an? (.+?) in (.+)$/i, 'Troque um $1 em $2')
    .replace(/^Trade an? (.+?) for (.+)$/i, 'Troque um $1 por $2')
    .replace(/^Trade an? (.+)$/i, 'Troque um $1')
    .replace(/^Revive the (.+?) at (.+)$/i, 'Reviva o $1 em $2')
    .replace(/^Revive (.+?) at (.+)$/i, 'Reviva $1 em $2')
    .replace(/^Appears on Mondays\b/i, 'Aparece às segundas-feiras')
    .replace(/^Appears on Tuesdays\b/i, 'Aparece às terças-feiras')
    .replace(/^Appears on Wednesdays\b/i, 'Aparece às quartas-feiras')
    .replace(/^Appears on Thursdays\b/i, 'Aparece às quintas-feiras')
    .replace(/^Appears on Fridays\b/i, 'Aparece às sextas-feiras')
    .replace(/^Appears on Saturdays\b/i, 'Aparece aos sábados')
    .replace(/^Appears on Sundays\b/i, 'Aparece aos domingos')
    .replace(/\bexclusive\b/gi, 'exclusivo')
    .replace(/\bHidden Ability\b/g, 'Habilidade Oculta')
    .replace(/\bGame Corner prize\b/gi, 'Prêmio do Cassino (Game Corner)')
    .replace(/\bPost-game\b/gi, 'Pós-game')
    .replace(/\brequires Surf\b/gi, 'requer Surf')
    .replace(/\brequires Strength\b/gi, 'requer Strength')
    .replace(/\brequires Waterfall\b/gi, 'requer Waterfall')
    .replace(/\brequires Cut\b/gi, 'requer Cut')
    .replace(/\bGo-Goggles required\b/gi, 'requer Go-Goggles')
    .replace(/\bGuaranteed Hidden Ability\b/gi, 'Habilidade Oculta garantida');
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
