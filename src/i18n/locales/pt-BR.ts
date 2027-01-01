import type { TranslationDictionary } from '../types';

export const ptBR: TranslationDictionary = {
  app: {
    title: 'RunDex',
    subtitle: 'Planejador de campanha Pokémon, versão por versão',
    curatedBadge: 'Rota curada',
    autoFallbackBadge: 'Fallback PokéAPI',
    exportJson: 'Exportar',
    importJson: 'Importar',
    shareLink: 'Compartilhar',
    copiedLink: 'Link copiado!',
    clearTeam: 'Limpar time',
    themeLight: 'Modo Claro',
    themeDark: 'Modo Escuro',
    versionLabel: 'Versão do Jogo',
    selectVersionPlaceholder: 'Escolha uma versão...',
    modeLabel: 'Modo',
    modeFree: 'Modo Livre',
    modeJourney: 'Jornada ao Vivo',
    currentMilestoneLabel: 'Momento Atual',
    levelCapLabel: 'Level Cap',
    footerNote: 'Dados via PokéAPI • Projeto independente de fãs • Pokémon © Nintendo / Game Freak',
    builtBy: 'Feito por',
    backToGames: 'Jogos',
    moreActions: 'Mais opções',
    tabTeam: 'Time',
    tabCatalog: 'Catálogo',
    tabCoverage: 'Cobertura',
    tabRoutes: 'Rotas',
  },
  home: {
    heroTitle: 'Monte seu time de campanha',
    heroSubtitle: 'Veja onde capturar cada Pokémon, acompanhe o Level Cap dos ginásios e feche a cobertura do seu time.',
    pillJourney: 'Jornada ao Vivo',
    pillPresets: 'Times Prontos',
    pillRoutes: 'Mapas & Rotas',
    savedTeamsTitle: 'Continuar campanha',
    savedTeamsContinue: 'Continuar',
    savedMilestoneLabel: 'Marco: {boss} · Nv. {cap}',
    savedShareCopied: 'Link copiado',
    savedDeleteBtn: 'Apagar time',
    savedDeleteConfirm: 'Confirmar',
    quickStartTitle: 'Início rápido',
    quickStartSubtitle: 'Escolha um jogo e clique no inicial para começar.',
    quickStartPickStarter: 'Começar com',
    chooseGameTitle: 'Jogos',
    chooseGameSubtitle: 'Gen 1 a Gen 5 — escolha a versão que você está jogando.',
    generationLabel: 'Geração {gen}',
    regionAll: 'Todas',
    searchGamePlaceholder: 'Filtrar versão...',
    noGamesFound: 'Nenhuma versão encontrada para esse filtro.',
    presetsCount: '{count} presets',
    openPlanner: 'Abrir planejador',
  },
  seo: {
    homeTitle: 'RunDex',
    homeDescription:
      'Monte seu time de Pokémon para a campanha, versão por versão, com rotas exatas, Level Caps, cobertura de 18 tipos, HMs e times prontos.',
    plannerTitle: 'Pokémon {version} | RunDex',
    plannerDescription:
      'Planeje seu time de campanha em Pokémon {version} ({generation}) com rotas curadas, Level Caps, cobertura de 18 tipos, HMs e times prontos.',
  },
  filters: {
    title: 'Catálogo & Filtros',
    searchPlaceholder: 'Buscar por nome ou #Pokédex...',
    type1: 'Tipo 1',
    type2: 'Tipo 2',
    allTypes: 'Todos',
    typesFilterLabel: 'Tipos',
    typesFilterHint: 'Selecione até 2 tipos',
    typesFilterAny: 'Todos os tipos',
    journeyCompactTag: 'Até {stage}',
    stageLabel: 'Disponibilidade',
    allStages: 'Toda a campanha',
    showPostGame: 'Mostrar pós-game / exclusivos',
    onlyAvailable: 'Apenas capturáveis nesta versão',
    suggestMember: 'Sugerir Próximo Membro',
    suggesting: 'Analisando...',
    suggestionsTitle: 'Sugestões para equilibrar o time',
    suggestionsSubtitle: 'Baseado nas fraquezas defensivas e lacunas ofensivas atuais',
    availableNowTag: 'Disponível agora',
    upcomingTag: 'Em {steps} etapa(s)',
    suggestionsNowHeader: 'Disponíveis agora',
    suggestionsUpcomingHeader: 'Para planejar adiante',
    suggestionsGymHeader: 'Bons para {label}',
    resistsPrefix: 'Resiste:',
    coversPrefix: 'Cobre:',
    helpsBossPrefix: 'Ajuda contra:',
    idealForCurrentGym: 'Ideal para {label}',
    noTradeEvosToggle: 'Sem evoluções por troca',
    noSuggestions: 'Adicione ao menos 1 Pokémon ao time para receber recomendações.',
    journeyFilterActive: 'Jornada ao Vivo: filtrando até "{stage}" (Nv. {cap})',
    hydratingRoutes: 'Mapeando rotas da campanha ({done}/{total})...',
    clearFilters: 'Limpar filtros',
    loadingCatalog: 'Carregando Pokédex desta versão...',
    emptyCatalog: 'Nenhum Pokémon encontrado com esses filtros.',
    resultsCount: '{count} Pokémon listados',
    loadMore: 'Carregar mais',
    showLess: 'Ver menos',
    addToTeam: 'Adicionar',
    inTeam: 'No time',
    teamFull: 'Time cheio',
    filtersBtn: 'Filtros',
    applyFilters: 'Ver {count} Pokémon',
    postGameShort: 'Pós-game',
  },
  team: {
    title: 'Seu Time (6 Slots)',
    subtitle: 'Escolha até 4 golpes por Pokémon ou gere uma sugestão automática para a versão',
    emptySlot: 'Slot vazio',
    emptySlotHint: 'Selecione no catálogo ao lado',
    emptySlotMobileHint: 'Toque para adicionar',
    remove: 'Remover',
    movesBtn: 'Golpes',
    autoMovesBtn: 'Auto',
    autoMovesLoading: 'Sugerindo...',
    noMovesSelected: 'STAB padrão (clique em Golpes ou Auto)',
    moveModalTitle: 'Selecionar Golpes',
    moveModalSubtitle: 'Escolha até 4 golpes aprendidos por level-up ou TM/HM nesta versão',
    moveSearchPlaceholder: 'Buscar golpe...',
    selectedMovesCount: '{count}/4 selecionados',
    saveMoves: 'Salvar golpes',
    cancel: 'Cancelar',
    loadingMoves: 'Buscando movepool na PokéAPI...',
    noMovesFound: 'Nenhum golpe encontrado.',
    bstLabel: 'BST',
    abilityLabel: 'Habilidade',
    levelLabel: 'Nv.',
    tmLabel: 'TM/HM',
    includeTmsLabel: 'Incluir TMs/HMs',
    evolveToBtn: 'Evoluir → {name}',
    ratingLabel: 'Nota do Time',
    ratingPartial: 'Parcial',
    pillarDefense: 'Defesa',
    pillarOffense: 'Ataque',
    pillarBosses: 'Chefes',
    pillarBalance: 'Equilíbrio',
    hmToggleLabel: 'HMs da Campanha',
    hmToggleOffHint: 'Modo só batalha (HMs desativados)',
    hmStatusEquipped: 'Equipado',
    hmStatusLearnable: 'aprende',
    hmStatusMissing: 'Falta no time',
    hmHelperBtn: 'HM Helper',
    hmHelperTitle: 'Dica para golpes de campo (Cut, Flash, Strength, Rock Smash)',
    hmHelperSubtitle:
      'Para não estragar os golpes do seu time principal, deixe um HM Helper no PC e use só quando precisar passar de um obstáculo:',
    hmHelperTips: {
      'rby-jigglypuff': 'Encontrado na Rota 3 — resolve Flash e Strength na Gen 1 sem ocupar golpes do time titular.',
      'rby-krabby': 'Pescado com Good/Super Rod — ótimo reserva para Cut, Strength e Surf no mid/late-game.',
      'frlg-paras': 'Encontrado cedo em Mt. Moon — resolve Cut, Flash e Rock Smash sem ocupar golpes do time titular.',
      'frlg-krabby': 'Pescado com Good Rod — ótimo reserva para Cut, Strength e Rock Smash no mid/late-game.',
      'rse-linoone': 'Zigzagoon na Rota 101/102 — cobre Cut, Strength, Rock Smash e Surf (e ainda junta itens com Pickup!).',
      'rse-wailmer': 'Pescado com Good Rod em qualquer mar de Hoenn — resolve Surf, Dive, Waterfall e Strength no late-game.',
      'sinnoh-bibarel': 'Bidoof na Rota 201 (antes do 1º ginásio) — o maior HM Helper da história: cobre Cut, Rock Smash, Strength e Rock Climb (além de Surf e Waterfall).',
      'sinnoh-staravia': 'Starly na Rota 201 — reserva fácil para Fly e Defog sem gastar espaços do time principal.',
      'gsc-furret': 'Sentret já aparece na Rota 29 — resolve Cut, Strength e Surf sem gastar golpes do time principal.',
      'gsc-gyarados': 'Gyarados Vermelho garantido no Lake of Rage — resolve Surf, Waterfall, Whirlpool e Strength na Gen 2.',
      'hgss-furret': 'Sentret já aparece na Rota 29 — resolve Cut, Strength, Rock Smash, Surf e Whirlpool sem gastar golpes do time principal.',
      'hgss-quagsire': 'Wooper na Rota 32 — além de útil em batalha, cobre Surf, Waterfall, Whirlpool, Strength, Rock Smash e Flash.',
      'bw-watchog': 'Patrat na Rota 1 (antes do 1º ginásio) — resolve Cut, Strength e Flash sem ocupar golpes do time principal.',
      'bw-swanna': 'Ducklett na Driftveil Drawbridge — cobre Surf, Fly e Dive com facilidade quando precisar explorar Unova.',
      'b2w2-watchog': 'Patrat na Rota 19/20 (antes do 1º ginásio) — cobre Cut, Strength e Flash quando precisar.',
      'b2w2-azumarill': 'Azurill em Floccesy Ranch — além de forte na campanha, cobre Strength, Surf e Waterfall.',
    },
  },
  coverage: {
    title: 'Painel de Cobertura',
    defensiveTab: 'Defesa do Time',
    offensiveTab: 'Ataque do Time',
    defensiveExplainer:
      'Se um inimigo atacar com cada tipo abaixo, veja quem do seu time sofre dano extra (2×/4×) e quem segura o golpe.',
    offensiveExplainer:
      'Contra inimigos de cada tipo abaixo, veja quem do seu time consegue bater Super Efetivo (2×) por STAB ou golpes.',
    emptyState: 'Adicione Pokémon ao time para visualizar a cobertura defensiva e ofensiva.',
    alertBanner: 'Atenção: {count} tipo(s) ameaçam 3+ Pokémon do seu time',
    alertHint: 'Use "Sugerir Próximo Membro" para trazer uma resistência ou imunidade.',
    warningBanner: 'Fique de olho (2 fracos e ninguém resiste):',
    noAlerts: 'Ótima defesa! Nenhum tipo ameaça 3 ou mais Pokémon do seu time.',
    nobodyResists: 'Ninguém resiste',
    filterAllTypes: 'Todos os tipos',
    filterOnlyWeak: 'Só onde há fraqueza',
    colType: 'Ataque inimigo',
    colWeak: 'Sofrem (2× / 4×)',
    colNeutral: 'Neutros',
    colResist: 'Seguram (Resist. / Imune)',
    colImmune: 'Imunes',
    colStatus: 'Situação',
    weakBadge: 'CRÍTICO',
    warningBadge: 'ATENÇÃO',
    strongBadge: 'FORTE',
    safeBadge: 'OK',
    offensiveSummary: 'Tipos que seu time acerta com dano Super Efetivo (2×)',
    missingCoverageTitle: 'Faltam cobrir ({count} tipos):',
    fullCoverageBanner: 'Cobertura ofensiva completa! Seu time acerta Super Efetivo em todos os tipos.',
    coveredStab: 'STAB',
    coveredMove: 'Golpe',
    uncovered: 'Sem cobertura',
    coveredCountLabel: '{covered} tipos cobertos',
  },
  routes: {
    title: 'Guia de Captura & Linha do Tempo',
    subtitle: 'Ordem recomendada de captura ao longo da campanha',
    emptyState: 'Monte seu time acima para ver exatamente onde e quando capturar cada Pokémon.',
    timelineTitle: 'Linha do Tempo da Jornada',
    locationLabel: 'Localização',
    methodLabel: 'Método',
    chanceLabel: 'Taxa',
    levelRangeLabel: 'Nível',
    stageLabel: 'Momento',
    noEncounterData: 'Sem encontro selvagem registrado na PokéAPI para esta versão.',
    noEncounterHint: 'Pode ser inicial, evolução, presente in-game, troca, fóssil ou versão ainda sem dados completos na PokéAPI.',
    loadingEncounter: 'Buscando rotas de captura...',
    postGameTag: 'Pós-game',
    giftTag: 'Presente / Especial',
    exclusiveTag: 'Exclusivo de outra versão',
    moreLocations: 'Ver mais {count} locais',
    moreLocationSingular: 'Ver mais 1 local',
    hideLocations: 'Ocultar locais extras',
    obtainViaLabel: 'Capturar: {name}',
    viewTimeline: 'Linha do Tempo',
    viewMap: 'Mapa da Região',
    mapTeamHint: 'Toque em um pino para ver quais Pokémon do seu time podem ser capturados ali.',
    mapSelectedLocation: 'Pokémon do time neste local',
    mapLegendCity: 'Cidade',
    mapLegendTown: 'Vila',
    mapLegendLandmark: 'Ponto de interesse',
    mapLegendCave: 'Caverna',
  },
  stages: {
    starter: 'Inicial',
    'before-gym-1': 'Antes do 1º Ginásio',
    'before-gym-2': 'Antes do 2º Ginásio',
    'before-gym-3': 'Antes do 3º Ginásio',
    'before-gym-4': 'Antes do 4º Ginásio',
    'before-gym-5': 'Antes do 5º Ginásio',
    'before-gym-6': 'Antes do 6º Ginásio',
    'before-gym-7': 'Antes do 7º Ginásio',
    'before-gym-8': 'Antes do 8º Ginásio',
    'before-league': 'Antes da Liga Pokémon',
    'post-game': 'Pós-game',
    unmapped: 'Etapa não mapeada',
  },
  bossRoles: {
    'gym-1': '1º Ginásio',
    'gym-2': '2º Ginásio',
    'gym-3': '3º Ginásio',
    'gym-4': '4º Ginásio',
    'gym-5': '5º Ginásio',
    'gym-6': '6º Ginásio',
    'gym-7': '7º Ginásio',
    'gym-8': '8º Ginásio',
    'elite-4': 'Elite 4',
    champion: 'Campeão',
  },
  types: {
    normal: 'Normal',
    fire: 'Fogo',
    water: 'Água',
    electric: 'Elétrico',
    grass: 'Planta',
    ice: 'Gelo',
    fighting: 'Lutador',
    poison: 'Veneno',
    ground: 'Terra',
    flying: 'Voador',
    psychic: 'Psíquico',
    bug: 'Inseto',
    rock: 'Pedra',
    ghost: 'Fantasma',
    dragon: 'Dragão',
    dark: 'Sombrio',
    steel: 'Aço',
    fairy: 'Fada',
  },
  methods: {
    walk: 'Grama alta / Caminhando',
    'dark-grass': 'Grama escura (duplas)',
    'grass-spots': 'Grama tremendo (Fenômeno)',
    'cave-spots': 'Nuvem de poeira (Caverna)',
    'bridge-spots': 'Sombra na ponte (Fenômeno)',
    'surf-spots': 'Água ondulando (Surf)',
    'super-rod-spots': 'Água ondulando (Super Vara)',
    'good-rod-spots': 'Água ondulando (Vara Boa)',
    'old-rod-spots': 'Água ondulando (Vara Velha)',
    fishing: 'Pesca',
    'old-rod': 'Vara Velha (Old Rod)',
    'good-rod': 'Vara Boa (Good Rod)',
    'super-rod': 'Super Vara (Super Rod)',
    surf: 'Surfando (Surf)',
    'rock-smash': 'Quebra-Rocha (Rock Smash)',
    headbutt: 'Cabeçada (Headbutt)',
    'headbutt-normal': 'Cabeçada (Árvore comum)',
    'headbutt-low': 'Cabeçada (Árvore rara)',
    'headbutt-high': 'Cabeçada (Árvore comum)',
    'yellow-flowers': 'Flores amarelas',
    'purple-flowers': 'Flores roxas',
    'red-flowers': 'Flores vermelhas',
    'rough-terrain': 'Terreno acidentado',
    'honey-tree': 'Árvore de Mel (Honey Tree)',
    'hidden-grotto': 'Gruta Oculta (Hidden Grotto)',
    'feebas-tile-fishing': 'Pesca (Tile raro de Feebas)',
    'wailmer-pail': 'Wailmer Pail',
    safari: 'Zona do Safari',
    phenomenon: 'Fenômeno (Grama/Poeira)',
    gift: 'Presente in-game',
    'gift-egg': 'Ovo (Presente)',
    'only-one': 'Encontro único',
    'static': 'Encontro único',
    'pokeflute': 'Pokéflauta',
    'squirt-bottle': 'Squirt Bottle',
    'devon-scope': 'Devon Scope',
    'roaming-grass': 'Errante (grama)',
    'roaming-water': 'Errante (água)',
    'trade': 'Troca in-game',
    'npc-trade': 'Troca in-game',
    'game-corner': 'Cassino (Game Corner)',
    'fossil': 'Fóssil (Laboratório)',
    'purchase': 'Compra (NPC)',
  },
  conditions: {
    'time-morning': 'Manhã',
    'time-day': 'Dia',
    'time-night': 'Noite',
    'season-spring': 'Primavera',
    'season-summer': 'Verão',
    'season-autumn': 'Outono',
    'season-winter': 'Inverno',
    'swarm-yes': 'Enxame (Swarm)',
    'radar-on': 'Poké Radar',
    'slot2-ruby': 'Dual-Slot Ruby',
    'slot2-sapphire': 'Dual-Slot Sapphire',
    'slot2-emerald': 'Dual-Slot Emerald',
    'slot2-firered': 'Dual-Slot FireRed',
    'slot2-leafgreen': 'Dual-Slot LeafGreen',
    'radio-hoenn': 'Rádio Hoenn',
    'radio-sinnoh': 'Rádio Sinnoh',
  },
  pokedexModal: {
    mapTitle: 'Mapa Interativo da Região',
    mapFallbackNote: 'Mapa visual interativo disponível primeiro para Kanto (FireRed/LeafGreen).',
    mapEmptyTitle: 'Sem encontros selvagens no mapa',
    mapEmptySubtitle: 'Obtido por evento, presente, troca, fóssil ou evolução.',
    timeAny: 'Qualquer horário',
    weatherStandard: 'Clima padrão',
    encountersTitle: 'Locais de Captura nesta Versão',
    statsTitle: 'Atributos Base',
    recommendedNatures: 'Natures Recomendadas',
    abilitiesTitle: 'Abilities',
    abilityRecommended: 'Recomendada',
    abilityHidden: 'Hidden',
    abilitySynergy: {
      fire: 'Cobre fraqueza a Fogo do seu time',
      water: 'Cobre fraqueza a Água do seu time',
      electric: 'Cobre fraqueza a Elétrico do seu time',
      ground: 'Cobre fraqueza a Terra do seu time',
      grass: 'Cobre fraqueza a Planta do seu time',
      ice: 'Cobre fraqueza a Gelo do seu time',
      rain: 'Sinergia de Chuva com o seu time',
      sun: 'Sinergia de Sol com o seu time',
      sand: 'Sinergia de Areia com o seu time',
      moves: 'Combo direto com os golpes equipados',
    },
    evolutionTitle: 'Linha Evolutiva',
    evoBase: 'Forma Base',
    evoTrade: 'Troca (Trade)',
    evoHappiness: 'Amizade',
    exclusiveTitle: 'Exclusivo de {version}',
    exclusiveDescription:
      'Este Pokémon não aparece naturalmente em {current}. Para usá-lo nesta versão, é necessário trocar com {version}.',
    unavailableMythicalNote:
      'Mítico / Evento: não é capturável naturalmente em FireRed ou LeafGreen.',
    close: 'Fechar',
    inspectBtn: 'Ver detalhes e mapa',
  },
  presets: {
    openBtn: 'Times Prontos',
    modalTitle: 'Times Prontos da Campanha',
    modalSubtitle: 'Times curados com os melhores golpes da geração para esta versão',
    filterAll: 'Todos',
    filterCampaign: 'Campanha (Sem lendários)',
    filterNoTrade: 'Sem trocas',
    filterLegendary: 'Lendários / OP',
    starterFilterLabel: 'Filtrar por inicial:',
    allStartersOption: 'Melhores de cada inicial',
    moreVariationsBtn: 'Ver +{count} variações →',
    noTradeBadge: 'Sem trocas',
    withTradeBadge: 'Com trocas',
    legendaryBadge: 'Lendários / OP',
    earlyPaceBadge: 'Ritmo Rápido (Early-Game)',
    hmReadyBadge: 'Surf + Fly ✓',
    applyBtn: 'Carregar time',
    confirmReplaceBtn: 'Substituir time atual?',
    loadingBtn: 'Carregando...',
    emptyVersionNote: 'Ainda não há times prontos curados para esta versão.',
    titles: {
      'rb-venusaur': 'Equilibrado Venusaur (Red / Blue)',
      'rb-venusaur-early': 'Ritmo Rápido Venusaur (Gen 1)',
      'rb-charizard': 'Clássico Charizard (Red / Blue)',
      'rb-charizard-early': 'Ritmo Rápido Charizard (Gen 1)',
      'rb-blastoise': 'Equilibrado Blastoise (Red / Blue)',
      'rb-blastoise-early': 'Ritmo Rápido Blastoise (Gen 1)',
      'red-exclusives': 'Exclusivos Arcanine & Electabuzz (Red)',
      'blue-exclusives': 'Exclusivos Sandslash & Victreebel (Blue)',
      'yellow-ash-classic': 'Clássico Pikachu & 3 Iniciais (Yellow)',
      'yellow-pikachu-early': 'Ritmo Rápido Pikachu (Yellow)',
      'yellow-pikachu-power': 'Poder Bruto Pikachu & Starmie (Yellow)',
      'rby-legendary-birds': 'Aves Lendárias de Kanto (Pré-Liga)',
      'rby-legendary-mewtwo': 'Supremo Mewtwo & Aves (Gen 1)',
      'fr-charizard': 'Clássico Charizard',
      'fr-charizard-early': 'Ritmo Rápido Charizard',
      'fr-charizard-alt': 'Veloz & Ofensivo Charizard (FireRed)',
      'fr-venusaur': 'Equilibrado Venusaur (FireRed)',
      'fr-venusaur-early': 'Ritmo Rápido Venusaur (FireRed)',
      'fr-venusaur-alt': 'Veloz & Ofensivo Venusaur',
      'fr-blastoise': 'Ofensivo Blastoise (FireRed)',
      'fr-blastoise-early': 'Ritmo Rápido Blastoise (FireRed)',
      'fr-blastoise-alt': 'Tanque & Controle Blastoise',
      'lg-charizard': 'Clássico Charizard (LeafGreen)',
      'lg-charizard-early': 'Ritmo Rápido Charizard (LeafGreen)',
      'lg-charizard-alt': 'Veloz & Ofensivo Charizard',
      'lg-venusaur': 'Equilibrado Venusaur (LeafGreen)',
      'lg-venusaur-early': 'Ritmo Rápido Venusaur (LeafGreen)',
      'lg-venusaur-alt': 'Veloz & Ofensivo Venusaur (LeafGreen)',
      'lg-blastoise': 'Ofensivo Blastoise (LeafGreen)',
      'lg-blastoise-early': 'Ritmo Rápido Blastoise (LeafGreen)',
      'lg-blastoise-alt': 'Tanque & Controle Blastoise (LeafGreen)',
      'frlg-dream-team': 'Dream Team de Kanto (Com Trocas)',
      'frlg-legendary-campaign': 'Aves Lendárias da Campanha (Pré-Liga)',
      'fr-legendary-mewtwo': 'Supremo com Mewtwo (FireRed Pós-Game)',
      'lg-legendary-mewtwo': 'Supremo com Mewtwo (LeafGreen Pós-Game)',
      'rse-sceptile': 'Equilibrado Sceptile (Hoenn)',
      'rse-sceptile-early': 'Ritmo Rápido Sceptile',
      'rse-sceptile-alt': 'Ofensivo & Dragões Sceptile',
      'rse-blaziken': 'Clássico Blaziken (Hoenn)',
      'rse-blaziken-early': 'Ritmo Rápido Blaziken',
      'rse-blaziken-alt': 'Veloz & Especial Blaziken',
      'ruby-exclusives-blaziken': 'Exclusivos de Ruby (Blaziken)',
      'sapphire-exclusives-blaziken': 'Exclusivos de Sapphire (Blaziken)',
      'rse-swampert': 'Equilibrado Swampert (Hoenn)',
      'rse-swampert-early': 'Ritmo Rápido Swampert',
      'rse-swampert-alt': 'Poder Bruto Swampert',
      'ruby-legendary-groudon': 'Supremo Groudon & Latios (Ruby)',
      'sapphire-legendary-kyogre': 'Supremo Kyogre & Latias (Sapphire)',
      'emerald-legendary-weather-trio': 'Trio do Clima Completo (Emerald)',
      'gsc-meganium': 'Equilibrado Meganium (Gold / Silver)',
      'gsc-meganium-early': 'Ritmo Rápido Meganium (Johto)',
      'c-meganium': 'Exclusivo Arcanine & Donphan (Crystal)',
      'gsc-typhlosion': 'Clássico Typhlosion (Gold / Silver)',
      'gsc-typhlosion-early': 'Ritmo Rápido Typhlosion (Johto)',
      'g-typhlosion': 'Exclusivo Ursaring & Typhlosion (Gold)',
      's-typhlosion': 'Exclusivos Skarmory & Donphan (Silver)',
      'c-typhlosion': 'Velocidade & Cobertura Typhlosion (Crystal)',
      'gsc-feraligatr': 'Clássico Feraligatr (Gold / Silver)',
      'gsc-feraligatr-early': 'Ritmo Rápido Feraligatr (Johto)',
      'c-feraligatr': 'Pedras & Cobertura Feraligatr (Crystal)',
      'g-legendary-hooh': 'Supremo Ho-Oh & Feras (Gold)',
      's-legendary-lugia': 'Supremo Lugia & Feras (Silver)',
      'c-legendary-suicune': 'Supremo Suicune & Dragonite (Crystal)',
      'hg-meganium': 'Equilibrado Meganium (HeartGold)',
      'hg-meganium-early': 'Ritmo Rápido Meganium',
      'hg-meganium-alt': 'Poder Bruto Meganium (HeartGold)',
      'ss-meganium': 'Equilibrado Meganium (SoulSilver)',
      'ss-meganium-alt': 'Controle & Força Meganium (SoulSilver)',
      'hg-typhlosion': 'Clássico Typhlosion',
      'hg-typhlosion-early': 'Ritmo Rápido Typhlosion',
      'hg-typhlosion-alt': 'Veloz & Ofensivo Typhlosion (HeartGold)',
      'ss-typhlosion': 'Clássico Typhlosion (SoulSilver)',
      'ss-typhlosion-alt': 'Tanque & Cobertura Typhlosion (SoulSilver)',
      'hg-feraligatr': 'Ofensivo Feraligatr (HeartGold)',
      'hg-feraligatr-early': 'Ritmo Rápido Feraligatr',
      'hg-feraligatr-alt': 'Veloz & Dragão Feraligatr (HeartGold)',
      'ss-feraligatr': 'Ofensivo Feraligatr (SoulSilver)',
      'ss-feraligatr-alt': 'Poder & Velocidade Feraligatr (SoulSilver)',
      'hgss-dream-team': 'Dream Team de Johto (Com Trocas)',
      'hg-legendary-hooh': 'Lendários de Johto com Ho-Oh (HeartGold)',
      'ss-legendary-lugia': 'Lendários de Johto com Lugia (SoulSilver)',
      'bw-serperior': 'Equilibrado Serperior (Unova)',
      'bw-serperior-early': 'Ritmo Rápido Serperior',
      'bw-serperior-black': 'Exclusivos Gothitelle & Mandibuzz (Black)',
      'bw-serperior-white': 'Exclusivos Reuniclus & Braviary (White)',
      'bw-emboar': 'Ofensivo Emboar (Unova)',
      'bw-emboar-early': 'Ritmo Rápido Emboar',
      'bw-emboar-black': 'Exclusivos Gothitelle & Mandibuzz (Black)',
      'bw-emboar-white': 'Exclusivos Reuniclus & Braviary (White)',
      'bw-samurott': 'Versátil Samurott (Unova)',
      'bw-samurott-early': 'Ritmo Rápido Samurott',
      'bw-samurott-black': 'Exclusivos Gothitelle & Mandibuzz (Black)',
      'bw-samurott-white': 'Exclusivos Reuniclus & Braviary (White)',
      'bw-swords-of-justice': 'Espadas da Justiça (Pré-Liga)',
      'bw-black-reshiram': 'Supremo Reshiram & Tornadus (Black)',
      'bw-white-zekrom': 'Supremo Zekrom & Thundurus (White)',
      'b2-serperior': 'Equilibrado Serperior (Black 2)',
      'b2-serperior-early': 'Ritmo Rápido Serperior',
      'b2-serperior-alt': 'Sweepers & Setup Serperior',
      'b2-emboar': 'Ofensivo Emboar',
      'b2-emboar-early': 'Ritmo Rápido Emboar',
      'b2-emboar-alt': 'Versátil & Especial Emboar',
      'b2-samurott': 'Versátil Samurott (Black 2)',
      'b2-samurott-early': 'Ritmo Rápido Samurott',
      'b2-samurott-alt': 'Poder Bruto Samurott',
      'w2-serperior': 'Equilibrado Serperior (White 2)',
      'w2-serperior-early': 'Ritmo Rápido Serperior',
      'w2-serperior-alt': 'Sweepers & Setup Serperior (White 2)',
      'w2-emboar': 'Ofensivo Emboar (White 2)',
      'w2-emboar-early': 'Ritmo Rápido Emboar (White 2)',
      'w2-emboar-alt': 'Veloz & Ofensivo Emboar (White 2)',
      'w2-samurott': 'Versátil Samurott (White 2)',
      'w2-samurott-early': 'Ritmo Rápido Samurott (Sigilyph & Excadrill)',
      'w2-samurott-alt': 'Controle & Cobertura Samurott (White 2)',
      'b2w2-swords-of-justice': 'Espadas da Justiça (Pré-Liga)',
      'b2-legendary-kyurem': 'Supremo Kyurem & Zekrom (Black 2)',
      'w2-legendary-kyurem': 'Supremo Kyurem & Reshiram (White 2)',
      'pt-torterra': 'Equilibrado Torterra (Platinum)',
      'sinnoh-torterra-early': 'Ritmo Rápido Torterra (Sinnoh)',
      'pt-torterra-alt': 'Versátil & Especial Torterra (Platinum)',
      'd-torterra': 'Exclusivo Honchkrow & Torterra (Diamond)',
      'p-torterra': 'Exclusivo Mismagius & Torterra (Pearl)',
      'pt-infernape': 'Clássico Infernape (Platinum)',
      'sinnoh-infernape-early': 'Ritmo Rápido Infernape (Sinnoh)',
      'pt-infernape-alt': 'Ofensivo & Setup Infernape (Platinum)',
      'd-infernape': 'Exclusivo Honchkrow & Infernape (Diamond)',
      'p-infernape': 'Exclusivo Mismagius & Infernape (Pearl)',
      'pt-empoleon': 'Equilibrado Empoleon (Platinum)',
      'sinnoh-empoleon-early': 'Ritmo Rápido Empoleon (Sinnoh)',
      'pt-empoleon-alt': 'Sinnoh Expandida Empoleon (Platinum)',
      'd-empoleon': 'Exclusivo Skuntank & Empoleon (Diamond)',
      'p-empoleon': 'Exclusivo Mismagius & Empoleon (Pearl)',
      'sinnoh-lake-trio': 'Guardiões dos Lagos (Pré-Liga)',
      'd-legendary-dialga': 'Supremo Dialga & Garchomp (Diamond / Platinum)',
      'p-legendary-palkia': 'Supremo Palkia & Garchomp (Pearl / Platinum)',
      'pt-legendary-giratina': 'Mundo Distorcido Giratina (Platinum)',
    },
    descriptions: {
      'rb-venusaur':
        'Nidoking (Earthquake + Blizzard), Jolteon, Lapras, Dodrio e Snorlax (Amnesia + Body Slam) — time clássico de Gen 1 sem trocas.',
      'rb-venusaur-early':
        'Nidoking (Mt. Moon), Raichu (Viridian Forest), Fearow, Gyarados (Rota 4) e Hypno (Rota 11) fecham o time super cedo.',
      'rb-charizard':
        'Nidoking, Raichu, Lapras (Ice Beam), Dodrio (Fly, já que Charizard não aprende Fly em RB) e Snorlax dominam a Liga.',
      'rb-charizard-early':
        'Nidoking, Raichu, Fearow, Vaporeon (Celadon) e Hypno (Psychic dominante na Gen 1) garantem ritmo rápido.',
      'rb-blastoise':
        'Nidoking, Jolteon, Dodrio, Exeggutor (Sleep Powder + Psychic) e Snorlax formam um dos times mais fortes de Red/Blue.',
      'rb-blastoise-early':
        'Nidoking, Raichu, Fearow, Dugtrio (Earthquake natural) e Hypno resolvem cada ginásio de Kanto sem esforço.',
      'red-exclusives':
        'Combina os exclusivos de Red (Arcanine, Primeape e Electabuzz) com Blastoise, Dodrio e Snorlax.',
      'blue-exclusives':
        'Destaca os exclusivos de Blue (Sandslash e Victreebel) junto com Charizard, Starmie (BoltBeam + Psychic), Dodrio e Snorlax.',
      'yellow-ash-classic':
        'O time lendário de Yellow: Pikachu + os 3 iniciais de presente (Venusaur, Charizard com Fly e Blastoise) + Nidoking e Snorlax.',
      'yellow-pikachu-early':
        'Primeape (Rota 22 vence Brock!), Nidoking, Fearow, Blastoise (Vermilion) e Dugtrio garantem uma campanha sem travas.',
      'yellow-pikachu-power':
        'Starmie (Surf + Psychic + Ice Beam), Nidoking, Dodrio, Exeggutor e Snorlax ao lado do Pikachu parceiro.',
      'rby-legendary-birds':
        'Zapdos, Articuno e Moltres (Victory Road) + Starmie, Snorlax e Nidoking — esquadrão lendário pré-Liga da Gen 1.',
      'rby-legendary-mewtwo':
        'O Pokémon mais quebrado da Gen 1 (Mewtwo Amnesia + Psychic) ao lado de Zapdos, Articuno, Starmie, Snorlax e Dragonite.',
      'fr-charizard':
        'Time completo sem trocas com Vaporeon, Nidoking, Raichu, Snorlax e Jynx — cobre todos os ginásios e a Elite 4.',
      'fr-charizard-early':
        'Foco em ritmo de campanha: Primeape (Rota 22) vence Brock, Raichu (Viridian Forest) vence Misty, Nidoking domina o mid-game + Lapras e Exeggutor.',
      'fr-charizard-alt':
        'Gyarados (Dragon Dance), Jolteon, Aerodactyl, Vileplume e Mr. Mime — pressão ofensiva altíssima e velocidade na Liga.',
      'fr-venusaur':
        'Usa o exclusivo Arcanine junto com Lapras, Jolteon, Dodrio e Snorlax para alta velocidade e resistência.',
      'fr-venusaur-early':
        'Time que escala desde a Rota 22 (Fearow e Primeape), ganha Hypno (Rota 11) e Vaporeon (Celadon) e fecha com o exclusivo Electabuzz.',
      'fr-venusaur-alt':
        'Gyarados, Jolteon, Aerodactyl, Jynx e Flareon oferecem cobertura especial e física de ponta contra a Elite 4.',
      'fr-blastoise':
        'Combina os exclusivos Arcanine, Vileplume e Electabuzz com Nidoking e Aerodactyl para máximo poder ofensivo.',
      'fr-blastoise-early':
        'Fearow (Rota 22) e Clefable carregam o começo, Dugtrio (Diglett Cave) amassa Lt. Surge, e Arcanine + Jolteon fecham a campanha com alta velocidade.',
      'fr-blastoise-alt':
        'Snorlax, Raichu, Exeggutor, Dodrio e Flareon entregam enorme resistência e resposta segura contra qualquer chefe.',
      'lg-charizard':
        'Aproveita os exclusivos Starmie e Victreebel junto com Nidoking, Jolteon e Snorlax para dominar a Liga.',
      'lg-charizard-early':
        'Primeape e Raichu resolvem Brock e Misty logo cedo, Clefable entra em Mt. Moon, e os exclusivos Slowbro + Victreebel brilham no mid/late-game.',
      'lg-charizard-alt':
        'Gyarados, Jolteon, Exeggutor, Aerodactyl e Mr. Mime (troca Rota 2) formam um time super rápido e letal.',
      'lg-venusaur':
        'Traz os exclusivos Ninetales e Starmie com Dodrio, Snorlax e Dugtrio para excelente sinergia defensiva.',
      'lg-venusaur-early':
        'Fearow e o exclusivo Sandslash (Rota 4) seguram o começo/meio, com Hypno, Lapras e Jolteon fechando toda a Elite 4.',
      'lg-venusaur-alt':
        'Usa o exclusivo Magmar com Gyarados, Raichu, Jynx e Aerodactyl para máxima cobertura ofensiva.',
      'lg-blastoise':
        'Combina os exclusivos Magmar, Slowbro e Victreebel com Jolteon e Dragonite em um time super sólido.',
      'lg-blastoise-early':
        'Fearow (Rota 22) e Dugtrio brilham nos primeiros ginásios, enquanto a exclusiva Ninetales, Jolteon e Snorlax garantem consistência até o Campeão.',
      'lg-blastoise-alt':
        'Snorlax, Jolteon, Exeggutor, Dodrio e a exclusiva Ninetales garantem controle total das batalhas longas.',
      'frlg-dream-team':
        'Máximo poder bruto com evoluções por troca (Alakazam, Gengar e Machamp) + Charizard, Lapras e Dragonite.',
      'frlg-legendary-campaign':
        'As 3 Aves Lendárias (Zapdos, Articuno e Moltres) capturáveis antes da Liga + Nidoking, Snorlax e Lapras.',
      'fr-legendary-mewtwo':
        'O time mais roubado de FireRed: Mewtwo, Zapdos, Articuno, Dragonite, Snorlax e Vaporeon.',
      'lg-legendary-mewtwo':
        'O time mais roubado de LeafGreen: Mewtwo, Zapdos, Articuno, Dragonite, Snorlax e Starmie.',
      'rse-sceptile':
        'Time completo para Hoenn sem trocas: Gardevoir, Swellow (Facade/Guts), Hariyama, Camerupt e Walrein com Surf + Fly + Waterfall.',
      'rse-sceptile-early':
        'Quase todo o time já montado antes do 3º ginásio: Gardevoir (Rota 102), Swellow (Rota 104), Hariyama (Granite Cave), Gyarados (Dewford) e Manectric (Rota 110).',
      'rse-sceptile-alt':
        'Salamence, Milotic, Magneton, Absol e Torkoal entregam poder ofensivo de elite contra a Elite 4 e o Campeão.',
      'rse-blaziken':
        'Gardevoir, Breloom, Manectric, Flygon e Walrein formam um esquadrão clássico e equilibrado com cobertura total de HMs.',
      'rse-blaziken-early':
        'Montagem muito cedo: Breloom (Petalburg Woods), Swellow (Rota 104), Aggron (Granite Cave), Tentacruel (Dewford) e Manectric (Rota 110).',
      'rse-blaziken-alt':
        'Starmie, Crobat, Flygon, Magneton e o fóssil Armaldo combinam altíssima velocidade com cobertura especial e física.',
      'ruby-exclusives-blaziken':
        'Destaca os exclusivos de Ruby (Shiftry, Zangoose e Solrock) ao lado de Flygon e Walrein para dominar Steven.',
      'sapphire-exclusives-blaziken':
        'Destaca os exclusivos de Sapphire (Ludicolo, Sableye e Lunatone) ao lado de Flygon e Manectric com cobertura completa.',
      'rse-swampert':
        'O inicial mais forte de Hoenn acompanhado de Gardevoir, Breloom, Swellow, Manectric e Torkoal — sem fraquezas críticas.',
      'rse-swampert-early':
        'Ritmo acelerado do começo ao fim: Breloom, Swellow, Hariyama, Crobat e Manectric já entram antes de Flannery.',
      'rse-swampert-alt':
        'Salamence, Slaking, Heracross, Magneton e Ninetales — dano massivo para atravessar toda a Liga Pokémon.',
      'ruby-legendary-groudon':
        'Groudon (Drought + Solar Beam), Latios, Rayquaza e Metagross com Milotic e Breloom no time definitivo de Ruby.',
      'sapphire-legendary-kyogre':
        'Kyogre (Drizzle + Thunder 100%), Latias, Rayquaza e Metagross junto com Ludicolo e Blaziken no time supremo de Sapphire.',
      'emerald-legendary-weather-trio':
        'Rayquaza (capturável pré-8º ginásio em Emerald), Kyogre, Groudon, Latios, Metagross e Registeel no esquadrão lendário definitivo.',
      'hg-meganium':
        'Usa o exclusivo Arcanine junto com Gyarados Vermelho, Ampharos, Crobat e Quagsire — cobertura completa com Surf, Fly e Waterfall sem trocas.',
      'hg-meganium-early':
        'Time fechado muito cedo em Johto: Ampharos e Quagsire (Rota 32), Heracross (Headbutt em Azalea), Crobat e Espeon (Eevee do Bill).',
      'hg-meganium-alt':
        'Combina os exclusivos Arcanine e Donphan com Lapras (Union Cave), Heracross e Dragonite para esmagar Clair e Lance.',
      'ss-meganium':
        'Aproveita os exclusivos Ninetales e Skarmory junto com Gyarados Vermelho, Ampharos e Quagsire para máxima solidez defensiva.',
      'ss-meganium-alt':
        'Traz os exclusivos Ninetales e Ursaring com Lapras, Crobat e Espeon — altíssimo poder físico e especial na Liga.',
      'gsc-meganium':
        'Ampharos (ThunderPunch + FirePunch), Lapras (Ice Beam), Crobat, Heracross e Espeon sem depender de pedras pós-game.',
      'gsc-meganium-early':
        'Quagsire (Rota 32), Fearow, Heracross (Headbutt), Hypno (Rota 34) e Magneton fecham o time cedo em qualquer versão de Johto.',
      'c-meganium':
        'Aproveita as pedras pré-Liga de Crystal (Arcanine e Jolteon) junto com Lapras, Crobat e Donphan (Rota 46 de manhã).',
      'gsc-typhlosion':
        'Typhlosion com ThunderPunch + Ampharos, Lapras, Crobat, Heracross e Espeon dominam todos os ginásios e o Campeão Lance.',
      'gsc-typhlosion-early':
        'Quagsire (Earthquake), Crobat, Heracross, Espeon e Magneton entregam ritmo rápido e zero dependência de pedras.',
      'g-typhlosion':
        'Usa o exclusivo Ursaring (Gold) junto com Ampharos, Lapras, Fearow e Espeon para enorme poder físico e especial.',
      's-typhlosion':
        'Combina os exclusivos Skarmory e Donphan (Silver) com Ampharos, Lapras e Espeon — defesa de ferro contra Lance.',
      'c-typhlosion':
        'Magneton (Tri Attack em Crystal), Lapras, Crobat, Donphan e Espeon formam um time veloz e sem depender de breeding.',
      'gsc-feraligatr':
        'Feraligatr (Surf + Ice Punch), Ampharos, Crobat, Heracross, Espeon e Miltank (Body Slam + Milk Drink) destroem Johto.',
      'gsc-feraligatr-early':
        'Fearow, Heracross, Espeon, Magneton e Hypno (Rota 34 com Ice Punch + Fire Punch) fecham cedo e vencem Lance com folga.',
      'c-feraligatr':
        'Arcanine (Fire Stone via Pokégear), Magneton, Crobat, Donphan e Espeon tiram o máximo das mecânicas exclusivas de Crystal.',
      'g-legendary-hooh':
        'Ho-Oh (Tin Tower pré-Liga em Gold), Raikou e Entei junto com Gyarados Vermelho, Lapras e Heracross.',
      's-legendary-lugia':
        'Lugia (Whirl Islands pré-Liga em Silver), Raikou e Entei junto com Skarmory, Donphan e Lapras.',
      'c-legendary-suicune':
        'Suicune (Tin Tower em Crystal), Raikou, Entei e o Dratini com ExtremeSpeed evoluído para Dragonite + Arcanine e Espeon.',
      'hg-typhlosion':
        'Time clássico sem trocas com Ampharos, Lapras, Heracross, Crobat e Mamoswine (Ancient Power no Move Relearner) para destruir Lance.',
      'hg-typhlosion-early':
        'Escala desde o início da aventura com Ampharos, Quagsire, Heracross, Crobat e Espeon — todos acessíveis antes do 4º ginásio.',
      'hg-typhlosion-alt':
        'Gyarados (Dragon Dance), Jolteon, o exclusivo Donphan, Starmie e Dragonite entregam velocidade e pressão ofensiva máximas.',
      'ss-typhlosion':
        'Usa os exclusivos Ursaring e Skarmory junto com Ampharos, Lapras e Espeon para dominar todos os ginásios e a Elite 4.',
      'ss-typhlosion-alt':
        'Lanturn, Mamoswine, Heracross, o exclusivo Skarmory e Slowbro oferecem resistência impressionante e resposta segura a qualquer chefe.',
      'hg-feraligatr':
        'Combina o exclusivo Arcanine com Ampharos, Heracross, Crobat e Mamoswine em um dos melhores times sem trocas de HeartGold.',
      'hg-feraligatr-early':
        'Ampharos, Heracross, Crobat, Nidoking (Rota 35 + Moon Stone) e Espeon formam um time completo e super rápido já no mid-game.',
      'hg-feraligatr-alt':
        'Os exclusivos Arcanine e Donphan se juntam a Jolteon, Espeon e Dragonite para varrer a Liga Pokémon com facilidade.',
      'ss-feraligatr':
        'Traz os exclusivos Ninetales e Skarmory com Ampharos, Heracross e Mamoswine — excelente sinergia defensiva e ofensiva.',
      'ss-feraligatr-alt':
        'Ninetales, Ursaring, Jolteon, Crobat e Dragonite entregam cobertura completa e enorme poder contra Clair e o Campeão Lance.',
      'hgss-dream-team':
        'Máximo poder bruto de Johto com evoluções por troca (Alakazam, Gengar e Scizor) + Feraligatr, Crobat e Mamoswine.',
      'hg-legendary-hooh':
        'Ho-Oh (Bell Tower pré-Liga), Raikou e Entei junto com Gyarados Vermelho, Lapras e Heracross — esquadrão lendário de HeartGold.',
      'ss-legendary-lugia':
        'Lugia (Whirl Islands pré-Liga), Raikou e Entei junto com Gyarados Vermelho, Lapras e Tyranitar — esquadrão lendário de SoulSilver.',
      'bw-serperior':
        'Darmanitan, Krookodile, Jellicent, Galvantula (Compound Eyes Thunder) e Archeops (Plume Fossil) formam um time letal de Unova com Surf + Fly.',
      'bw-serperior-early':
        'Quase todo o time já fecha antes do 4º ginásio: Excadrill (Wellspring), Seismitoad (Pinwheel), Darmanitan, Sigilyph e Scrafty (Desert Resort).',
      'bw-serperior-black':
        'Combina os exclusivos Gothitelle e Mandibuzz com Chandelure, Excadrill e Jellicent para dominar a Elite 4, N e Ghetsis.',
      'bw-serperior-white':
        'Combina os exclusivos Reuniclus e Braviary com Chandelure, Excadrill e Jellicent em um dos times mais fortes de White.',
      'bw-emboar':
        'Krookodile, Jellicent, Galvantula, Sigilyph e Haxorus entregam poder ofensivo absurdo contra toda a Elite 4 e Ghetsis.',
      'bw-emboar-early':
        'Excadrill (Wellspring), Seismitoad (Pinwheel), Zebstrika (Rota 3), Lilligant (Pinwheel/troca) e Archeops (Fóssil) brilham desde cedo.',
      'bw-emboar-black':
        'Usa os exclusivos Gothitelle e Mandibuzz junto com Excadrill, Carracosta (Cover Fossil) e Galvantula.',
      'bw-emboar-white':
        'Usa os exclusivos Reuniclus e Braviary junto com Excadrill, Carracosta (Cover Fossil) e Galvantula.',
      'bw-samurott':
        'Darmanitan, Excadrill, Galvantula, Sigilyph e Haxorus — alguns dos maiores atacantes da história de Unova com Surf + Fly.',
      'bw-samurott-early':
        'Lilligant (Pinwheel/troca) + Darmanitan, Krookodile, Scrafty e Archeops (Desert Resort / Fóssil) fecham um time super rápido antes da Elesa.',
      'bw-samurott-black':
        'Traz os exclusivos Gothitelle e Mandibuzz ao lado de Chandelure, Krookodile e Eelektross (sem fraquezas com Levitate).',
      'bw-samurott-white':
        'Traz os exclusivos Reuniclus e Braviary ao lado de Chandelure, Krookodile e Eelektross (sem fraquezas com Levitate).',
      'bw-swords-of-justice':
        'Cobalion, Terrakion e Virizion capturáveis antes da Liga + Chandelure, Jellicent e Archeops.',
      'bw-black-reshiram':
        "Os lendários de Pokémon Black — Reshiram (N's Castle) e Tornadus — juntos com Excadrill, Jellicent, Galvantula e Haxorus.",
      'bw-white-zekrom':
        "Os lendários de Pokémon White — Zekrom (N's Castle) e Thundurus — juntos com Chandelure, Jellicent, Reuniclus e Haxorus.",
      'b2-serperior':
        'Lucario, Darmanitan, Jellicent, Magnezone e a exclusiva Mandibuzz (Rota 4) — time completo com Surf + Fly sem trocas para dominar Unova.',
      'b2-serperior-early':
        'Quase todo o time já montado antes do 4º ginásio: Azumarill (Floccesy), Arcanine (Virbank), Crobat e Espeon (Castelia) + Krookodile (Desert Resort).',
      'b2-serperior-alt':
        'Volcarona (Quiver Dance), Excadrill (Swords Dance), Haxorus (Dragon Dance), Vaporeon e Crobat varrem a Liga inteira com Surf + Fly.',
      'b2-emboar':
        'Krookodile, Magnezone, Vaporeon, Sigilyph e Haxorus trazem poder explosivo contra toda a Elite 4 e a Campeã Iris.',
      'b2-emboar-early':
        'Ampharos e Azumarill (Floccesy Ranch) entram antes do 1º ginásio, Crobat em Castelia, Lilligant (troca Rota 4) e Excadrill para varrer o meio do jogo.',
      'b2-emboar-alt':
        'Lucario, Jellicent, Galvantula, Flygon e Espeon entregam enorme versatilidade defensiva e ofensiva.',
      'b2-samurott':
        'Volcarona (Relic Castle), Excadrill, Lucario, Galvantula e a exclusiva Mandibuzz (Rota 4) com ótima cobertura.',
      'b2-samurott-early':
        'Ampharos (Floccesy), Arcanine (Virbank), Crobat (Castelia) + Scrafty e Krookodile (Rota 4 / Desert Resort) — time 100% fechado antes da Elesa.',
      'b2-samurott-alt':
        'Sigilyph, Magnezone, Haxorus, Chandelure e Krookodile — alguns dos maiores atacantes da história de Unova com Surf + Fly.',
      'w2-serperior':
        'Combina os exclusivos Reuniclus e Braviary (Rota 4) com Lucario, Darmanitan e Starmie sem precisar de trocas.',
      'w2-serperior-early':
        'Montagem super cedo: Azumarill (Floccesy), Arcanine (Virbank), Crobat e Espeon (Castelia) + Krookodile (Desert Resort) brilham a campanha toda.',
      'w2-serperior-alt':
        'Volcarona, Excadrill, Lapras e os exclusivos Electabuzz e Braviary formam um esquadrão imparável com Surf + Fly.',
      'w2-emboar':
        'Usa os exclusivos Electabuzz e Reuniclus junto com Excadrill, Lapras e Flygon para máxima consistência na Liga.',
      'w2-emboar-early':
        'Ampharos e Azumarill (Floccesy), Crobat (Castelia), Lilligant (Rota 4) e Krookodile (Desert Resort) — sinergia rápida desde o início.',
      'w2-emboar-alt':
        'Lucario, Starmie, Galvantula, o exclusivo Braviary e Haxorus combinam velocidade e cobertura total.',
      'w2-samurott':
        'Chandelure, Krookodile, Lucario, Magnezone e o exclusivo Braviary formam um dos melhores times de campanha de White 2.',
      'w2-samurott-early':
        'Ampharos (Floccesy), Arcanine (Virbank), Scrafty e Sigilyph (Desert Resort) + Excadrill formam um time veloz e completo bem cedo.',
      'w2-samurott-alt':
        'Darmanitan, os exclusivos Electabuzz e Reuniclus, Excadrill e Flygon cobrem todos os tipos da Liga com folga.',
      'b2w2-swords-of-justice':
        'Cobalion, Terrakion e Virizion capturáveis antes da Liga + Volcarona, Lapras e Flygon.',
      'b2-legendary-kyurem':
        'O time mais forte de Black 2: Kyurem, Zekrom, Latios, Volcarona, Garchomp (Shiny do Benga) e Lucario.',
      'w2-legendary-kyurem':
        'O time mais forte de White 2: Kyurem, Reshiram, Latias, Terrakion, Dragonite (Shiny do Benga) e Magnezone.',
      'pt-torterra':
        'Staraptor, Houndoom, Vaporeon (Eevee da Bebe), Magnezone e Gyarados — cobre Surf, Fly e Waterfall sem trocas contra toda a Liga de Platinum.',
      'sinnoh-torterra-early':
        'Time montado bem cedo em qualquer Sinnoh: Staraptor e Luxray (Rota 201–202), Floatzel (Rota 205), Rapidash e Bronzong para dominar do começo ao fim.',
      'pt-torterra-alt':
        'Aproveita os presentes e evoluções de Platinum: Togekiss (ovo da Cynthia), Jolteon (Eevee da Bebe), Froslass, Lucario e Floatzel.',
      'd-torterra':
        'Destaca o exclusivo Honchkrow (Eterna Forest) ao lado de Floatzel, Luxray, Lucario e Weavile para atropelar a Elite 4 e Cynthia em Diamond.',
      'p-torterra':
        'Destaca a exclusiva Mismagius (Eterna Forest) com Staraptor, Floatzel, Lucario e Weavile em um time ágil e sem trocas para Pearl.',
      'pt-infernape':
        'O quinteto lendário de Sinnoh: Infernape, Staraptor, Roserade, Floatzel, Garchomp e Magnezone com Surf, Fly e Waterfall.',
      'sinnoh-infernape-early':
        'Quase todo o time capturado antes do 2º ginásio: Staraptor, Luxray, Roserade, Gastrodon e Gyarados carregam a campanha inteira sem travar.',
      'pt-infernape-alt':
        'Togekiss, Jolteon, Mamoswine, Gyarados e Gallade trazem enorme poder físico e especial com as adições da Pokédex de Platinum.',
      'd-infernape':
        'Combina o exclusivo Honchkrow com Roserade, Floatzel, Garchomp e Bronzong para máxima segurança defensiva contra Cynthia.',
      'p-infernape':
        'Combina a exclusiva Mismagius com Staraptor, Floatzel, Garchomp e Weavile — altíssima velocidade e resposta direta ao Garchomp da Cynthia.',
      'pt-empoleon':
        'Staraptor, Roserade, Houndoom, Garchomp e Jolteon (Eevee da Bebe) complementam Empoleon com cobertura total de tipos e HMs.',
      'sinnoh-empoleon-early':
        'Staraptor, Luxray e Roserade entram logo no início, Rapidash resolve o tipo Fogo e Garchomp (Wayward Cave) fecha a campanha com folga.',
      'pt-empoleon-alt':
        'Explora a Pokédex expandida de Platinum com Togekiss, Gliscor, Electabuzz, Froslass e Yanmega — time criativo, rápido e fortíssimo.',
      'd-empoleon':
        'Usa o exclusivo Skuntank (Flamethrower) com Crobat, Roserade, Garchomp e Lucario sem precisar de trocas em Diamond.',
      'p-empoleon':
        'Usa a exclusiva Mismagius com Staraptor, Rapidash, Garchomp e Weavile para cobrir todos os ginásios e a Campeã em Pearl.',
      'sinnoh-lake-trio':
        'Azelf, Uxie e Mesprit (capturáveis antes da Liga) junto com Garchomp, Gyarados e Staraptor para pulverizar a Elite 4.',
      'd-legendary-dialga':
        'Dialga (Spear Pillar) lidera ao lado de Garchomp, Lucario, Gyarados, Staraptor e Roserade com Surf, Fly e Waterfall.',
      'p-legendary-palkia':
        'Palkia (Spear Pillar) lidera ao lado de Garchomp, Lucario, Floatzel, Staraptor e Roserade — cobertura praticamente perfeita.',
      'pt-legendary-giratina':
        'Giratina (Distortion World) lidera o esquadrão supremo de Platinum com Garchomp, Togekiss, Lucario, Gyarados e Jolteon.',
    },
  },
};

export default ptBR;
