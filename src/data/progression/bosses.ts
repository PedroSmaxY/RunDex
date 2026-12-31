import type { CampaignStageId, PokemonTypeName } from '../../types';

export type BossRoleKey =
  | 'gym-1'
  | 'gym-2'
  | 'gym-3'
  | 'gym-4'
  | 'gym-5'
  | 'gym-6'
  | 'gym-7'
  | 'gym-8'
  | 'elite-4'
  | 'champion';

export interface KeyBattle {
  id: string;
  name: string;
  role: BossRoleKey;
  stageId: CampaignStageId;
  types: PokemonTypeName[];
  isLeague?: boolean;
}

const FRLG_KEY_BATTLES: KeyBattle[] = [
  { id: 'brock', name: 'Brock', role: 'gym-1', stageId: 'before-gym-1', types: ['rock', 'ground'] },
  { id: 'misty', name: 'Misty', role: 'gym-2', stageId: 'before-gym-2', types: ['water'] },
  { id: 'surge', name: 'Lt. Surge', role: 'gym-3', stageId: 'before-gym-3', types: ['electric'] },
  { id: 'erika', name: 'Erika', role: 'gym-4', stageId: 'before-gym-4', types: ['grass', 'poison'] },
  { id: 'koga', name: 'Koga', role: 'gym-5', stageId: 'before-gym-5', types: ['poison'] },
  { id: 'sabrina', name: 'Sabrina', role: 'gym-6', stageId: 'before-gym-6', types: ['psychic'] },
  { id: 'blaine', name: 'Blaine', role: 'gym-7', stageId: 'before-gym-7', types: ['fire'] },
  { id: 'giovanni', name: 'Giovanni', role: 'gym-8', stageId: 'before-gym-8', types: ['ground'] },
  { id: 'lorelei', name: 'Lorelei', role: 'elite-4', stageId: 'before-league', types: ['ice', 'water'], isLeague: true },
  { id: 'bruno', name: 'Bruno', role: 'elite-4', stageId: 'before-league', types: ['fighting', 'rock'], isLeague: true },
  { id: 'agatha', name: 'Agatha', role: 'elite-4', stageId: 'before-league', types: ['ghost', 'poison'], isLeague: true },
  { id: 'lance', name: 'Lance', role: 'elite-4', stageId: 'before-league', types: ['dragon', 'flying'], isLeague: true },
  { id: 'blue', name: 'Blue', role: 'champion', stageId: 'before-league', types: ['psychic', 'ground', 'flying'], isLeague: true },
];

const YELLOW_KEY_BATTLES: KeyBattle[] = FRLG_KEY_BATTLES.map((b) => {
  if (b.id === 'koga') return { ...b, types: ['poison', 'bug'] };
  if (b.id === 'blue') return { ...b, types: ['psychic', 'ground', 'grass'] };
  return b;
});

const RS_KEY_BATTLES: KeyBattle[] = [
  { id: 'roxanne', name: 'Roxanne', role: 'gym-1', stageId: 'before-gym-1', types: ['rock'] },
  { id: 'brawly', name: 'Brawly', role: 'gym-2', stageId: 'before-gym-2', types: ['fighting'] },
  { id: 'wattson', name: 'Wattson', role: 'gym-3', stageId: 'before-gym-3', types: ['electric', 'steel'] },
  { id: 'flannery', name: 'Flannery', role: 'gym-4', stageId: 'before-gym-4', types: ['fire'] },
  { id: 'norman', name: 'Norman', role: 'gym-5', stageId: 'before-gym-5', types: ['normal'] },
  { id: 'winona', name: 'Winona', role: 'gym-6', stageId: 'before-gym-6', types: ['flying'] },
  { id: 'tate-liza', name: 'Tate & Liza', role: 'gym-7', stageId: 'before-gym-7', types: ['psychic', 'rock'] },
  { id: 'wallace-gym', name: 'Wallace', role: 'gym-8', stageId: 'before-gym-8', types: ['water'] },
  { id: 'sidney', name: 'Sidney', role: 'elite-4', stageId: 'before-league', types: ['dark'], isLeague: true },
  { id: 'phoebe', name: 'Phoebe', role: 'elite-4', stageId: 'before-league', types: ['ghost'], isLeague: true },
  { id: 'glacia', name: 'Glacia', role: 'elite-4', stageId: 'before-league', types: ['ice', 'water'], isLeague: true },
  { id: 'drake', name: 'Drake', role: 'elite-4', stageId: 'before-league', types: ['dragon'], isLeague: true },
  { id: 'steven', name: 'Steven', role: 'champion', stageId: 'before-league', types: ['steel', 'rock', 'ground'], isLeague: true },
];

