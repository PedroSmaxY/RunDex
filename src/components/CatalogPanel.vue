<script setup lang="ts">
import { Check, ChevronDown, Compass, Filter, Loader2, RotateCcw, Search, Sparkles, X } from 'lucide-vue-next';
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useI18n } from '../i18n';
import type {
  CampaignStageId,
  PlannerMode,
  PokemonSummary,
  PokemonTypeName,
} from '../types';
import { CAMPAIGN_STAGES, getActiveTypesForGeneration, TYPE_COLORS } from '../utils/typeChart';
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
const selectedTypes = ref<PokemonTypeName[]>([]);
const visibleCount = ref(48);
const typeMenuOpen = ref(false);
const typeMenuRef = ref<HTMLElement | null>(null);
const stageMenuOpen = ref(false);
const stageMenuRef = ref<HTMLElement | null>(null);

watch(activeTypes, (types) => {
  const valid = new Set(types);
  selectedTypes.value = selectedTypes.value.filter((tName) => valid.has(tName));
});

function toggleType(type: PokemonTypeName) {
  if (selectedTypes.value.includes(type)) {
    selectedTypes.value = selectedTypes.value.filter((tName) => tName !== type);
  } else if (selectedTypes.value.length < 2) {
    selectedTypes.value = [...selectedTypes.value, type];
  } else {
    selectedTypes.value = [selectedTypes.value[0], type];
  }
  visibleCount.value = 48;
}

function removeType(type: PokemonTypeName) {
  selectedTypes.value = selectedTypes.value.filter((tName) => tName !== type);
  visibleCount.value = 48;
}

function toggleTypeMenu() {
  stageMenuOpen.value = false;
  typeMenuOpen.value = !typeMenuOpen.value;
}

function toggleStageMenu() {
  typeMenuOpen.value = false;
  stageMenuOpen.value = !stageMenuOpen.value;
}

function selectStageFilter(stage: CampaignStageId | 'all') {
  stageMenuOpen.value = false;
  emit('changeStageFilter', stage);
}

function handleOutsideClick(event: MouseEvent) {
  const target = event.target as Node;
  if (typeMenuRef.value && !typeMenuRef.value.contains(target)) {
    typeMenuOpen.value = false;
  }
  if (stageMenuRef.value && !stageMenuRef.value.contains(target)) {
    stageMenuOpen.value = false;
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    typeMenuOpen.value = false;
    stageMenuOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleOutsideClick);
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleOutsideClick);
  document.removeEventListener('keydown', handleKeydown);
});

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

    for (const reqType of selectedTypes.value) {
      if (!mon.types.includes(reqType)) return false;
    }

    if (props.stageFilter !== 'all' && stageInfo && stageInfo.stageId !== props.stageFilter) {
      return false;
    }

    return true;
  });
});

const hasActiveFilters = computed(
  () =>
    query.value !== '' ||
    selectedTypes.value.length > 0 ||
    props.stageFilter !== 'all',
);

