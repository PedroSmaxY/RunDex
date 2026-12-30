<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import CatalogPanel from './components/CatalogPanel.vue';
import CoverageMatrix from './components/CoverageMatrix.vue';
import HeaderBar from './components/HeaderBar.vue';
import MovePickerModal from './components/MovePickerModal.vue';
import PokemonDetailModal from './components/PokemonDetailModal.vue';
import PresetTeamsModal from './components/PresetTeamsModal.vue';
import RouteGuide from './components/RouteGuide.vue';
import SuggestionsPanel from './components/SuggestionsPanel.vue';
import TeamSlots from './components/TeamSlots.vue';
import { getPresetsForVersion } from './data/presets';
import {
  EVENT_ONLY_MYTHICAL_IDS,
  getStarterFamilyIds,
  isVersionExclusiveExcluded,
  TRADE_EVOLUTION_IDS,
} from './data/progression';
import { getKeyBattlesForVersion } from './data/progression/bosses';
import { evaluateTeamHmCoverage, getVersionHmProfile } from './data/progression/hms';
import { getMilestoneInfo, getMilestonesForVersion } from './data/progression/milestones';
import { DEFAULT_VERSION_ID, getVersionById } from './data/versions';
import { useI18n } from './i18n';
import {
  autoSuggestBestMoves,
  fetchCampaignEncountersWithPreEvolutions,
  fetchEvolutionProfile,
  fetchMoveDetailsBatch,
  fetchPokemonDetailForVersion,
  fetchPokemonEncountersForVersion,
  fetchPokemonSummariesBatch,
  fetchPokemonSummary,
  fetchVersionPokedexIds,
  getEarliestStage,
} from './services/pokeapi';
import type {
  CampaignStageId,
  EvolutionProfile,
  GameVersion,
  PlannerMode,
  PokemonMoveOption,
  PokemonSummary,
  PresetTeam,
  SavedStateV1,
  SavedTeamMember,
  SavedVersionData,
  TeamRatingResult,
  TeamSlot,
} from './types';
import { formatSlugTitle } from './utils/format';
import {
  decodeStateFromHash,
  downloadTeamJson,
  encodeStateToHash,
  loadSavedState,
  normalizeSavedVersions,
  saveState,
} from './utils/storage';
import { suggestGymCounters, suggestNextMembers } from './utils/suggestions';
import { calculateTeamRating } from './utils/teamRating';
import { STAGE_ORDER } from './utils/typeChart';

const { t, locale } = useI18n();

const hashState = decodeStateFromHash(window.location.hash);
const localState = loadSavedState();

function resolveInitialVersionId(): string {
  if (hashState?.versionId) return getVersionById(hashState.versionId).id;
  if (localState?.versionId) {
    const saved = getVersionById(localState.versionId);
    if (saved.curated) return saved.id;
  }
  return DEFAULT_VERSION_ID;
}

const versionId = ref(resolveInitialVersionId());
const savedVersions = ref<Record<string, SavedVersionData>>(normalizeSavedVersions(localState));
const mode = ref<PlannerMode>(localState?.mode ?? 'free');
const currentStage = ref<CampaignStageId>(
  savedVersions.value[versionId.value]?.currentStage ??
    localState?.currentStage ??
    'before-gym-1',
);
const considerHms = ref<boolean>(localState?.considerHms ?? true);
const theme = ref<'dark' | 'light'>(localState?.theme ?? 'dark');
const teamLearnableHmsByPokemonId = ref<Record<number, Set<string>>>({});
const isSwitchingVersion = ref(false);
let teamHydrationToken = 0;
const catalog = ref<PokemonSummary[]>([]);
const loadingCatalog = ref(true);
const team = ref<TeamSlot[]>([]);
const loadingEncounters = ref<Set<number>>(new Set());
const loadingAutoMovesId = ref<number | null>(null);
const editingMovesSlot = ref<TeamSlot | null>(null);
const inspectingPokemon = ref<PokemonSummary | null>(null);
const showPostGame = ref(false);
const stageFilter = ref<CampaignStageId | 'all'>('all');
const showSuggestions = ref(false);
const noTradeEvos = ref(false);
const showPresetsModal = ref(false);
const loadingPresetId = ref<string | null>(null);
const presetMoveBySlug = ref<Record<string, PokemonMoveOption>>({});
const copiedLink = ref(false);
const stageByPokemonId = ref<
  Record<number, { stageId: CampaignStageId; stageOrder: number; isPostGameOnly: boolean }>
