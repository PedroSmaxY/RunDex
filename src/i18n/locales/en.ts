import type { TranslationDictionary } from '../types';

export const en: TranslationDictionary = {
  app: {
    title: 'RunDex',
    subtitle: 'Pokémon campaign team planner, version by version',
    curatedBadge: 'Curated route',
    autoFallbackBadge: 'PokéAPI fallback',
    exportJson: 'Export',
    importJson: 'Import',
    shareLink: 'Share',
    copiedLink: 'Link copied!',
    clearTeam: 'Clear team',
    themeLight: 'Light Mode',
    themeDark: 'Dark Mode',
    versionLabel: 'Game Version',
    selectVersionPlaceholder: 'Choose a version...',
    modeLabel: 'Mode',
    modeFree: 'Free Mode',
    modeJourney: 'Live Journey',
    currentMilestoneLabel: 'Current Milestone',
    levelCapLabel: 'Level Cap',
    footerNote: 'Data via PokéAPI • Independent fan project • Pokémon © Nintendo / Game Freak',
    builtBy: 'Built by',
    backToGames: 'Games',
    moreActions: 'More options',
    tabTeam: 'Team',
    tabCatalog: 'Catalog',
    tabCoverage: 'Coverage',
    tabRoutes: 'Routes',
  },
  home: {
    heroTitle: 'Build your campaign team',
    heroSubtitle:
      'Check where to catch each Pokémon, track Gym Level Caps, and balance your team coverage.',
    pillJourney: 'Live Journey',
    pillPresets: 'Preset Teams',
    pillRoutes: 'Maps & Routes',
    savedTeamsTitle: 'Continue your campaign',
    savedTeamsContinue: 'Continue',
    savedMilestoneLabel: 'Milestone: {boss} · Lv. {cap}',
    savedShareCopied: 'Link copied',
    savedDeleteBtn: 'Delete team',
    savedDeleteConfirm: 'Confirm',
    quickStartTitle: 'Quick start',
    quickStartSubtitle: 'Pick a game and click a starter to begin.',
    quickStartPickStarter: 'Start with',
    chooseGameTitle: 'Games',
    chooseGameSubtitle: 'Gen 1 to Gen 5 — pick the version you are playing.',
    generationLabel: 'Generation {gen}',
    regionAll: 'All',
    searchGamePlaceholder: 'Filter version...',
    noGamesFound: 'No game versions matched this filter.',
    presetsCount: '{count} presets',
    openPlanner: 'Open planner',
  },
  seo: {
    homeTitle: 'RunDex',
    homeDescription:
      'Build your ideal Pokémon campaign team, version by version, with exact routes, Level Caps, 18-type coverage, HMs, and curated preset teams.',
    plannerTitle: 'Pokémon {version} | RunDex',
    plannerDescription:
      'Plan your campaign team for Pokémon {version} ({generation}) with curated routes, Level Caps, 18-type coverage, HMs, and preset teams.',
  },
  filters: {
    title: 'Catalog & Filters',
    searchPlaceholder: 'Search by name or #Pokédex...',
    type1: 'Type 1',
    type2: 'Type 2',
    allTypes: 'All',
    typesFilterLabel: 'Types',
    typesFilterHint: 'Select up to 2 types',
    typesFilterAny: 'All types',
    journeyCompactTag: 'Up to {stage}',
    stageLabel: 'Availability',
    allStages: 'Entire campaign',
    showPostGame: 'Show post-game / exclusives',
    onlyAvailable: 'Only catchable in this version',
    suggestMember: 'Suggest Next Member',
    suggesting: 'Analyzing...',
    suggestionsTitle: 'Suggestions to balance your team',
    suggestionsSubtitle: 'Based on current defensive weaknesses and offensive gaps',
    availableNowTag: 'Available now',
    upcomingTag: 'In {steps} stage(s)',
    suggestionsNowHeader: 'Available now',
    suggestionsUpcomingHeader: 'Plan ahead',
    suggestionsGymHeader: 'Great for {label}',
    resistsPrefix: 'Resists:',
    coversPrefix: 'Covers:',
    helpsBossPrefix: 'Helps vs:',
    idealForCurrentGym: 'Ideal for {label}',
    noTradeEvosToggle: 'No trade evolutions',
    noSuggestions: 'Add at least 1 Pokémon to your team to get recommendations.',
    journeyFilterActive: 'Live Journey: filtering up to "{stage}" (Lv. {cap})',
    hydratingRoutes: 'Mapping campaign routes ({done}/{total})...',
    clearFilters: 'Clear filters',
    loadingCatalog: 'Loading Pokédex for this version...',
    emptyCatalog: 'No Pokémon matched these filters.',
    resultsCount: '{count} Pokémon listed',
    loadMore: 'Load more',
    showLess: 'Show less',
    addToTeam: 'Add',
    inTeam: 'In team',
    teamFull: 'Team full',
    filtersBtn: 'Filters',
    applyFilters: 'Show {count} Pokémon',
    postGameShort: 'Post-game',
  },
  team: {
    title: 'Your Team (6 Slots)',
    subtitle: 'Pick up to 4 moves per Pokémon or generate an automatic version-aware moveset',
    emptySlot: 'Empty slot',
    emptySlotHint: 'Pick from the catalog',
    emptySlotMobileHint: 'Tap to add',
    remove: 'Remove',
    movesBtn: 'Moves',
    autoMovesBtn: 'Auto',
    autoMovesLoading: 'Suggesting...',
    noMovesSelected: 'Default STAB (click Moves or Auto)',
    moveModalTitle: 'Select Moves',
    moveModalSubtitle: 'Pick up to 4 moves learned by level-up or TM/HM in this version',
    moveSearchPlaceholder: 'Search move...',
    selectedMovesCount: '{count}/4 selected',
    saveMoves: 'Save moves',
    cancel: 'Cancel',
    loadingMoves: 'Loading movepool from PokéAPI...',
    noMovesFound: 'No moves found.',
    bstLabel: 'BST',
    abilityLabel: 'Ability',
    levelLabel: 'Lv.',
    tmLabel: 'TM/HM',
    includeTmsLabel: 'Include TMs/HMs',
    evolveToBtn: 'Evolve → {name}',
    ratingLabel: 'Team Rating',
    ratingPartial: 'Partial',
    pillarDefense: 'Defense',
    pillarOffense: 'Offense',
    pillarBosses: 'Bosses',
    pillarBalance: 'Balance',
    hmToggleLabel: 'Campaign HMs',
    hmToggleOffHint: 'Battle-only mode (HMs off)',
    hmStatusEquipped: 'Equipped',
    hmStatusLearnable: 'learns',
    hmStatusMissing: 'Missing',
    hmHelperBtn: 'HM Helper',
    hmHelperTitle: 'Field move tip (Cut, Flash, Strength, Rock Smash)',
    hmHelperSubtitle:
      'Keep your main 6 movesets clean by storing an HM Helper in the PC for field obstacles:',
    hmHelperTips: {
      'rby-jigglypuff': 'Found on Route 3 — covers Flash and Strength in Gen 1 without wasting main team slots.',
      'rby-krabby': 'Fished with Good/Super Rod — great PC backup for Cut, Strength, and Surf mid/late-game.',
      'frlg-paras': 'Found early in Mt. Moon — covers Cut, Flash, and Rock Smash without wasting main team slots.',
      'frlg-krabby': 'Fished with Good Rod — great PC backup for Cut, Strength, and Rock Smash in mid/late-game.',
      'rse-linoone': 'Zigzagoon on Route 101/102 — covers Cut, Strength, Rock Smash, and Surf (plus Pickup items!).',
      'rse-wailmer': 'Fished with Good Rod anywhere in Hoenn — covers Surf, Dive, Waterfall, and Strength late-game.',
      'sinnoh-bibarel': 'Bidoof on Route 201 (before Gym 1) — the ultimate HM Helper: Cut, Rock Smash, Strength, Rock Climb, Surf, and Waterfall.',
      'sinnoh-staravia': 'Starly on Route 201 — easy backup for Fly and Defog without crowding your main team.',
      'gsc-furret': 'Sentret on Route 29 — covers Cut, Strength, and Surf without crowding your main team.',
      'gsc-gyarados': 'Guaranteed Red Gyarados at Lake of Rage — handles Surf, Waterfall, Whirlpool, and Strength in Gen 2.',
      'hgss-furret': 'Sentret on Route 29 — handles Cut, Strength, Rock Smash, Surf, and Whirlpool effortlessly.',
      'hgss-quagsire': 'Wooper on Route 32 — useful in battle and covers Surf, Waterfall, Whirlpool, Strength, Rock Smash, and Flash.',
      'bw-watchog': 'Patrat on Route 1 (before Gym 1) — covers Cut, Strength, and Flash without crowding your main team.',
      'bw-swanna': 'Ducklett on Driftveil Drawbridge — handles Surf, Fly, and Dive effortlessly whenever you explore Unova.',
      'b2w2-watchog': 'Patrat on Route 19/20 (before Gym 1) — covers Cut, Strength, and Flash whenever needed.',
      'b2w2-azumarill': 'Azurill at Floccesy Ranch — strong in battle and covers Strength, Surf, and Waterfall.',
    },
  },
  coverage: {
    title: 'Coverage Panel',
    defensiveTab: 'Team Defense',
    offensiveTab: 'Team Offense',
    defensiveExplainer:
      'If an enemy attacks with each type below, see who takes extra damage (2×/4×) and who resists or is immune.',
    offensiveExplainer:
      'Against each enemy type below, see who on your team hits Super Effective (2×) via STAB or coverage moves.',
    emptyState: 'Add Pokémon to your team to view defensive and offensive coverage.',
    alertBanner: 'Warning: {count} type(s) threaten 3+ Pokémon on your team',
    alertHint: 'Use "Suggest Next Member" to add a resistance or immunity.',
    warningBanner: 'Watch out (2 weak and nobody resists):',
    noAlerts: 'Great defense! No type threatens 3 or more members of your team.',
    nobodyResists: 'Nobody resists',
    filterAllTypes: 'All types',
    filterOnlyWeak: 'Weaknesses only',
    colType: 'Enemy attack',
    colWeak: 'Weak (2× / 4×)',
    colNeutral: 'Neutral',
    colResist: 'Resist / Immune',
    colImmune: 'Immune',
    colStatus: 'Status',
    weakBadge: 'CRITICAL',
    warningBadge: 'CAUTION',
    strongBadge: 'STRONG',
    safeBadge: 'OK',
    offensiveSummary: 'Types your team hits for Super Effective (2×) damage',
    missingCoverageTitle: 'Uncovered ({count} types):',
    fullCoverageBanner: 'Full offensive coverage! Your team hits every type for Super Effective damage.',
    coveredStab: 'STAB',
    coveredMove: 'Move',
    uncovered: 'Uncovered',
    coveredCountLabel: '{covered} types covered',
  },
  routes: {
    title: 'Capture Guide & Timeline',
    subtitle: 'Recommended capture order throughout the campaign',
    emptyState: 'Build your team above to see exactly where and when to catch each Pokémon.',
    timelineTitle: 'Journey Timeline',
    locationLabel: 'Location',
    methodLabel: 'Method',
    chanceLabel: 'Rate',
    levelRangeLabel: 'Level',
    stageLabel: 'Stage',
    noEncounterData: 'No wild encounter recorded in PokéAPI for this version.',
    noEncounterHint: 'May be a starter, evolution, in-game gift, trade, fossil, or unmapped encounter.',
    loadingEncounter: 'Fetching capture routes...',
    postGameTag: 'Post-game',
    giftTag: 'Gift / Special',
    exclusiveTag: 'Exclusive to other version',
    moreLocations: 'Show {count} more locations',
    moreLocationSingular: 'Show 1 more location',
    hideLocations: 'Hide extra locations',
    obtainViaLabel: 'Catch: {name}',
    viewTimeline: 'Timeline',
    viewMap: 'Region Map',
    mapTeamHint: 'Tap a pin to see which Pokémon in your team can be caught there.',
    mapSelectedLocation: 'Team Pokémon at this location',
    mapLegendCity: 'City',
    mapLegendTown: 'Town',
    mapLegendLandmark: 'Landmark',
    mapLegendCave: 'Cave',
  },
  stages: {
    starter: 'Starter',
    'before-gym-1': 'Before Gym 1',
    'before-gym-2': 'Before Gym 2',
    'before-gym-3': 'Before Gym 3',
    'before-gym-4': 'Before Gym 4',
    'before-gym-5': 'Before Gym 5',
    'before-gym-6': 'Before Gym 6',
    'before-gym-7': 'Before Gym 7',
    'before-gym-8': 'Before Gym 8',
    'before-league': 'Before Pokémon League',
    'post-game': 'Post-game',
    unmapped: 'Unmapped stage',
  },
  bossRoles: {
    'gym-1': 'Gym 1',
    'gym-2': 'Gym 2',
    'gym-3': 'Gym 3',
    'gym-4': 'Gym 4',
    'gym-5': 'Gym 5',
    'gym-6': 'Gym 6',
    'gym-7': 'Gym 7',
    'gym-8': 'Gym 8',
    'elite-4': 'Elite 4',
    champion: 'Champion',
  },
  types: {
    normal: 'Normal',
    fire: 'Fire',
    water: 'Water',
    electric: 'Electric',
    grass: 'Grass',
    ice: 'Ice',
    fighting: 'Fighting',
    poison: 'Poison',
    ground: 'Ground',
    flying: 'Flying',
    psychic: 'Psychic',
    bug: 'Bug',
    rock: 'Rock',
    ghost: 'Ghost',
    dragon: 'Dragon',
    dark: 'Dark',
    steel: 'Steel',
    fairy: 'Fairy',
  },
  methods: {
    walk: 'Tall grass / Walking',
    'dark-grass': 'Dark Grass (Doubles)',
    'grass-spots': 'Rustling Grass',
    'cave-spots': 'Dust Cloud (Cave)',
    'bridge-spots': 'Bridge Shadow',
    'surf-spots': 'Rippling Water (Surf)',
    'super-rod-spots': 'Rippling Water (Super Rod)',
    'good-rod-spots': 'Rippling Water (Good Rod)',
    'old-rod-spots': 'Rippling Water (Old Rod)',
    fishing: 'Fishing',
    'old-rod': 'Old Rod',
    'good-rod': 'Good Rod',
    'super-rod': 'Super Rod',
    surf: 'Surfing',
    'rock-smash': 'Rock Smash',
    headbutt: 'Headbutt',
    'headbutt-normal': 'Headbutt (Common Tree)',
    'headbutt-low': 'Headbutt (Rare Tree)',
    'headbutt-high': 'Headbutt (Common Tree)',
    'yellow-flowers': 'Yellow Flowers',
    'purple-flowers': 'Purple Flowers',
    'red-flowers': 'Red Flowers',
    'rough-terrain': 'Rough Terrain',
    'honey-tree': 'Honey Tree',
    'hidden-grotto': 'Hidden Grotto',
    'feebas-tile-fishing': 'Fishing (Feebas Tile)',
    'wailmer-pail': 'Wailmer Pail',
    safari: 'Safari Zone',
    phenomenon: 'Phenomenon',
    gift: 'In-game Gift',
    'gift-egg': 'Gift Egg',
    'only-one': 'Static Encounter',
    static: 'Static Encounter',
    pokeflute: 'Poké Flute',
    'squirt-bottle': 'Squirt Bottle',
    'devon-scope': 'Devon Scope',
    'roaming-grass': 'Roaming (grass)',
    'roaming-water': 'Roaming (water)',
    trade: 'In-game Trade',
    'npc-trade': 'In-game Trade',
    'game-corner': 'Game Corner',
    fossil: 'Fossil (Lab)',
    purchase: 'Purchase (NPC)',
  },
  conditions: {
    'time-morning': 'Morning',
    'time-day': 'Day',
    'time-night': 'Night',
    'season-spring': 'Spring',
    'season-summer': 'Summer',
    'season-autumn': 'Autumn',
    'season-winter': 'Winter',
    'swarm-yes': 'Swarm',
    'radar-on': 'Poké Radar',
    'slot2-ruby': 'Dual-Slot Ruby',
    'slot2-sapphire': 'Dual-Slot Sapphire',
    'slot2-emerald': 'Dual-Slot Emerald',
    'slot2-firered': 'Dual-Slot FireRed',
    'slot2-leafgreen': 'Dual-Slot LeafGreen',
    'radio-hoenn': 'Hoenn Sound',
    'radio-sinnoh': 'Sinnoh Sound',
  },
  pokedexModal: {
    mapTitle: 'Interactive Region Map',
    mapFallbackNote: 'Interactive visual map available for curated regions.',
    mapEmptyTitle: 'No wild encounters on the map',
    mapEmptySubtitle: 'Obtained via event, gift, trade, fossil, or evolution.',
    timeAny: 'Any time',
    weatherStandard: 'Standard weather',
    encountersTitle: 'Capture Locations in this Version',
    statsTitle: 'Base Stats',
    recommendedNatures: 'Recommended Natures',
    abilitiesTitle: 'Abilities',
    abilityRecommended: 'Recommended',
    abilityHidden: 'Hidden',
    abilitySynergy: {
      fire: 'Covers your team Fire weakness',
      water: 'Covers your team Water weakness',
      electric: 'Covers your team Electric weakness',
      ground: 'Covers your team Ground weakness',
      grass: 'Covers your team Grass weakness',
      ice: 'Covers your team Ice weakness',
      rain: 'Rain synergy with your team',
      sun: 'Sun synergy with your team',
      sand: 'Sandstorm synergy with your team',
      moves: 'Direct combo with equipped moves',
    },
    evolutionTitle: 'Evolution Line',
    evoBase: 'Base Form',
    evoTrade: 'Trade',
    evoHappiness: 'Friendship',
    exclusiveTitle: 'Exclusive to {version}',
    exclusiveDescription:
      'This Pokémon does not appear naturally in {current}. To use it here, trade from {version}.',
    unavailableMythicalNote: 'Mythical / Event-only: not naturally catchable in this version.',
    close: 'Close',
    inspectBtn: 'View details & map',
  },
  presets: {
    openBtn: 'Preset Teams',
    modalTitle: 'Curated Campaign Teams',
    modalSubtitle: 'Curated squads with optimal generation-legal movesets for this version',
    filterAll: 'All',
    filterCampaign: 'Campaign (No Legendaries)',
    filterNoTrade: 'No Trades',
    filterLegendary: 'Legendaries / OP',
    starterFilterLabel: 'Filter by starter:',
    allStartersOption: 'Best for each starter',
    moreVariationsBtn: 'See +{count} variations →',
    noTradeBadge: 'No Trades',
    withTradeBadge: 'With Trades',
    legendaryBadge: 'Legendaries / OP',
    earlyPaceBadge: 'Early-Game Pace',
    hmReadyBadge: 'Surf + Fly ✓',
    applyBtn: 'Load team',
    confirmReplaceBtn: 'Replace current team?',
    loadingBtn: 'Loading...',
    emptyVersionNote: 'No curated preset teams for this version yet.',
    titles: {
      'rb-venusaur': 'Balanced Venusaur (Red / Blue)',
      'rb-venusaur-early': 'Early-Pace Venusaur (Gen 1)',
      'rb-charizard': 'Classic Charizard (Red / Blue)',
      'rb-charizard-early': 'Early-Pace Charizard (Gen 1)',
      'rb-blastoise': 'Balanced Blastoise (Red / Blue)',
      'rb-blastoise-early': 'Early-Pace Blastoise (Gen 1)',
      'red-exclusives': 'Exclusives Arcanine & Electabuzz (Red)',
      'blue-exclusives': 'Exclusives Sandslash & Victreebel (Blue)',
      'yellow-ash-classic': 'Classic Pikachu & All 3 Starters (Yellow)',
      'yellow-pikachu-early': 'Early-Pace Pikachu (Yellow)',
      'yellow-pikachu-power': 'Raw Power Pikachu & Starmie (Yellow)',
      'rby-legendary-birds': 'Kanto Legendary Birds (Pre-League)',
      'rby-legendary-mewtwo': 'Supreme Mewtwo & Birds (Gen 1)',
      'fr-charizard': 'Classic Charizard',
      'fr-charizard-early': 'Early-Pace Charizard',
      'fr-charizard-alt': 'Fast & Offensive Charizard (FireRed)',
      'fr-venusaur': 'Balanced Venusaur (FireRed)',
      'fr-venusaur-early': 'Early-Pace Venusaur (FireRed)',
      'fr-venusaur-alt': 'Fast & Offensive Venusaur',
      'fr-blastoise': 'Offensive Blastoise (FireRed)',
      'fr-blastoise-early': 'Early-Pace Blastoise (FireRed)',
      'fr-blastoise-alt': 'Bulky & Control Blastoise',
      'lg-charizard': 'Classic Charizard (LeafGreen)',
      'lg-charizard-early': 'Early-Pace Charizard (LeafGreen)',
      'lg-charizard-alt': 'Fast & Offensive Charizard',
      'lg-venusaur': 'Balanced Venusaur (LeafGreen)',
      'lg-venusaur-early': 'Early-Pace Venusaur (LeafGreen)',
      'lg-venusaur-alt': 'Fast & Offensive Venusaur (LeafGreen)',
      'lg-blastoise': 'Offensive Blastoise (LeafGreen)',
      'lg-blastoise-early': 'Early-Pace Blastoise (LeafGreen)',
      'lg-blastoise-alt': 'Bulky & Control Blastoise (LeafGreen)',
      'frlg-dream-team': 'Kanto Dream Team (With Trades)',
      'frlg-legendary-campaign': 'Legendary Birds Campaign (Pre-League)',
      'fr-legendary-mewtwo': 'Supreme Mewtwo Squad (FireRed Post-Game)',
      'lg-legendary-mewtwo': 'Supreme Mewtwo Squad (LeafGreen Post-Game)',
      'rse-sceptile': 'Balanced Sceptile (Hoenn)',
      'rse-sceptile-early': 'Early-Pace Sceptile',
      'rse-sceptile-alt': 'Offense & Dragons Sceptile',
      'rse-blaziken': 'Classic Blaziken (Hoenn)',
      'rse-blaziken-early': 'Early-Pace Blaziken',
      'rse-blaziken-alt': 'Fast & Special Blaziken',
      'ruby-exclusives-blaziken': 'Ruby Exclusives (Blaziken)',
      'sapphire-exclusives-blaziken': 'Sapphire Exclusives (Blaziken)',
      'rse-swampert': 'Balanced Swampert (Hoenn)',
      'rse-swampert-early': 'Early-Pace Swampert',
      'rse-swampert-alt': 'Raw Power Swampert',
      'ruby-legendary-groudon': 'Supreme Groudon & Latios (Ruby)',
      'sapphire-legendary-kyogre': 'Supreme Kyogre & Latias (Sapphire)',
      'emerald-legendary-weather-trio': 'Full Weather Trio (Emerald)',
      'gsc-meganium': 'Balanced Meganium (Gold / Silver)',
      'gsc-meganium-early': 'Early-Pace Meganium (Johto)',
      'c-meganium': 'Crystal Stones Arcanine & Donphan',
      'gsc-typhlosion': 'Classic Typhlosion (Gold / Silver)',
      'gsc-typhlosion-early': 'Early-Pace Typhlosion (Johto)',
      'g-typhlosion': 'Exclusive Ursaring & Typhlosion (Gold)',
      's-typhlosion': 'Exclusives Skarmory & Donphan (Silver)',
      'c-typhlosion': 'Speed & Coverage Typhlosion (Crystal)',
      'gsc-feraligatr': 'Classic Feraligatr (Gold / Silver)',
      'gsc-feraligatr-early': 'Early-Pace Feraligatr (Johto)',
      'c-feraligatr': 'Crystal Stones Feraligatr',
      'g-legendary-hooh': 'Supreme Ho-Oh & Beasts (Gold)',
      's-legendary-lugia': 'Supreme Lugia & Beasts (Silver)',
      'c-legendary-suicune': 'Supreme Suicune & Dragonite (Crystal)',
      'hg-meganium': 'Balanced Meganium (HeartGold)',
      'hg-meganium-early': 'Early-Pace Meganium',
      'hg-meganium-alt': 'Raw Power Meganium (HeartGold)',
      'ss-meganium': 'Balanced Meganium (SoulSilver)',
      'ss-meganium-alt': 'Control & Power Meganium (SoulSilver)',
      'hg-typhlosion': 'Classic Typhlosion',
      'hg-typhlosion-early': 'Early-Pace Typhlosion',
      'hg-typhlosion-alt': 'Fast & Offensive Typhlosion (HeartGold)',
      'ss-typhlosion': 'Classic Typhlosion (SoulSilver)',
      'ss-typhlosion-alt': 'Bulky & Coverage Typhlosion (SoulSilver)',
      'hg-feraligatr': 'Offensive Feraligatr (HeartGold)',
      'hg-feraligatr-early': 'Early-Pace Feraligatr',
      'hg-feraligatr-alt': 'Speed & Dragon Feraligatr (HeartGold)',
      'ss-feraligatr': 'Offensive Feraligatr (SoulSilver)',
      'ss-feraligatr-alt': 'Power & Speed Feraligatr (SoulSilver)',
      'hgss-dream-team': 'Johto Dream Team (With Trades)',
      'hg-legendary-hooh': 'Johto Legendaries with Ho-Oh (HeartGold)',
      'ss-legendary-lugia': 'Johto Legendaries with Lugia (SoulSilver)',
      'bw-serperior': 'Balanced Serperior (Unova)',
      'bw-serperior-early': 'Early-Pace Serperior',
      'bw-serperior-black': 'Exclusives Gothitelle & Mandibuzz (Black)',
      'bw-serperior-white': 'Exclusives Reuniclus & Braviary (White)',
      'bw-emboar': 'Offensive Emboar (Unova)',
      'bw-emboar-early': 'Early-Pace Emboar',
      'bw-emboar-black': 'Exclusives Gothitelle & Mandibuzz (Black)',
      'bw-emboar-white': 'Exclusives Reuniclus & Braviary (White)',
      'bw-samurott': 'Versatile Samurott (Unova)',
      'bw-samurott-early': 'Early-Pace Samurott',
      'bw-samurott-black': 'Exclusives Gothitelle & Mandibuzz (Black)',
      'bw-samurott-white': 'Exclusives Reuniclus & Braviary (White)',
      'bw-swords-of-justice': 'Swords of Justice (Pre-League)',
      'bw-black-reshiram': 'Supreme Reshiram & Tornadus (Black)',
      'bw-white-zekrom': 'Supreme Zekrom & Thundurus (White)',
      'b2-serperior': 'Balanced Serperior (Black 2)',
      'b2-serperior-early': 'Early-Pace Serperior',
      'b2-serperior-alt': 'Sweepers & Setup Serperior',
      'b2-emboar': 'Offensive Emboar',
      'b2-emboar-early': 'Early-Pace Emboar',
      'b2-emboar-alt': 'Versatile & Special Emboar',
      'b2-samurott': 'Versatile Samurott (Black 2)',
      'b2-samurott-early': 'Early-Pace Samurott',
      'b2-samurott-alt': 'Raw Power Samurott',
      'w2-serperior': 'Balanced Serperior (White 2)',
      'w2-serperior-early': 'Early-Pace Serperior',
      'w2-serperior-alt': 'Sweepers & Setup Serperior (White 2)',
      'w2-emboar': 'Offensive Emboar (White 2)',
      'w2-emboar-early': 'Early-Pace Emboar (White 2)',
      'w2-emboar-alt': 'Fast & Offensive Emboar (White 2)',
      'w2-samurott': 'Versatile Samurott (White 2)',
      'w2-samurott-early': 'Early-Pace Samurott (Sigilyph & Excadrill)',
      'w2-samurott-alt': 'Control & Coverage Samurott (White 2)',
      'b2w2-swords-of-justice': 'Swords of Justice (Pre-League)',
      'b2-legendary-kyurem': 'Supreme Kyurem & Zekrom (Black 2)',
      'w2-legendary-kyurem': 'Supreme Kyurem & Reshiram (White 2)',
      'pt-torterra': 'Balanced Torterra (Platinum)',
      'sinnoh-torterra-early': 'Early-Pace Torterra (Sinnoh)',
      'pt-torterra-alt': 'Versatile & Special Torterra (Platinum)',
      'd-torterra': 'Exclusive Honchkrow & Torterra (Diamond)',
      'p-torterra': 'Exclusive Mismagius & Torterra (Pearl)',
      'pt-infernape': 'Classic Infernape (Platinum)',
      'sinnoh-infernape-early': 'Early-Pace Infernape (Sinnoh)',
      'pt-infernape-alt': 'Offense & Setup Infernape (Platinum)',
      'd-infernape': 'Exclusive Honchkrow & Infernape (Diamond)',
      'p-infernape': 'Exclusive Mismagius & Infernape (Pearl)',
      'pt-empoleon': 'Balanced Empoleon (Platinum)',
      'sinnoh-empoleon-early': 'Early-Pace Empoleon (Sinnoh)',
      'pt-empoleon-alt': 'Expanded Sinnoh Empoleon (Platinum)',
      'd-empoleon': 'Exclusive Skuntank & Empoleon (Diamond)',
      'p-empoleon': 'Exclusive Mismagius & Empoleon (Pearl)',
      'sinnoh-lake-trio': 'Lake Guardians (Pre-League)',
      'd-legendary-dialga': 'Supreme Dialga & Garchomp (Diamond / Platinum)',
      'p-legendary-palkia': 'Supreme Palkia & Garchomp (Pearl / Platinum)',
      'pt-legendary-giratina': 'Distortion World Giratina (Platinum)',
    },
    descriptions: {
      'rb-venusaur':
        'Nidoking (Earthquake + Blizzard), Jolteon, Lapras, Dodrio, and Snorlax (Amnesia + Body Slam) — classic no-trade Gen 1 squad.',
      'rb-venusaur-early':
        'Nidoking (Mt. Moon), Raichu (Viridian Forest), Fearow, Gyarados (Route 4), and Hypno (Route 11) come online super early.',
      'rb-charizard':
        'Nidoking, Raichu, Lapras (Ice Beam), Dodrio (Fly, since Charizard lacks Fly in RB), and Snorlax sweep the League.',
      'rb-charizard-early':
        'Nidoking, Raichu, Fearow, Vaporeon (Celadon), and Hypno (dominant Gen 1 Psychic) deliver smooth pacing.',
      'rb-blastoise':
        'Nidoking, Jolteon, Dodrio, Exeggutor (Sleep Powder + Psychic), and Snorlax form one of Red/Blue strongest squads.',
      'rb-blastoise-early':
        'Nidoking, Raichu, Fearow, Dugtrio (natural Earthquake), and Hypno clear every Kanto Gym effortlessly.',
      'red-exclusives':
        'Combines Red exclusives (Arcanine, Primeape, and Electabuzz) with Blastoise, Dodrio, and Snorlax.',
      'blue-exclusives':
        'Highlights Blue exclusives (Sandslash and Victreebel) alongside Charizard, Starmie (BoltBeam + Psychic), Dodrio, and Snorlax.',
      'yellow-ash-classic':
        'The iconic Yellow squad: Partner Pikachu + all 3 starter gifts (Venusaur, Fly Charizard, Blastoise) + Nidoking and Snorlax.',
      'yellow-pikachu-early':
        'Primeape (Route 22 beats Brock!), Nidoking, Fearow, Blastoise (Vermilion), and Dugtrio make Yellow a breeze.',
      'yellow-pikachu-power':
        'Starmie (Surf + Psychic + Ice Beam), Nidoking, Dodrio, Exeggutor, and Snorlax backing Partner Pikachu.',
      'rby-legendary-birds':
        'Zapdos, Articuno, and Moltres (Victory Road) + Starmie, Snorlax, and Nidoking — Gen 1 pre-League legendary squad.',
      'rby-legendary-mewtwo':
        'Gen 1 most broken Pokémon (Amnesia + Psychic Mewtwo) alongside Zapdos, Articuno, Starmie, Snorlax, and Dragonite.',
      'fr-charizard':
        'Complete no-trade squad with Vaporeon, Nidoking, Raichu, Snorlax, and Jynx covering every Gym and the Elite 4.',
      'fr-charizard-early':
        'Campaign-paced core: Primeape (Route 22) beats Brock, Raichu (Viridian Forest) beats Misty, Nidoking carries mid-game + Lapras and Exeggutor.',
      'fr-charizard-alt':
        'Gyarados (Dragon Dance), Jolteon, Aerodactyl, Vileplume, and Mr. Mime bring relentless offensive speed to the League.',
      'fr-venusaur':
        'Features FireRed-exclusive Arcanine alongside Lapras, Jolteon, Dodrio, and Snorlax for speed and bulk.',
      'fr-venusaur-early':
        'Scales right from Route 22 (Fearow & Primeape), adds Hypno (Route 11) and Vaporeon (Celadon), and finishes with exclusive Electabuzz.',
      'fr-venusaur-alt':
        'Gyarados, Jolteon, Aerodactyl, Jynx, and Flareon deliver top-tier physical and special coverage against the Elite 4.',
      'fr-blastoise':
        'Combines FireRed exclusives Arcanine, Vileplume, and Electabuzz with Nidoking and Aerodactyl for peak offense.',
      'fr-blastoise-early':
        'Fearow (Route 22) and Clefable carry early-game, Dugtrio crushes Lt. Surge, and Arcanine + Jolteon close out fast.',
      'fr-blastoise-alt':
        'Snorlax, Raichu, Exeggutor, Dodrio, and Flareon offer huge bulk and safe answers to every major boss.',
      'lg-charizard':
        'Uses LeafGreen exclusives Starmie and Victreebel with Nidoking, Jolteon, and Snorlax to sweep the League.',
      'lg-charizard-early':
        'Primeape and Raichu handle Brock and Misty early, Clefable joins at Mt. Moon, and exclusives Slowbro + Victreebel shine late-game.',
      'lg-charizard-alt':
        'Gyarados, Jolteon, Exeggutor, Aerodactyl, and Mr. Mime (Route 2 trade) form a fast, lethal squad.',
      'lg-venusaur':
        'Pairs LeafGreen exclusives Ninetales and Starmie with Dodrio, Snorlax, and Dugtrio for great defensive synergy.',
      'lg-venusaur-early':
        'Fearow and exclusive Sandslash (Route 4) carry early/mid-game, with Hypno, Lapras, and Jolteon closing out the Elite 4.',
      'lg-venusaur-alt':
        'Uses exclusive Magmar with Gyarados, Raichu, Jynx, and Aerodactyl for maximum offensive coverage.',
      'lg-blastoise':
        'Combines exclusives Magmar, Slowbro, and Victreebel with Jolteon and Dragonite in a rock-solid team.',
      'lg-blastoise-early':
        'Fearow (Route 22) and Dugtrio shine in early Gyms while exclusive Ninetales, Jolteon, and Snorlax carry to the Champion.',
      'lg-blastoise-alt':
        'Snorlax, Jolteon, Exeggutor, Dodrio, and exclusive Ninetales control long boss fights effortlessly.',
      'frlg-dream-team':
        'Peak raw power with trade evolutions (Alakazam, Gengar, Machamp) alongside Charizard, Lapras, and Dragonite.',
      'frlg-legendary-campaign':
        'All 3 Legendary Birds (Zapdos, Articuno, Moltres) catchable before the League + Nidoking, Snorlax, and Lapras.',
      'fr-legendary-mewtwo':
        'FireRed ultimate squad: Mewtwo, Zapdos, Articuno, Dragonite, Snorlax, and Vaporeon.',
      'lg-legendary-mewtwo':
        'LeafGreen ultimate squad: Mewtwo, Zapdos, Articuno, Dragonite, Snorlax, and Starmie.',
      'rse-sceptile':
        'Complete Hoenn no-trade squad: Gardevoir, Swellow (Facade/Guts), Hariyama, Camerupt, and Walrein with Surf + Fly + Waterfall.',
      'rse-sceptile-early':
        'Nearly complete before Gym 3: Gardevoir (Route 102), Swellow (Route 104), Hariyama (Granite Cave), Gyarados (Dewford), and Manectric (Route 110).',
      'rse-sceptile-alt':
        'Salamence, Milotic, Magneton, Absol, and Torkoal bring elite offensive power against the Elite 4 and Champion.',
      'rse-blaziken':
        'Gardevoir, Breloom, Manectric, Flygon, and Walrein form a classic balanced squad with full HM coverage.',
      'rse-blaziken-early':
        'Built super early: Breloom (Petalburg Woods), Swellow (Route 104), Aggron (Granite Cave), Tentacruel (Dewford), and Manectric (Route 110).',
      'rse-blaziken-alt':
        'Starmie, Crobat, Flygon, Magneton, and fossil Armaldo combine blistering speed with physical and special coverage.',
      'ruby-exclusives-blaziken':
        'Highlights Ruby exclusives (Shiftry, Zangoose, Solrock) alongside Flygon and Walrein to beat Steven.',
      'sapphire-exclusives-blaziken':
        'Highlights Sapphire exclusives (Ludicolo, Sableye, Lunatone) alongside Flygon and Manectric with full coverage.',
      'rse-swampert':
        'Hoenn strongest starter backed by Gardevoir, Breloom, Swellow, Manectric, and Torkoal with zero critical weaknesses.',
      'rse-swampert-early':
        'Fast pace from start to finish: Breloom, Swellow, Hariyama, Crobat, and Manectric all join before Flannery.',
      'rse-swampert-alt':
        'Salamence, Slaking, Heracross, Magneton, and Ninetales unleash massive damage through the Pokémon League.',
      'ruby-legendary-groudon':
        'Groudon (Drought + Solar Beam), Latios, Rayquaza, and Metagross with Milotic and Breloom in Ruby ultimate squad.',
      'sapphire-legendary-kyogre':
        'Kyogre (Drizzle + 100% Thunder), Latias, Rayquaza, and Metagross with Ludicolo and Blaziken in Sapphire ultimate squad.',
      'emerald-legendary-weather-trio':
        'Rayquaza (catchable pre-Gym 8 in Emerald), Kyogre, Groudon, Latios, Metagross, and Registeel in the definitive legendary squad.',
      'hg-meganium':
        'Uses exclusive Arcanine with Red Gyarados, Ampharos, Crobat, and Quagsire — full Surf, Fly, and Waterfall coverage with no trades.',
      'hg-meganium-early':
        'Assembled very early in Johto: Ampharos & Quagsire (Route 32), Heracross (Azalea Headbutt), Crobat, and Espeon (Bill Eevee).',
      'hg-meganium-alt':
        'Combines exclusives Arcanine and Donphan with Lapras (Union Cave), Heracross, and Dragonite to crush Clair and Lance.',
      'ss-meganium':
        'Uses exclusives Ninetales and Skarmory with Red Gyarados, Ampharos, and Quagsire for maximum defensive solidity.',
      'ss-meganium-alt':
        'Pairs exclusives Ninetales and Ursaring with Lapras, Crobat, and Espeon for huge physical and special League power.',
      'gsc-meganium':
        'Ampharos (ThunderPunch + FirePunch), Lapras (Ice Beam), Crobat, Heracross, and Espeon with zero post-game stone locks.',
      'gsc-meganium-early':
        'Quagsire (Route 32), Fearow, Heracross (Headbutt), Hypno (Route 34), and Magneton build a fast core in any Gen 2 version.',
      'c-meganium':
        'Leverages Crystal pre-League evolution stones (Arcanine & Jolteon) alongside Lapras, Crobat, and morning Route 46 Donphan.',
      'gsc-typhlosion':
        'ThunderPunch Typhlosion + Ampharos, Lapras, Crobat, Heracross, and Espeon cruise through every Gym and Champion Lance.',
      'gsc-typhlosion-early':
        'Quagsire (Earthquake), Crobat, Heracross, Espeon, and Magneton deliver fast pacing and zero stone dependencies.',
      'g-typhlosion':
        'Pairs Gold-exclusive Ursaring with Ampharos, Lapras, Fearow, and Espeon for massive physical and special output.',
      's-typhlosion':
        'Combines Silver-exclusives Skarmory and Donphan with Ampharos, Lapras, and Espeon for rock-solid defense vs Lance.',
      'c-typhlosion':
        'Magneton (Tri Attack in Crystal), Lapras, Crobat, Donphan, and Espeon form a fast, breeding-free squad.',
      'gsc-feraligatr':
        'Feraligatr (Surf + Ice Punch), Ampharos, Crobat, Heracross, Espeon, and Miltank (Body Slam + Milk Drink) dominate Johto.',
      'gsc-feraligatr-early':
        'Fearow, Heracross, Espeon, Magneton, and Hypno (Route 34 with Ice + Fire Punch) come online early and handle Lance.',
      'c-feraligatr':
        'Arcanine (Pokégear Fire Stone), Magneton, Crobat, Donphan, and Espeon maximize Crystal exclusive perks.',
      'g-legendary-hooh':
        'Ho-Oh (Tin Tower pre-League in Gold), Raikou, and Entei alongside Red Gyarados, Lapras, and Heracross.',
      's-legendary-lugia':
        'Lugia (Whirl Islands pre-League in Silver), Raikou, and Entei alongside Skarmory, Donphan, and Lapras.',
      'c-legendary-suicune':
        'Suicune (Tin Tower in Crystal), Raikou, Entei, and the ExtremeSpeed Dratini evolved into Dragonite + Arcanine and Espeon.',
      'hg-typhlosion':
        'Classic no-trade squad with Ampharos, Lapras, Heracross, Crobat, and Mamoswine to dismantle Lance.',
      'hg-typhlosion-early':
        'Scales from early Johto with Ampharos, Quagsire, Heracross, Crobat, and Espeon — all available before Gym 4.',
      'hg-typhlosion-alt':
        'Gyarados (Dragon Dance), Jolteon, exclusive Donphan, Starmie, and Dragonite bring peak speed and offense.',
      'ss-typhlosion':
        'Uses exclusives Ursaring and Skarmory with Ampharos, Lapras, and Espeon to dominate every Gym and the Elite 4.',
      'ss-typhlosion-alt':
        'Lanturn, Mamoswine, Heracross, exclusive Skarmory, and Slowbro deliver impressive bulk and reliable boss answers.',
      'hg-feraligatr':
        'Combines exclusive Arcanine with Ampharos, Heracross, Crobat, and Mamoswine in one of HeartGold best no-trade teams.',
      'hg-feraligatr-early':
        'Ampharos, Heracross, Crobat, Nidoking (Route 35 + Moon Stone), and Espeon form a fast complete mid-game squad.',
      'hg-feraligatr-alt':
        'Exclusives Arcanine and Donphan join Jolteon, Espeon, and Dragonite to breeze through the Pokémon League.',
      'ss-feraligatr':
        'Brings exclusives Ninetales and Skarmory with Ampharos, Heracross, and Mamoswine for top defensive and offensive synergy.',
      'ss-feraligatr-alt':
        'Ninetales, Ursaring, Jolteon, Crobat, and Dragonite deliver full coverage and huge power vs Clair and Champion Lance.',
      'hgss-dream-team':
        'Maximum Johto raw power with trade evolutions (Alakazam, Gengar, Scizor) + Feraligatr, Crobat, and Mamoswine.',
      'hg-legendary-hooh':
        'Ho-Oh (Bell Tower pre-League), Raikou, and Entei alongside Red Gyarados, Lapras, and Heracross in HeartGold.',
      'ss-legendary-lugia':
        'Lugia (Whirl Islands pre-League), Raikou, and Entei alongside Red Gyarados, Lapras, and Tyranitar in SoulSilver.',
      'bw-serperior':
        'Darmanitan, Krookodile, Jellicent, Galvantula (Compound Eyes Thunder), and Archeops (Plume Fossil) form a lethal Surf + Fly Unova team.',
      'bw-serperior-early':
        'Nearly complete before Gym 4: Excadrill (Wellspring), Seismitoad (Pinwheel), Darmanitan, Sigilyph, and Scrafty (Desert Resort).',
      'bw-serperior-black':
        'Combines exclusives Gothitelle and Mandibuzz with Chandelure, Excadrill, and Jellicent to dominate the Elite 4, N, and Ghetsis.',
      'bw-serperior-white':
        'Combines exclusives Reuniclus and Braviary with Chandelure, Excadrill, and Jellicent in one of White strongest squads.',
      'bw-emboar':
        'Krookodile, Jellicent, Galvantula, Sigilyph, and Haxorus bring overwhelming offense against the Elite 4 and Ghetsis.',
      'bw-emboar-early':
        'Excadrill (Wellspring), Seismitoad (Pinwheel), Zebstrika (Route 3), Lilligant (Pinwheel/trade), and Archeops (Fossil) shine early.',
      'bw-emboar-black':
        'Pairs exclusives Gothitelle and Mandibuzz with Excadrill, Carracosta (Cover Fossil), and Galvantula.',
      'bw-emboar-white':
        'Pairs exclusives Reuniclus and Braviary with Excadrill, Carracosta (Cover Fossil), and Galvantula.',
      'bw-samurott':
        'Darmanitan, Excadrill, Galvantula, Sigilyph, and Haxorus — Unova heaviest hitters with Surf + Fly.',
      'bw-samurott-early':
        'Lilligant (Pinwheel/trade) + Darmanitan, Krookodile, Scrafty, and Archeops (Desert Resort / Fossil) build a blazing early core.',
      'bw-samurott-black':
        'Features exclusives Gothitelle and Mandibuzz alongside Chandelure, Krookodile, and Levitate Eelektross.',
      'bw-samurott-white':
        'Features exclusives Reuniclus and Braviary alongside Chandelure, Krookodile, and Levitate Eelektross.',
      'bw-swords-of-justice':
        'Cobalion, Terrakion, and Virizion catchable pre-League + Chandelure, Jellicent, and Archeops.',
      'bw-black-reshiram':
        "Pokémon Black signature legendaries — Reshiram (N's Castle) and Tornadus — with Excadrill, Jellicent, Galvantula, and Haxorus.",
      'bw-white-zekrom':
        "Pokémon White signature legendaries — Zekrom (N's Castle) and Thundurus — with Chandelure, Jellicent, Reuniclus, and Haxorus.",
      'b2-serperior':
        'Lucario, Darmanitan, Jellicent, Magnezone, and exclusive Mandibuzz (Route 4) — complete Surf + Fly no-trade Unova team.',
      'b2-serperior-early':
        'Nearly finished before Gym 4: Azumarill (Floccesy), Arcanine (Virbank), Crobat & Espeon (Castelia) + Krookodile (Desert Resort).',
      'b2-serperior-alt':
        'Volcarona (Quiver Dance), Excadrill (Swords Dance), Haxorus (Dragon Dance), Vaporeon, and Crobat sweep the League with Surf + Fly.',
      'b2-emboar':
        'Krookodile, Magnezone, Vaporeon, Sigilyph, and Haxorus bring explosive power against the Elite 4 and Champion Iris.',
      'b2-emboar-early':
        'Ampharos & Azumarill (Floccesy Ranch) join before Gym 1, Crobat in Castelia, Lilligant (Route 4 trade), and Excadrill.',
      'b2-emboar-alt':
        'Lucario, Jellicent, Galvantula, Flygon, and Espeon deliver huge defensive and offensive versatility.',
      'b2-samurott':
        'Volcarona (Relic Castle), Excadrill, Lucario, Galvantula, and exclusive Mandibuzz (Route 4) with wide coverage.',
      'b2-samurott-early':
        'Ampharos (Floccesy), Arcanine (Virbank), Crobat (Castelia) + Scrafty and Krookodile (Route 4 / Desert Resort) — complete before Elesa.',
      'b2-samurott-alt':
        'Sigilyph, Magnezone, Haxorus, Chandelure, and Krookodile — Unova hardest hitters with Surf + Fly.',
      'w2-serperior':
        'Combines exclusives Reuniclus and Braviary (Route 4) with Lucario, Darmanitan, and Starmie with no trades.',
      'w2-serperior-early':
        'Super early core: Azumarill (Floccesy), Arcanine (Virbank), Crobat & Espeon (Castelia) + Krookodile (Desert Resort).',
      'w2-serperior-alt':
        'Volcarona, Excadrill, Lapras, and exclusives Electabuzz and Braviary form an unstoppable Surf + Fly squad.',
      'w2-emboar':
        'Uses exclusives Electabuzz and Reuniclus with Excadrill, Lapras, and Flygon for top League consistency.',
      'w2-emboar-early':
        'Ampharos & Azumarill (Floccesy), Crobat (Castelia), Lilligant (Route 4), and Krookodile (Desert Resort) — fast early synergy.',
      'w2-emboar-alt':
        'Lucario, Starmie, Galvantula, exclusive Braviary, and Haxorus combine speed with complete coverage.',
      'w2-samurott':
        'Chandelure, Krookodile, Lucario, Magnezone, and exclusive Braviary form one of White 2 strongest campaign teams.',
      'w2-samurott-early':
        'Ampharos (Floccesy), Arcanine (Virbank), Scrafty & Sigilyph (Desert Resort) + Excadrill form a fast, complete early team.',
      'w2-samurott-alt':
        'Darmanitan, exclusives Electabuzz & Reuniclus, Excadrill, and Flygon cover every League type comfortably.',
      'b2w2-swords-of-justice':
        'Cobalion, Terrakion, and Virizion catchable before the League + Volcarona, Lapras, and Flygon.',
      'b2-legendary-kyurem':
        'Black 2 strongest squad: Kyurem, Zekrom, Latios, Volcarona, Garchomp (Benga Shiny), and Lucario.',
      'w2-legendary-kyurem':
        'White 2 strongest squad: Kyurem, Reshiram, Latias, Terrakion, Dragonite (Benga Shiny), and Magnezone.',
      'pt-torterra':
        'Staraptor, Houndoom, Vaporeon (Bebe Eevee), Magnezone, and Gyarados — Surf, Fly, and Waterfall with no trades in Platinum.',
      'sinnoh-torterra-early':
        'Built very early in any Sinnoh game: Staraptor & Luxray (Route 201–202), Floatzel (Route 205), Rapidash, and Bronzong.',
      'pt-torterra-alt':
        'Uses Platinum gifts and evolutions: Togekiss (Cynthia Egg), Jolteon (Bebe Eevee), Froslass, Lucario, and Floatzel.',
      'd-torterra':
        'Features exclusive Honchkrow (Eterna Forest) with Floatzel, Luxray, Lucario, and Weavile to sweep Cynthia in Diamond.',
      'p-torterra':
        'Features exclusive Mismagius (Eterna Forest) with Staraptor, Floatzel, Lucario, and Weavile in an agile no-trade Pearl team.',
      'pt-infernape':
        'The iconic Sinnoh core: Infernape, Staraptor, Roserade, Floatzel, Garchomp, and Magnezone with Surf, Fly, and Waterfall.',
      'sinnoh-infernape-early':
        'Nearly complete before Gym 2: Staraptor, Luxray, Roserade, Gastrodon, and Gyarados carry the entire campaign smoothly.',
      'pt-infernape-alt':
        'Togekiss, Jolteon, Mamoswine, Gyarados, and Gallade bring huge physical and special power from Platinum expanded Pokédex.',
      'd-infernape':
        'Combines exclusive Honchkrow with Roserade, Floatzel, Garchomp, and Bronzong for rock-solid defense against Cynthia.',
      'p-infernape':
        'Combines exclusive Mismagius with Staraptor, Floatzel, Garchomp, and Weavile — top speed and direct answer to Cynthia Garchomp.',
      'pt-empoleon':
        'Staraptor, Roserade, Houndoom, Garchomp, and Jolteon (Bebe Eevee) round out Empoleon with full type and HM coverage.',
      'sinnoh-empoleon-early':
        'Staraptor, Luxray, and Roserade join early, Rapidash handles Fire, and Garchomp (Wayward Cave) closes out effortlessly.',
      'pt-empoleon-alt':
        'Explores Platinum expanded Pokédex with Togekiss, Gliscor, Electabuzz, Froslass, and Yanmega — creative, fast, and lethal.',
      'd-empoleon':
        'Uses exclusive Skuntank (Flamethrower) with Crobat, Roserade, Garchomp, and Lucario with no trades in Diamond.',
      'p-empoleon':
        'Uses exclusive Mismagius with Staraptor, Rapidash, Garchomp, and Weavile to cover every Gym and Champion in Pearl.',
      'sinnoh-lake-trio':
        'Azelf, Uxie, and Mesprit (catchable pre-League) with Garchomp, Gyarados, and Staraptor to crush the Elite 4.',
      'd-legendary-dialga':
        'Dialga (Spear Pillar) leads alongside Garchomp, Lucario, Gyarados, Staraptor, and Roserade with Surf, Fly, and Waterfall.',
      'p-legendary-palkia':
        'Palkia (Spear Pillar) leads alongside Garchomp, Lucario, Floatzel, Staraptor, and Roserade — near-perfect coverage.',
      'pt-legendary-giratina':
        'Giratina (Distortion World) leads Platinum ultimate squad with Garchomp, Togekiss, Lucario, Gyarados, and Jolteon.',
    },
  },
};

export default en;
