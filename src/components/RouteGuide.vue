<script setup lang="ts">
import { ChevronDown, ChevronUp, Compass, Loader2, MapPin } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useI18n } from '../i18n';
import type { TeamSlot } from '../types';
import { formatSlugTitle } from '../utils/format';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  team: TeamSlot[];
  loadingIds: Set<number>;
}>();

const emit = defineEmits<{
  inspectPokemon: [pokemon: TeamSlot['pokemon']];
}>();

const { t } = useI18n();
const expandedIds = ref<Set<number>>(new Set());

const sortedTeam = computed(() =>
  [...props.team].sort((a, b) => {
    if (a.earliestStageOrder !== b.earliestStageOrder) {
      return a.earliestStageOrder - b.earliestStageOrder;
    }
    return a.pokemon.id - b.pokemon.id;
  }),
);

function toggleExpand(id: number) {
  const next = new Set(expandedIds.value);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  expandedIds.value = next;
}
</script>

<template>
  <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 sm:p-5 shadow-sm">
    <div class="mb-4">
      <div class="flex items-center gap-2">
        <Compass class="h-5 w-5 text-indigo-500" />
        <h2 class="text-base font-bold text-slate-900 dark:text-white">{{ t.routes.title }}</h2>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-400">{{ t.routes.subtitle }}</p>
    </div>

    <div
      v-if="sortedTeam.length === 0"
      class="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 py-10 text-center text-xs text-slate-500 dark:text-slate-400"
    >
      {{ t.routes.emptyState }}
    </div>

    <div v-else class="space-y-5">
      <!-- Visual Journey Timeline -->
      <div class="rounded-xl bg-slate-50 dark:bg-slate-950/50 p-3 sm:p-4">
        <p class="mb-3 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
          {{ t.routes.timelineTitle }}
        </p>
        <div class="relative flex flex-wrap items-center gap-3 sm:flex-nowrap sm:justify-between sm:gap-2 overflow-x-auto pb-1">
          <div class="pointer-events-none hidden sm:block absolute left-6 right-6 top-6 h-0.5 bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500 opacity-40" />
          <div
            v-for="(slot, idx) in sortedTeam"
            :key="slot.pokemon.id"
            @click="emit('inspectPokemon', slot.pokemon)"
            class="group relative z-10 flex min-w-[92px] flex-1 flex-col items-center text-center cursor-pointer"
          >
            <div class="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-indigo-500/60 bg-white dark:bg-slate-900 shadow-sm transition group-hover:scale-105 group-hover:border-indigo-400">
              <img :src="slot.pokemon.sprite" :alt="slot.pokemon.displayName" class="h-9 w-9 object-contain" />
              <span class="absolute -left-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white">
                {{ idx + 1 }}
              </span>
            </div>
            <p class="mt-1.5 max-w-[100px] truncate text-xs font-bold text-slate-900 dark:text-white">
              {{ slot.pokemon.displayName }}
            </p>
            <span
              v-if="slot.obtainedFromName"
              class="mt-0.5 text-[9px] font-semibold text-amber-600 dark:text-amber-400"
            >
              {{ t.routes.obtainViaLabel.replace('{name}', slot.obtainedFromName) }}
            </span>
            <span class="mt-0.5 rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">
              {{ t.stages[slot.earliestStage] }}
            </span>
          </div>
        </div>
      </div>

      <!-- Route Cards -->
      <div class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div
          v-for="slot in sortedTeam"
          :key="slot.pokemon.id"
          class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 p-3.5"
        >
          <div
            class="flex items-start gap-3 cursor-pointer"
            @click="emit('inspectPokemon', slot.pokemon)"
          >
            <img :src="slot.pokemon.sprite" :alt="slot.pokemon.displayName" class="h-14 w-14 shrink-0 object-contain drop-shadow-sm transition-transform hover:scale-105" />
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center justify-between gap-1">
                <h3 class="text-sm font-bold text-slate-900 dark:text-white">
                  {{ slot.pokemon.displayName }}
                </h3>
                <span class="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                  {{ t.stages[slot.earliestStage] }}
                </span>
              </div>
              <div class="mt-1 flex flex-wrap items-center gap-1">
                <TypeBadge v-for="type in slot.pokemon.types" :key="type" :type="type" size="xs" />
                <span
                  v-if="slot.obtainedFromName"
                  class="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300"
                >
                  {{ t.routes.obtainViaLabel.replace('{name}', slot.obtainedFromName) }}
                </span>
              </div>
            </div>
          </div>

          <div class="mt-3">
            <div v-if="loadingIds.has(slot.pokemon.id)" class="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Loader2 class="h-3.5 w-3.5 animate-spin" />
              {{ t.routes.loadingEncounter }}
            </div>

            <div
              v-else-if="!slot.encounters[0]"
              class="rounded-lg bg-slate-100/80 dark:bg-slate-900 p-2.5 text-[11px] text-slate-500 dark:text-slate-400"
            >
              <p class="font-semibold text-slate-700 dark:text-slate-300">{{ t.routes.noEncounterData }}</p>
              <p class="mt-0.5">{{ t.routes.noEncounterHint }}</p>
            </div>

            <div v-else class="space-y-2">
              <div class="rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 text-xs">
                <div class="flex items-start justify-between gap-2">
                  <span class="inline-flex items-center gap-1 font-bold text-slate-900 dark:text-white">
                    <MapPin class="h-3.5 w-3.5 text-rose-500 shrink-0" />
                    {{ slot.encounters[0].locationName }}
                  </span>
                  <span
                    v-if="slot.encounters[0].isPostGame"
                    class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 dark:text-amber-300"
                  >
                    {{ t.routes.postGameTag }}
                  </span>
                  <span
                    v-if="slot.encounters[0].isGiftOrSpecial"
                    class="rounded bg-purple-500/20 px-1.5 py-0.5 text-[9px] font-bold text-purple-700 dark:text-purple-300"
                  >
                    {{ t.routes.giftTag }}
                  </span>
                </div>
                <div class="mt-1.5 grid grid-cols-3 gap-1.5 text-[10px] text-slate-600 dark:text-slate-400">
                  <div>
                    <span class="block font-semibold text-slate-400">{{ t.routes.methodLabel }}</span>
                    <span>{{ t.methods[slot.encounters[0].method] ?? formatSlugTitle(slot.encounters[0].method) }}</span>
                  </div>
                  <div>
                    <span class="block font-semibold text-slate-400">{{ t.routes.chanceLabel }}</span>
                    <span class="font-bold text-emerald-600 dark:text-emerald-400">
                      {{ slot.encounters[0].chance }}%
                    </span>
                  </div>
                  <div>
                    <span class="block font-semibold text-slate-400">{{ t.routes.levelRangeLabel }}</span>
                    <span>
                      Lv. {{ slot.encounters[0].minLevel }}
                      <template v-if="slot.encounters[0].maxLevel > slot.encounters[0].minLevel">
                        –{{ slot.encounters[0].maxLevel }}
                      </template>
                    </span>
                  </div>
                </div>
                <p
                  v-if="slot.encounters[0].note"
                  class="mt-1.5 text-[10px] font-medium text-slate-600 dark:text-slate-300"
                >
                  {{ slot.encounters[0].note }}
                </p>
                <div
                  v-if="slot.encounters[0].conditions.length > 0"
                  class="mt-1.5 flex flex-wrap items-center gap-1"
                >
                  <span
                    v-for="cond in slot.encounters[0].conditions"
                    :key="cond"
                    class="inline-flex items-center rounded bg-sky-500/15 px-1.5 py-0.5 text-[9px] font-semibold text-sky-700 dark:text-sky-300"
                  >
                    {{ t.conditions[cond] ?? formatSlugTitle(cond) }}
                  </span>
                </div>
              </div>

              <div v-if="slot.encounters.slice(1, 8).length > 0">
                <button
                  type="button"
                  @click="toggleExpand(slot.pokemon.id)"
                  class="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  <ChevronUp v-if="expandedIds.has(slot.pokemon.id)" class="h-3.5 w-3.5" />
                  <ChevronDown v-else class="h-3.5 w-3.5" />
                  {{
                    expandedIds.has(slot.pokemon.id)
                      ? t.routes.hideLocations
                      : t.routes.moreLocations.replace('{count}', String(slot.encounters.slice(1, 8).length))
                  }}
                </button>

                <div v-if="expandedIds.has(slot.pokemon.id)" class="mt-2 space-y-1.5">
                  <div
                    v-for="enc in slot.encounters.slice(1, 8)"
                    :key="`${enc.locationAreaSlug}-${enc.method}`"
                    class="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-100/80 dark:bg-slate-900/70 px-2.5 py-1.5 text-[11px]"
                  >
                    <span class="font-medium text-slate-800 dark:text-slate-200">{{ enc.locationName }}</span>
                    <span class="text-slate-500 dark:text-slate-400">
                      {{ t.methods[enc.method] ?? formatSlugTitle(enc.method) }} •
                      <strong class="text-emerald-600 dark:text-emerald-400">{{ enc.chance }}%</strong>
                      • Lv. {{ enc.minLevel }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
