<script setup lang="ts">
import { Award, Layers, Loader2, Sparkles, X } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';
import { useBodyScrollLock } from '../composables/useBodyScrollLock';
import { useI18n } from '../i18n';
import type { GameVersion, PresetTeam, TeamRank, TeamRatingResult } from '../types';
import { getGenerationSpriteScaleClass, getVersionSpriteUrl } from '../utils/format';

const props = defineProps<{
  version: GameVersion;
  presets: PresetTeam[];
  presetRatings: Record<string, TeamRatingResult>;
  initialStarterId?: number | null;
  hasExistingTeam?: boolean;
  loadingPresetId: string | null;
}>();

const emit = defineEmits<{
  apply: [preset: PresetTeam];
  close: [];
}>();

const { t } = useI18n();
useBodyScrollLock();
const activeFilter = ref<'campaign' | 'no-trade' | 'legendary' | 'all'>('campaign');
const confirmingPresetId = ref<string | null>(null);

function handleApplyClick(preset: PresetTeam) {
  if (props.hasExistingTeam && confirmingPresetId.value !== preset.id) {
    confirmingPresetId.value = preset.id;
    return;
  }
  confirmingPresetId.value = null;
  emit('apply', preset);
}

const starterIds = computed(() => {
  const ids = new Set<number>();
  for (const p of props.presets) {
    if (p.starterId && !p.hasLegendary) ids.add(p.starterId);
  }
  return Array.from(ids);
});

// Default to null ("Best of each starter" overview); clicking a starter reveals all its variations
const selectedStarterId = ref<number | null>(null);

watch(activeFilter, (next) => {
  if (next === 'legendary' || next === 'all') {
    selectedStarterId.value = null;
  }
});

const variationsCountByStarter = computed(() => {
  const counts: Record<number, number> = {};
  for (const p of props.presets) {
    if (!p.starterId || p.hasLegendary) continue;
    if (activeFilter.value === 'no-trade' && !p.noTrade) continue;
    counts[p.starterId] = (counts[p.starterId] ?? 0) + 1;
  }
  return counts;
});

function sortByRatingDesc(list: PresetTeam[]): PresetTeam[] {
  return [...list].sort(
    (a, b) => (props.presetRatings[b.id]?.score ?? 0) - (props.presetRatings[a.id]?.score ?? 0),
  );
}

function rankBadgeClass(rank: TeamRank): string {
  if (rank === 'S') return 'bg-amber-500/20 text-amber-700 dark:text-amber-300';
  if (rank === 'A') return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300';
  if (rank === 'B') return 'bg-sky-500/15 text-sky-700 dark:text-sky-300';
  return 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
}

const campaignCount = computed(() => props.presets.filter((p) => !p.hasLegendary).length);
const legendaryCount = computed(() => props.presets.filter((p) => p.hasLegendary).length);

function hasCoreHms(preset: PresetTeam): boolean {
  if (props.version.generation >= 7) return false;
  const moves = new Set(preset.members.flatMap((m) => m.moves ?? []));
  return moves.has('surf') && moves.has('fly');
}

