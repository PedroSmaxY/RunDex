import { getVersionById } from '../versions';
import type { CampaignHmSlug, HmCoverageItem, HmHelperTip, TeamSlot, VersionHmProfile } from '../../types';

const WATERFALL_REQUIRED_VERSIONS = new Set([
  'gold',
  'silver',
  'crystal',
  'ruby',
  'sapphire',
  'emerald',
  'diamond',
  'pearl',
  'platinum',
  'heartgold',
  'soulsilver',
  'omega-ruby',
  'alpha-sapphire',
]);

const VERSION_HM_HELPERS: Record<string, HmHelperTip[]> = {
  red: [
    {
      pokemonId: 39,
      pokemonName: 'Jigglypuff',
      hmMoves: ['Flash', 'Strength'],
      tipKey: 'rby-jigglypuff',
    },
    {
      pokemonId: 98,
      pokemonName: 'Krabby',
      hmMoves: ['Cut', 'Strength', 'Surf'],
      tipKey: 'rby-krabby',
    },
  ],
  blue: [
    {
      pokemonId: 39,
      pokemonName: 'Jigglypuff',
      hmMoves: ['Flash', 'Strength'],
      tipKey: 'rby-jigglypuff',
    },
    {
      pokemonId: 98,
      pokemonName: 'Krabby',
      hmMoves: ['Cut', 'Strength', 'Surf'],
      tipKey: 'rby-krabby',
    },
  ],
  yellow: [
    {
      pokemonId: 39,
      pokemonName: 'Jigglypuff',
      hmMoves: ['Flash', 'Strength'],
      tipKey: 'rby-jigglypuff',
    },
    {
      pokemonId: 98,
      pokemonName: 'Krabby',
      hmMoves: ['Cut', 'Strength', 'Surf'],
      tipKey: 'rby-krabby',
    },
  ],
  firered: [
    {
      pokemonId: 46,
      pokemonName: 'Paras',
      hmMoves: ['Cut', 'Flash', 'Rock Smash'],
      tipKey: 'frlg-paras',
    },
    {
      pokemonId: 98,
      pokemonName: 'Krabby',
      hmMoves: ['Cut', 'Strength', 'Rock Smash'],
      tipKey: 'frlg-krabby',
    },
  ],
  leafgreen: [
    {
      pokemonId: 46,
      pokemonName: 'Paras',
      hmMoves: ['Cut', 'Flash', 'Rock Smash'],
      tipKey: 'frlg-paras',
    },
    {
      pokemonId: 98,
      pokemonName: 'Krabby',
      hmMoves: ['Cut', 'Strength', 'Rock Smash'],
      tipKey: 'frlg-krabby',
    },
  ],
  ruby: [
    {
      pokemonId: 264,
      pokemonName: 'Linoone',
      hmMoves: ['Cut', 'Strength', 'Rock Smash', 'Surf'],
      tipKey: 'rse-linoone',
    },
    {
      pokemonId: 320,
      pokemonName: 'Wailmer',
      hmMoves: ['Surf', 'Dive', 'Waterfall', 'Strength'],
      tipKey: 'rse-wailmer',
    },
  ],
  sapphire: [
    {
      pokemonId: 264,
      pokemonName: 'Linoone',
      hmMoves: ['Cut', 'Strength', 'Rock Smash', 'Surf'],
      tipKey: 'rse-linoone',
    },
    {
      pokemonId: 320,
      pokemonName: 'Wailmer',
      hmMoves: ['Surf', 'Dive', 'Waterfall', 'Strength'],
      tipKey: 'rse-wailmer',
    },
  ],
  emerald: [
    {
      pokemonId: 264,
      pokemonName: 'Linoone',
      hmMoves: ['Cut', 'Strength', 'Rock Smash', 'Surf'],
      tipKey: 'rse-linoone',
    },
    {
      pokemonId: 320,
      pokemonName: 'Wailmer',
      hmMoves: ['Surf', 'Dive', 'Waterfall', 'Strength'],
      tipKey: 'rse-wailmer',
    },
  ],
  diamond: [
    {
      pokemonId: 400,
      pokemonName: 'Bibarel',
      hmMoves: ['Cut', 'Rock Smash', 'Strength', 'Rock Climb'],
      tipKey: 'sinnoh-bibarel',
    },
    {
      pokemonId: 397,
      pokemonName: 'Staravia',
      hmMoves: ['Fly', 'Defog'],
      tipKey: 'sinnoh-staravia',
    },
  ],
  pearl: [
    {
      pokemonId: 400,
      pokemonName: 'Bibarel',
      hmMoves: ['Cut', 'Rock Smash', 'Strength', 'Rock Climb'],
      tipKey: 'sinnoh-bibarel',
    },
    {
      pokemonId: 397,
      pokemonName: 'Staravia',
      hmMoves: ['Fly', 'Defog'],
      tipKey: 'sinnoh-staravia',
    },
  ],
  platinum: [
    {
      pokemonId: 400,
      pokemonName: 'Bibarel',
      hmMoves: ['Cut', 'Rock Smash', 'Strength', 'Rock Climb'],
      tipKey: 'sinnoh-bibarel',
    },
    {
      pokemonId: 397,
      pokemonName: 'Staravia',
      hmMoves: ['Fly', 'Defog'],
      tipKey: 'sinnoh-staravia',
    },
  ],
  gold: [
    {
      pokemonId: 162,
      pokemonName: 'Furret',
      hmMoves: ['Cut', 'Strength', 'Surf'],
      tipKey: 'gsc-furret',
    },
    {
      pokemonId: 130,
      pokemonName: 'Gyarados',
      hmMoves: ['Surf', 'Waterfall', 'Whirlpool', 'Strength'],
      tipKey: 'gsc-gyarados',
    },
  ],
  silver: [
    {
      pokemonId: 162,
      pokemonName: 'Furret',
      hmMoves: ['Cut', 'Strength', 'Surf'],
      tipKey: 'gsc-furret',
    },
    {
      pokemonId: 130,
      pokemonName: 'Gyarados',
      hmMoves: ['Surf', 'Waterfall', 'Whirlpool', 'Strength'],
      tipKey: 'gsc-gyarados',
    },
  ],
  crystal: [
    {
      pokemonId: 162,
      pokemonName: 'Furret',
      hmMoves: ['Cut', 'Strength', 'Surf'],
      tipKey: 'gsc-furret',
    },
    {
      pokemonId: 130,
      pokemonName: 'Gyarados',
      hmMoves: ['Surf', 'Waterfall', 'Whirlpool', 'Strength'],
      tipKey: 'gsc-gyarados',
    },
  ],
  heartgold: [
    {
      pokemonId: 162,
      pokemonName: 'Furret',
      hmMoves: ['Cut', 'Strength', 'Rock Smash', 'Surf', 'Whirlpool'],
      tipKey: 'hgss-furret',
    },
    {
      pokemonId: 195,
      pokemonName: 'Quagsire',
      hmMoves: ['Surf', 'Waterfall', 'Whirlpool', 'Strength', 'Rock Smash', 'Flash'],
      tipKey: 'hgss-quagsire',
    },
  ],
  soulsilver: [
    {
      pokemonId: 162,
      pokemonName: 'Furret',
      hmMoves: ['Cut', 'Strength', 'Rock Smash', 'Surf', 'Whirlpool'],
      tipKey: 'hgss-furret',
    },
    {
      pokemonId: 195,
      pokemonName: 'Quagsire',
      hmMoves: ['Surf', 'Waterfall', 'Whirlpool', 'Strength', 'Rock Smash', 'Flash'],
      tipKey: 'hgss-quagsire',
    },
  ],
  black: [
    {
      pokemonId: 505,
      pokemonName: 'Watchog',
      hmMoves: ['Cut', 'Strength', 'Flash'],
      tipKey: 'bw-watchog',
    },
    {
      pokemonId: 581,
      pokemonName: 'Swanna',
      hmMoves: ['Surf', 'Fly', 'Dive'],
      tipKey: 'bw-swanna',
    },
  ],
  white: [
    {
      pokemonId: 505,
      pokemonName: 'Watchog',
      hmMoves: ['Cut', 'Strength', 'Flash'],
      tipKey: 'bw-watchog',
    },
    {
      pokemonId: 581,
      pokemonName: 'Swanna',
      hmMoves: ['Surf', 'Fly', 'Dive'],
      tipKey: 'bw-swanna',
    },
  ],
  'black-2': [
    {
      pokemonId: 505,
      pokemonName: 'Watchog',
      hmMoves: ['Cut', 'Strength', 'Flash'],
      tipKey: 'b2w2-watchog',
    },
    {
      pokemonId: 184,
      pokemonName: 'Azumarill',
      hmMoves: ['Strength', 'Surf', 'Waterfall'],
      tipKey: 'b2w2-azumarill',
    },
  ],
  'white-2': [
    {
      pokemonId: 505,
      pokemonName: 'Watchog',
      hmMoves: ['Cut', 'Strength', 'Flash'],
      tipKey: 'b2w2-watchog',
    },
    {
      pokemonId: 184,
      pokemonName: 'Azumarill',
      hmMoves: ['Strength', 'Surf', 'Waterfall'],
      tipKey: 'b2w2-azumarill',
    },
  ],
};