const EMERALD_KEY_BATTLES: KeyBattle[] = [
  { id: 'roxanne', name: 'Roxanne', role: 'gym-1', stageId: 'before-gym-1', types: ['rock'] },
  { id: 'brawly', name: 'Brawly', role: 'gym-2', stageId: 'before-gym-2', types: ['fighting'] },
  { id: 'wattson', name: 'Wattson', role: 'gym-3', stageId: 'before-gym-3', types: ['electric', 'steel'] },
  { id: 'flannery', name: 'Flannery', role: 'gym-4', stageId: 'before-gym-4', types: ['fire'] },
  { id: 'norman', name: 'Norman', role: 'gym-5', stageId: 'before-gym-5', types: ['normal'] },
  { id: 'winona', name: 'Winona', role: 'gym-6', stageId: 'before-gym-6', types: ['flying'] },
  { id: 'tate-liza', name: 'Tate & Liza', role: 'gym-7', stageId: 'before-gym-7', types: ['psychic', 'rock'] },
  { id: 'juan', name: 'Juan', role: 'gym-8', stageId: 'before-gym-8', types: ['water', 'dragon'] },
  { id: 'sidney', name: 'Sidney', role: 'elite-4', stageId: 'before-league', types: ['dark'], isLeague: true },
  { id: 'phoebe', name: 'Phoebe', role: 'elite-4', stageId: 'before-league', types: ['ghost'], isLeague: true },
  { id: 'glacia', name: 'Glacia', role: 'elite-4', stageId: 'before-league', types: ['ice', 'water'], isLeague: true },
  { id: 'drake', name: 'Drake', role: 'elite-4', stageId: 'before-league', types: ['dragon'], isLeague: true },
  { id: 'wallace', name: 'Wallace', role: 'champion', stageId: 'before-league', types: ['water'], isLeague: true },
];

const DP_KEY_BATTLES: KeyBattle[] = [
  { id: 'roark', name: 'Roark', role: 'gym-1', stageId: 'before-gym-1', types: ['rock'] },
  { id: 'gardenia', name: 'Gardenia', role: 'gym-2', stageId: 'before-gym-2', types: ['grass'] },
  { id: 'maylene', name: 'Maylene', role: 'gym-3', stageId: 'before-gym-3', types: ['fighting'] },
  { id: 'wake', name: 'Crasher Wake', role: 'gym-4', stageId: 'before-gym-4', types: ['water'] },
  { id: 'fantina', name: 'Fantina', role: 'gym-5', stageId: 'before-gym-5', types: ['ghost'] },
  { id: 'byron', name: 'Byron', role: 'gym-6', stageId: 'before-gym-6', types: ['steel'] },
  { id: 'candice', name: 'Candice', role: 'gym-7', stageId: 'before-gym-7', types: ['ice'] },
  { id: 'volkner', name: 'Volkner', role: 'gym-8', stageId: 'before-gym-8', types: ['electric'] },
  { id: 'aaron', name: 'Aaron', role: 'elite-4', stageId: 'before-league', types: ['bug'], isLeague: true },
  { id: 'bertha', name: 'Bertha', role: 'elite-4', stageId: 'before-league', types: ['ground'], isLeague: true },
  { id: 'flint', name: 'Flint', role: 'elite-4', stageId: 'before-league', types: ['fire'], isLeague: true },
  { id: 'lucian', name: 'Lucian', role: 'elite-4', stageId: 'before-league', types: ['psychic'], isLeague: true },
  { id: 'cynthia', name: 'Cynthia', role: 'champion', stageId: 'before-league', types: ['dragon', 'ground', 'water'], isLeague: true },
];