const filteredPresets = computed(() => {
  let list = props.presets;
  if (activeFilter.value === 'campaign') list = list.filter((p) => !p.hasLegendary);
  else if (activeFilter.value === 'no-trade') list = list.filter((p) => p.noTrade && !p.hasLegendary);
  else if (activeFilter.value === 'legendary') return sortByRatingDesc(list.filter((p) => p.hasLegendary));

  if (selectedStarterId.value !== null) {
    return sortByRatingDesc(list.filter((p) => p.starterId === selectedStarterId.value));
  }

  // In "Best of each starter" overview (campaign / no-trade), keep only the #1 highest-rated team per starter
  if (activeFilter.value === 'campaign' || activeFilter.value === 'no-trade') {
    const bestByStarter = new Map<number, PresetTeam>();
    const nonStarter: PresetTeam[] = [];
    for (const p of sortByRatingDesc(list)) {
      if (!p.starterId) {
        nonStarter.push(p);
        continue;
      }
      if (!bestByStarter.has(p.starterId)) {
        bestByStarter.set(p.starterId, p);
      }
    }
    return [...Array.from(bestByStarter.values()), ...nonStarter];
  }

  return sortByRatingDesc(list);
});
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-4 backdrop-blur-sm"
    @click.self="emit('close')"
  >
    <div class="rd-card flex max-h-[92svh] sm:max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl max-sm:border-b-0 sm:rounded-2xl">
      <div class="h-1.5 w-full" :style="{ backgroundColor: version.accentColor }" />
      <!-- Header -->
      <div class="flex items-center justify-between gap-3 border-b-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/60 px-4 py-3.5 sm:px-5 sm:py-4">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] text-[var(--rd-ink)]">
            <Layers class="h-5 w-5" />
          </div>
          <div class="min-w-0">
            <h3 class="truncate font-display text-base font-extrabold text-[var(--rd-ink)]">
              {{ t.presets.modalTitle }} — {{ version.name }}
            </h3>
            <p class="text-xs text-[var(--rd-muted)]">
              {{ t.presets.modalSubtitle }}
            </p>
          </div>
        </div>
        <button
          type="button"
          @click="emit('close')"
          class="inline-flex h-10 w-10 sm:h-auto sm:w-auto shrink-0 items-center justify-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-1.5 text-[var(--rd-muted)] hover:border-[var(--rd-border)] hover:text-[var(--rd-ink)] cursor-pointer"
          :aria-label="t.pokedexModal.close"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <!-- Filter Bar (clean 2x2 grid on mobile, inline row on desktop — zero horizontal scroll) -->
      <div class="grid grid-cols-2 gap-1.5 border-b border-[var(--rd-border-soft)] px-4 py-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2 sm:px-5 sm:py-2.5">
        <button
          type="button"
          @click="activeFilter = 'campaign'"
          :class="[
            'rounded-lg border-2 px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-bold transition cursor-pointer truncate',
            activeFilter === 'campaign'
              ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
              : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          {{ t.presets.filterCampaign }} ({{ campaignCount }})
        </button>
        <button
          type="button"
          @click="activeFilter = 'no-trade'"
          :class="[
            'rounded-lg border-2 px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-bold transition cursor-pointer truncate',
            activeFilter === 'no-trade'
              ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
              : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          {{ t.presets.filterNoTrade }}
        </button>
        <button
          v-if="legendaryCount > 0"
          type="button"
          @click="activeFilter = 'legendary'"
          :class="[
            'rounded-lg border-2 px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-bold transition cursor-pointer truncate',
            activeFilter === 'legendary'
              ? 'border-amber-500 bg-amber-400 text-stone-950'
              : 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 hover:bg-amber-500/20',
          ]"
        >
          {{ t.presets.filterLegendary }} ({{ legendaryCount }})
        </button>
        <button
          type="button"
          @click="activeFilter = 'all'"
          :class="[
            'rounded-lg border-2 px-2.5 sm:px-3 py-1.5 sm:py-1 text-xs font-bold transition cursor-pointer truncate',
            activeFilter === 'all'
              ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
              : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          {{ t.presets.filterAll }} ({{ presets.length }})
        </button>
      </div>

      <!-- Starter Filter Bar (fits cleanly in 1 row on mobile with sprite chips, zero scroll) -->
      <div
        v-if="starterIds.length > 0 && activeFilter !== 'legendary'"
        class="flex flex-wrap items-center gap-1.5 border-b border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/60 px-4 py-2 sm:gap-2 sm:px-5"
      >
        <span class="hidden sm:inline text-[11px] font-bold text-[var(--rd-muted)] shrink-0">
          {{ t.presets.starterFilterLabel }}
        </span>
        <button
          type="button"
          @click="selectedStarterId = null"
          :class="[
            'flex-1 sm:flex-initial rounded-lg border-2 px-2.5 py-1.5 sm:py-1 text-[11px] font-bold transition cursor-pointer text-center',
            selectedStarterId === null
              ? 'border-[var(--rd-border)] bg-[var(--rd-surface)] text-[var(--rd-ink)]'
              : 'border-[var(--rd-border-soft)] bg-transparent text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          {{ t.presets.allStartersOption }}
        </button>
        <button
          v-for="sid in starterIds"
          :key="sid"
          type="button"
          @click="selectedStarterId = selectedStarterId === sid ? null : sid"
          :title="`#${String(sid).padStart(3, '0')}`"
          :aria-label="`#${String(sid).padStart(3, '0')}`"
          :class="[
            'inline-flex items-center justify-center gap-1 rounded-lg border-2 px-2 py-0.5 font-mono-data text-[11px] font-bold transition cursor-pointer',
            selectedStarterId === sid
              ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
              : 'border-[var(--rd-border-soft)] bg-[var(--rd-surface)] text-[var(--rd-ink)] hover:border-[var(--rd-border)]',
          ]"
        >
          <img
            :src="getVersionSpriteUrl(sid, version.id)"
            :alt="`#${sid}`"
            class="h-7 w-7 sm:h-6 sm:w-6 object-contain"
          />
          <span class="hidden sm:inline">#{{ String(sid).padStart(3, '0') }}</span>
        </button>
      </div>

      <!-- Preset Cards -->
      <div class="flex-1 overflow-y-auto overscroll-contain p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-5 space-y-3">
        <p
          v-if="filteredPresets.length === 0"
          class="py-10 text-center text-xs text-[var(--rd-muted)]"
        >
          {{ t.presets.emptyVersionNote }}
        </p>

        <div
          v-for="preset in filteredPresets"
          :key="preset.id"
          class="rd-inset rounded-xl p-4 transition hover:border-[var(--rd-border)]"
        >
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h4 class="font-display text-sm font-extrabold text-[var(--rd-ink)]">
                  {{ t.presets.titles[preset.titleKey] ?? preset.titleKey }}
                </h4>
                <span
                  v-if="presetRatings[preset.id]"
                  :class="[
                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold',
                    rankBadgeClass(presetRatings[preset.id].rank),
                  ]"
                >
                  <Award class="h-3 w-3" />
                  Rank {{ presetRatings[preset.id].rank }} · {{ presetRatings[preset.id].score.toFixed(1) }}
                </span>
                <span
                  :class="[
                    'rounded-full px-2 py-0.5 text-[10px] font-bold',
                    preset.noTrade
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
                  ]"
                >
                  {{ preset.noTrade ? t.presets.noTradeBadge : t.presets.withTradeBadge }}
                </span>
                <span
                  v-if="preset.style === 'early-pace'"
                  class="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300"
                >
                  {{ t.presets.earlyPaceBadge }}
                </span>
                <span
                  v-if="preset.hasLegendary"
                  class="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-bold text-purple-700 dark:text-purple-300"
                >
                  {{ t.presets.legendaryBadge }}
                </span>
                <span
                  v-if="hasCoreHms(preset)"
                  class="rounded-full bg-teal-500/15 px-2 py-0.5 text-[10px] font-bold text-teal-700 dark:text-teal-300"
                >
                  {{ t.presets.hmReadyBadge }}
                </span>
              </div>
              <p class="mt-1 text-xs text-[var(--rd-muted)]">
                {{ t.presets.descriptions[preset.descriptionKey] ?? '' }}
              </p>
            </div>

            <div class="flex w-full items-center gap-2 sm:w-auto shrink-0">
              <button
                v-if="
                  selectedStarterId === null &&
                  preset.starterId &&
                  (variationsCountByStarter[preset.starterId] ?? 0) > 1 &&
                  activeFilter !== 'legendary'
                "
                type="button"
                @click="selectedStarterId = preset.starterId"
                class="min-h-[38px] sm:min-h-0 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2.5 py-1.5 text-[11px] font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer shrink-0"
              >
                {{
                  t.presets.moreVariationsBtn.replace(
                    '{count}',
                    String((variationsCountByStarter[preset.starterId] ?? 1) - 1),
                  )
                }}
              </button>
              <button
                type="button"
                :disabled="loadingPresetId !== null"
                @click="handleApplyClick(preset)"
                :class="[
                  'rd-btn-tactile inline-flex flex-1 sm:flex-initial min-h-[38px] sm:min-h-0 items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-extrabold transition hover:opacity-95 disabled:opacity-50 cursor-pointer shrink-0',
                  confirmingPresetId === preset.id
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)]',
                ]"
              >
                <Loader2 v-if="loadingPresetId === preset.id" class="h-3.5 w-3.5 animate-spin" />
                <Sparkles v-else class="h-3.5 w-3.5" />
                {{
                  loadingPresetId === preset.id
                    ? t.presets.loadingBtn
                    : confirmingPresetId === preset.id
                      ? t.presets.confirmReplaceBtn
                      : t.presets.applyBtn
                }}
              </button>
            </div>
          </div>

          <div class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            <div
              v-for="member in preset.members"
              :key="member.pokemonId"
              class="flex flex-col items-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-2"
            >
              <div class="flex h-12 w-12 items-center justify-center overflow-hidden">
                <img
                  :src="getVersionSpriteUrl(member.pokemonId, version.id)"
                  :alt="`#${member.pokemonId}`"
                  :class="[
                    'h-full w-full object-contain',
                    getGenerationSpriteScaleClass(version.generation),
                  ]"
                  loading="lazy"
                />
              </div>
              <span class="mt-1 font-mono-data text-[11px] font-semibold text-[var(--rd-muted)]">
                #{{ String(member.pokemonId).padStart(3, '0') }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
