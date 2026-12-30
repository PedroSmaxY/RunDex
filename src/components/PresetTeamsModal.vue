<script setup lang="ts">
import { Award, Layers, Loader2, Sparkles, X } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';
import { useI18n } from '../i18n';
import type { GameVersion, PresetTeam, TeamRank, TeamRatingResult } from '../types';
import { getOfficialSpriteUrl } from '../utils/format';

const props = defineProps<{
  version: GameVersion;
  presets: PresetTeam[];
  presetRatings: Record<string, TeamRatingResult>;
  initialStarterId?: number | null;
  loadingPresetId: string | null;
}>();

const emit = defineEmits<{
  apply: [preset: PresetTeam];
  close: [];
}>();

const { t } = useI18n();
const activeFilter = ref<'campaign' | 'no-trade' | 'legendary' | 'all'>('campaign');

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
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-4 backdrop-blur-sm">
    <div class="flex max-h-[88vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl">
      <!-- Header -->
      <div class="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
        <div class="flex items-center gap-2.5">
          <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
            <Layers class="h-5 w-5" />
          </div>
          <div>
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white">
              {{ t.presets.modalTitle }} — {{ version.name }}
            </h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              {{ t.presets.modalSubtitle }}
            </p>
          </div>
        </div>
        <button
          type="button"
          @click="emit('close')"
          class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 cursor-pointer"
          :aria-label="t.pokedexModal.close"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <!-- Filter Bar -->
      <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 px-5 py-2.5">
        <button
          type="button"
          @click="activeFilter = 'campaign'"
          :class="[
            'rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer',
            activeFilter === 'campaign'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
          ]"
        >
          {{ t.presets.filterCampaign }} ({{ campaignCount }})
        </button>
        <button
          type="button"
          @click="activeFilter = 'no-trade'"
          :class="[
            'rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer',
            activeFilter === 'no-trade'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
          ]"
        >
          {{ t.presets.filterNoTrade }}
        </button>
        <button
          v-if="legendaryCount > 0"
          type="button"
          @click="activeFilter = 'legendary'"
          :class="[
            'rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer',
            activeFilter === 'legendary'
              ? 'bg-purple-600 text-white'
              : 'bg-purple-500/15 text-purple-700 dark:text-purple-300 hover:bg-purple-500/25',
          ]"
        >
          {{ t.presets.filterLegendary }} ({{ legendaryCount }})
        </button>
        <button
          type="button"
          @click="activeFilter = 'all'"
          :class="[
            'rounded-lg px-3 py-1 text-xs font-bold transition cursor-pointer',
            activeFilter === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700',
          ]"
        >
          {{ t.presets.filterAll }} ({{ presets.length }})
        </button>
      </div>

      <!-- Starter Filter Bar (shows variations per starter) -->
      <div
        v-if="starterIds.length > 0 && activeFilter !== 'legendary'"
        class="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 px-5 py-2"
      >
        <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">
          {{ t.presets.starterFilterLabel }}
        </span>
        <button
          type="button"
          @click="selectedStarterId = null"
          :class="[
            'rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer',
            selectedStarterId === null
              ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/40'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400',
          ]"
        >
          {{ t.presets.allStartersOption }}
        </button>
        <button
          v-for="sid in starterIds"
          :key="sid"
          type="button"
          @click="selectedStarterId = selectedStarterId === sid ? null : sid"
          :class="[
            'inline-flex items-center gap-1.5 rounded-lg px-2 py-0.5 text-[11px] font-bold transition cursor-pointer',
            selectedStarterId === sid
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-indigo-400',
          ]"
        >
          <img
            :src="getOfficialSpriteUrl(sid)"
            :alt="`#${sid}`"
            class="h-6 w-6 object-contain"
          />
          <span>#{{ String(sid).padStart(3, '0') }}</span>
        </button>
      </div>

      <!-- Preset Cards -->
      <div class="flex-1 overflow-y-auto p-5 space-y-3">
        <p
          v-if="filteredPresets.length === 0"
          class="py-10 text-center text-xs text-slate-500 dark:text-slate-400"
        >
          {{ t.presets.emptyVersionNote }}
        </p>

        <div
          v-for="preset in filteredPresets"
          :key="preset.id"
          class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-4 transition hover:border-indigo-400/60"
        >
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h4 class="text-sm font-extrabold text-slate-900 dark:text-white">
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
              <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {{ t.presets.descriptions[preset.descriptionKey] ?? '' }}
              </p>
            </div>

            <div class="flex flex-wrap items-center gap-2 shrink-0">
              <button
                v-if="
                  selectedStarterId === null &&
                  preset.starterId &&
                  (variationsCountByStarter[preset.starterId] ?? 0) > 1 &&
                  activeFilter !== 'legendary'
                "
                type="button"
                @click="selectedStarterId = preset.starterId"
                class="rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-2 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 transition hover:bg-indigo-500/20 cursor-pointer"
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
                @click="emit('apply', preset)"
                class="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-50 cursor-pointer shrink-0"
              >
                <Loader2 v-if="loadingPresetId === preset.id" class="h-3.5 w-3.5 animate-spin" />
                <Sparkles v-else class="h-3.5 w-3.5" />
                {{ loadingPresetId === preset.id ? t.presets.loadingBtn : t.presets.applyBtn }}
              </button>
            </div>
          </div>

          <div class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            <div
              v-for="member in preset.members"
              :key="member.pokemonId"
              class="flex flex-col items-center rounded-lg border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-2"
            >
              <img
                :src="getOfficialSpriteUrl(member.pokemonId)"
                :alt="`#${member.pokemonId}`"
                class="h-12 w-12 object-contain drop-shadow-sm"
                loading="lazy"
              />
              <span class="mt-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                #{{ String(member.pokemonId).padStart(3, '0') }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
