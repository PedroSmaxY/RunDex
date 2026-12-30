<script setup lang="ts">
import { Layers, Loader2, Sparkles, X } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useI18n } from '../i18n';
import type { GameVersion, PresetTeam } from '../types';
import { getOfficialSpriteUrl } from '../utils/format';

const props = defineProps<{
  version: GameVersion;
  presets: PresetTeam[];
  loadingPresetId: string | null;
}>();

const emit = defineEmits<{
  apply: [preset: PresetTeam];
  close: [];
}>();

const { t } = useI18n();
const activeFilter = ref<'campaign' | 'no-trade' | 'legendary' | 'all'>('campaign');

const campaignCount = computed(() => props.presets.filter((p) => !p.hasLegendary).length);
const legendaryCount = computed(() => props.presets.filter((p) => p.hasLegendary).length);

const filteredPresets = computed(() => {
  if (activeFilter.value === 'campaign') return props.presets.filter((p) => !p.hasLegendary);
  if (activeFilter.value === 'no-trade') return props.presets.filter((p) => p.noTrade && !p.hasLegendary);
  if (activeFilter.value === 'legendary') return props.presets.filter((p) => p.hasLegendary);
  return props.presets;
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
                  v-if="preset.hasLegendary"
                  class="rounded-full bg-purple-500/15 px-2 py-0.5 text-[10px] font-bold text-purple-700 dark:text-purple-300"
                >
                  {{ t.presets.legendaryBadge }}
                </span>
              </div>
              <p class="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {{ t.presets.descriptions[preset.descriptionKey] ?? '' }}
              </p>
            </div>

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
