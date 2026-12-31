import type { CampaignStageId, GameMilestone } from '../../types';

const RB_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: "Prof. Oak's Lab" },
  { stageId: 'before-gym-1', levelCap: 14, bossName: 'Brock', unlockNote: 'Route 1–2, Route 22, Viridian Forest' },
  { stageId: 'before-gym-2', levelCap: 21, bossName: 'Misty', unlockNote: 'Mt. Moon, Route 3–4, Route 24–25' },
  { stageId: 'before-gym-3', levelCap: 24, bossName: 'Lt. Surge', unlockNote: 'HM01 Cut, S.S. Anne, Old Rod, Diglett Cave' },
  { stageId: 'before-gym-4', levelCap: 29, bossName: 'Erika', unlockNote: 'HM05 Flash, Rock Tunnel, Celadon, Pokémon Tower' },
  { stageId: 'before-gym-5', levelCap: 43, bossName: 'Koga', unlockNote: 'Poké Flute, Safari Zone, HM02 Fly, Good/Super Rod' },
  { stageId: 'before-gym-6', levelCap: 43, bossName: 'Sabrina', unlockNote: 'HM03 Surf, Silph Co., Saffron City, Fighting Dojo' },
  { stageId: 'before-gym-7', levelCap: 47, bossName: 'Blaine', unlockNote: 'Seafoam Islands, Cinnabar Fossils, Power Plant' },
  { stageId: 'before-gym-8', levelCap: 50, bossName: 'Giovanni', unlockNote: 'Viridian City Gym' },
  { stageId: 'before-league', levelCap: 65, bossName: 'Champion Blue', unlockNote: 'Route 23, Victory Road (Moltres), Indigo Plateau' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Post-Game', unlockNote: 'Cerulean Cave (Mewtwo Lv. 70)' },
];

const YELLOW_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: "Prof. Oak's Lab (Pikachu)" },
  { stageId: 'before-gym-1', levelCap: 12, bossName: 'Brock', unlockNote: 'Route 1–2, Route 22 (Mankey), Viridian Forest' },
  { stageId: 'before-gym-2', levelCap: 21, bossName: 'Misty', unlockNote: 'Mt. Moon, Bulbasaur & Charmander Gifts' },
  { stageId: 'before-gym-3', levelCap: 28, bossName: 'Lt. Surge', unlockNote: 'HM01 Cut, S.S. Anne, Old Rod, Diglett Cave' },
  { stageId: 'before-gym-4', levelCap: 32, bossName: 'Erika', unlockNote: 'Squirtle Gift, Rock Tunnel, Celadon, Pokémon Tower' },
  { stageId: 'before-gym-5', levelCap: 50, bossName: 'Koga', unlockNote: 'Poké Flute, Safari Zone, HM02 Fly, Good/Super Rod' },
  { stageId: 'before-gym-6', levelCap: 50, bossName: 'Sabrina', unlockNote: 'HM03 Surf, Silph Co., Saffron City, Fighting Dojo' },
  { stageId: 'before-gym-7', levelCap: 54, bossName: 'Blaine', unlockNote: 'Seafoam Islands, Cinnabar Fossils, Power Plant' },
  { stageId: 'before-gym-8', levelCap: 55, bossName: 'Giovanni', unlockNote: 'Viridian City Gym' },
  { stageId: 'before-league', levelCap: 65, bossName: 'Champion Blue', unlockNote: 'Route 23, Victory Road (Moltres), Indigo Plateau' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Post-Game', unlockNote: 'Cerulean Cave (Mewtwo Lv. 70)' },
];

const FRLG_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: "Prof. Oak's Lab" },
  { stageId: 'before-gym-1', levelCap: 14, bossName: 'Brock', unlockNote: 'Route 1–2, Viridian Forest' },
  { stageId: 'before-gym-2', levelCap: 21, bossName: 'Misty', unlockNote: 'Mt. Moon, Route 3–4, 24–25' },
  { stageId: 'before-gym-3', levelCap: 24, bossName: 'Lt. Surge', unlockNote: 'HM01 Cut, S.S. Anne, Diglett Cave' },
  { stageId: 'before-gym-4', levelCap: 29, bossName: 'Erika', unlockNote: 'Rock Tunnel, Celadon, Pokémon Tower' },
  { stageId: 'before-gym-5', levelCap: 43, bossName: 'Koga', unlockNote: 'Poké Flute, Safari Zone, Good/Super Rod' },
  { stageId: 'before-gym-6', levelCap: 43, bossName: 'Sabrina', unlockNote: 'Silph Co., Saffron City' },
  { stageId: 'before-gym-7', levelCap: 47, bossName: 'Blaine', unlockNote: 'HM03 Surf, Cinnabar, Power Plant' },
  { stageId: 'before-gym-8', levelCap: 50, bossName: 'Giovanni', unlockNote: 'Sevii Islands 1–3, Viridian Gym' },
  { stageId: 'before-league', levelCap: 63, bossName: 'Champion Blue', unlockNote: 'Victory Road, Indigo Plateau' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Post-Game', unlockNote: 'Cerulean Cave, Sevii Islands 4–7' },
];

