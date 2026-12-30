<script setup lang="ts">
import { Loader2, Plus, RotateCcw, Search, Sparkles } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useI18n } from '../i18n';
import type {
  CampaignStageId,
  PlannerMode,
  PokemonSummary,
  PokemonTypeName,
  SuggestionResult,
} from '../types';
import { CAMPAIGN_STAGES, getActiveTypesForGeneration } from '../utils/typeChart';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  catalog: PokemonSummary[];
  loading: boolean;
  generation: number;
  teamIds: Set<number>;
  teamFull: boolean;
  excludedIds: Set<number>;
  mode: PlannerMode;
  currentStage: CampaignStageId;
  currentStageOrder: number;
  activeLevelCap: number;
  hydrationProgress: { done: number; total: number } | null;
  showPostGame: boolean;
  stageFilter: CampaignStageId | 'all';
  stageByPokemonId: Record<number, { stageId: CampaignStageId; stageOrder: number; isPostGameOnly: boolean }>;
  suggestions: SuggestionResult[];
  showSuggestions: boolean;
  isCurated: boolean;
}>();

const emit = defineEmits<{
  togglePostGame: [];
  changeStageFilter: [stage: CampaignStageId | 'all'];
  toggleSuggestions: [];
  addPokemon: [pokemon: PokemonSummary];
  inspectPokemon: [pokemon: PokemonSummary];
}>();

const { t } = useI18n();
const activeTypes = computed(() => getActiveTypesForGeneration(props.generation));
const query = ref('');
const type1 = ref<PokemonTypeName | 'all'>('all');
const type2 = ref<PokemonTypeName | 'all'>('all');
const visibleCount = ref(48);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  return props.catalog.filter((mon) => {
    if (!props.showPostGame && props.excludedIds.has(mon.id)) return false;

    const stageInfo = props.stageByPokemonId[mon.id];
    if (!props.showPostGame && stageInfo?.isPostGameOnly) return false;

    // In Live Journey Mode, restrict catalog to Pokémon obtainable up to the current milestone
    if (props.mode === 'journey' && props.isCurated) {
      if (!stageInfo || stageInfo.stageOrder > props.currentStageOrder) return false;
    }

    if (q) {
      const matchesName =
        mon.displayName.toLowerCase().includes(q) || mon.name.toLowerCase().includes(q);
      const matchesId = String(mon.id).includes(q.replace('#', ''));
      if (!matchesName && !matchesId) return false;
    }

    if (type1.value !== 'all' && !mon.types.includes(type1.value)) return false;
    if (type2.value !== 'all' && !mon.types.includes(type2.value)) return false;

    if (props.stageFilter !== 'all' && stageInfo && stageInfo.stageId !== props.stageFilter) {
      return false;
    }

    return true;
  });
});

const hasActiveFilters = computed(
  () =>
    query.value !== '' ||
    type1.value !== 'all' ||
    type2.value !== 'all' ||
    props.stageFilter !== 'all',
);

function clearFilters() {
  query.value = '';
  type1.value = 'all';
  type2.value = 'all';
  emit('changeStageFilter', 'all');
}

function onQueryInput(e: Event) {
  query.value = (e.target as HTMLInputElement).value;
  visibleCount.value = 48;
}
</script>

