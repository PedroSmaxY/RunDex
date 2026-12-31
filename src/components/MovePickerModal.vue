<script setup lang="ts">
import { Check, Loader2, Search, X } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { useBodyScrollLock } from '../composables/useBodyScrollLock';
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
useBodyScrollLock();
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
  <div
    class="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-4 backdrop-blur-sm"
    @click.self="emit('close')"
  >
    <div class="rd-card flex max-h-[92svh] sm:max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl max-sm:border-b-0 sm:rounded-2xl">
      <div class="h-1.5 w-full" :style="{ backgroundColor: version.accentColor }" />
      <!-- Header -->
      <div class="flex items-center justify-between border-b-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/60 px-4 py-3.5 sm:px-5 sm:py-4">
        <div class="flex items-center gap-3 min-w-0">
          <div class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--rd-border-soft)] bg-[var(--rd-surface)]">
            <img :src="slot.pokemon.sprite" :alt="slot.pokemon.displayName" class="h-11 w-11 object-contain" />
          </div>
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-display text-base font-extrabold text-[var(--rd-ink)]">
                {{ t.team.moveModalTitle }} — {{ slot.pokemon.displayName }}
              </h3>
              <span
                v-if="levelCap !== undefined"
                class="rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2 py-0.5 font-mono-data text-[11px] font-bold text-[var(--rd-ink)]"
              >
                {{ t.app.levelCapLabel }} {{ levelCap }}
              </span>
            </div>
            <p class="text-xs text-[var(--rd-muted)]">
              {{ t.team.moveModalSubtitle }} ({{ version.name }})
            </p>
          </div>
        </div>
        <button
          type="button"
          @click="emit('close')"
          class="inline-flex h-10 w-10 sm:h-auto sm:w-auto shrink-0 items-center justify-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-1.5 text-[var(--rd-muted)] hover:border-[var(--rd-border)] hover:text-[var(--rd-ink)] cursor-pointer"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <!-- Search + Selected count -->
      <div class="flex flex-wrap items-center gap-3 border-b border-[var(--rd-border-soft)] px-5 py-3">
        <div class="relative flex-1 min-w-[180px]">
          <Search class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rd-muted)]" />
          <input
            v-model="query"
            type="text"
            :placeholder="t.team.moveSearchPlaceholder"
            class="w-full rounded-xl border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] py-2 pl-9 pr-3 text-base sm:text-sm text-[var(--rd-ink)] placeholder:text-[var(--rd-muted)] focus:border-[var(--rd-border)] focus:outline-none"
          />
        </div>
        <label class="flex items-center gap-1.5 text-xs font-semibold text-[var(--rd-ink)] cursor-pointer select-none">
          <input
            v-model="includeTms"
            type="checkbox"
            class="h-3.5 w-3.5 rounded border-[var(--rd-border-soft)] accent-[var(--rd-accent)]"
          />
          <span>{{ t.team.includeTmsLabel }}</span>
        </label>
        <span class="rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-3 py-1 font-mono-data text-xs font-bold text-[var(--rd-ink)]">
          {{ t.team.selectedMovesCount.replace('{count}', String(selected.length)) }}
        </span>
      </div>

      <!-- Selected Moves Pinned Bar -->
      <div
        v-if="selected.length > 0"
        class="flex flex-wrap items-center gap-1.5 border-b border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/70 px-5 py-2.5"
      >
        <button
          v-for="move in selected"
          :key="move.slug"
          type="button"
          @click="toggleMove(move)"
          class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--rd-border)] bg-[var(--rd-surface)] px-2 py-1 text-xs font-bold text-[var(--rd-ink)] transition hover:border-rose-500/50 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
        >
          <TypeBadge :type="move.type" size="xs" />
          <span>{{ move.name }}</span>
          <X class="h-3 w-3 opacity-70" />
        </button>
      </div>

      <!-- Move list -->
      <div class="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-3">
        <div v-if="loading" class="flex flex-col items-center justify-center py-12 text-[var(--rd-muted)]">
          <Loader2 class="h-6 w-6 animate-spin mb-2" />
          <p class="text-sm">{{ t.team.loadingMoves }}</p>
        </div>

        <p v-else-if="filteredMoves.length === 0" class="py-10 text-center text-sm text-[var(--rd-muted)]">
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
              'flex items-center justify-between rounded-xl border-2 p-2.5 text-left transition cursor-pointer',
              isSelected(move.slug)
                ? 'border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs'
                : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/60 hover:border-[var(--rd-border)] disabled:opacity-40',
            ]"
          >
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <span class="truncate text-sm font-bold text-[var(--rd-ink)]">
                  {{ move.name }}
                </span>
                <Check v-if="isSelected(move.slug)" class="h-4 w-4 text-emerald-500 shrink-0" />
              </div>
              <div class="mt-1 flex flex-wrap items-center gap-1.5 font-mono-data text-[11px] text-[var(--rd-muted)]">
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
      <div class="flex items-center justify-end gap-2 border-t-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/50 px-4 pt-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-3.5">
        <button
          type="button"
          @click="emit('close')"
          class="min-h-[42px] sm:min-h-0 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-4 py-2 text-xs font-bold text-[var(--rd-ink)] hover:border-[var(--rd-border)] cursor-pointer"
        >
          {{ t.team.cancel }}
        </button>
        <button
          type="button"
          @click="emit('save', slot.pokemon.id, selected)"
          class="rd-btn-tactile min-h-[42px] sm:min-h-0 rounded-lg bg-[var(--rd-ink)] px-4 py-2 text-xs font-bold text-[var(--rd-surface)] hover:opacity-90 cursor-pointer"
        >
          {{ t.team.saveMoves }}
        </button>
      </div>
    </div>
  </div>
</template>
