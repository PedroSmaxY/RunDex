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
  <section class="rd-card rounded-2xl p-4 sm:p-5">
    <!-- Header & Tabs -->
    <div class="mb-3 flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[var(--rd-border-soft)]">
      <h2 class="font-display text-base font-extrabold text-[var(--rd-ink)]">{{ t.coverage.title }}</h2>
      <div class="inline-flex rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] p-0.5">
        <button
          type="button"
          @click="tab = 'defensive'"
          :class="[
            'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer',
            tab === 'defensive'
              ? 'bg-[var(--rd-surface)] text-[var(--rd-ink)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <Shield class="h-3.5 w-3.5" />
          {{ t.coverage.defensiveTab }}
          <span
            v-if="alertRows.length > 0"
            class="rounded-full bg-rose-500 px-1.5 py-0.5 font-mono-data text-[10px] leading-none text-white"
          >
            {{ alertRows.length }}
          </span>
        </button>
        <button
          type="button"
          @click="tab = 'offensive'"
          :class="[
            'inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition cursor-pointer',
            tab === 'offensive'
              ? 'bg-[var(--rd-surface)] text-[var(--rd-ink)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <Swords class="h-3.5 w-3.5" />
          {{ t.coverage.offensiveTab }}
          <span
            v-if="team.length > 0"
            class="rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono-data text-[10px] leading-none text-emerald-700 dark:text-emerald-300"
          >
            {{ coveredCount }}/{{ activeTypes.length }}
          </span>
        </button>
      </div>
    </div>

    <div
      v-if="team.length === 0"
      class="rounded-xl border-2 border-dashed border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/50 py-10 text-center text-xs text-[var(--rd-muted)]"
    >
      {{ t.coverage.emptyState }}
    </div>

    <!-- DEFENSIVE TAB -->
    <div v-else-if="tab === 'defensive'" class="space-y-3">
      <p class="text-xs text-[var(--rd-muted)]">
        {{ t.coverage.defensiveExplainer }}
      </p>

      <!-- Critical Threats Summary (shows exact types & weak Pokémon sprites) -->
      <div
        v-if="alertRows.length > 0"
        class="rounded-xl border-2 border-rose-500/45 bg-rose-500/10 p-3 space-y-2.5"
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
            class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/35 bg-[var(--rd-surface)] px-2.5 py-2"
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
            'rounded-lg border-2 px-2.5 py-1 font-mono-data text-[11px] font-bold transition cursor-pointer',
            !onlyWeakFilter
              ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
              : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          {{ t.coverage.filterAllTypes }} ({{ activeTypes.length }})
        </button>
        <button
          type="button"
          @click="onlyWeakFilter = true"
          :class="[
            'rounded-lg border-2 px-2.5 py-1 font-mono-data text-[11px] font-bold transition cursor-pointer',
            onlyWeakFilter
              ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
              : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          {{ t.coverage.filterOnlyWeak }}
        </button>
      </div>

      <!-- Mobile Defensive Cards (zero horizontal scroll; status always visible) -->
      <div class="space-y-2 sm:hidden">
        <div
          v-for="row in sortedDefensiveRows"
          :key="`mob-${row.type}`"
          :class="[
            'rounded-xl border-2 p-3 space-y-2.5',
            row.isAlert
              ? 'border-rose-500/45 bg-rose-500/10'
              : row.isWarning
                ? 'border-amber-500/40 bg-amber-500/10'
                : 'border-[var(--rd-border-soft)] bg-[var(--rd-surface)]',
          ]"
        >
          <div class="flex items-center justify-between gap-2">
            <TypeBadge :type="row.type" size="xs" />
            <span
              v-if="row.isAlert"
              class="inline-flex items-center rounded-md bg-rose-600 px-2 py-0.5 font-mono-data text-[11px] font-bold text-white"
            >
              {{ t.coverage.weakBadge }}
            </span>
            <span
              v-else-if="row.isWarning"
              class="inline-flex items-center rounded-md bg-amber-500/20 px-2 py-0.5 font-mono-data text-[11px] font-bold text-amber-800 dark:text-amber-300"
            >
              {{ t.coverage.warningBadge }}
            </span>
            <span
              v-else-if="row.totalWeak === 0 && row.totalResistOrImmune >= 2"
              class="inline-flex items-center rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono-data text-[11px] font-bold text-emerald-700 dark:text-emerald-300"
            >
              {{ t.coverage.strongBadge }}
            </span>
            <span
              v-else
              class="inline-flex rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-0.5 font-mono-data text-[11px] font-semibold text-[var(--rd-muted)]"
            >
              {{ t.coverage.safeBadge }}
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2.5 border-t border-[var(--rd-border-soft)]/70 pt-2">
            <div>
              <p class="mb-1 font-mono-data text-[10px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
                {{ t.coverage.colWeak }}
              </p>
              <div v-if="row.weakMembers.length > 0" class="flex flex-wrap items-center gap-1">
                <div
                  v-for="m in row.weakMembers"
                  :key="`mob-w-${m.id}`"
                  :title="`${m.name} (${m.mult}×)`"
                  class="inline-flex items-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-1 py-0.5"
                >
                  <img :src="m.sprite" :alt="m.name" class="h-6 w-6 object-contain" />
                  <span
                    :class="[
                      'font-mono-data text-[10px] font-extrabold pr-0.5',
                      m.mult === 4 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-700 dark:text-amber-300',
                    ]"
                  >
                    {{ m.mult }}×
                  </span>
                </div>
              </div>
              <span v-else class="font-mono-data text-[11px] text-[var(--rd-muted)]/50">—</span>
            </div>

            <div>
              <p class="mb-1 font-mono-data text-[10px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
                {{ t.coverage.colResist }}
              </p>
              <div v-if="row.resistMembers.length > 0" class="flex flex-wrap items-center gap-1">
                <div
                  v-for="r in row.resistMembers"
                  :key="`mob-r-${r.id}`"
                  :title="`${r.name} (${r.mult === 0 ? t.coverage.colImmune : `${r.mult}×`})`"
                  :class="[
                    'inline-flex items-center rounded-lg border px-1 py-0.5',
                    r.mult === 0
                      ? 'bg-sky-500/10 border-sky-500/35'
                      : 'bg-emerald-500/10 border-emerald-500/35',
                  ]"
                >
                  <img :src="r.sprite" :alt="r.name" class="h-6 w-6 object-contain" />
                  <span
                    :class="[
                      'font-mono-data text-[10px] font-bold pr-0.5',
                      r.mult === 0
                        ? 'text-sky-600 dark:text-sky-400'
                        : 'text-emerald-700 dark:text-emerald-400',
                    ]"
                  >
                    {{ r.mult === 0 ? '0×' : r.mult === 0.25 ? '¼×' : '½×' }}
                  </span>
                </div>
              </div>
              <span v-else class="font-mono-data text-[11px] text-[var(--rd-muted)]/50">—</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Desktop Visual Defensive Table (sorted by most dangerous first) -->
      <div class="hidden sm:block overflow-x-auto rounded-xl border-2 border-[var(--rd-border-soft)]">
        <table class="w-full min-w-[480px] text-left text-xs">
          <thead class="bg-[var(--rd-inset)] font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
            <tr>
              <th class="px-3 py-2">{{ t.coverage.colType }}</th>
              <th class="px-3 py-2">{{ t.coverage.colWeak }}</th>
              <th class="px-3 py-2">{{ t.coverage.colResist }}</th>
              <th class="px-3 py-2 text-right">{{ t.coverage.colStatus }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--rd-border-soft)] bg-[var(--rd-surface)]">
            <tr
              v-for="row in sortedDefensiveRows"
              :key="row.type"
              :class="
                row.isAlert
                  ? 'bg-rose-500/10'
                  : row.isWarning
                    ? 'bg-amber-500/10'
                    : 'hover:bg-[var(--rd-inset)]/60'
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
                    class="relative inline-flex items-center rounded-lg border border-rose-500/35 bg-rose-500/10 px-1 py-0.5"
                  >
                    <img :src="m.sprite" :alt="m.name" class="h-6 w-6 object-contain" />
                    <span
                      :class="[
                        'font-mono-data text-[10px] font-extrabold pr-0.5',
                        m.mult === 4 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-700 dark:text-amber-300',
                      ]"
                    >
                      {{ m.mult }}×
                    </span>
                  </div>
                </div>
                <span v-else class="font-mono-data text-[11px] text-[var(--rd-muted)]/50">—</span>
              </td>

              <!-- Resisting / Immune Members with sprites -->
              <td class="px-3 py-1.5">
                <div v-if="row.resistMembers.length > 0" class="flex flex-wrap items-center gap-1">
                  <div
                    v-for="r in row.resistMembers"
                    :key="r.id"
                    :title="`${r.name} (${r.mult === 0 ? t.coverage.colImmune : `${r.mult}×`})`"
                    :class="[
                      'relative inline-flex items-center rounded-lg border px-1 py-0.5',
                      r.mult === 0
                        ? 'bg-sky-500/10 border-sky-500/35'
                        : 'bg-emerald-500/10 border-emerald-500/35',
                    ]"
                  >
                    <img :src="r.sprite" :alt="r.name" class="h-6 w-6 object-contain" />
                    <span
                      :class="[
                        'font-mono-data text-[10px] font-bold pr-0.5',
                        r.mult === 0
                          ? 'text-sky-600 dark:text-sky-400'
                          : 'text-emerald-700 dark:text-emerald-400',
                      ]"
                    >
                      {{ r.mult === 0 ? '0×' : r.mult === 0.25 ? '¼×' : '½×' }}
                    </span>
                  </div>
                </div>
                <span v-else class="font-mono-data text-[11px] text-[var(--rd-muted)]/50">—</span>
              </td>

              <!-- Status pill -->
              <td class="px-3 py-2 text-right">
                <span
                  v-if="row.isAlert"
                  class="inline-flex items-center rounded-md bg-rose-600 px-2 py-0.5 font-mono-data text-[11px] font-bold text-white"
                >
                  {{ t.coverage.weakBadge }}
                </span>
                <span
                  v-else-if="row.isWarning"
                  class="inline-flex items-center rounded-md bg-amber-500/20 px-2 py-0.5 font-mono-data text-[11px] font-bold text-amber-800 dark:text-amber-300"
                >
                  {{ t.coverage.warningBadge }}
                </span>
                <span
                  v-else-if="row.totalWeak === 0 && row.totalResistOrImmune >= 2"
                  class="inline-flex items-center rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono-data text-[11px] font-bold text-emerald-700 dark:text-emerald-300"
                >
                  {{ t.coverage.strongBadge }}
                </span>
                <span
                  v-else
                  class="inline-flex rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-0.5 font-mono-data text-[11px] font-semibold text-[var(--rd-muted)]"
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
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="text-xs text-[var(--rd-muted)]">
          {{ t.coverage.offensiveExplainer }}
        </p>
        <div class="flex items-center gap-2">
          <div class="h-2 w-24 overflow-hidden rounded-full bg-[var(--rd-inset)] border border-[var(--rd-border-soft)]">
            <div
              class="h-full rounded-full bg-emerald-500 transition-all"
              :style="{ width: `${Math.round((coveredCount / Math.max(1, activeTypes.length)) * 100)}%` }"
            />
          </div>
          <span class="font-mono-data text-xs font-bold text-[var(--rd-ink)]">
            {{ coveredCount }}/{{ activeTypes.length }}
          </span>
        </div>
      </div>

      <!-- Missing Coverage Spotlight -->
      <div
        v-if="uncoveredOffensiveRows.length > 0"
        class="rounded-xl border-2 border-amber-500/40 bg-amber-500/10 p-3 space-y-2"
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
        class="flex items-center gap-2 rounded-xl border-2 border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-bold text-emerald-700 dark:text-emerald-300"
      >
        <CheckCircle2 class="h-4 w-4 shrink-0" />
        {{ t.coverage.fullCoverageBanner }}
      </div>

      <!-- Offensive Grid with Member Sprites -->
      <div class="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        <div
          v-for="row in offensiveRows"
          :key="row.type"
          :class="[
            'flex flex-col justify-between rounded-xl border-2 p-2.5',
            row.coveredByStab || row.coveredByMoves
              ? 'border-emerald-500/35 bg-[var(--rd-inset)]/70'
              : 'border-amber-500/35 bg-amber-500/10',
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
                  'relative inline-flex items-center justify-center rounded-md border p-0.5 transition',
                  hit.isStab
                    ? 'bg-emerald-500/15 border-emerald-500/60'
                    : 'bg-[var(--rd-surface)] border-[var(--rd-border-soft)] opacity-90',
                ]"
              >
                <img
                  :src="hit.sprite"
                  :alt="hit.pokemonName"
                  class="h-7 w-7 object-contain"
                />
                <span
                  v-if="hit.isStab"
                  class="pointer-events-none absolute -bottom-1 -right-1 rounded bg-emerald-500 px-0.5 font-mono-data text-[8px] font-black leading-tight tracking-tighter text-slate-950"
                >
                  STAB
                </span>
              </div>
            </div>
            <p v-else class="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
              {{ t.coverage.uncovered }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