<template>
  <aside class="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 shadow-sm lg:sticky lg:top-[76px] lg:max-h-[calc(100vh-96px)]">
    <!-- Header & Controls -->
    <div class="space-y-3 border-b border-slate-200 dark:border-slate-800 p-4">
      <div class="flex items-center justify-between gap-2">
        <h2 class="text-base font-bold text-slate-900 dark:text-white">{{ t.filters.title }}</h2>
        <button
          v-if="hasActiveFilters"
          type="button"
          @click="clearFilters"
          class="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
        >
          <RotateCcw class="h-3 w-3" />
          {{ t.filters.clearFilters }}
        </button>
      </div>

      <!-- Journey Mode Banner -->
      <div
        v-if="mode === 'journey'"
        class="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300"
      >
        <p>
          {{
            t.filters.journeyFilterActive
              .replace('{stage}', t.stages[currentStage])
              .replace('{cap}', String(activeLevelCap))
          }}
        </p>
        <p v-if="hydrationProgress && hydrationProgress.done < hydrationProgress.total" class="mt-0.5 text-[10px] opacity-80">
          {{
            t.filters.hydratingRoutes
              .replace('{done}', String(hydrationProgress.done))
              .replace('{total}', String(hydrationProgress.total))
          }}
        </p>
      </div>

      <!-- Search -->
      <div class="relative">
        <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          :value="query"
          @input="onQueryInput"
          type="text"
          :placeholder="t.filters.searchPlaceholder"
          class="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950 py-2 pl-9 pr-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      <!-- Type 1 & Type 2 -->
      <div class="grid grid-cols-2 gap-2">
        <div>
          <label class="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {{ t.filters.type1 }}
          </label>
          <select
            v-model="type1"
            class="w-full rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 focus:border-indigo-500 focus:outline-none cursor-pointer"
          >
            <option value="all">{{ t.filters.allTypes }}</option>
            <option v-for="type in activeTypes" :key="type" :value="type">
              {{ t.types[type] }}
            </option>
          </select>
        </div>
        <div>
          <label class="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {{ t.filters.type2 }}
          </label>
          <select
            v-model="type2"
            class="w-full rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 focus:border-indigo-500 focus:outline-none cursor-pointer"
          >
            <option value="all">{{ t.filters.allTypes }}</option>
            <option v-for="type in activeTypes" :key="type" :value="type">
              {{ t.types[type] }}
            </option>
          </select>
        </div>
      </div>

      <!-- Campaign Stage filter (Free Mode) -->
      <div v-if="mode === 'free'">
        <label class="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {{ t.filters.stageLabel }}
          <span v-if="!isCurated" class="ml-1 font-normal normal-case text-amber-500">(fallback)</span>
        </label>
        <select
          :value="stageFilter"
          @change="emit('changeStageFilter', ($event.target as HTMLSelectElement).value as CampaignStageId | 'all')"
          class="w-full rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-100 focus:border-indigo-500 focus:outline-none cursor-pointer"
        >
          <option value="all">{{ t.filters.allStages }}</option>
          <option v-for="stage in CAMPAIGN_STAGES" :key="stage" :value="stage">
            {{ t.stages[stage] }}
          </option>
        </select>
      </div>

      <!-- Post-game / exclusives toggle -->
      <label class="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer select-none">
        <input
          type="checkbox"
          :checked="showPostGame"
          @change="emit('togglePostGame')"
          class="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
        />
        <span>{{ t.filters.showPostGame }}</span>
      </label>

      <!-- Smart Suggestion Button -->
      <button
        type="button"
        :disabled="teamFull"
        @click="emit('toggleSuggestions')"
        :class="[
          'flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold shadow-sm transition cursor-pointer disabled:opacity-40',
          showSuggestions
            ? 'bg-indigo-600 text-white hover:bg-indigo-500'
            : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/30 hover:bg-indigo-500/25',
        ]"
      >
        <Sparkles class="h-3.5 w-3.5" />
        {{ t.filters.suggestMember }}
      </button>

      <!-- Results count -->
      <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400">
        {{ t.filters.resultsCount.replace('{count}', String(filtered.length)) }}
      </p>
    </div>

    <!-- Suggestions Drawer -->
    <div v-if="showSuggestions" class="border-b border-indigo-500/20 bg-indigo-50/70 dark:bg-indigo-950/25 p-3">
      <p class="text-xs font-bold text-indigo-900 dark:text-indigo-200">
        {{ t.filters.suggestionsTitle }}
      </p>
      <p class="mb-2 text-[10px] text-indigo-700/80 dark:text-indigo-300/80">
        {{ t.filters.suggestionsSubtitle }}
      </p>
      <p v-if="suggestions.length === 0" class="text-[11px] text-slate-600 dark:text-slate-400">
        {{ t.filters.noSuggestions }}
      </p>
      <div v-else class="space-y-1.5">
        <button
          v-for="s in suggestions.slice(0, 4)"
          :key="s.pokemon.id"
          type="button"
          @click="emit('addPokemon', s.pokemon)"
          class="flex w-full items-center gap-2 rounded-lg border border-indigo-200/80 dark:border-indigo-800/60 bg-white dark:bg-slate-900 p-2 text-left transition hover:border-indigo-400 cursor-pointer"
        >
          <img
            :src="s.pokemon.sprite"
            :alt="s.pokemon.displayName"
            class="h-10 w-10 object-contain shrink-0"
          />
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-1">
              <span class="truncate text-xs font-bold text-slate-900 dark:text-white">
                {{ s.pokemon.displayName }}
              </span>
              <span
                v-if="s.availabilityDelta !== undefined"
                :class="[
                  'rounded px-1.5 py-0.5 text-[9px] font-bold shrink-0',
                  s.availabilityDelta === 0
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
                ]"
              >
                {{
                  s.availabilityDelta === 0
                    ? t.filters.availableNowTag
                    : t.filters.upcomingTag.replace('{steps}', String(s.availabilityDelta))
                }}
              </span>
              <Plus v-else class="h-3.5 w-3.5 text-indigo-500 shrink-0" />
            </div>
            <div class="mt-0.5 flex flex-wrap gap-1">
              <TypeBadge
                v-for="w in s.coversWeaknesses.slice(0, 3)"
                :key="w"
                :type="w"
                size="xs"
              />
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Catalog List -->
    <div class="flex-1 overflow-y-auto p-3">
      <div v-if="loading && catalog.length === 0" class="flex flex-col items-center justify-center py-12 text-slate-500 dark:text-slate-400">
        <Loader2 class="h-6 w-6 animate-spin mb-2" />
        <p class="text-xs font-medium">{{ t.filters.loadingCatalog }}</p>
      </div>

      <p v-else-if="filtered.length === 0" class="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
        {{ t.filters.emptyCatalog }}
      </p>

      <template v-else>
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          <div
            v-for="mon in filtered.slice(0, visibleCount)"
            :key="mon.id"
            @click="emit('inspectPokemon', mon)"
            :class="[
              'flex items-center gap-3 rounded-xl border p-2 text-left transition cursor-pointer',
              teamIds.has(mon.id)
                ? 'border-emerald-500/40 bg-emerald-500/10'
                : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 hover:border-indigo-400 dark:hover:border-indigo-500/60 hover:bg-white dark:hover:bg-slate-900',
            ]"
          >
            <img
              :src="mon.sprite"
              :alt="mon.displayName"
              loading="lazy"
              class="h-12 w-12 shrink-0 object-contain drop-shadow-sm"
            />
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-1">
                <span class="truncate text-sm font-bold text-slate-900 dark:text-white">
                  {{ mon.displayName }}
                </span>
                <span class="text-[10px] font-semibold text-slate-400 shrink-0">
                  #{{ String(mon.id).padStart(3, '0') }}
                </span>
              </div>
              <div class="mt-1 flex flex-wrap items-center gap-1">
                <TypeBadge v-for="type in mon.types" :key="type" :type="type" size="xs" />
                <span
                  v-if="excludedIds.has(mon.id)"
                  class="rounded-md bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 dark:text-amber-300"
                >
                  {{ t.routes.exclusiveTag }}
                </span>
              </div>
            </div>
            <button
              type="button"
              :disabled="teamIds.has(mon.id) || teamFull"
              @click.stop="emit('addPokemon', mon)"
              :class="[
                'shrink-0 rounded-lg px-2.5 py-1.5 text-[10px] font-bold transition cursor-pointer disabled:cursor-default',
                teamIds.has(mon.id)
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                  : teamFull
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                    : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white',
              ]"
            >
              {{ teamIds.has(mon.id) ? t.filters.inTeam : teamFull ? t.filters.teamFull : '+' }}
            </button>
          </div>
        </div>

        <button
          v-if="filtered.length > visibleCount"
          type="button"
          @click="visibleCount += 48"
          class="mt-3 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          {{ t.filters.loadMore }} ({{ filtered.length - visibleCount }})
        </button>
      </template>
    </div>
  </aside>
</template>
