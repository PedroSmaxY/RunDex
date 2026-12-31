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
const onlyWeakFilter = ref(false);

const activeTypes = computed(() => getActiveTypesForGeneration(props.generation));
const defensiveRows = computed(() =>
  calculateDefensiveCoverage(props.team, activeTypes.value, props.generation),
);
const offensiveRows = computed(() =>
  calculateOffensiveCoverage(props.team, activeTypes.value, props.generation),
);

const alertRows = computed(() => defensiveRows.value.filter((r) => r.isAlert));
const warningRows = computed(() => defensiveRows.value.filter((r) => r.isWarning));

const sortedDefensiveRows = computed(() => {
  const list = onlyWeakFilter.value
    ? defensiveRows.value.filter((r) => r.totalWeak > 0)
    : [...defensiveRows.value];

  return list.sort((a, b) => {
    if (a.isAlert !== b.isAlert) return a.isAlert ? -1 : 1;
    if (a.isWarning !== b.isWarning) return a.isWarning ? -1 : 1;
    if (a.totalWeak !== b.totalWeak) return b.totalWeak - a.totalWeak;
    if (a.weak4x !== b.weak4x) return b.weak4x - a.weak4x;
    return a.totalResistOrImmune - b.totalResistOrImmune;
  });
});

const uncoveredOffensiveRows = computed(() =>
  offensiveRows.value.filter((r) => !r.coveredByStab && !r.coveredByMoves),
);
const coveredCount = computed(
  () => offensiveRows.value.length - uncoveredOffensiveRows.value.length,
);
</script>

