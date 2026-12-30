<script setup lang="ts">
import { ArrowUpCircle, Layers, Loader2, Plus, Sparkles, Swords, X } from 'lucide-vue-next';
import { computed } from 'vue';
import { useI18n } from '../i18n';
import type { PokemonSummary, TeamSlot } from '../types';
import { TYPE_COLORS } from '../utils/typeChart';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  team: TeamSlot[];
  loadingAutoMovesId: number | null;
  evolveTargetByPokemonId: Record<number, PokemonSummary>;
  hasPresets: boolean;
}>();

const emit = defineEmits<{
  remove: [pokemonId: number];
  openMoves: [slot: TeamSlot];
  autoMoves: [slot: TeamSlot];
  inspectPokemon: [pokemon: TeamSlot['pokemon']];
  evolveSlot: [fromId: number, target: PokemonSummary];
  openPresets: [];
}>();

const { t } = useI18n();
const slots = computed(() => Array.from({ length: 6 }, (_, i) => props.team[i] ?? null));
</script>

<template>
  <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 sm:p-5 shadow-sm">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 class="text-base font-bold text-slate-900 dark:text-white">{{ t.team.title }}</h2>
        <p class="text-xs text-slate-500 dark:text-slate-400">{{ t.team.subtitle }}</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          v-if="hasPresets"
          type="button"
          @click="emit('openPresets')"
          class="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500/15 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/30 transition hover:bg-indigo-600 hover:text-white cursor-pointer"
        >
          <Layers class="h-3.5 w-3.5" />
          {{ t.presets.openBtn }}
        </button>
        <span class="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-bold text-slate-700 dark:text-slate-300">
          {{ team.length }}/6
        </span>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <template v-for="(slot, index) in slots" :key="slot ? slot.pokemon.id : `empty-${index}`">
        <div
          v-if="!slot"
          class="flex min-h-[168px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/30 p-4 text-center"
        >
          <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/70 dark:bg-slate-800 text-slate-400">
            <Plus class="h-5 w-5" />
          </div>
          <p class="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {{ t.team.emptySlot }} #{{ index + 1 }}
          </p>
          <p class="mt-0.5 text-[11px] text-slate-400 dark:text-slate-500">
            {{ t.team.emptySlotHint }}
          </p>
        </div>

        <div
          v-else
          class="group relative flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-700/70 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950/70 p-3.5 shadow-sm transition hover:border-slate-300 dark:hover:border-slate-600"
        >
          <button
            type="button"
            @click="emit('remove', slot.pokemon.id)"
            class="absolute right-2 top-2 rounded-lg p-1 text-slate-400 opacity-70 transition hover:bg-rose-500/15 hover:text-rose-500 hover:opacity-100 cursor-pointer"
            :title="t.team.remove"
            :aria-label="t.team.remove"
          >
            <X class="h-4 w-4" />
          </button>

          <div class="flex items-start gap-3 pr-6 cursor-pointer" @click="emit('inspectPokemon', slot.pokemon)">
            <img
              :src="slot.pokemon.sprite"
              :alt="slot.pokemon.displayName"
              class="h-16 w-16 shrink-0 object-contain drop-shadow-md transition-transform group-hover:scale-105"
            />
            <div class="min-w-0 flex-1">
              <span class="text-[10px] font-bold text-slate-400">
                #{{ String(slot.pokemon.id).padStart(3, '0') }}
              </span>
              <h3 class="truncate text-sm font-bold text-slate-900 dark:text-white">
                {{ slot.pokemon.displayName }}
              </h3>
              <div class="mt-1 flex flex-wrap gap-1">
                <TypeBadge v-for="type in slot.pokemon.types" :key="type" :type="type" size="xs" />
              </div>
              <div class="mt-1.5 flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                <span class="font-semibold">{{ t.team.bstLabel }}: {{ slot.pokemon.baseStatTotal }}</span>
                <span class="truncate rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-medium">
                  {{ t.stages[slot.earliestStage] }}
                </span>
              </div>
            </div>
          </div>

          <div
            @click="emit('openMoves', slot)"
            class="mt-3 min-h-[62px] rounded-lg bg-slate-100/80 dark:bg-slate-950/60 p-2 flex flex-col justify-center cursor-pointer transition hover:ring-1 hover:ring-indigo-500/40"
          >
            <p v-if="slot.selectedMoves.length === 0" class="text-[11px] text-slate-500 dark:text-slate-400 italic text-center">
              {{ t.team.noMovesSelected }}
            </p>
            <div v-else class="grid grid-cols-2 gap-1.5">
              <div
                v-for="move in slot.selectedMoves"
                :key="move.slug"
                :title="`${move.name} (${t.types[move.type]}${move.power ? ` · ${move.power}` : ''})`"
                class="flex min-w-0 items-center gap-1.5 rounded-md bg-white dark:bg-slate-800/90 px-2 py-1 text-[11px] font-semibold text-slate-800 dark:text-slate-100 ring-1 ring-slate-200/80 dark:ring-slate-700/80"
                :style="{ borderLeft: `3px solid ${TYPE_COLORS[move.type].bg}` }"
              >
                <span class="truncate">{{ move.name }}</span>
              </div>
            </div>
          </div>

          <div class="mt-2.5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              @click="emit('openMoves', slot)"
              class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200 transition hover:bg-slate-300/70 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Swords class="h-3.5 w-3.5" />
              {{ t.team.movesBtn }} ({{ slot.selectedMoves.length }}/4)
            </button>
            <button
              type="button"
              :disabled="loadingAutoMovesId === slot.pokemon.id"
              @click="emit('autoMoves', slot)"
              class="inline-flex items-center justify-center gap-1 rounded-lg bg-indigo-500/15 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/30 transition hover:bg-indigo-500/25 disabled:opacity-50 cursor-pointer"
              :title="t.team.autoMovesBtn"
            >
              <Loader2 v-if="loadingAutoMovesId === slot.pokemon.id" class="h-3.5 w-3.5 animate-spin" />
              <Sparkles v-else class="h-3.5 w-3.5" />
              {{ loadingAutoMovesId === slot.pokemon.id ? t.team.autoMovesLoading : t.team.autoMovesBtn }}
            </button>
            <button
              v-if="evolveTargetByPokemonId[slot.pokemon.id]"
              type="button"
              @click="emit('evolveSlot', slot.pokemon.id, evolveTargetByPokemonId[slot.pokemon.id])"
              class="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/35 transition hover:bg-emerald-500/25 cursor-pointer"
            >
              <ArrowUpCircle class="h-3.5 w-3.5" />
              {{ t.team.evolveToBtn.replace('{name}', evolveTargetByPokemonId[slot.pokemon.id].displayName) }}
            </button>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>
