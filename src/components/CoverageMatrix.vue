<script setup lang="ts">
import { AlertTriangle, CheckCircle2, Shield, Swords } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useI18n } from '../i18n';
import type { TeamSlot } from '../types';
import {
  calculateDefensiveCoverage,
  calculateOffensiveCoverage,
  getActiveTypesForGeneration,
} from '../utils/typeChart';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  team: TeamSlot[];
  generation: number;
}>();

const { t } = useI18n();
const tab = ref<'defensive' | 'offensive'>('defensive');

const activeTypes = computed(() => getActiveTypesForGeneration(props.generation));
const defensiveRows = computed(() => calculateDefensiveCoverage(props.team, activeTypes.value));
const offensiveRows = computed(() => calculateOffensiveCoverage(props.team, activeTypes.value));

const alertCount = computed(() => defensiveRows.value.filter((r) => r.isAlert).length);
const coveredCount = computed(
  () => offensiveRows.value.filter((r) => r.coveredByStab || r.coveredByMoves).length,
);
</script>

<template>
  <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 sm:p-5 shadow-sm">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-base font-bold text-slate-900 dark:text-white">{{ t.coverage.title }}</h2>
      <div class="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
        <button
          type="button"
          @click="tab = 'defensive'"
          :class="[
            'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer',
            tab === 'defensive'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
          ]"
        >
          <Shield class="h-3.5 w-3.5" />
          {{ t.coverage.defensiveTab }}
          <span
            v-if="alertCount > 0"
            class="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] leading-none text-white"
          >
            {{ alertCount }}
          </span>
        </button>
        <button
          type="button"
          @click="tab = 'offensive'"
          :class="[
            'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer',
            tab === 'offensive'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
          ]"
        >
          <Swords class="h-3.5 w-3.5" />
          {{ t.coverage.offensiveTab }}
          <span
            v-if="team.length > 0"
            class="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] leading-none text-emerald-700 dark:text-emerald-300"
          >
            {{ coveredCount }}/{{ activeTypes.length }}
          </span>
        </button>
      </div>
    </div>

    <div
      v-if="team.length === 0"
      class="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 py-10 text-center text-xs text-slate-500 dark:text-slate-400"
    >
      {{ t.coverage.emptyState }}
    </div>

    <div v-else-if="tab === 'defensive'" class="space-y-3">
      <!-- Alert Banner -->
      <div
        v-if="alertCount > 0"
        class="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-rose-700 dark:text-rose-300"
      >
        <AlertTriangle class="mt-0.5 h-4 w-4 shrink-0" />
        <div class="text-xs">
          <p class="font-bold">{{ t.coverage.alertBanner.replace('{count}', String(alertCount)) }}</p>
          <p class="text-rose-600/90 dark:text-rose-300/80">{{ t.coverage.alertHint }}</p>
        </div>
      </div>
      <div
        v-else
        class="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
      >
        <CheckCircle2 class="h-4 w-4 shrink-0" />
        {{ t.coverage.noAlerts }}
      </div>

      <!-- Defensive 18-Type Table -->
      <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table class="w-full min-w-[460px] text-left text-xs">
          <thead class="bg-slate-50 dark:bg-slate-950/70 text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <tr>
              <th class="px-3 py-2">{{ t.coverage.colType }}</th>
              <th class="px-2 py-2 text-center">{{ t.coverage.colWeak }}</th>
              <th class="px-2 py-2 text-center">{{ t.coverage.colNeutral }}</th>
              <th class="px-2 py-2 text-center">{{ t.coverage.colResist }}</th>
              <th class="px-2 py-2 text-center">{{ t.coverage.colImmune }}</th>
              <th class="px-3 py-2 text-right">{{ t.coverage.colStatus }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800/70">
            <tr
              v-for="row in defensiveRows"
              :key="row.type"
              :class="
                row.isAlert
                  ? 'bg-rose-500/10 dark:bg-rose-950/35'
                  : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
              "
            >
              <td class="px-3 py-2">
                <TypeBadge :type="row.type" size="xs" />
              </td>
              <td class="px-2 py-2 text-center font-bold">
                <span
                  v-if="row.totalWeak > 0"
                  :class="row.isAlert ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400'"
                >
                  {{ row.totalWeak }}
                  <span v-if="row.weak4x > 0" class="ml-1 text-[10px] opacity-80">({{ row.weak4x }}×4)</span>
                </span>
                <span v-else class="text-slate-300 dark:text-slate-700">0</span>
              </td>
              <td class="px-2 py-2 text-center text-slate-500 dark:text-slate-400">
                {{ row.neutral }}
              </td>
              <td class="px-2 py-2 text-center font-semibold">
                <span v-if="row.resistHalf + row.resistQuarter > 0" class="text-emerald-600 dark:text-emerald-400">
                  {{ row.resistHalf + row.resistQuarter }}
                </span>
                <span v-else class="text-slate-300 dark:text-slate-700">0</span>
              </td>
              <td class="px-2 py-2 text-center font-semibold">
                <span v-if="row.immune > 0" class="text-sky-600 dark:text-sky-400">{{ row.immune }}</span>
                <span v-else class="text-slate-300 dark:text-slate-700">0</span>
              </td>
              <td class="px-3 py-2 text-right">
                <span
                  v-if="row.isAlert"
                  class="inline-flex items-center gap-1 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white"
                >
                  {{ t.coverage.weakBadge }}
                </span>
                <span
                  v-else
                  class="inline-flex rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400"
                >
                  {{ t.coverage.safeBadge }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-else class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-950/60 px-3 py-2 text-xs">
        <span class="text-slate-600 dark:text-slate-300">{{ t.coverage.offensiveSummary }}</span>
        <span class="font-bold text-emerald-600 dark:text-emerald-400">
          {{ coveredCount }}/{{ activeTypes.length }}
        </span>
      </div>

      <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6">
        <div
          v-for="row in offensiveRows"
          :key="row.type"
          :class="[
            'flex flex-col justify-between rounded-xl border p-2.5',
            row.coveredByStab || row.coveredByMoves
              ? 'border-emerald-500/35 bg-emerald-500/5 dark:bg-emerald-950/20'
              : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/30 opacity-75',
          ]"
        >
          <div class="flex items-center justify-between gap-1">
            <TypeBadge :type="row.type" size="xs" />
            <CheckCircle2
              v-if="row.coveredByStab || row.coveredByMoves"
              class="h-3.5 w-3.5 text-emerald-500 shrink-0"
            />
          </div>

          <div class="mt-2 space-y-0.5 text-[10px]">
            <template v-if="row.coveredByStab || row.coveredByMoves">
              <span
                v-if="row.coveredByStab"
                class="mr-1 inline-block rounded bg-emerald-500/20 px-1.5 py-0.5 font-bold text-emerald-700 dark:text-emerald-300"
              >
                {{ t.coverage.coveredStab }}
              </span>
              <span
                v-if="row.coveredByMoves"
                class="inline-block rounded bg-indigo-500/20 px-1.5 py-0.5 font-bold text-indigo-700 dark:text-indigo-300"
              >
                {{ t.coverage.coveredMove }}
              </span>
              <p
                class="truncate pt-0.5 text-slate-500 dark:text-slate-400"
                :title="row.coveredBy.map((c) => `${c.pokemonName} (${c.source})`).join(', ')"
              >
                {{ row.coveredBy[0]?.pokemonName }}
              </p>
            </template>
            <span v-else class="text-slate-400 dark:text-slate-500">
              {{ t.coverage.uncovered }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