>({});
const evolutionByPokemonId = ref<Record<number, EvolutionProfile>>({});
const hydrationProgress = ref<{ done: number; total: number } | null>(null);

const selectedVersion = computed(() => getVersionById(versionId.value));
const activeMilestone = computed(() =>
  getMilestoneInfo(selectedVersion.value.id, currentStage.value),
);
const activeLevelCap = computed(() => activeMilestone.value.levelCap);
const currentStageOrder = computed(() => STAGE_ORDER[currentStage.value]);
const teamIds = computed(() => new Set(team.value.map((s) => s.pokemon.id)));

const teamCountByVersion = computed<Record<string, number>>(() => {
  const counts: Record<string, number> = {};
  for (const [verId, data] of Object.entries(savedVersions.value)) {
    counts[verId] = data.team.length;
  }
  counts[versionId.value] = team.value.length;
  return counts;
});

const excludedIds = computed(() => {
  const set = new Set<number>();
  for (const mon of catalog.value) {
    if (isVersionExclusiveExcluded(selectedVersion.value.id, mon.id)) set.add(mon.id);
  }
  return set;
});

const catalogById = computed(() => new Map(catalog.value.map((c) => [c.id, c])));

const versionPresets = computed(() => getPresetsForVersion(selectedVersion.value.id));

const hmProfile = computed(() => getVersionHmProfile(selectedVersion.value.id));
const hmCoverage = computed(() =>
  evaluateTeamHmCoverage(
    team.value,
    selectedVersion.value.id,
    teamLearnableHmsByPokemonId.value,
  ),
);

watch(
  [team, selectedVersion, considerHms],
  async ([currentTeam, ver, enabled]) => {
    if (!enabled || ver.generation >= 7 || currentTeam.length === 0) return;
    const coreSet = new Set<string>(getVersionHmProfile(ver.id).coreHms);
    if (coreSet.size === 0) return;
    const settled = await Promise.allSettled(
      currentTeam.map(async (slot) => {
        const detail = await fetchPokemonDetailForVersion(slot.pokemon.id, ver);
        const learnable = new Set<string>();
        for (const mv of detail.moves) {
          if (coreSet.has(mv.slug)) learnable.add(mv.slug);
        }
        return { id: slot.pokemon.id, learnable };
      }),
    );
    const nextMap: Record<number, Set<string>> = {};
    for (const res of settled) {
      if (res.status === 'fulfilled') {
        nextMap[res.value.id] = res.value.learnable;
      }
    }
    teamLearnableHmsByPokemonId.value = nextMap;
  },
  { immediate: true },
);

watch(
  [showPresetsModal, versionPresets],
  async ([isOpen, presets]) => {
    if (!isOpen || presets.length === 0) return;
    const missingSlugs = new Set<string>();
    for (const preset of presets) {
      for (const m of preset.members) {
        for (const slug of m.moves ?? []) {
          if (!presetMoveBySlug.value[slug]) missingSlugs.add(slug);
        }
      }
    }
    if (missingSlugs.size === 0) return;
    const fetched = await fetchMoveDetailsBatch(
      Array.from(missingSlugs).map((slug) => ({
        slug,
        name: formatSlugTitle(slug),
        learnMethod: 'machine' as const,
        levelLearnedAt: 0,
      })),
      16,
      selectedVersion.value.generation,
    );
    const nextMap = { ...presetMoveBySlug.value };
    for (const mv of fetched) {
      nextMap[mv.slug] = mv;
    }
    presetMoveBySlug.value = nextMap;
  },
  { immediate: true },
);

const teamRating = computed(() =>
  calculateTeamRating(
    team.value,
    selectedVersion.value.generation,
    getKeyBattlesForVersion(selectedVersion.value.id),
  ),
);

