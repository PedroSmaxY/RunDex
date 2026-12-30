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

export interface PokemonSummary {
  id: number;
  name: string;
  displayName: string;
  sprite: string;
  types: PokemonTypeName[];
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
}

export interface OffensiveCoverageRow {
  type: PokemonTypeName;
  coveredByStab: boolean;
  coveredByMoves: boolean;
  coveredBy: Array<{
    pokemonName: string;
    source: string;
    kind: 'stab' | 'move';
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
  earliestStage?: CampaignStageId;
  availabilityDelta?: number; // 0 = available now, >0 = upcoming stages away
}

export interface SavedStateV1 {
  versionId: string;
  mode?: PlannerMode;
  currentStage?: CampaignStageId;
  team: Array<{
    pokemonId: number;
    moveSlugs: string[];
  }>;
  theme: 'dark' | 'light';
  locale: 'pt-BR';
}
