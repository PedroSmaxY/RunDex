import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue';
import { getPresetsForVersion } from '../data/presets';
import {
  EVENT_ONLY_MYTHICAL_IDS,
  getStarterFamilyIds,
  TRADE_EVOLUTION_IDS,
} from '../data/progression';
import { getKeyBattlesForVersion } from '../data/progression/bosses';
import { evaluateTeamHmCoverage, getVersionHmProfile } from '../data/progression/hms';
import { getMilestoneInfo } from '../data/progression/milestones';
import { getVersionById } from '../data/versions';
import { useI18n } from '../i18n';
import {
  autoSuggestBestMoves,
  fetchCampaignEncountersWithPreEvolutions,
  fetchEvolutionProfile,
  fetchMoveDetailsBatch,
  fetchPokemonDetailForVersion,
  fetchPokemonEncountersForVersion,
  fetchPokemonSummary,
  getEarliestStage,
} from '../services/pokeapi';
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
} from '../types';
import { formatMoveName } from '../utils/format';
import { shareOrCopyUrl } from '../utils/share';
import {
  decodeStateFromHash,
  downloadTeamJson,
  encodeStateToHash,
  loadSavedState,
  normalizeSavedVersions,
  saveState,
} from '../utils/storage';
import { suggestGymCounters, suggestNextMembers } from '../utils/suggestions';
import { calculateTeamRating } from '../utils/teamRating';
import { STAGE_ORDER } from '../utils/typeChart';
import { useTheme } from './useTheme';
import { useVersionCatalog } from './useVersionCatalog';