export function getVersionHmProfile(versionId: string): VersionHmProfile {
  const version = getVersionById(versionId);
  if (version.generation >= 7) {
    return {
      hasHms: false,
      coreHms: [],
      helpers: [],
    };
  }

  const coreHms: CampaignHmSlug[] = WATERFALL_REQUIRED_VERSIONS.has(versionId)
    ? ['surf', 'fly', 'waterfall']
    : ['surf', 'fly'];

  return {
    hasHms: true,
    coreHms,
    helpers: VERSION_HM_HELPERS[versionId] ?? [],
  };
}

export function evaluateTeamHmCoverage(
  team: TeamSlot[],
  versionId: string,
  learnableMovesByPokemonId: Record<number, Set<string>> = {},
): HmCoverageItem[] {
  const profile = getVersionHmProfile(versionId);
  if (!profile.hasHms) return [];

  return profile.coreHms.map((slug) => {
    // 1. Check if any team member already has this HM equipped in their 4 moves
    const equippedOwner = team.find((slot) =>
      slot.selectedMoves.some((m) => m.slug === slug),
    );
    if (equippedOwner) {
      return {
        slug,
        status: 'equipped',
        ownerId: equippedOwner.pokemon.id,
        ownerName: equippedOwner.pokemon.displayName,
      };
    }

    // 2. Check if any team member can learn this HM in this version
    const learnableOwner = team.find((slot) =>
      learnableMovesByPokemonId[slot.pokemon.id]?.has(slug),
    );
    if (learnableOwner) {
      return {
        slug,
        status: 'learnable',
        ownerId: learnableOwner.pokemon.id,
        ownerName: learnableOwner.pokemon.displayName,
      };
    }

    return {
      slug,
      status: 'missing',
    };
  });
}
