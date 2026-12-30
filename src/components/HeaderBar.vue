<script setup lang="ts">
import { Check, ChevronDown, Compass, Download, Layers, Moon, Share2, Sun, Trash2, Upload } from 'lucide-vue-next';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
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
  teamCountByVersion: Record<string, number>;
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

const { t, locale } = useI18n();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const fileInputRef = ref<HTMLInputElement | null>(null);
const versionMenuOpen = ref(false);
const versionMenuRef = ref<HTMLElement | null>(null);
const milestoneMenuOpen = ref(false);
const milestoneMenuRef = ref<HTMLElement | null>(null);
const groupedVersions = getVersionsGroupedByGeneration(true);
const milestones = computed(() => getMilestonesForVersion(props.selectedVersion.id));
const activeMilestone = computed(
  () => milestones.value.find((m) => m.stageId === props.currentStage) ?? milestones.value[0],
);

function toggleVersionMenu() {
  milestoneMenuOpen.value = false;
  versionMenuOpen.value = !versionMenuOpen.value;
}

function toggleMilestoneMenu() {
  versionMenuOpen.value = false;
  milestoneMenuOpen.value = !milestoneMenuOpen.value;
}

function selectVersion(id: string) {
  versionMenuOpen.value = false;
  if (id !== props.selectedVersion.id) {
    emit('changeVersion', id);
  }
}

function selectMilestone(stageId: CampaignStageId) {
  milestoneMenuOpen.value = false;
  if (stageId !== props.currentStage) {
    emit('changeStage', stageId);
  }
}