const presetRatings = computed<Record<string, TeamRatingResult>>(() => {
  const result: Record<string, TeamRatingResult> = {};
  const battles = getKeyBattlesForVersion(selectedVersion.value.id);
  for (const preset of versionPresets.value) {
    const slots: TeamSlot[] = [];
    for (const member of preset.members) {
      const mon = catalogById.value.get(member.pokemonId);
      if (!mon) continue;
      const resolvedMoves = (member.moves ?? [])
        .map((slug) => presetMoveBySlug.value[slug])
        .filter((mv): mv is PokemonMoveOption => Boolean(mv));
      slots.push({
        pokemon: mon,
        selectedMoves: resolvedMoves,
        encounters: [],
        earliestStage: 'before-gym-1',
        earliestStageOrder: 1,
      });
    }
    if (slots.length === 6) {
      const r = calculateTeamRating(slots, selectedVersion.value.generation, battles);
      if (r) result[preset.id] = r;
    }
  }
  return result;
});

const activeTeamStarterId = computed(() => {
  for (const preset of versionPresets.value) {
    if (!preset.starterId) continue;
    if (teamIds.value.has(preset.starterId)) return preset.starterId;
  }
  return null;
});

const evolveTargetByPokemonId = computed(() => {
  const result: Record<number, PokemonSummary> = {};
  const cap = mode.value === 'journey' ? activeLevelCap.value : 100;

  for (const slot of team.value) {
    const evo = evolutionByPokemonId.value[slot.pokemon.id];
    if (!evo) continue;
    const currentMember = evo.members.find((m) => m.id === slot.pokemon.id);
    if (!currentMember || currentMember.nextIds.length === 0) continue;

    // Evolve strictly one sequential step at a time (e.g. Caterpie -> Metapod -> Butterfree)
    const nextCandidates = evo.members
      .filter(
        (m) =>
          currentMember.nextIds.includes(m.id) &&
          m.minLevel <= cap &&
          catalogById.value.has(m.id),
      )
      .sort((a, b) => a.minLevel - b.minLevel || a.id - b.id);

    const bestNext = nextCandidates[0];
    if (bestNext) {
      const target = catalogById.value.get(bestNext.id);
      if (target && !teamIds.value.has(target.id)) {
        result[slot.pokemon.id] = target;
      }
    }
  }
  return result;
});

watch(
  team,
  async (currentTeam) => {
    const missing = currentTeam
      .map((s) => s.pokemon.id)
      .filter((id) => !evolutionByPokemonId.value[id]);
    if (missing.length === 0) return;
    const settled = await Promise.allSettled(missing.map((id) => fetchEvolutionProfile(id)));
    const nextMap = { ...evolutionByPokemonId.value };
    for (const res of settled) {
      if (res.status === 'fulfilled' && res.value) {
        nextMap[res.value.pokemonId] = res.value;
      }
    }
    evolutionByPokemonId.value = nextMap;
  },
  { immediate: true },
);

const suggestionPool = computed(() => {
  return catalog.value.filter((m) => {
    if (EVENT_ONLY_MYTHICAL_IDS.has(m.id)) return false;
    if (noTradeEvos.value && TRADE_EVOLUTION_IDS.has(m.id)) return false;
    if (!showPostGame.value) {
      if (excludedIds.value.has(m.id)) return false;
      const stageInfo = stageByPokemonId.value[m.id];
      if (stageInfo?.isPostGameOnly) return false;
      if (selectedVersion.value.curated && stageInfo?.stageId === 'unmapped') return false;
    }
    return true;
  });
});

const currentGymBattle = computed(() => {
  if (mode.value !== 'journey') return null;
  return (
    getKeyBattlesForVersion(selectedVersion.value.id).find(
      (b) => b.stageId === currentStage.value && !b.isLeague,
    ) ?? null
  );
});

const gymSuggestions = computed(() => {
  if (!showSuggestions.value || !currentGymBattle.value) return [];
  return suggestGymCounters(team.value, suggestionPool.value, currentGymBattle.value, 3, {
    generation: selectedVersion.value.generation,
    currentStageOrder: currentStageOrder.value,
    levelCap: activeLevelCap.value,
    stageByPokemonId: stageByPokemonId.value,
    evolutionByPokemonId: evolutionByPokemonId.value,
    starterFamilyIds: getStarterFamilyIds(selectedVersion.value.id),
  });
});