function clearFilters() {
  query.value = '';
  selectedTypes.value = [];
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

      <!-- Compact Journey Mode Strip -->
      <div
        v-if="mode === 'journey'"
        class="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="flex items-center gap-1.5 min-w-0">
            <Compass class="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-indigo-400" />
            <span class="truncate">
              {{ t.filters.journeyCompactTag.replace('{stage}', t.stages[currentStage]) }}
            </span>
          </span>
          <span class="rounded-md bg-indigo-600/90 px-1.5 py-0.5 text-[10px] font-bold text-white shrink-0 tabular-nums">
            {{ t.team.levelLabel }} {{ activeLevelCap }}
          </span>
        </div>
        <p
          v-if="hydrationProgress && hydrationProgress.done < hydrationProgress.total"
          class="mt-1 text-[10px] opacity-80"
        >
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
          class="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950 py-2 pl-9 pr-8 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
        />
        <button
          v-if="query"
          type="button"
          @click="query = ''"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-0.5 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
        >
          <X class="h-3.5 w-3.5" />
        </button>
      </div>

      <!-- Unified Visual Type Filter (up to 2 types) -->
      <div ref="typeMenuRef" class="relative">
        <button
          type="button"
          :aria-expanded="typeMenuOpen"
          @click="toggleTypeMenu"
          :class="[
            'flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer',
            selectedTypes.length > 0 || typeMenuOpen
              ? 'border-indigo-500/60 bg-indigo-500/5 dark:bg-indigo-500/10 text-slate-900 dark:text-white'
              : 'border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600',
          ]"
        >
          <span class="flex items-center gap-1.5 min-w-0 flex-wrap">
            <Filter class="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <template v-if="selectedTypes.length === 0">
              <span>{{ t.filters.typesFilterLabel }}:</span>
              <span class="font-normal text-slate-500 dark:text-slate-400">{{ t.filters.typesFilterAny }}</span>
            </template>
            <template v-else>
              <span
                v-for="selType in selectedTypes"
                :key="selType"
                class="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-sm"
                :style="{ backgroundColor: TYPE_COLORS[selType].bg, color: TYPE_COLORS[selType].text }"
              >
                {{ t.types[selType] }}
                <span
                  role="button"
                  tabindex="0"
                  @click.stop="removeType(selType)"
                  @keydown.enter.stop="removeType(selType)"
                  class="rounded-full p-0.5 hover:bg-black/20 transition"
                >
                  <X class="h-2.5 w-2.5" />
                </span>
              </span>
            </template>
          </span>
          <ChevronDown
            class="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150"
            :class="{ 'rotate-180': typeMenuOpen }"
          />
        </button>

        <div
          v-if="typeMenuOpen"
          class="absolute left-0 right-0 mt-2 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0f1626] p-3 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 z-40"
        >
          <div class="mb-2 flex items-center justify-between gap-2">
            <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {{ t.filters.typesFilterHint }} ({{ selectedTypes.length }}/2)
            </span>
            <button
              v-if="selectedTypes.length > 0"
              type="button"
              @click="selectedTypes = []"
              class="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              {{ t.filters.allTypes }}
            </button>
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            <button
              v-for="type in activeTypes"
              :key="type"
              type="button"
              @click="toggleType(type)"
              :class="[
                'flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[10px] font-bold uppercase tracking-wide transition cursor-pointer',
                selectedTypes.includes(type)
                  ? 'ring-2 ring-white dark:ring-indigo-300 scale-[1.03] shadow-md'
                  : selectedTypes.length === 2
                    ? 'opacity-45 hover:opacity-90'
                    : 'opacity-85 hover:opacity-100',
              ]"
              :style="{ backgroundColor: TYPE_COLORS[type].bg, color: TYPE_COLORS[type].text }"
            >
              <Check v-if="selectedTypes.includes(type)" class="h-3 w-3 shrink-0" />
              <span class="truncate">{{ t.types[type] }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Campaign Stage filter (Free Mode — Custom Dropdown) -->
      <div v-if="mode === 'free'" ref="stageMenuRef" class="relative">
        <button
          type="button"
          :aria-expanded="stageMenuOpen"
          aria-haspopup="listbox"
          @click="toggleStageMenu"
          :class="[
            'flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer',
            stageFilter !== 'all' || stageMenuOpen
              ? 'border-indigo-500/60 bg-indigo-500/5 dark:bg-indigo-500/10 text-slate-900 dark:text-white'
              : 'border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600',
          ]"
        >
          <span class="truncate">
            <span class="text-slate-500 dark:text-slate-400 font-medium">{{ t.filters.stageLabel }}: </span>
            <span>{{ stageFilter === 'all' ? t.filters.allStages : t.stages[stageFilter] }}</span>
          </span>
          <ChevronDown
            class="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150"
            :class="{ 'rotate-180': stageMenuOpen }"
          />
        </button>

        <div
          v-if="stageMenuOpen"
          role="listbox"
          class="absolute left-0 right-0 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0f1626] p-1.5 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 z-40"
        >
          <button
            type="button"
            role="option"
            :aria-selected="stageFilter === 'all'"
            @click="selectStageFilter('all')"
            :class="[
              'flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold transition cursor-pointer',
              stageFilter === 'all'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80',
            ]"
          >
            <span>{{ t.filters.allStages }}</span>
            <Check v-if="stageFilter === 'all'" class="h-3.5 w-3.5" />
          </button>
          <button
            v-for="stage in CAMPAIGN_STAGES"
            :key="stage"
            type="button"
            role="option"
            :aria-selected="stageFilter === stage"
            @click="selectStageFilter(stage)"
            :class="[
              'flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold transition cursor-pointer',
              stageFilter === stage
                ? 'bg-indigo-600 text-white'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80',
            ]"
          >
            <span class="truncate">{{ t.stages[stage] }}</span>
            <Check v-if="stageFilter === stage" class="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>

      <!-- Post-game / exclusives styled switch -->
      <button
        type="button"
        role="switch"
        :aria-checked="showPostGame"
        @click="emit('togglePostGame')"
        class="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 transition hover:border-slate-300 dark:hover:border-slate-700 cursor-pointer select-none"
      >
        <span class="truncate">{{ t.filters.showPostGame }}</span>
        <span
          :class="[
            'relative inline-flex h-4 w-7 shrink-0 items-center rounded-full transition-colors',
            showPostGame ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700',
          ]"
        >
          <span
            :class="[
              'inline-block h-3 w-3 rounded-full bg-white shadow-sm transition-transform',
              showPostGame ? 'translate-x-3.5' : 'translate-x-0.5',
            ]"
          />
        </span>
      </button>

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