const RS_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: "Prof. Birch's Lab" },
  { stageId: 'before-gym-1', levelCap: 15, bossName: 'Roxanne', unlockNote: 'Route 101–104, Petalburg Woods, HM01 Cut' },
  { stageId: 'before-gym-2', levelCap: 18, bossName: 'Brawly', unlockNote: 'Dewford Town, Granite Cave, Old Rod, HM05 Flash' },
  { stageId: 'before-gym-3', levelCap: 23, bossName: 'Wattson', unlockNote: 'Route 109–110, Mauville City' },
  { stageId: 'before-gym-4', levelCap: 28, bossName: 'Flannery', unlockNote: 'HM06 Rock Smash, Fiery Path, Meteor Falls, Jagged Pass' },
  { stageId: 'before-gym-5', levelCap: 31, bossName: 'Norman', unlockNote: 'Route 111 Desert, Fossils, Petalburg Gym' },
  { stageId: 'before-gym-6', levelCap: 33, bossName: 'Winona', unlockNote: 'HM03 Surf, HM02 Fly, Good Rod, New Mauville, Route 118–120' },
  { stageId: 'before-gym-7', levelCap: 42, bossName: 'Tate & Liza', unlockNote: 'Mt. Pyre, Safari Zone, Mossdeep, Super Rod' },
  { stageId: 'before-gym-8', levelCap: 43, bossName: 'Wallace', unlockNote: 'HM08 Dive, Seafloor Cavern, Cave of Origin, Sootopolis' },
  { stageId: 'before-league', levelCap: 58, bossName: 'Champion Steven', unlockNote: 'HM07 Waterfall, Victory Road, Ever Grande' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Post-Game', unlockNote: 'Sky Pillar, Battle Tower, Roaming Latios/Latias, Beldum' },
];

const EMERALD_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: "Prof. Birch's Lab" },
  { stageId: 'before-gym-1', levelCap: 15, bossName: 'Roxanne', unlockNote: 'Route 101–104, Petalburg Woods, HM01 Cut' },
  { stageId: 'before-gym-2', levelCap: 19, bossName: 'Brawly', unlockNote: 'Dewford Town, Granite Cave, Old Rod, HM05 Flash' },
  { stageId: 'before-gym-3', levelCap: 24, bossName: 'Wattson', unlockNote: 'Route 109–110, Mauville City' },
  { stageId: 'before-gym-4', levelCap: 29, bossName: 'Flannery', unlockNote: 'HM06 Rock Smash, Fiery Path, Meteor Falls, Jagged Pass' },
  { stageId: 'before-gym-5', levelCap: 31, bossName: 'Norman', unlockNote: 'Route 111 Desert, Mirage Tower, Petalburg Gym' },
  { stageId: 'before-gym-6', levelCap: 33, bossName: 'Winona', unlockNote: 'HM03 Surf, HM02 Fly, Good Rod, New Mauville, Route 118–120' },
  { stageId: 'before-gym-7', levelCap: 42, bossName: 'Tate & Liza', unlockNote: 'Mt. Pyre, Safari Zone, Mossdeep, Super Rod' },
  { stageId: 'before-gym-8', levelCap: 46, bossName: 'Juan', unlockNote: 'HM08 Dive, Sootopolis, Sky Pillar' },
  { stageId: 'before-league', levelCap: 58, bossName: 'Champion Wallace', unlockNote: 'HM07 Waterfall, Victory Road, Ever Grande' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Battle Frontier', unlockNote: 'Battle Frontier, Safari Expansion, Terra/Marine Cave, Beldum' },
];