const suggestions = computed(() => {
  if (!showSuggestions.value) return [];
  return suggestNextMembers(
    team.value,
    suggestionPool.value,
    mode.value === 'journey' ? 18 : 12,
    {
      generation: selectedVersion.value.generation,
      mode: mode.value,
      considerHms: considerHms.value,
      currentStageOrder: mode.value === 'journey' ? currentStageOrder.value : undefined,
      levelCap: mode.value === 'journey' ? activeLevelCap.value : undefined,
      stageByPokemonId: mode.value === 'journey' ? stageByPokemonId.value : undefined,
      evolutionByPokemonId: evolutionByPokemonId.value,
      starterFamilyIds: getStarterFamilyIds(selectedVersion.value.id),
      keyBattles: getKeyBattlesForVersion(selectedVersion.value.id),
    },
  );
});

watch(
  [showSuggestions, team, catalog, noTradeEvos],
  async ([isOpen]) => {
    if (!isOpen || team.value.length === 0 || catalog.value.length === 0) return;
    const prelim = suggestNextMembers(team.value, suggestionPool.value, 36, {
      generation: selectedVersion.value.generation,
      mode: mode.value,
      starterFamilyIds: getStarterFamilyIds(selectedVersion.value.id),
      keyBattles: getKeyBattlesForVersion(selectedVersion.value.id),
    });
    const idsToFetch = [
      ...team.value.map((s) => s.pokemon.id),
      ...prelim.map((p) => p.pokemon.id),
    ].filter((id) => !evolutionByPokemonId.value[id]);

    if (idsToFetch.length === 0) return;
    const settled = await Promise.allSettled(
      idsToFetch.map((id) => fetchEvolutionProfile(id)),
    );
    const nextMap = { ...evolutionByPokemonId.value };
    for (const res of settled) {
      if (res.status === 'fulfilled' && res.value) {
        nextMap[res.value.pokemonId] = res.value;
      }
    }
    evolutionByPokemonId.value = nextMap;
  },
  { immediate: true },
);

