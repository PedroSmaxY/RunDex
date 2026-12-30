<script setup lang="ts">
import { Check, Compass, Download, Layers, Moon, Share2, Sun, Trash2, Upload } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { getMilestonesForVersion } from '../data/progression/milestones';
import { getVersionsGroupedByGeneration } from '../data/versions';
import { useI18n } from '../i18n';
import type { CampaignStageId, GameVersion, PlannerMode } from '../types';

const props = defineProps<{
  selectedVersion: GameVersion;
  mode: PlannerMode;
  currentStage: CampaignStageId;
  activeLevelCap: number;
  theme: 'dark' | 'light';
  copiedLink: boolean;
  teamCount: number;
}>();

const emit = defineEmits<{
  changeVersion: [versionId: string];
  changeMode: [mode: PlannerMode];
  changeStage: [stageId: CampaignStageId];
  toggleTheme: [];
  exportTeam: [];
  importTeam: [file: File];
  shareTeam: [];
  clearTeam: [];
}>();

const { t } = useI18n();
const fileInputRef = ref<HTMLInputElement | null>(null);
const groupedVersions = getVersionsGroupedByGeneration();
const milestones = computed(() => getMilestonesForVersion(props.selectedVersion.id));

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (file) emit('importTeam', file);
  input.value = '';
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#0b0f19]/85 backdrop-blur-md">
    <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <!-- Brand -->
      <div class="flex items-center gap-3">
        <div
          class="relative flex h-10 w-10 items-center justify-center rounded-xl shadow-md ring-1 ring-white/20"
          :style="{ background: `linear-gradient(135deg, ${selectedVersion.accentColor}, #1e293b)` }"
        >
          <svg viewBox="0 0 24 24" class="h-6 w-6 text-white" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h6m6 0h6" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h1 class="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              {{ t.app.title }}
            </h1>
            <span
              :class="[
                'hidden sm:inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide',
                selectedVersion.curated
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/30',
              ]"
            >
              {{ selectedVersion.curated ? t.app.curatedBadge : t.app.autoFallbackBadge }}
            </span>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400">{{ t.app.subtitle }}</p>
        </div>
      </div>

      <!-- Mode Switcher + Version Selector + Actions -->
      <div class="flex flex-wrap items-center gap-2">
        <!-- Free vs Live Journey Toggle -->
        <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900 p-0.5">
          <button
            type="button"
            @click="emit('changeMode', 'free')"
            :class="[
              'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer',
              mode === 'free'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
            ]"
          >
            <Layers class="h-3.5 w-3.5" />
            {{ t.app.modeFree }}
          </button>
          <button
            type="button"
            @click="emit('changeMode', 'journey')"
            :class="[
              'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer',
              mode === 'journey'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
            ]"
          >
            <Compass class="h-3.5 w-3.5" />
            {{ t.app.modeJourney }}
          </button>
        </div>

        <!-- Milestone Selector (Journey Mode) -->
        <div
          v-if="mode === 'journey'"
          class="flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1.5"
        >
          <label for="journey-milestone-select" class="sr-only">{{ t.app.currentMilestoneLabel }}</label>
          <select
            id="journey-milestone-select"
            :value="currentStage"
            @change="emit('changeStage', ($event.target as HTMLSelectElement).value as CampaignStageId)"
            class="bg-transparent text-xs font-bold text-indigo-800 dark:text-indigo-200 focus:outline-none cursor-pointer"
          >
            <option
              v-for="ms in milestones"
              :key="ms.stageId"
              :value="ms.stageId"
              class="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            >
              {{ t.stages[ms.stageId] }}{{ ms.bossName ? ` (${ms.bossName})` : '' }}
            </option>
          </select>
          <span class="rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
            {{ t.app.levelCapLabel }} {{ activeLevelCap }}
          </span>
        </div>

        <!-- Version Selector -->
        <div class="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 shadow-sm">
          <span
            class="h-2.5 w-2.5 rounded-full shrink-0"
            :style="{ backgroundColor: selectedVersion.accentColor }"
          />
          <label for="game-version-select" class="sr-only">{{ t.app.versionLabel }}</label>
          <select
            id="game-version-select"
            :value="selectedVersion.id"
            @change="emit('changeVersion', ($event.target as HTMLSelectElement).value)"
            class="bg-transparent text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer pr-2"
          >
            <optgroup
              v-for="group in groupedVersions"
              :key="group.label"
              :label="group.label"
              class="bg-white dark:bg-slate-900"
            >
              <option
                v-for="v in group.versions"
                :key="v.id"
                :value="v.id"
                class="bg-white dark:bg-slate-900"
              >
                {{ v.name }} {{ v.curated ? '★' : '' }}
              </option>
            </optgroup>
          </select>
        </div>

        <button
          type="button"
          :disabled="teamCount === 0"
          @click="emit('shareTeam')"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
          :title="t.app.shareLink"
        >
          <Check v-if="copiedLink" class="h-3.5 w-3.5 text-emerald-500" />
          <Share2 v-else class="h-3.5 w-3.5" />
          <span class="hidden md:inline">{{ copiedLink ? t.app.copiedLink : t.app.shareLink }}</span>
        </button>

        <button
          type="button"
          :disabled="teamCount === 0"
          @click="emit('exportTeam')"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
          :title="t.app.exportJson"
        >
          <Download class="h-3.5 w-3.5" />
          <span class="hidden lg:inline">{{ t.app.exportJson }}</span>
        </button>

        <button
          type="button"
          @click="fileInputRef?.click()"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          :title="t.app.importJson"
        >
          <Upload class="h-3.5 w-3.5" />
          <span class="hidden lg:inline">{{ t.app.importJson }}</span>
        </button>
        <input
          ref="fileInputRef"
          type="file"
          accept="application/json"
          class="hidden"
          @change="onFileChange"
        />

        <button
          type="button"
          :disabled="teamCount === 0"
          @click="emit('clearTeam')"
          class="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/30 px-2.5 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 transition hover:bg-rose-100 dark:hover:bg-rose-950/60 disabled:opacity-40 cursor-pointer"
          :title="t.app.clearTeam"
        >
          <Trash2 class="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          @click="emit('toggleTheme')"
          class="inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 p-2 text-slate-700 dark:text-slate-200 transition hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          :title="theme === 'dark' ? t.app.themeLight : t.app.themeDark"
          :aria-label="theme === 'dark' ? t.app.themeLight : t.app.themeDark"
        >
          <Sun v-if="theme === 'dark'" class="h-4 w-4 text-amber-400" />
          <Moon v-else class="h-4 w-4 text-slate-600" />
        </button>
      </div>
    </div>
  </header>
</template>
