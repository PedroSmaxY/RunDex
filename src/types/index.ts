export type PokemonTypeName =
  | 'normal'
  | 'fire'
  | 'water'
  | 'electric'
  | 'grass'
  | 'ice'
  | 'fighting'
  | 'poison'
  | 'ground'
  | 'flying'
  | 'psychic'
  | 'bug'
  | 'rock'
  | 'ghost'
  | 'dragon'
  | 'dark'
  | 'steel'
  | 'fairy';

export type CampaignStageId =
  | 'starter'
  | 'before-gym-1'
  | 'before-gym-2'
  | 'before-gym-3'
  | 'before-gym-4'
  | 'before-gym-5'
  | 'before-gym-6'
  | 'before-gym-7'
  | 'before-gym-8'
  | 'before-league'
  | 'post-game'
  | 'unmapped';

export type PlannerMode = 'free' | 'journey';

export interface GameMilestone {
  stageId: CampaignStageId;
  levelCap: number;
  bossName?: string;
  unlockNote?: string;
}

export interface GameVersion {
  id: string; // PokéAPI version slug (e.g. 'firered', 'emerald', 'platinum')
  name: string;
  generation: number;
  generationLabel: string;
  versionGroup: string; // PokéAPI version-group slug (e.g. 'firered-leafgreen')
  pokedexSlug: string; // PokéAPI pokedex slug (e.g. 'kanto', 'hoenn', 'extended-sinnoh')
  maxDexId: number; // Max national dex ID relevant to this version's generation
  accentColor: string;
  curated: boolean;
  hasTimeOrWeatherEncounters?: boolean;
  notes?: string;
}

export interface PokemonMoveOption {
  slug: string;
  name: string;
  type: PokemonTypeName;
  power: number | null;
  accuracy: number | null;
  damageClass: 'physical' | 'special' | 'status';
  learnMethod: 'level-up' | 'machine' | 'tutor' | 'egg';
  levelLearnedAt: number;
}

export interface PokemonAbilitySummary {
  slug: string;
  name: string;
  isHidden: boolean;
}

export interface PokemonSummary {
  id: number;
  name: string;
  displayName: string;
  sprite: string;
  types: PokemonTypeName[];
  abilities?: PokemonAbilitySummary[];
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  baseStatTotal: number;
}

export interface EncounterEntry {
  locationAreaSlug: string;
  locationName: string;
  method: string;
  chance: number;
  minLevel: number;
  maxLevel: number;
  stageId: CampaignStageId;
  stageOrder: number;
  stageLabelKey: string;
  note?: string;
  isPostGame: boolean;
  isGiftOrSpecial?: boolean;
  obtainedPokemonId?: number;
  obtainedPokemonName?: string;
  conditions: string[]; // e.g. 'time-day', 'time-night', 'swarm-yes'
}

export interface PokemonDetail extends PokemonSummary {
  encounters: EncounterEntry[];
  availableInVersion: boolean;
  earliestStage: CampaignStageId;
  earliestStageOrder: number;
  isPostGameOnly: boolean;
  moves: Array<{
    slug: string;
    name: string;
    learnMethod: 'level-up' | 'machine' | 'tutor' | 'egg';
    levelLearnedAt: number;
  }>;
}

export interface TeamSlot {
  pokemon: PokemonSummary;
  selectedMoves: PokemonMoveOption[];
  encounters: EncounterEntry[];
  earliestStage: CampaignStageId;
  earliestStageOrder: number;
  obtainedFromName?: string;
}

export interface DefensiveCoverageRow {
  type: PokemonTypeName;
  weak4x: number;
  weak2x: number;
  neutral: number;
  resistHalf: number;
  resistQuarter: number;
  immune: number;
  totalWeak: number;
  totalResistOrImmune: number;
  isAlert: boolean; // true when 3+ members are weak
  isWarning: boolean; // true when 2 members are weak and none resist/immune
  weakMembers: Array<{ id: number; name: string; sprite: string; mult: 2 | 4 }>;
  resistMembers: Array<{ id: number; name: string; sprite: string; mult: 0 | 0.25 | 0.5 }>;
}

export interface OffensiveCoverageRow {
  type: PokemonTypeName;
  coveredByStab: boolean;
  coveredByMoves: boolean;
  coveredBy: Array<{
    pokemonId: number;
    pokemonName: string;
    sprite: string;
    source: string;
    kind: 'stab' | 'move';
    isStab?: boolean;
  }>;
}

export interface EvolutionProfile {
  chainId: number;
  pokemonId: number;
  minLevel: number;
  members: Array<{
    id: number;
    name: string;
    minLevel: number;
    explicitMinLevel?: number;
    parentId?: number;
    nextIds: number[];
    trigger?: string;
    item?: string;
    heldItem?: string;
    minHappiness?: number;
    minAffection?: number;
    timeOfDay?: string;
    location?: string;
    knownMove?: string;
    knownMoveType?: string;
  }>;
}

export interface SuggestionResult {
  pokemon: PokemonSummary;
  score: number;
  coversWeaknesses: PokemonTypeName[];
  addsOffensiveCoverage: PokemonTypeName[];
  helpsAgainstBosses?: Array<{
    name: string;
    role: string;
    isCurrentGym?: boolean;
  }>;
  earliestStage?: CampaignStageId;
  availabilityDelta?: number; // 0 = available now, >0 = upcoming stages away
}

export interface PresetTeamMember {
  pokemonId: number;
  moves?: string[];
}

export type TeamRank = 'S' | 'A' | 'B' | 'C';

export interface TeamRatingResult {
  score: number; // 0.0 to 10.0
  rank: TeamRank;
  isPartial: boolean;
  pillars: {
    defense: number; // 0 to 2.5
    offense: number; // 0 to 2.5
    bosses: number; // 0 to 2.5
    balance: number; // 0 to 2.5
  };
}

export interface PresetTeam {
  id: string;
  versionIds: string[];
  titleKey: string;
  descriptionKey: string;
  starterId?: number;
  style?: 'balanced' | 'early-pace' | 'dream-team' | 'legendary';
  rating?: { score: number; rank: TeamRank };
  noTrade: boolean;
  hasLegendary?: boolean;
  members: PresetTeamMember[];
}

export type CampaignHmSlug = 'surf' | 'fly' | 'waterfall';

export interface HmHelperTip {
  pokemonId: number;
  pokemonName: string;
  hmMoves: string[];
  tipKey: string;
}

export interface VersionHmProfile {
  hasHms: boolean;
  coreHms: CampaignHmSlug[];
  helpers: HmHelperTip[];
}

export interface HmCoverageItem {
  slug: CampaignHmSlug;
  status: 'equipped' | 'learnable' | 'missing';
  ownerId?: number;
  ownerName?: string;
}

export interface SavedTeamMember {
  pokemonId: number;
  moveSlugs: string[];
}

export interface SavedVersionData {
  team: SavedTeamMember[];
  mode?: PlannerMode;
  currentStage?: CampaignStageId;
}

export interface SavedStateV1 {
  versionId: string;
  mode?: PlannerMode;
  currentStage?: CampaignStageId;
  considerHms?: boolean;
  team: SavedTeamMember[];
  versions?: Record<string, SavedVersionData>;
  theme: 'dark' | 'light';
  locale: 'pt-BR' | 'en';
}