const PLATINUM_KEY_BATTLES: KeyBattle[] = [
  { id: 'roark', name: 'Roark', role: 'gym-1', stageId: 'before-gym-1', types: ['rock'] },
  { id: 'gardenia', name: 'Gardenia', role: 'gym-2', stageId: 'before-gym-2', types: ['grass'] },
  { id: 'fantina', name: 'Fantina', role: 'gym-3', stageId: 'before-gym-3', types: ['ghost'] },
  { id: 'maylene', name: 'Maylene', role: 'gym-4', stageId: 'before-gym-4', types: ['fighting'] },
  { id: 'wake', name: 'Crasher Wake', role: 'gym-5', stageId: 'before-gym-5', types: ['water'] },
  { id: 'byron', name: 'Byron', role: 'gym-6', stageId: 'before-gym-6', types: ['steel'] },
  { id: 'candice', name: 'Candice', role: 'gym-7', stageId: 'before-gym-7', types: ['ice'] },
  { id: 'volkner', name: 'Volkner', role: 'gym-8', stageId: 'before-gym-8', types: ['electric'] },
  { id: 'aaron', name: 'Aaron', role: 'elite-4', stageId: 'before-league', types: ['bug'], isLeague: true },
  { id: 'bertha', name: 'Bertha', role: 'elite-4', stageId: 'before-league', types: ['ground'], isLeague: true },
  { id: 'flint', name: 'Flint', role: 'elite-4', stageId: 'before-league', types: ['fire'], isLeague: true },
  { id: 'lucian', name: 'Lucian', role: 'elite-4', stageId: 'before-league', types: ['psychic'], isLeague: true },
  { id: 'cynthia', name: 'Cynthia', role: 'champion', stageId: 'before-league', types: ['dragon', 'ground', 'water'], isLeague: true },
];

const HGSS_KEY_BATTLES: KeyBattle[] = [
  { id: 'falkner', name: 'Falkner', role: 'gym-1', stageId: 'before-gym-1', types: ['flying'] },
  { id: 'bugsy', name: 'Bugsy', role: 'gym-2', stageId: 'before-gym-2', types: ['bug'] },
  { id: 'whitney', name: 'Whitney', role: 'gym-3', stageId: 'before-gym-3', types: ['normal'] },
  { id: 'morty', name: 'Morty', role: 'gym-4', stageId: 'before-gym-4', types: ['ghost', 'poison'] },
  { id: 'chuck', name: 'Chuck', role: 'gym-5', stageId: 'before-gym-5', types: ['fighting', 'water'] },
  { id: 'jasmine', name: 'Jasmine', role: 'gym-6', stageId: 'before-gym-6', types: ['steel', 'ground'] },
  { id: 'pryce', name: 'Pryce', role: 'gym-7', stageId: 'before-gym-7', types: ['ice', 'water', 'ground'] },
  { id: 'clair', name: 'Clair', role: 'gym-8', stageId: 'before-gym-8', types: ['dragon', 'water'] },
  { id: 'will', name: 'Will', role: 'elite-4', stageId: 'before-league', types: ['psychic', 'flying'], isLeague: true },
  { id: 'koga', name: 'Koga', role: 'elite-4', stageId: 'before-league', types: ['poison', 'bug'], isLeague: true },
  { id: 'bruno', name: 'Bruno', role: 'elite-4', stageId: 'before-league', types: ['fighting', 'rock'], isLeague: true },
  { id: 'karen', name: 'Karen', role: 'elite-4', stageId: 'before-league', types: ['dark', 'poison'], isLeague: true },
  { id: 'lance', name: 'Lance', role: 'champion', stageId: 'before-league', types: ['dragon', 'flying'], isLeague: true },
];