const DP_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: 'Lake Verity' },
  { stageId: 'before-gym-1', levelCap: 14, bossName: 'Roark', unlockNote: 'Route 201–204, Oreburgh Mine, Old Rod' },
  { stageId: 'before-gym-2', levelCap: 22, bossName: 'Gardenia', unlockNote: 'HM06 Rock Smash, Valley Windworks, Eterna Forest' },
  { stageId: 'before-gym-3', levelCap: 30, bossName: 'Maylene', unlockNote: 'HM01 Cut, Wayward Cave, Hearthome, Route 209–210, Good Rod' },
  { stageId: 'before-gym-4', levelCap: 37, bossName: 'Crasher Wake', unlockNote: 'HM02 Fly, Great Marsh, Pastoria, Trophy Garden' },
  { stageId: 'before-gym-5', levelCap: 36, bossName: 'Fantina', unlockNote: 'HM05 Defog, Celestic Town, Hearthome Gym' },
  { stageId: 'before-gym-6', levelCap: 39, bossName: 'Byron', unlockNote: 'HM03 Surf, Iron Island, Fuego Ironworks, Canalave' },
  { stageId: 'before-gym-7', levelCap: 42, bossName: 'Candice', unlockNote: 'HM04 Strength, Route 216–217, Lake Acuity' },
  { stageId: 'before-gym-8', levelCap: 49, bossName: 'Volkner', unlockNote: 'HM08 Rock Climb, Spear Pillar, Lake Trio, Route 222' },
  { stageId: 'before-league', levelCap: 66, bossName: 'Champion Cynthia', unlockNote: 'HM07 Waterfall, Victory Road, Pokémon League' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Battle Zone', unlockNote: 'Super Rod, Stark Mountain, Turnback Cave, Snowpoint Temple' },
];

const PLATINUM_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: 'Lake Verity' },
  { stageId: 'before-gym-1', levelCap: 14, bossName: 'Roark', unlockNote: 'Route 201–204, Oreburgh Mine, Old Rod' },
  { stageId: 'before-gym-2', levelCap: 22, bossName: 'Gardenia', unlockNote: 'HM06 Rock Smash, Valley Windworks, Eterna Forest' },
  { stageId: 'before-gym-3', levelCap: 26, bossName: 'Fantina', unlockNote: 'HM01 Cut, Wayward Cave, Togepi Egg, Bebe Eevee, Rotom' },
  { stageId: 'before-gym-4', levelCap: 32, bossName: 'Maylene', unlockNote: 'HM05 Defog, Route 209–210, Good Rod, Veilstone Porygon' },
  { stageId: 'before-gym-5', levelCap: 37, bossName: 'Crasher Wake', unlockNote: 'HM02 Fly, Great Marsh, Pastoria, Trophy Garden' },
  { stageId: 'before-gym-6', levelCap: 41, bossName: 'Byron', unlockNote: 'HM03 Surf, Celestic Town, Iron Island, Fuego Ironworks' },
  { stageId: 'before-gym-7', levelCap: 44, bossName: 'Candice', unlockNote: 'HM04 Strength, Route 216–217, Lake Acuity' },
  { stageId: 'before-gym-8', levelCap: 50, bossName: 'Volkner', unlockNote: 'HM08 Rock Climb, Distortion World, Lake Trio, Route 222' },
  { stageId: 'before-league', levelCap: 62, bossName: 'Champion Cynthia', unlockNote: 'HM07 Waterfall, Victory Road, Pokémon League' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Battle Zone', unlockNote: 'Super Rod, Stark Mountain, Survival Area, Snowpoint Temple' },
];

const GSC_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: "Prof. Elm's Lab" },
  { stageId: 'before-gym-1', levelCap: 9, bossName: 'Falkner', unlockNote: 'Route 29–31, Sprout Tower, Dark Cave' },
  { stageId: 'before-gym-2', levelCap: 16, bossName: 'Bugsy', unlockNote: 'Route 32–33, Union Cave, Slowpoke Well, Old Rod' },
  { stageId: 'before-gym-3', levelCap: 20, bossName: 'Whitney', unlockNote: 'HM01 Cut, Ilex Forest, TM02 Headbutt, Goldenrod, Game Corner' },
  { stageId: 'before-gym-4', levelCap: 25, bossName: 'Morty', unlockNote: "Route 35–37, National Park, Sudowoodo, Burned Tower, Bill's Eevee" },
  { stageId: 'before-gym-5', levelCap: 30, bossName: 'Chuck', unlockNote: 'HM03 Surf, Olivine, Route 40–41, Cianwood, Good Rod' },
  { stageId: 'before-gym-6', levelCap: 35, bossName: 'Jasmine', unlockNote: 'HM02 Fly, Olivine Lighthouse, Olivine Gym' },
  { stageId: 'before-gym-7', levelCap: 31, bossName: 'Pryce', unlockNote: 'HM04 Strength, Route 42–43, Lake of Rage, Rocket HQ' },
  { stageId: 'before-gym-8', levelCap: 40, bossName: 'Clair', unlockNote: 'HM06 Whirlpool, HM07 Waterfall, Radio Tower, Ice Path' },
  { stageId: 'before-league', levelCap: 50, bossName: 'Champion Lance', unlockNote: "Dragon's Den, Tohjo Falls, Route 26–27, Victory Road, Indigo Plateau" },
  { stageId: 'post-game', levelCap: 100, bossName: 'Kanto & Red', unlockNote: '8 Kanto Gyms, Super Rod, Snorlax, Mt. Silver (Red Lv. 81)' },
];