<template>
  <section class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 sm:p-5 shadow-sm">
    <!-- Header & Tabs -->
    <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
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
            v-if="alertRows.length > 0"
            class="rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] leading-none text-white"
          >
            {{ alertRows.length }}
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

    <!-- DEFENSIVE TAB -->
    <div v-else-if="tab === 'defensive'" class="space-y-3">
      <p class="text-xs text-slate-500 dark:text-slate-400">
        {{ t.coverage.defensiveExplainer }}
      </p>

      <!-- Critical Threats Summary (shows exact types & weak Pokémon sprites) -->
      <div
        v-if="alertRows.length > 0"
        class="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 space-y-2.5"
      >
        <div class="flex items-start gap-2 text-rose-700 dark:text-rose-300">
          <AlertTriangle class="mt-0.5 h-4 w-4 shrink-0" />
          <div class="text-xs">
            <p class="font-bold">{{ t.coverage.alertBanner.replace('{count}', String(alertRows.length)) }}</p>
            <p class="text-rose-600/90 dark:text-rose-300/80">{{ t.coverage.alertHint }}</p>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div
            v-for="alert in alertRows"
            :key="alert.type"
            class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-white/80 dark:bg-slate-950/60 px-2.5 py-2"
          >
            <div class="flex items-center gap-2">
              <TypeBadge :type="alert.type" size="xs" />
              <div class="flex items-center -space-x-1">
                <div
                  v-for="m in alert.weakMembers"
                  :key="m.id"
                  :title="`${m.name} (${m.mult}×)`"
                  class="relative"
                >
                  <img :src="m.sprite" :alt="m.name" class="h-7 w-7 object-contain" />
                  <span
                    v-if="m.mult === 4"
                    class="absolute -bottom-0.5 -right-0.5 rounded bg-rose-600 px-0.5 text-[8px] font-black text-white leading-tight"
                  >
                    4×
                  </span>
                </div>
              </div>
            </div>
            <span
              v-if="alert.resistMembers.length === 0"
              class="text-[10px] font-bold text-rose-600 dark:text-rose-400"
            >
              {{ t.coverage.nobodyResists }}
            </span>
            <div v-else class="flex items-center gap-1 text-[10px] text-emerald-700 dark:text-emerald-400">
              <Shield class="h-3 w-3 shrink-0" />
              <img
                v-for="r in alert.resistMembers"
                :key="r.id"
                :src="r.sprite"
                :alt="r.name"
                :title="`${r.name} (${r.mult === 0 ? t.coverage.colImmune : `${r.mult}×`})`"
                class="h-6 w-6 object-contain"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        v-else
        class="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
      >
        <CheckCircle2 class="h-4 w-4 shrink-0" />
        {{ t.coverage.noAlerts }}
      </div>

      <!-- Watch-out Strip (2 weak, 0 resist) -->
      <div
        v-if="warningRows.length > 0"
        class="flex flex-wrap items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200"
      >
        <span class="font-bold">{{ t.coverage.warningBanner }}</span>
        <div class="flex flex-wrap items-center gap-1.5">
          <TypeBadge v-for="w in warningRows" :key="w.type" :type="w.type" size="xs" />
        </div>
      </div>

      <!-- Filter toggle -->
      <div class="flex items-center justify-end gap-1.5">
        <button
          type="button"
          @click="onlyWeakFilter = false"
          :class="[
            'rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer',
            !onlyWeakFilter
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
          ]"
        >
          {{ t.coverage.filterAllTypes }} ({{ activeTypes.length }})
        </button>
        <button
          type="button"
          @click="onlyWeakFilter = true"
          :class="[
            'rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer',
            onlyWeakFilter
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
          ]"
        >
          {{ t.coverage.filterOnlyWeak }}
        </button>
      </div>

      <!-- Visual Defensive Table (sorted by most dangerous first) -->
      <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table class="w-full min-w-[480px] text-left text-xs">
          <thead class="bg-slate-50 dark:bg-slate-950/70 text-[10px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            <tr>
              <th class="px-3 py-2">{{ t.coverage.colType }}</th>
              <th class="px-3 py-2">{{ t.coverage.colWeak }}</th>
              <th class="px-3 py-2">{{ t.coverage.colResist }}</th>
              <th class="px-3 py-2 text-right">{{ t.coverage.colStatus }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-slate-800/70">
            <tr
              v-for="row in sortedDefensiveRows"
              :key="row.type"
              :class="
                row.isAlert
                  ? 'bg-rose-500/10 dark:bg-rose-950/35'
                  : row.isWarning
                    ? 'bg-amber-500/5 dark:bg-amber-950/20'
                    : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
              "
            >
              <td class="px-3 py-2">
                <TypeBadge :type="row.type" size="xs" />
              </td>

              <!-- Weak Members with sprites -->
              <td class="px-3 py-1.5">
                <div v-if="row.weakMembers.length > 0" class="flex flex-wrap items-center gap-1">
                  <div
                    v-for="m in row.weakMembers"
                    :key="m.id"
                    :title="`${m.name} (${m.mult}×)`"
                    class="relative inline-flex items-center rounded-lg bg-rose-500/10 px-1 py-0.5 ring-1 ring-rose-500/25"
                  >
                    <img :src="m.sprite" :alt="m.name" class="h-6 w-6 object-contain" />
                    <span
                      :class="[
                        'text-[9px] font-extrabold pr-0.5',
                        m.mult === 4 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-700 dark:text-amber-300',
                      ]"
                    >
                      {{ m.mult }}×
                    </span>
                  </div>
                </div>
                <span v-else class="text-[11px] text-slate-400 dark:text-slate-600">—</span>
              </td>

              <!-- Resisting / Immune Members with sprites -->
              <td class="px-3 py-1.5">
                <div v-if="row.resistMembers.length > 0" class="flex flex-wrap items-center gap-1">
                  <div
                    v-for="r in row.resistMembers"
                    :key="r.id"
                    :title="`${r.name} (${r.mult === 0 ? t.coverage.colImmune : `${r.mult}×`})`"
                    :class="[
                      'relative inline-flex items-center rounded-lg px-1 py-0.5 ring-1',
                      r.mult === 0
                        ? 'bg-sky-500/10 ring-sky-500/30'
                        : 'bg-emerald-500/10 ring-emerald-500/25',
                    ]"
                  >
                    <img :src="r.sprite" :alt="r.name" class="h-6 w-6 object-contain" />
                    <span
                      :class="[
                        'text-[9px] font-bold pr-0.5',
                        r.mult === 0
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-emerald-700 dark:text-emerald-400',
                      ]"
                    >
                      {{ r.mult === 0 ? '0×' : r.mult === 0.25 ? '¼×' : '½×' }}
                    </span>
                  </div>
                </div>
                <span v-else class="text-[11px] text-slate-400 dark:text-slate-600">—</span>
              </td>

              <!-- Status pill -->
              <td class="px-3 py-2 text-right">
                <span
                  v-if="row.isAlert"
                  class="inline-flex items-center rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white"
                >
                  {{ t.coverage.weakBadge }}
                </span>
                <span
                  v-else-if="row.isWarning"
                  class="inline-flex items-center rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300"
                >
                  {{ t.coverage.warningBadge }}
                </span>
                <span
                  v-else-if="row.totalWeak === 0 && row.totalResistOrImmune >= 2"
                  class="inline-flex items-center rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400"
                >
                  {{ t.coverage.strongBadge }}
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

    <!-- OFFENSIVE TAB -->
    <div v-else class="space-y-3">
      <p class="text-xs text-slate-500 dark:text-slate-400">
        {{ t.coverage.offensiveExplainer }}
      </p>

      <!-- Missing Coverage Spotlight -->
      <div
        v-if="uncoveredOffensiveRows.length > 0"
        class="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 space-y-2"
      >
        <p class="text-xs font-bold text-amber-800 dark:text-amber-200">
          {{ t.coverage.missingCoverageTitle.replace('{count}', String(uncoveredOffensiveRows.length)) }}
        </p>
        <div class="flex flex-wrap items-center gap-1.5">
          <TypeBadge v-for="row in uncoveredOffensiveRows" :key="row.type" :type="row.type" size="xs" />
        </div>
      </div>
      <div
        v-else
        class="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
      >
        <CheckCircle2 class="h-4 w-4 shrink-0" />
        {{ t.coverage.fullCoverageBanner }}
      </div>

      <!-- Offensive Grid with Member Sprites -->
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        <div
          v-for="row in offensiveRows"
          :key="row.type"
          :class="[
            'flex flex-col justify-between rounded-xl border p-2.5',
            row.coveredByStab || row.coveredByMoves
              ? 'border-emerald-500/35 bg-emerald-500/5 dark:bg-emerald-950/20'
              : 'border-amber-500/30 bg-amber-500/5 dark:bg-amber-950/15',
          ]"
        >
          <div class="flex items-center justify-between gap-1">
            <TypeBadge :type="row.type" size="xs" />
            <CheckCircle2
              v-if="row.coveredByStab || row.coveredByMoves"
              class="h-3.5 w-3.5 text-emerald-500 shrink-0"
            />
          </div>

          <div class="mt-2">
            <div v-if="row.coveredBy.length > 0" class="flex flex-wrap items-center gap-1.5">
              <div
                v-for="hit in row.coveredBy.slice(0, 6)"
                :key="hit.pokemonId"
                :title="
                  hit.kind === 'move'
                    ? hit.isStab
                      ? `${hit.pokemonName} — ${hit.source} (STAB)`
                      : `${hit.pokemonName} — ${hit.source}`
                    : `${hit.pokemonName} (${t.coverage.coveredStab})`
                "
                :class="[
                  'relative inline-flex items-center justify-center rounded-md p-0.5 ring-1 transition',
                  hit.isStab
                    ? 'bg-emerald-500/15 ring-emerald-400/80 dark:bg-emerald-500/15 dark:ring-emerald-400/75'
                    : 'bg-white/60 ring-slate-300/60 dark:bg-slate-900/70 dark:ring-slate-700/80 opacity-85',
                ]"
              >
                <img
                  :src="hit.sprite"
                  :alt="hit.pokemonName"
                  class="h-7 w-7 object-contain"
                />
                <span
                  v-if="hit.isStab"
                  class="pointer-events-none absolute -bottom-1 -right-1 rounded bg-emerald-500 px-0.5 text-[7px] font-black leading-tight tracking-tighter text-slate-950 shadow-sm"
                >
                  STAB
                </span>
              </div>
            </div>
            <p v-else class="text-[10px] font-semibold text-amber-700 dark:text-amber-300">
              {{ t.coverage.uncovered }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