watch(
  theme,
  (val) => {
    const root = document.documentElement;
    if (val === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  },
  { immediate: true },
);

let catalogRequestToken = 0;

async function hydrateCatalogStages(
  list: PokemonSummary[],
  token: number,
) {
  const ver = selectedVersion.value;
  if (!ver.curated || list.length === 0) {
    hydrationProgress.value = null;
    return;
  }

  hydrationProgress.value = { done: 0, total: list.length };
  const batchSize = 12;
  const milestones = getMilestonesForVersion(ver.id);
  for (let i = 0; i < list.length; i += batchSize) {
    if (token !== catalogRequestToken) return;
    const slice = list.slice(i, i + batchSize);
    const settled = await Promise.allSettled(
      slice.map(async (mon) => {
        const encounters = await fetchPokemonEncountersForVersion(mon.id, ver);
        const earliest = getEarliestStage(mon.id, encounters, ver.id);
        if (earliest.stageId !== 'unmapped' || EVENT_ONLY_MYTHICAL_IDS.has(mon.id)) {
          return { id: mon.id, ...earliest };
        }
        // Inherit pre-evolution stage for evolved forms without wild encounters, gated by evolution minLevel
        const [resolved, evo] = await Promise.all([
          fetchCampaignEncountersWithPreEvolutions(mon.id, ver),
          fetchEvolutionProfile(mon.id),
        ]);
        if (resolved.stageId === 'unmapped') {
          return { id: mon.id, ...earliest };
        }
        let finalStageId: CampaignStageId = resolved.stageId;
        let finalStageOrder = resolved.stageOrder;
        const minEvoLevel = evo?.minLevel ?? 1;
        if (minEvoLevel > 1) {
          const levelMilestone = milestones.find((m) => m.levelCap >= minEvoLevel);
          if (levelMilestone && STAGE_ORDER[levelMilestone.stageId] > finalStageOrder) {
            finalStageId = levelMilestone.stageId;
            finalStageOrder = STAGE_ORDER[levelMilestone.stageId];
          }
        }
        return {
          id: mon.id,
          stageId: finalStageId,
          stageOrder: finalStageOrder,
          isPostGameOnly: finalStageId === 'post-game',
        };
      }),
    );

    if (token !== catalogRequestToken) return;
    const nextMap = { ...stageByPokemonId.value };
    for (const res of settled) {
      if (res.status === 'fulfilled') {
        nextMap[res.value.id] = {
          stageId: res.value.stageId,
          stageOrder: res.value.stageOrder,
          isPostGameOnly: res.value.isPostGameOnly,
        };
      }
    }
    stageByPokemonId.value = nextMap;
    hydrationProgress.value = {
      done: Math.min(i + batchSize, list.length),
      total: list.length,
    };
  }
  hydrationProgress.value = null;
}

watch(
  selectedVersion,
  async (ver) => {
    const token = ++catalogRequestToken;
    loadingCatalog.value = true;
    catalog.value = [];
    stageByPokemonId.value = {};
    hydrationProgress.value = null;
    try {
      const ids = await fetchVersionPokedexIds(ver);
      if (token !== catalogRequestToken) return;
      const full = await fetchPokemonSummariesBatch(
        ids,
        14,
        (partial) => {
          if (token === catalogRequestToken) catalog.value = partial;
        },
        ver.generation,
      );
      if (token === catalogRequestToken) {
        catalog.value = full;
        if (mode.value === 'journey' && ver.curated) {
          void hydrateCatalogStages(full, token);
        }
      }
    } finally {
      if (token === catalogRequestToken) loadingCatalog.value = false;
    }
  },
  { immediate: true },
);

watch(mode, (nextMode) => {
  if (
    nextMode === 'journey' &&
    selectedVersion.value.curated &&
    catalog.value.length > 0 &&
    Object.keys(stageByPokemonId.value).length < catalog.value.length
  ) {
    void hydrateCatalogStages(catalog.value, catalogRequestToken);
  }
});

async function hydrateEncounter(pokemonId: number) {
  const nextSet = new Set(loadingEncounters.value);
  nextSet.add(pokemonId);
  loadingEncounters.value = nextSet;

  try {
    const resolved = await fetchCampaignEncountersWithPreEvolutions(
      pokemonId,
      selectedVersion.value,
    );
    team.value = team.value.map((slot) =>
      slot.pokemon.id === pokemonId
        ? {
            ...slot,
            encounters: resolved.encounters,
            earliestStage: resolved.stageId,
            earliestStageOrder: resolved.stageOrder,
            obtainedFromName: resolved.obtainedFromName,
          }
        : slot,
    );
    const directEncounters = await fetchPokemonEncountersForVersion(
      pokemonId,
      selectedVersion.value,
    );
    const directEarliest = getEarliestStage(
      pokemonId,
      directEncounters,
      selectedVersion.value.id,
    );
    // Preserve hydrated pre-evolution stage for evolved Pokémon without direct wild encounters
    if (directEarliest.stageId !== 'unmapped' || !stageByPokemonId.value[pokemonId]) {
      stageByPokemonId.value = {
        ...stageByPokemonId.value,
        [pokemonId]: {
          stageId: directEarliest.stageId,
          stageOrder: directEarliest.stageOrder,
          isPostGameOnly: directEarliest.isPostGameOnly,
        },
      };
    }
  } finally {
    const doneSet = new Set(loadingEncounters.value);
    doneSet.delete(pokemonId);
    loadingEncounters.value = doneSet;
  }
}

function serializeTeam(slots: TeamSlot[]): SavedTeamMember[] {
  return slots.map((s) => ({
    pokemonId: s.pokemon.id,
    moveSlugs: s.selectedMoves.map((m) => m.slug),
  }));
}

function persistState() {
  const activeTeam = serializeTeam(team.value);
  const nextVersions: Record<string, SavedVersionData> = {
    ...savedVersions.value,
    [versionId.value]: {
      team: activeTeam,
      currentStage: currentStage.value,
    },
  };
  savedVersions.value = nextVersions;
  const state: SavedStateV1 = {
    versionId: versionId.value,
    mode: mode.value,
    currentStage: currentStage.value,
    considerHms: considerHms.value,
    team: activeTeam,
    versions: nextVersions,
    theme: theme.value,
    locale: locale.value,
  };
  saveState(state);
}

async function hydrateTeamMembers(
  refs: SavedTeamMember[],
  targetVersion: GameVersion,
  token: number,
): Promise<void> {
  if (refs.length === 0) {
    if (token === teamHydrationToken) {
      team.value = [];
    }
    return;
  }

  const settled = await Promise.allSettled(
    refs.slice(0, 6).map(async (refItem): Promise<TeamSlot> => {
      const summary = await fetchPokemonSummary(refItem.pokemonId, targetVersion.generation);
      const resolved = await fetchCampaignEncountersWithPreEvolutions(
        refItem.pokemonId,
        targetVersion,
      );
      let selectedMoves: PokemonMoveOption[] = [];
      if (refItem.moveSlugs?.length > 0) {
        const detail = await fetchPokemonDetailForVersion(refItem.pokemonId, targetVersion);
        const matching = detail.moves.filter((m) => refItem.moveSlugs.includes(m.slug));
        selectedMoves = await fetchMoveDetailsBatch(matching, 8, targetVersion.generation);
      }
      return {
        pokemon: summary,
        selectedMoves,
        encounters: resolved.encounters,
        earliestStage: resolved.stageId,
        earliestStageOrder: resolved.stageOrder,
        obtainedFromName: resolved.obtainedFromName,
      };
    }),
  );

  if (token !== teamHydrationToken) return;
  team.value = settled
    .filter((s): s is PromiseFulfilledResult<TeamSlot> => s.status === 'fulfilled')
    .map((s) => s.value);
}

async function handleChangeVersion(nextVersionId: string) {
  if (nextVersionId === versionId.value) return;

  // Save outgoing version's team and stage before switching
  savedVersions.value = {
    ...savedVersions.value,
    [versionId.value]: {
      team: serializeTeam(team.value),
      currentStage: currentStage.value,
    },
  };

  isSwitchingVersion.value = true;
  const token = ++teamHydrationToken;
  editingMovesSlot.value = null;
  inspectingPokemon.value = null;
  showPresetsModal.value = false;
  teamLearnableHmsByPokemonId.value = {};
  team.value = [];

  versionId.value = nextVersionId;
  const savedForNext = savedVersions.value[nextVersionId];
  currentStage.value = savedForNext?.currentStage ?? 'before-gym-1';

  try {
    await hydrateTeamMembers(savedForNext?.team ?? [], getVersionById(nextVersionId), token);
  } finally {
    if (token === teamHydrationToken) {
      isSwitchingVersion.value = false;
      persistState();
    }
  }
}

onMounted(async () => {
  const initialRefs =
    hashState?.team ??
    savedVersions.value[versionId.value]?.team ??
    (localState?.versionId === versionId.value ? localState.team : []);
  if (initialRefs.length === 0) return;

  isSwitchingVersion.value = true;
  const token = ++teamHydrationToken;
  try {
    await hydrateTeamMembers(initialRefs, selectedVersion.value, token);
  } finally {
    if (token === teamHydrationToken) {
      isSwitchingVersion.value = false;
      persistState();
    }
  }
});

watch(
  [versionId, mode, currentStage, considerHms, team, theme, locale],
  () => {
    if (isSwitchingVersion.value) return;
    persistState();
  },
  { deep: true },
);

function handleAddPokemon(pokemon: PokemonSummary) {
  if (team.value.length >= 6 || teamIds.value.has(pokemon.id)) return;
  const newSlot: TeamSlot = {
    pokemon,
    selectedMoves: [],
    encounters: [],
    earliestStage: 'unmapped',
    earliestStageOrder: 99,
  };
  team.value = [...team.value, newSlot];
  hydrateEncounter(pokemon.id);
}

function handleRemovePokemon(pokemonId: number) {
  team.value = team.value.filter((s) => s.pokemon.id !== pokemonId);
}

function handleEvolveSlot(fromId: number, target: PokemonSummary) {
  team.value = team.value.map((s) =>
    s.pokemon.id === fromId
      ? {
          ...s,
          pokemon: target,
        }
      : s,
  );
  hydrateEncounter(target.id);
}

function handleSaveMoves(pokemonId: number, moves: PokemonMoveOption[]) {
  team.value = team.value.map((s) =>
    s.pokemon.id === pokemonId ? { ...s, selectedMoves: moves } : s,
  );
  editingMovesSlot.value = null;
}

async function handleAutoMoves(slot: TeamSlot) {
  loadingAutoMovesId.value = slot.pokemon.id;
  try {
    const levelCap = mode.value === 'journey' ? activeLevelCap.value : undefined;
    const preferredHms =
      considerHms.value && hmProfile.value.hasHms
        ? hmProfile.value.coreHms.filter((hm) =>
            !team.value.some(
              (other) =>
                other.pokemon.id !== slot.pokemon.id &&
                other.selectedMoves.some((m) => m.slug === hm),
            ),
          )
        : [];
    const suggested = await autoSuggestBestMoves(
      slot.pokemon,
      selectedVersion.value,
      levelCap,
      preferredHms,
    );
    team.value = team.value.map((s) =>
      s.pokemon.id === slot.pokemon.id ? { ...s, selectedMoves: suggested } : s,
    );
  } finally {
    loadingAutoMovesId.value = null;
  }
}

function handleExport() {
  downloadTeamJson({
    versionId: versionId.value,
    mode: mode.value,
    currentStage: currentStage.value,
    team: team.value.map((s) => ({
      pokemonId: s.pokemon.id,
      moveSlugs: s.selectedMoves.map((m) => m.slug),
    })),
    theme: theme.value,
    locale: locale.value,
  });
}

async function handleApplyPreset(preset: PresetTeam) {
  loadingPresetId.value = preset.id;
  try {
    const ver = selectedVersion.value;
    const settled = await Promise.allSettled(
      preset.members.slice(0, 6).map(async (member): Promise<TeamSlot> => {
        const [summary, resolved] = await Promise.all([
          fetchPokemonSummary(member.pokemonId, ver.generation),
          fetchCampaignEncountersWithPreEvolutions(member.pokemonId, ver),
        ]);
        let selectedMoves: PokemonMoveOption[] = [];
        if (member.moves && member.moves.length > 0) {
          selectedMoves = await fetchMoveDetailsBatch(
            member.moves.map((slug) => ({
              slug,
              name: formatSlugTitle(slug),
              learnMethod: 'machine' as const,
              levelLearnedAt: 0,
            })),
            8,
            ver.generation,
          );
        } else {
          selectedMoves = await autoSuggestBestMoves(summary, ver);
        }
        return {
          pokemon: summary,
          selectedMoves,
          encounters: resolved.encounters,
          earliestStage: resolved.stageId,
          earliestStageOrder: resolved.stageOrder,
          obtainedFromName: resolved.obtainedFromName,
        };
      }),
    );
    const loaded = settled
      .filter((r): r is PromiseFulfilledResult<TeamSlot> => r.status === 'fulfilled')
      .map((r) => r.value);
    if (loaded.length > 0) {
      team.value = loaded;
      showPresetsModal.value = false;
    }
  } finally {
    loadingPresetId.value = null;
  }
}

async function handleInspectPokemonById(pokemonId: number) {
  const fromCatalog = catalogById.value.get(pokemonId);
  if (fromCatalog) {
    inspectingPokemon.value = fromCatalog;
    return;
  }
  const fetched = await fetchPokemonSummary(pokemonId, selectedVersion.value.generation);
  inspectingPokemon.value = fetched;
}

async function handleImport(file: File) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text) as SavedStateV1;
    if (!parsed.versionId || !Array.isArray(parsed.team)) return;
    const targetVersion = getVersionById(parsed.versionId);

    // Save current version before switching to the imported one
    savedVersions.value = {
      ...savedVersions.value,
      [versionId.value]: {
        team: serializeTeam(team.value),
        currentStage: currentStage.value,
      },
    };

    isSwitchingVersion.value = true;
    const token = ++teamHydrationToken;
    versionId.value = targetVersion.id;
    if (parsed.mode) mode.value = parsed.mode;
    currentStage.value = parsed.currentStage ?? 'before-gym-1';

    try {
      await hydrateTeamMembers(parsed.team, targetVersion, token);
    } finally {
      if (token === teamHydrationToken) {
        isSwitchingVersion.value = false;
        persistState();
      }
    }
  } catch {
    // Ignore malformed JSON imports
  }
}

