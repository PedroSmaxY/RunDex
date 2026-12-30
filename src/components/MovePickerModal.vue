<script setup lang="ts">
import { Check, Loader2, Search, X } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { useI18n } from '../i18n';
import { fetchMoveDetailsBatch, fetchPokemonDetailForVersion } from '../services/pokeapi';
import type { GameVersion, PokemonMoveOption, TeamSlot } from '../types';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  slot: TeamSlot;
  version: GameVersion;
  levelCap?: number;
}>();

const emit = defineEmits<{
  save: [pokemonId: number, moves: PokemonMoveOption[]];
  close: [];
}>();

const { t } = useI18n();
const loading = ref(true);
const availableMoves = ref<PokemonMoveOption[]>([]);
const selected = ref<PokemonMoveOption[]>([...props.slot.selectedMoves]);
const query = ref('');
const includeTms = ref(props.levelCap === undefined);

onMounted(async () => {
  loading.value = true;
  try {
    const detail = await fetchPokemonDetailForVersion(props.slot.pokemon.id, props.version);
    const filtered = detail.moves
      .filter((m) => {
        if (m.learnMethod === 'level-up') {
          return props.levelCap === undefined || m.levelLearnedAt <= props.levelCap;
        }
        return m.learnMethod === 'machine' || m.learnMethod === 'tutor';
      })
      .slice(0, 150);
    const fetched = await fetchMoveDetailsBatch(filtered, 15, props.version.generation);
    // Ensure pre-evolution or preset moves already selected are always visible in the grid
    const fetchedSlugs = new Set(fetched.map((m) => m.slug));
    const missingSelected = props.slot.selectedMoves.filter((m) => !fetchedSlugs.has(m.slug));
    availableMoves.value = [...missingSelected, ...fetched];
  } finally {
    loading.value = false;
  }
});

const filteredMoves = computed(() => {
  const q = query.value.trim().toLowerCase();
  const list = availableMoves.value.filter((m) => {
    if (isSelected(m.slug)) return true;
    if (!includeTms.value && (m.learnMethod === 'machine' || m.learnMethod === 'tutor')) {
      return false;
    }
    if (!q) return true;
    return m.name.toLowerCase().includes(q) || m.type.includes(q);
  });
  return [...list].sort((a, b) => Number(isSelected(b.slug)) - Number(isSelected(a.slug)));
});

function isSelected(slug: string): boolean {
  return selected.value.some((m) => m.slug === slug);
}

function toggleMove(move: PokemonMoveOption) {
  if (isSelected(move.slug)) {
    selected.value = selected.value.filter((m) => m.slug !== move.slug);
  } else if (selected.value.length < 4) {
    selected.value = [...selected.value, move];
  }
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
    <div class="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl">
      <!-- Header -->
      <div class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
        <div class="flex items-center gap-3">
          <img :src="slot.pokemon.sprite" :alt="slot.pokemon.displayName" class="h-12 w-12 object-contain" />
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="text-base font-bold text-slate-900 dark:text-white">
                {{ t.team.moveModalTitle }} — {{ slot.pokemon.displayName }}
              </h3>
              <span
                v-if="levelCap !== undefined"
                class="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300"
              >
                {{ t.app.levelCapLabel }} {{ levelCap }}
              </span>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              {{ t.team.moveModalSubtitle }} ({{ version.name }})
            </p>
          </div>
        </div>
        <button
          type="button"
          @click="emit('close')"
          class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 cursor-pointer"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <!-- Search + Selected count -->
      <div class="flex flex-wrap items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-3">
        <div class="relative flex-1 min-w-[180px]">
          <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            v-model="query"
            type="text"
            :placeholder="t.team.moveSearchPlaceholder"
            class="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 py-2 pl-9 pr-3 text-sm text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <label class="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer select-none">
          <input
            v-model="includeTms"
            type="checkbox"
            class="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>{{ t.team.includeTmsLabel }}</span>
        </label>
        <span class="rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
          {{ t.team.selectedMovesCount.replace('{count}', String(selected.length)) }}
        </span>
      </div>

      <!-- Selected Moves Pinned Bar -->
      <div
        v-if="selected.length > 0"
        class="flex flex-wrap items-center gap-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 px-5 py-2.5"
      >
        <button
          v-for="move in selected"
          :key="move.slug"
          type="button"
          @click="toggleMove(move)"
          class="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-2 py-1 text-xs font-semibold text-indigo-800 dark:text-indigo-200 transition hover:bg-rose-500/15 hover:border-rose-500/40 hover:text-rose-700 dark:hover:text-rose-300 cursor-pointer"
        >
          <TypeBadge :type="move.type" size="xs" />
          <span>{{ move.name }}</span>
          <X class="h-3 w-3 opacity-70" />
        </button>
      </div>

      <!-- Move list -->
      <div class="flex-1 overflow-y-auto px-5 py-3">
        <div v-if="loading" class="flex flex-col items-center justify-center py-12 text-slate-500 dark:text-slate-400">
          <Loader2 class="h-6 w-6 animate-spin mb-2" />
          <p class="text-sm">{{ t.team.loadingMoves }}</p>
        </div>

        <p v-else-if="filteredMoves.length === 0" class="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          {{ t.team.noMovesFound }}
        </p>

        <div v-else class="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            v-for="move in filteredMoves"
            :key="move.slug"
            type="button"
            :disabled="!isSelected(move.slug) && selected.length >= 4"
            @click="toggleMove(move)"
            :class="[
              'flex items-center justify-between rounded-xl border p-2.5 text-left transition cursor-pointer',
              isSelected(move.slug)
                ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/30'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700 disabled:opacity-40',
            ]"
          >
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {{ move.name }}
                </span>
                <Check v-if="isSelected(move.slug)" class="h-4 w-4 text-indigo-500 shrink-0" />
              </div>
              <div class="mt-1 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                <TypeBadge :type="move.type" size="xs" />
                <span>
                  {{ move.learnMethod === 'level-up' ? `${t.team.levelLabel} ${move.levelLearnedAt}` : t.team.tmLabel }}
                </span>
                <span>• {{ move.power ? `${move.power} PWR` : move.damageClass }}</span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Footer -->
      <div class="flex items-center justify-end gap-2 border-t border-slate-200 dark:border-slate-800 px-5 py-3.5">
        <button
          type="button"
          @click="emit('close')"
          class="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          {{ t.team.cancel }}
        </button>
        <button
          type="button"
          @click="emit('save', slot.pokemon.id, selected)"
          class="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-indigo-500 cursor-pointer"
        >
          {{ t.team.saveMoves }}
        </button>
      </div>
    </div>
  </div>
</template>