const BW_BLACK_KEY_BATTLES: KeyBattle[] = [
  { id: 'striaton-trio', name: 'Cilan / Chili / Cress', role: 'gym-1', stageId: 'before-gym-1', types: ['grass', 'fire', 'water'] },
  { id: 'lenora', name: 'Lenora', role: 'gym-2', stageId: 'before-gym-2', types: ['normal'] },
  { id: 'burgh', name: 'Burgh', role: 'gym-3', stageId: 'before-gym-3', types: ['bug'] },
  { id: 'elesa', name: 'Elesa', role: 'gym-4', stageId: 'before-gym-4', types: ['electric'] },
  { id: 'clay', name: 'Clay', role: 'gym-5', stageId: 'before-gym-5', types: ['ground'] },
  { id: 'skyla', name: 'Skyla', role: 'gym-6', stageId: 'before-gym-6', types: ['flying'] },
  { id: 'brycen', name: 'Brycen', role: 'gym-7', stageId: 'before-gym-7', types: ['ice'] },
  { id: 'drayden', name: 'Drayden', role: 'gym-8', stageId: 'before-gym-8', types: ['dragon'] },
  { id: 'shauntal', name: 'Shauntal', role: 'elite-4', stageId: 'before-league', types: ['ghost'], isLeague: true },
  { id: 'grimsley', name: 'Grimsley', role: 'elite-4', stageId: 'before-league', types: ['dark'], isLeague: true },
  { id: 'caitlin', name: 'Caitlin', role: 'elite-4', stageId: 'before-league', types: ['psychic'], isLeague: true },
  { id: 'marshal', name: 'Marshal', role: 'elite-4', stageId: 'before-league', types: ['fighting'], isLeague: true },
  { id: 'n-ghetsis', name: 'N & Ghetsis', role: 'champion', stageId: 'before-league', types: ['dragon', 'dark', 'steel'], isLeague: true },
];

const BW_WHITE_KEY_BATTLES: KeyBattle[] = BW_BLACK_KEY_BATTLES.map((b) =>
  b.id === 'drayden' ? { ...b, id: 'iris-gym', name: 'Iris' } : b,
);

const B2W2_KEY_BATTLES: KeyBattle[] = [
  { id: 'cheren', name: 'Cheren', role: 'gym-1', stageId: 'before-gym-1', types: ['normal'] },
  { id: 'roxie', name: 'Roxie', role: 'gym-2', stageId: 'before-gym-2', types: ['poison'] },
  { id: 'burgh', name: 'Burgh', role: 'gym-3', stageId: 'before-gym-3', types: ['bug'] },
  { id: 'elesa', name: 'Elesa', role: 'gym-4', stageId: 'before-gym-4', types: ['electric'] },
  { id: 'clay', name: 'Clay', role: 'gym-5', stageId: 'before-gym-5', types: ['ground'] },
  { id: 'skyla', name: 'Skyla', role: 'gym-6', stageId: 'before-gym-6', types: ['flying'] },
  { id: 'drayden', name: 'Drayden', role: 'gym-7', stageId: 'before-gym-7', types: ['dragon'] },
  { id: 'marlon', name: 'Marlon', role: 'gym-8', stageId: 'before-gym-8', types: ['water'] },
  { id: 'shauntal', name: 'Shauntal', role: 'elite-4', stageId: 'before-league', types: ['ghost'], isLeague: true },
  { id: 'grimsley', name: 'Grimsley', role: 'elite-4', stageId: 'before-league', types: ['dark'], isLeague: true },
  { id: 'caitlin', name: 'Caitlin', role: 'elite-4', stageId: 'before-league', types: ['psychic'], isLeague: true },
  { id: 'marshal', name: 'Marshal', role: 'elite-4', stageId: 'before-league', types: ['fighting'], isLeague: true },
  { id: 'iris', name: 'Iris', role: 'champion', stageId: 'before-league', types: ['dragon', 'steel', 'water'], isLeague: true },
];

const BATTLES_BY_VERSION: Record<string, KeyBattle[]> = {
  red: FRLG_KEY_BATTLES,
  blue: FRLG_KEY_BATTLES,
  yellow: YELLOW_KEY_BATTLES,
  firered: FRLG_KEY_BATTLES,
  leafgreen: FRLG_KEY_BATTLES,
  ruby: RS_KEY_BATTLES,
  sapphire: RS_KEY_BATTLES,
  emerald: EMERALD_KEY_BATTLES,
  diamond: DP_KEY_BATTLES,
  pearl: DP_KEY_BATTLES,
  platinum: PLATINUM_KEY_BATTLES,
  gold: HGSS_KEY_BATTLES,
  silver: HGSS_KEY_BATTLES,
  crystal: HGSS_KEY_BATTLES,
  heartgold: HGSS_KEY_BATTLES,
  soulsilver: HGSS_KEY_BATTLES,
  black: BW_BLACK_KEY_BATTLES,
  white: BW_WHITE_KEY_BATTLES,
  'black-2': B2W2_KEY_BATTLES,
  'white-2': B2W2_KEY_BATTLES,
};

export function getKeyBattlesForVersion(versionId: string): KeyBattle[] {
  return BATTLES_BY_VERSION[versionId] ?? [];
}