function handleOutsideClick(event: MouseEvent) {
  const target = event.target as Node;
  if (versionMenuRef.value && !versionMenuRef.value.contains(target)) {
    versionMenuOpen.value = false;
  }
  if (milestoneMenuRef.value && !milestoneMenuRef.value.contains(target)) {
    milestoneMenuOpen.value = false;
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    versionMenuOpen.value = false;
    milestoneMenuOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener('mousedown', handleOutsideClick);
  document.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', handleOutsideClick);
  document.removeEventListener('keydown', handleKeydown);
});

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
      <!-- Brand (links back to Home Hub) -->
      <NuxtLink :to="localePath('/')" class="group flex items-center gap-3 focus:outline-none">
        <div
          class="relative flex h-10 w-10 items-center justify-center rounded-xl shadow-md ring-1 ring-white/20 transition group-hover:scale-105"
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
            <h1 class="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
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
      </NuxtLink>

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
        <div v-if="mode === 'journey'" ref="milestoneMenuRef" class="relative">
          <button
            id="journey-milestone-select"
            type="button"
            :aria-label="t.app.currentMilestoneLabel"
            :aria-expanded="milestoneMenuOpen"
            aria-haspopup="listbox"
            @click="toggleMilestoneMenu"
            class="inline-flex items-center gap-2 rounded-xl border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-bold text-indigo-800 dark:text-indigo-200 transition hover:bg-indigo-500/20 cursor-pointer"
          >
            <span class="max-w-[180px] sm:max-w-none truncate">
              {{ t.stages[currentStage] }}{{ activeMilestone?.bossName ? ` (${activeMilestone.bossName})` : '' }}
            </span>
            <span class="rounded-md bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold text-white shrink-0 tabular-nums">
              {{ t.app.levelCapLabel }} {{ activeLevelCap }}
            </span>
            <ChevronDown
              class="h-3.5 w-3.5 text-indigo-400 transition-transform duration-150 shrink-0"
              :class="{ 'rotate-180': milestoneMenuOpen }"
            />
          </button>

          <div
            v-if="milestoneMenuOpen"
            role="listbox"
            class="absolute left-0 sm:right-0 sm:left-auto mt-2 w-80 max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0f1626] p-2 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 z-50"
          >
            <div class="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {{ t.app.currentMilestoneLabel }}
            </div>
            <div class="space-y-0.5">
              <button
                v-for="ms in milestones"
                :key="ms.stageId"
                type="button"
                role="option"
                :aria-selected="ms.stageId === currentStage"
                @click="selectMilestone(ms.stageId)"
                :class="[
                  'w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition cursor-pointer',
                  ms.stageId === currentStage
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80',
                ]"
              >
                <div class="min-w-0">
                  <div class="font-semibold truncate">{{ t.stages[ms.stageId] }}</div>
                  <div
                    v-if="ms.bossName"
                    :class="[
                      'text-[11px] truncate',
                      ms.stageId === currentStage
                        ? 'text-indigo-100'
                        : 'text-slate-500 dark:text-slate-400',
                    ]"
                  >
                    {{ ms.bossName }}
                  </div>
                </div>
                <span class="flex items-center gap-1.5 shrink-0">
                  <span
                    :class="[
                      'rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums',
                      ms.stageId === currentStage
                        ? 'bg-white/20 text-white'
                        : 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
                    ]"
                  >
                    {{ t.team.levelLabel }} {{ ms.levelCap }}
                  </span>
                  <Check v-if="ms.stageId === currentStage" class="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>
        </div>

        <!-- Version Selector (Curated Games Only) -->
        <div ref="versionMenuRef" class="relative">
          <button
            id="game-version-select"
            type="button"
            :aria-label="t.app.versionLabel"
            :aria-expanded="versionMenuOpen"
            aria-haspopup="listbox"
            @click="toggleVersionMenu"
            class="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 px-3 py-1.5 text-sm font-semibold text-slate-800 dark:text-slate-100 shadow-sm transition hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span
              class="h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/25"
              :style="{ backgroundColor: selectedVersion.accentColor }"
            />
            <span>{{ selectedVersion.name }}</span>
            <ChevronDown
              class="h-3.5 w-3.5 text-slate-400 transition-transform duration-150"
              :class="{ 'rotate-180': versionMenuOpen }"
            />
          </button>

          <div
            v-if="versionMenuOpen"
            role="listbox"
            class="absolute right-0 mt-2 w-64 max-h-[70vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0f1626] p-2 shadow-2xl ring-1 ring-black/5 dark:ring-white/10 z-50"
          >
            <div
              v-for="(group, idx) in groupedVersions"
              :key="group.label"
              :class="idx > 0 ? 'mt-2 pt-2 border-t border-slate-100 dark:border-slate-800/80' : ''"
            >
              <div class="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {{ group.label }}
              </div>
              <div class="space-y-0.5">
                <button
                  v-for="v in group.versions"
                  :key="v.id"
                  type="button"
                  role="option"
                  :aria-selected="v.id === selectedVersion.id"
                  @click="selectVersion(v.id)"
                  :class="[
                    'w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs font-semibold transition cursor-pointer',
                    v.id === selectedVersion.id
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80',
                  ]"
                >
                  <span class="flex items-center gap-2 min-w-0">
                    <span
                      class="h-2.5 w-2.5 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/25"
                      :style="{ backgroundColor: v.accentColor }"
                    />
                    <span class="truncate">{{ v.name }}</span>
                  </span>
                  <span class="flex items-center gap-1.5 shrink-0">
                    <span
                      v-if="(teamCountByVersion[v.id] ?? 0) > 0"
                      :class="[
                        'rounded-md px-1.5 py-0.5 text-[10px] font-bold tabular-nums',
                        v.id === selectedVersion.id
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300',
                      ]"
                    >
                      {{ teamCountByVersion[v.id] }}/6
                    </span>
                    <Check v-if="v.id === selectedVersion.id" class="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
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

        <!-- Language Switcher (PT-BR / EN) -->
        <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900 p-0.5 text-[11px] font-bold">
          <NuxtLink
            :to="switchLocalePath('pt-BR')"
            :class="[
              'rounded-lg px-2 py-1 transition',
              locale === 'pt-BR'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
            ]"
          >
            PT
          </NuxtLink>
          <NuxtLink
            :to="switchLocalePath('en')"
            :class="[
              'rounded-lg px-2 py-1 transition',
              locale === 'en'
                ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
            ]"
          >
            EN
          </NuxtLink>
        </div>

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
