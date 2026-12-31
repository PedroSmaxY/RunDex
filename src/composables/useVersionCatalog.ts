import { computed, ref, watch, type Ref } from 'vue';
import { EVENT_ONLY_MYTHICAL_IDS, isVersionExclusiveExcluded } from '../data/progression';
import { getMilestonesForVersion } from '../data/progression/milestones';
import {
  fetchCampaignEncountersWithPreEvolutions,
  fetchEvolutionProfile,
  fetchPokemonEncountersForVersion,
  fetchPokemonSummariesBatch,
  fetchVersionPokedexIds,
  getEarliestStage,
} from '../services/pokeapi';
import { loadStaticVersionCatalog } from '../services/staticCatalog';
import type { CampaignStageId, GameVersion, PlannerMode, PokemonSummary } from '../types';
import { STAGE_ORDER } from '../utils/typeChart';

export interface StageInfo {
  stageId: CampaignStageId;
  stageOrder: number;
  isPostGameOnly: boolean;
}

export function useVersionCatalog(
  selectedVersion: Ref<GameVersion>,
  mode: Ref<PlannerMode>,
) {
  const catalog = ref<PokemonSummary[]>([]);
  const loadingCatalog = ref(true);
  const stageByPokemonId = ref<Record<number, StageInfo>>({});
  const hydrationProgress = ref<{ done: number; total: number } | null>(null);

  const catalogById = computed(() => new Map(catalog.value.map((c) => [c.id, c])));

  const excludedIds = computed(() => {
    const set = new Set<number>();
    for (const mon of catalog.value) {
      if (isVersionExclusiveExcluded(selectedVersion.value.id, mon.id)) set.add(mon.id);
    }
    return set;
  });

  let catalogRequestToken = 0;

  async function hydrateCatalogStages(list: PokemonSummary[], token: number) {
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
          if (evo && evo.minLevel > 1) {
            const firstCapStage = milestones.find(
              (m) => m.levelCap >= evo.minLevel && STAGE_ORDER[m.stageId] >= resolved.stageOrder,
            );
            if (firstCapStage) {
              finalStageId = firstCapStage.stageId;
              finalStageOrder = STAGE_ORDER[firstCapStage.stageId];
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

  // Client-only PokéAPI fetch so SSR/prerender stays instant and deterministic
  if (import.meta.client) {
    watch(
      selectedVersion,
      async (ver) => {
        const token = ++catalogRequestToken;
        loadingCatalog.value = true;
        catalog.value = [];
        stageByPokemonId.value = {};
        hydrationProgress.value = null;
        try {
          // Fast path: prebuilt static catalog & Journey stage map (< 50ms, 0 PokéAPI calls)
          const staticBundle = await loadStaticVersionCatalog(ver);
          if (token !== catalogRequestToken) return;
          if (staticBundle) {
            catalog.value = staticBundle.catalog;
            stageByPokemonId.value = staticBundle.stageByPokemonId;
            hydrationProgress.value = null;
            return;
          }

          // Fallback path for uncurated or future versions: live PokéAPI fetch
          const ids = await fetchVersionPokedexIds(ver);
          if (token !== catalogRequestToken) return;
          const full = await fetchPokemonSummariesBatch(
            ids,
            14,
            (partial) => {
              if (token === catalogRequestToken) catalog.value = partial;
            },
            ver.generation,
            ver.id,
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
  }

  return {
    catalog,
    catalogById,
    excludedIds,
    loadingCatalog,
    stageByPokemonId,
    hydrationProgress,
  };
}