async function handleShare() {
  const hash = encodeStateToHash({
    versionId: versionId.value,
    mode: mode.value,
    currentStage: currentStage.value,
    team: team.value.map((s) => ({
      pokemonId: s.pokemon.id,
      moveSlugs: s.selectedMoves.map((m) => m.slug),
    })),
    theme: theme.value,
    locale: locale.value,
  });
  const url = `${window.location.origin}${window.location.pathname}${hash}`;
  window.history.replaceState(null, '', hash);
  try {
    await navigator.clipboard.writeText(url);
    copiedLink.value = true;
    setTimeout(() => {
      copiedLink.value = false;
    }, 2500);
  } catch {
    // Ignore clipboard permission errors
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100">
    <HeaderBar
      :selected-version="selectedVersion"
      :mode="mode"
      :current-stage="currentStage"
      :active-level-cap="activeLevelCap"
      :theme="theme"
      :copied-link="copiedLink"
      :team-count="team.length"
      :team-count-by-version="teamCountByVersion"
      @change-version="handleChangeVersion"
      @change-mode="mode = $event"
      @change-stage="currentStage = $event"
      @toggle-theme="theme = theme === 'dark' ? 'light' : 'dark'"
      @export-team="handleExport"
      @import-team="handleImport"
      @share-team="handleShare"
      @clear-team="team = []"
    />

    <main class="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6">
      <div class="grid grid-cols-1 gap-5 lg:grid-cols-[360px_1fr]">
        <CatalogPanel
          :catalog="catalog"
          :loading="loadingCatalog"
          :generation="selectedVersion.generation"
          :team-ids="teamIds"
          :team-full="team.length >= 6"
          :excluded-ids="excludedIds"
          :mode="mode"
          :current-stage="currentStage"
          :current-stage-order="currentStageOrder"
          :active-level-cap="activeLevelCap"
          :hydration-progress="hydrationProgress"
          :show-post-game="showPostGame"
          :stage-filter="stageFilter"
          :stage-by-pokemon-id="stageByPokemonId"
          :show-suggestions="showSuggestions"
          :is-curated="selectedVersion.curated"
          @toggle-post-game="showPostGame = !showPostGame"
          @change-stage-filter="stageFilter = $event"
          @toggle-suggestions="showSuggestions = !showSuggestions"
          @add-pokemon="handleAddPokemon"
          @inspect-pokemon="inspectingPokemon = $event"
        />

        <div class="space-y-5 min-w-0">
          <TeamSlots
            :team="team"
            :loading-auto-moves-id="loadingAutoMovesId"
            :evolve-target-by-pokemon-id="evolveTargetByPokemonId"
            :has-presets="versionPresets.length > 0"
            :rating="teamRating"
            :has-hms="hmProfile.hasHms"
            :consider-hms="considerHms"
            :hm-coverage="hmCoverage"
            :hm-helpers="hmProfile.helpers"
            @remove="handleRemovePokemon"
            @open-moves="editingMovesSlot = $event"
            @auto-moves="handleAutoMoves"
            @inspect-pokemon="inspectingPokemon = $event"
            @evolve-slot="handleEvolveSlot"
            @open-presets="showPresetsModal = true"
            @toggle-consider-hms="considerHms = !considerHms"
          />

          <SuggestionsPanel
            v-if="showSuggestions"
            :suggestions="suggestions"
            :gym-suggestions="gymSuggestions"
            :current-gym-battle="currentGymBattle"
            :mode="mode"
            :team-ids="teamIds"
            :team-full="team.length >= 6"
            :no-trade-evos="noTradeEvos"
            @add-pokemon="handleAddPokemon"
            @inspect-pokemon="inspectingPokemon = $event"
            @toggle-no-trade-evos="noTradeEvos = !noTradeEvos"
            @close="showSuggestions = false"
          />

          <CoverageMatrix :team="team" :generation="selectedVersion.generation" />

          <RouteGuide
            :team="team"
            :loading-ids="loadingEncounters"
            @inspect-pokemon="inspectingPokemon = $event"
          />
        </div>
      </div>
    </main>

    <footer class="border-t border-slate-200/70 dark:border-slate-800/70 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
      {{ t.app.footerNote }}
    </footer>

    <MovePickerModal
      v-if="editingMovesSlot"
      :slot="editingMovesSlot"
      :version="selectedVersion"
      :level-cap="mode === 'journey' ? activeLevelCap : undefined"
      @save="handleSaveMoves"
      @close="editingMovesSlot = null"
    />

    <PokemonDetailModal
      v-if="inspectingPokemon"
      :pokemon="inspectingPokemon"
      :version="selectedVersion"
      :in-team="teamIds.has(inspectingPokemon.id)"
      :team-full="team.length >= 6"
      @add-to-team="handleAddPokemon"
      @select-pokemon="handleInspectPokemonById"
      @close="inspectingPokemon = null"
    />

    <PresetTeamsModal
      v-if="showPresetsModal"
      :version="selectedVersion"
      :presets="versionPresets"
      :preset-ratings="presetRatings"
      :initial-starter-id="activeTeamStarterId"
      :loading-preset-id="loadingPresetId"
      @apply="handleApplyPreset"
      @close="showPresetsModal = false"
    />
  </div>
</template>