const HGSS_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: "Prof. Elm's Lab" },
  { stageId: 'before-gym-1', levelCap: 13, bossName: 'Falkner', unlockNote: 'Route 29–31, Sprout Tower, Dark Cave' },
  { stageId: 'before-gym-2', levelCap: 17, bossName: 'Bugsy', unlockNote: 'Route 32–33, Union Cave, Slowpoke Well, Old Rod' },
  { stageId: 'before-gym-3', levelCap: 19, bossName: 'Whitney', unlockNote: 'HM01 Cut, Ilex Forest, Goldenrod, Game Corner' },
  { stageId: 'before-gym-4', levelCap: 25, bossName: 'Morty', unlockNote: 'Route 35–37, National Park, Pokéathlon, Burned Tower' },
  { stageId: 'before-gym-5', levelCap: 31, bossName: 'Chuck', unlockNote: 'HM03 Surf, Olivine, Route 40–41, Cianwood, Good Rod' },
  { stageId: 'before-gym-6', levelCap: 35, bossName: 'Jasmine', unlockNote: 'HM02 Fly, Route 47–48, Johto Safari Zone' },
  { stageId: 'before-gym-7', levelCap: 34, bossName: 'Pryce', unlockNote: 'HM04 Strength, Route 42–43, Lake of Rage, Rocket HQ' },
  { stageId: 'before-gym-8', levelCap: 41, bossName: 'Clair', unlockNote: "HM05 Whirlpool, HM07 Waterfall, Ice Path, Dragon's Den" },
  { stageId: 'before-league', levelCap: 50, bossName: 'Champion Lance', unlockNote: 'Tohjo Falls, Route 26–27, Victory Road, Indigo Plateau' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Kanto & Red', unlockNote: '8 Kanto Gyms, Super Rod, Cerulean Cave, Mt. Silver' },
];

const BW_BLACK_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: 'Nuvema Town (Prof. Juniper)' },
  { stageId: 'before-gym-1', levelCap: 14, bossName: 'Cilan / Chili / Cress', unlockNote: 'Route 1–2, Dreamyard, Elemental Monkey' },
  { stageId: 'before-gym-2', levelCap: 20, bossName: 'Lenora', unlockNote: 'HM01 Cut, Route 3, Wellspring Cave, Pinwheel Forest (Outside)' },
  { stageId: 'before-gym-3', levelCap: 23, bossName: 'Burgh', unlockNote: 'Pinwheel Forest (Inside), Castelia City' },
  { stageId: 'before-gym-4', levelCap: 27, bossName: 'Elesa', unlockNote: 'Route 4, Desert Resort, Relic Castle Fossils, Route 5 & 16' },
  { stageId: 'before-gym-5', levelCap: 31, bossName: 'Clay', unlockNote: 'Driftveil Drawbridge, Cold Storage' },
  { stageId: 'before-gym-6', levelCap: 35, bossName: 'Skyla', unlockNote: 'HM02 Fly, Route 6, Chargestone Cave, Route 7, Celestial Tower' },
  { stageId: 'before-gym-7', levelCap: 39, bossName: 'Brycen', unlockNote: 'HM03 Surf, Twist Mountain, Mistralton Cave, Route 17–18' },
  { stageId: 'before-gym-8', levelCap: 43, bossName: 'Drayden', unlockNote: 'Dragonspiral Tower, Route 8–9, Moor of Icirrus' },
  { stageId: 'before-league', levelCap: 54, bossName: 'N & Ghetsis', unlockNote: "Route 10, Victory Road, Elite Four (Lv. 50) & N's Castle" },
  { stageId: 'post-game', levelCap: 100, bossName: 'Post-Game', unlockNote: 'Eastern Unova, Super Rod, Giant Chasm, Black City' },
];