export function usePlannerState(versionId: Ref<string>, routeHash?: Ref<string>) {
  const { locale } = useI18n();
  const { theme } = useTheme();

  const savedVersions = ref<Record<string, SavedVersionData>>({});
  const mode = ref<PlannerMode>('free');
  const currentStage = ref<CampaignStageId>('before-gym-1');
  const considerHms = ref<boolean>(true);
  const team = ref<TeamSlot[]>([]);
  const teamLearnableHmsByPokemonId = ref<Record<number, Set<string>>>({});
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
  const evolutionByPokemonId = ref<Record<number, EvolutionProfile>>({});
  const isHydratingTeam = ref(false);
  let teamHydrationToken = 0;

  const selectedVersion = computed(() => getVersionById(versionId.value));
  const activeMilestone = computed(() =>
    getMilestoneInfo(selectedVersion.value.id, currentStage.value),
  );
  const activeLevelCap = computed(() => activeMilestone.value.levelCap);
  const currentStageOrder = computed(() => STAGE_ORDER[currentStage.value]);
  const teamIds = computed(() => new Set(team.value.map((s) => s.pokemon.id)));

  const {
    catalog,
    catalogById,
    excludedIds,
    loadingCatalog,
    stageByPokemonId,
    hydrationProgress,
  } = useVersionCatalog(selectedVersion, mode);

  const teamCountByVersion = computed<Record<string, number>>(() => {
    const counts: Record<string, number> = {};
    for (const [verId, data] of Object.entries(savedVersions.value)) {
      counts[verId] = data.team.length;
    }
    counts[versionId.value] = team.value.length;
    return counts;
  });

  const versionPresets = computed(() => getPresetsForVersion(selectedVersion.value.id));
  const hmProfile = computed(() => getVersionHmProfile(selectedVersion.value.id));
  const hmCoverage = computed(() =>
    evaluateTeamHmCoverage(team.value, selectedVersion.value.id, teamLearnableHmsByPokemonId.value),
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

  function serializeTeam(slots: TeamSlot[]): SavedTeamMember[] {
    return slots.map((s) => ({
      pokemonId: s.pokemon.id,
      moveSlugs: s.selectedMoves.map((m) => m.slug),
    }));
  }

  function persistState() {
    if (!import.meta.client) return;
    const activeTeam = serializeTeam(team.value);
    const nextVersions: Record<string, SavedVersionData> = {
      ...savedVersions.value,
      [versionId.value]: {
        team: activeTeam,
        mode: mode.value,
        currentStage: currentStage.value,
      },
    };
    savedVersions.value = nextVersions;
    saveState({
      versionId: versionId.value,
      mode: mode.value,
      currentStage: currentStage.value,
      considerHms: considerHms.value,
      team: activeTeam,
      versions: nextVersions,
      theme: theme.value,
      locale: locale.value,
    });
  }

  async function hydrateTeamMembers(
    refs: SavedTeamMember[],
    targetVersion: GameVersion,
    token: number,
  ): Promise<void> {
    if (refs.length === 0) {
      if (token === teamHydrationToken) team.value = [];
      return;
    }

    const settled = await Promise.allSettled(
      refs.slice(0, 6).map(async (refItem): Promise<TeamSlot> => {
        const summary = await fetchPokemonSummary(
          refItem.pokemonId,
          targetVersion.generation,
          targetVersion.id,
        );
        const resolved = await fetchCampaignEncountersWithPreEvolutions(
          refItem.pokemonId,
          targetVersion,
        );
        let selectedMoves: PokemonMoveOption[] = [];
        if (refItem.moveSlugs?.length > 0) {
          try {
            const detail = await fetchPokemonDetailForVersion(refItem.pokemonId, targetVersion);
            const matching = detail.moves.filter((m) => refItem.moveSlugs.includes(m.slug));
            selectedMoves = await fetchMoveDetailsBatch(matching, 8, targetVersion.generation);
          } catch {
            // Keep the Pokémon in the shared team even if move details fail to fetch
          }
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

  async function loadVersionFromStorage(targetVerId: string, hashTeam?: SavedTeamMember[]) {
    isHydratingTeam.value = true;
    const token = ++teamHydrationToken;
    editingMovesSlot.value = null;
    inspectingPokemon.value = null;
    showPresetsModal.value = false;
    teamLearnableHmsByPokemonId.value = {};
    team.value = [];

    const savedForTarget = savedVersions.value[targetVerId];
    currentStage.value = savedForTarget?.currentStage ?? 'before-gym-1';
    const refs = hashTeam ?? savedForTarget?.team ?? [];

    try {
      await hydrateTeamMembers(refs, getVersionById(targetVerId), token);
    } finally {
      if (token === teamHydrationToken) {
        isHydratingTeam.value = false;
        persistState();
      }
    }
  }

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

  if (import.meta.client) {
    let appliedHash = '';
    // Capture initial URL hash synchronously before Nuxt's prerender hydration temporarily strips & restores it
    const initialBrowserHash = window.location.hash;

    const consumeMatchingHashTeam = (
      targetVerId: string,
      explicitHash?: string,
    ): SavedTeamMember[] | undefined => {
      const candidates = [explicitHash, routeHash?.value, window.location.hash, initialBrowserHash];
      for (const rawHash of candidates) {
        if (!rawHash || rawHash === appliedHash) continue;
        const hashState = decodeStateFromHash(rawHash);
        if (hashState && hashState.versionId === targetVerId && hashState.team.length > 0) {
          appliedHash = rawHash;
          return hashState.team;
        }
      }
      return undefined;
    };

    const handleHashChange = () => {
      const hashTeam = consumeMatchingHashTeam(versionId.value, window.location.hash);
      if (hashTeam) {
        void loadVersionFromStorage(versionId.value, hashTeam);
      }
    };

    onMounted(async () => {
      window.addEventListener('hashchange', handleHashChange);
      const localState = loadSavedState();

      savedVersions.value = normalizeSavedVersions(localState);
      if (localState?.mode) mode.value = localState.mode;
      if (typeof localState?.considerHms === 'boolean') considerHms.value = localState.considerHms;

      const hashTeam = consumeMatchingHashTeam(versionId.value);
      await loadVersionFromStorage(versionId.value, hashTeam);
    });

    onBeforeUnmount(() => {
      window.removeEventListener('hashchange', handleHashChange);
    });

    if (routeHash) {
      watch(routeHash, (nextHash) => {
        const hashTeam = consumeMatchingHashTeam(versionId.value, nextHash);
        if (hashTeam) {
          void loadVersionFromStorage(versionId.value, hashTeam);
        }
      });
    }

    watch(versionId, async (nextId, prevId) => {
      if (!prevId || nextId === prevId) return;
      savedVersions.value = {
        ...savedVersions.value,
        [prevId]: {
          team: serializeTeam(team.value),
          currentStage: currentStage.value,
        },
      };
      const hashTeam = consumeMatchingHashTeam(nextId);
      await loadVersionFromStorage(nextId, hashTeam);
    });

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
          if (res.status === 'fulfilled') nextMap[res.value.id] = res.value.learnable;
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
            name: formatMoveName(slug),
            learnMethod: 'machine' as const,
            levelLearnedAt: 0,
          })),
          16,
          selectedVersion.value.generation,
        );
        const nextMap = { ...presetMoveBySlug.value };
        for (const mv of fetched) nextMap[mv.slug] = mv;
        presetMoveBySlug.value = nextMap;
      },
      { immediate: true },
    );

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
          if (res.status === 'fulfilled' && res.value) nextMap[res.value.pokemonId] = res.value;
        }
        evolutionByPokemonId.value = nextMap;
      },
      { immediate: true },
    );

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
          if (res.status === 'fulfilled' && res.value) nextMap[res.value.pokemonId] = res.value;
        }
        evolutionByPokemonId.value = nextMap;
      },
      { immediate: true },
    );

    watch(
      [mode, currentStage, considerHms, team, theme, locale],
      () => {
        if (isHydratingTeam.value) return;
        persistState();
      },
      { deep: true },
    );
  }

  function handleAddPokemon(pokemon: PokemonSummary) {
    if (team.value.length >= 6 || teamIds.value.has(pokemon.id)) return;
    team.value = [
      ...team.value,
      {
        pokemon,
        selectedMoves: [],
        encounters: [],
        earliestStage: 'unmapped',
        earliestStageOrder: 99,
      },
    ];
    void hydrateEncounter(pokemon.id);
  }

  function handleRemovePokemon(pokemonId: number) {
    team.value = team.value.filter((s) => s.pokemon.id !== pokemonId);
  }

  function handleEvolveSlot(fromId: number, target: PokemonSummary) {
    team.value = team.value.map((s) => (s.pokemon.id === fromId ? { ...s, pokemon: target } : s));
    void hydrateEncounter(target.id);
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
          ? hmProfile.value.coreHms.filter(
              (hm) =>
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

  async function handleApplyPreset(preset: PresetTeam) {
    loadingPresetId.value = preset.id;
    try {
      const ver = selectedVersion.value;
      const settled = await Promise.allSettled(
        preset.members.slice(0, 6).map(async (member): Promise<TeamSlot> => {
          const [summary, resolved] = await Promise.all([
            fetchPokemonSummary(member.pokemonId, ver.generation, ver.id),
            fetchCampaignEncountersWithPreEvolutions(member.pokemonId, ver),
          ]);
          let selectedMoves: PokemonMoveOption[] = [];
          if (member.moves && member.moves.length > 0) {
            selectedMoves = await fetchMoveDetailsBatch(
              member.moves.map((slug) => ({
                slug,
                name: formatMoveName(slug),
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
    inspectingPokemon.value = await fetchPokemonSummary(
      pokemonId,
      selectedVersion.value.generation,
      selectedVersion.value.id,
    );
  }

  function handleExport() {
    downloadTeamJson({
      versionId: versionId.value,
      mode: mode.value,
      currentStage: currentStage.value,
      team: serializeTeam(team.value),
      theme: theme.value,
      locale: locale.value,
    });
  }

  async function handleImport(file: File, onNavigateVersion: (verId: string) => void) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as SavedStateV1;
      if (!parsed.versionId || !Array.isArray(parsed.team)) return;
      const targetVersion = getVersionById(parsed.versionId);

      // Save imported team directly into the target version's slot so navigation picks it up cleanly
      savedVersions.value = {
        ...savedVersions.value,
        [versionId.value]: {
          team: serializeTeam(team.value),
          currentStage: currentStage.value,
        },
        [targetVersion.id]: {
          team: parsed.team.slice(0, 6),
          currentStage: parsed.currentStage ?? 'before-gym-1',
        },
      };
      if (parsed.mode) mode.value = parsed.mode;

      if (targetVersion.id !== versionId.value) {
        onNavigateVersion(targetVersion.id);
      } else {
        await loadVersionFromStorage(targetVersion.id, parsed.team.slice(0, 6));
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
      team: serializeTeam(team.value),
      theme: theme.value,
      locale: locale.value,
    });
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    window.history.replaceState(null, '', hash);
    const memberNames = team.value.map((s) => s.pokemon.displayName).join(', ');
    const outcome = await shareOrCopyUrl({
      title: `Pokémon ${selectedVersion.value.name} | RunDex`,
      text: memberNames ? `Pokémon ${selectedVersion.value.name}: ${memberNames}` : undefined,
      url,
    });
    if (outcome === 'copied') {
      copiedLink.value = true;
      setTimeout(() => {
        copiedLink.value = false;
      }, 2500);
    }
  }

  return {
    selectedVersion,
    mode,
    currentStage,
    considerHms,
    activeLevelCap,
    currentStageOrder,
    catalog,
    loadingCatalog,
    excludedIds,
    stageByPokemonId,
    hydrationProgress,
    team,
    teamIds,
    teamCountByVersion,
    loadingEncounters,
    loadingAutoMovesId,
    loadingPresetId,
    editingMovesSlot,
    inspectingPokemon,
    showPostGame,
    stageFilter,
    showSuggestions,
    noTradeEvos,
    showPresetsModal,
    copiedLink,
    versionPresets,
    hmProfile,
    hmCoverage,
    teamRating,
    presetRatings,
    activeTeamStarterId,
    evolveTargetByPokemonId,
    currentGymBattle,
    gymSuggestions,
    suggestions,
    handleAddPokemon,
    handleRemovePokemon,
    handleEvolveSlot,
    handleSaveMoves,
    handleAutoMoves,
    handleApplyPreset,
    handleInspectPokemonById,
    handleExport,
    handleImport,
    handleShare,
  };
}
