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