const BW_WHITE_MILESTONES: GameMilestone[] = BW_BLACK_MILESTONES.map((m) =>
  m.stageId === 'before-gym-8'
    ? { ...m, bossName: 'Iris' }
    : m.stageId === 'post-game'
      ? { ...m, unlockNote: 'Eastern Unova, Super Rod, Giant Chasm, White Forest' }
      : m,
);

const B2W2_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5, bossName: 'Aspertia City (Bianca)' },
  { stageId: 'before-gym-1', levelCap: 13, bossName: 'Cheren', unlockNote: 'Route 19–20, Floccesy Ranch' },
  { stageId: 'before-gym-2', levelCap: 18, bossName: 'Roxie', unlockNote: 'Virbank City, Virbank Complex' },
  { stageId: 'before-gym-3', levelCap: 24, bossName: 'Burgh', unlockNote: 'Castelia City, Sewers, Castelia Park' },
  { stageId: 'before-gym-4', levelCap: 30, bossName: 'Elesa', unlockNote: 'Route 4, Desert Resort, Lostlorn Forest' },
  { stageId: 'before-gym-5', levelCap: 33, bossName: 'Clay', unlockNote: 'Route 5, Driftveil, Relic Passage' },
  { stageId: 'before-gym-6', levelCap: 39, bossName: 'Skyla', unlockNote: 'HM03 Surf, Chargestone Cave, Celestial Tower' },
  { stageId: 'before-gym-7', levelCap: 48, bossName: 'Drayden', unlockNote: 'Reversal Mountain, Undella, Route 11–13' },
  { stageId: 'before-gym-8', levelCap: 51, bossName: 'Marlon', unlockNote: 'Marine Tube, Humilau, Seaside Cave, Route 22' },
  { stageId: 'before-league', levelCap: 59, bossName: 'Champion Iris', unlockNote: 'Giant Chasm, Route 23, Victory Road' },
  { stageId: 'post-game', levelCap: 100, bossName: 'Post-Game', unlockNote: 'Eastern/Southern Unova, Black Tower / White Treehollow' },
];

const GENERIC_MILESTONES: GameMilestone[] = [
  { stageId: 'starter', levelCap: 5 },
  { stageId: 'before-gym-1', levelCap: 14 },
  { stageId: 'before-gym-2', levelCap: 21 },
  { stageId: 'before-gym-3', levelCap: 25 },
  { stageId: 'before-gym-4', levelCap: 30 },
  { stageId: 'before-gym-5', levelCap: 37 },
  { stageId: 'before-gym-6', levelCap: 42 },
  { stageId: 'before-gym-7', levelCap: 46 },
  { stageId: 'before-gym-8', levelCap: 52 },
  { stageId: 'before-league', levelCap: 62 },
  { stageId: 'post-game', levelCap: 100 },
];

const MILESTONES_BY_VERSION: Record<string, GameMilestone[]> = {
  red: RB_MILESTONES,
  blue: RB_MILESTONES,
  yellow: YELLOW_MILESTONES,
  firered: FRLG_MILESTONES,
  leafgreen: FRLG_MILESTONES,
  ruby: RS_MILESTONES,
  sapphire: RS_MILESTONES,
  emerald: EMERALD_MILESTONES,
  diamond: DP_MILESTONES,
  pearl: DP_MILESTONES,
  platinum: PLATINUM_MILESTONES,
  gold: GSC_MILESTONES,
  silver: GSC_MILESTONES,
  crystal: GSC_MILESTONES,
  heartgold: HGSS_MILESTONES,
  soulsilver: HGSS_MILESTONES,
  black: BW_BLACK_MILESTONES,
  white: BW_WHITE_MILESTONES,
  'black-2': B2W2_MILESTONES,
  'white-2': B2W2_MILESTONES,
};

export function getMilestonesForVersion(versionId: string): GameMilestone[] {
  return MILESTONES_BY_VERSION[versionId] ?? GENERIC_MILESTONES;
}

export function getMilestoneInfo(versionId: string, stageId: CampaignStageId): GameMilestone {
  const list = getMilestonesForVersion(versionId);
  return list.find((m) => m.stageId === stageId) ?? list[list.length - 1];
}
