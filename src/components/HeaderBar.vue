<script setup lang="ts">
import { Check, ChevronDown, Compass, Download, Layers, Moon, Share2, Sun, Trash2, Upload } from 'lucide-vue-next';
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { getMilestonesForVersion } from '../data/progression/milestones';
import { getVersionShortCode, getVersionsGroupedByGeneration } from '../data/versions';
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

const { t } = useI18n();
const localePath = useLocalePath();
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

function contrastTextForHex(hex: string): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return '#FFFFFF';
  const toLinear = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const r = toLinear(parseInt(clean.slice(0, 2), 16));
  const g = toLinear(parseInt(clean.slice(2, 4), 16));
  const b = toLinear(parseInt(clean.slice(4, 6), 16));
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const whiteContrast = 1.05 / (L + 0.05);
  const darkContrast = (L + 0.05) / 0.058;
  return darkContrast >= whiteContrast ? '#0F172A' : '#FFFFFF';
}
</script>

<template>
  <header class="lg:sticky lg:top-0 z-30 border-b-2 border-[var(--rd-border)] bg-[var(--rd-surface)]/95 backdrop-blur-md">
    <div class="h-1 w-full bg-[var(--rd-accent)]" />
    <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-6">
      <!-- Brand (links back to Home Hub) -->
      <NuxtLink :to="localePath('/')" class="group flex items-center gap-2.5 focus:outline-none">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] text-[var(--rd-ink)] transition group-hover:scale-105">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none">
            <path d="M4 12a8 8 0 0 1 16 0" fill="var(--rd-accent)" />
            <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" />
            <path d="M4 12h5.2m5.6 0H20" stroke="currentColor" stroke-width="2" />
            <circle cx="12" cy="12" r="2.6" fill="var(--rd-surface)" stroke="currentColor" stroke-width="2" />
          </svg>
        </div>
        <div>
          <h1 class="font-display text-lg font-extrabold tracking-tight text-[var(--rd-ink)] leading-none">
            Run<span class="text-[var(--rd-accent)]">Dex</span>
          </h1>
          <p class="mt-0.5 text-[11px] text-[var(--rd-muted)] hidden sm:block">{{ selectedVersion.generationLabel }}</p>
        </div>
      </NuxtLink>

      <!-- Mode Switcher + Version Selector + Actions -->
      <div class="flex flex-wrap items-center gap-2">
        <!-- Free vs Live Journey Toggle -->
        <div class="inline-flex rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] p-0.5">
          <button
            type="button"
            @click="emit('changeMode', 'free')"
            :class="[
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition cursor-pointer',
              mode === 'free'
                ? 'bg-[var(--rd-surface)] text-[var(--rd-ink)] shadow-xs'
                : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
            ]"
          >
            <Layers class="h-3.5 w-3.5" />
            {{ t.app.modeFree }}
          </button>
          <button
            type="button"
            @click="emit('changeMode', 'journey')"
            :class="[
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition cursor-pointer',
              mode === 'journey'
                ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)] shadow-xs'
                : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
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
            class="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] px-3 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:bg-[var(--rd-surface)] cursor-pointer"
          >
            <span class="max-w-[180px] sm:max-w-none truncate">
              {{ t.stages[currentStage] }}{{ activeMilestone?.bossName ? ` (${activeMilestone.bossName})` : '' }}
            </span>
            <span
              class="rounded bg-[var(--rd-accent)] px-1.5 py-0.5 font-mono-data text-[10px] font-bold text-[var(--rd-accent-fg)] shrink-0"
            >
              {{ t.app.levelCapLabel }} {{ activeLevelCap }}
            </span>
            <ChevronDown
              class="h-3.5 w-3.5 text-[var(--rd-muted)] transition-transform duration-150 shrink-0"
              :class="{ 'rotate-180': milestoneMenuOpen }"
            />
          </button>

          <div
            v-if="milestoneMenuOpen"
            role="listbox"
            class="rd-card absolute left-0 sm:right-0 sm:left-auto mt-2 w-80 max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto rounded-xl p-2 z-50"
          >
            <div class="px-2.5 py-1 font-mono-data text-[10px] font-bold uppercase tracking-wider text-[var(--rd-muted)]">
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
                  'w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition cursor-pointer',
                  ms.stageId === currentStage
                    ? 'shadow-xs'
                    : 'text-[var(--rd-ink)] hover:bg-[var(--rd-inset)]',
                ]"
                :style="
                  ms.stageId === currentStage
                    ? {
                        backgroundColor: selectedVersion.accentColor,
                        color: contrastTextForHex(selectedVersion.accentColor),
                      }
                    : undefined
                "
              >
                <div class="min-w-0">
                  <div class="font-bold truncate">{{ t.stages[ms.stageId] }}</div>
                  <div
                    v-if="ms.bossName"
                    :class="[
                      'text-[11px] truncate',
                      ms.stageId === currentStage ? 'opacity-85' : 'text-[var(--rd-muted)]',
                    ]"
                  >
                    {{ ms.bossName }}
                  </div>
                </div>
                <span class="flex items-center gap-1.5 shrink-0">
                  <span
                    :class="[
                      'rounded px-1.5 py-0.5 font-mono-data text-[10px] font-bold',
                      ms.stageId === currentStage
                        ? 'bg-black/20'
                        : 'bg-[var(--rd-inset)] text-[var(--rd-ink)] border border-[var(--rd-border-soft)]',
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
            class="rd-btn-tactile inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-bold cursor-pointer"
            :style="{
              backgroundColor: selectedVersion.accentColor,
              color: contrastTextForHex(selectedVersion.accentColor),
            }"
          >
            <span>{{ selectedVersion.name }}</span>
            <ChevronDown
              class="h-3.5 w-3.5 opacity-80 transition-transform duration-150"
              :class="{ 'rotate-180': versionMenuOpen }"
            />
          </button>

          <div
            v-if="versionMenuOpen"
            role="listbox"
            class="rd-card absolute left-0 sm:left-auto sm:right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto rounded-xl p-2 z-50"
          >
            <div
              v-for="(group, idx) in groupedVersions"
              :key="group.label"
              :class="idx > 0 ? 'mt-2 pt-2 border-t border-[var(--rd-border-soft)]' : ''"
            >
              <div class="px-2.5 py-1 font-mono-data text-[10px] font-bold uppercase tracking-wider text-[var(--rd-muted)]">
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
                    'w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition cursor-pointer',
                    v.id === selectedVersion.id
                      ? 'shadow-xs'
                      : 'text-[var(--rd-ink)] hover:bg-[var(--rd-inset)]',
                  ]"
                  :style="
                    v.id === selectedVersion.id
                      ? {
                          backgroundColor: v.accentColor,
                          color: contrastTextForHex(v.accentColor),
                        }
                      : undefined
                  "
                >
                  <span class="flex items-center gap-2 min-w-0">
                    <span
                      class="inline-flex w-7 justify-center rounded px-1 py-0.5 font-mono-data text-[10px] font-extrabold shrink-0 border border-black/15"
                      :style="{
                        backgroundColor: v.accentColor,
                        color: contrastTextForHex(v.accentColor),
                      }"
                    >
                      {{ getVersionShortCode(v.id, v.name) }}
                    </span>
                    <span class="truncate">{{ v.name }}</span>
                  </span>
                  <span class="flex items-center gap-1.5 shrink-0">
                    <span
                      v-if="(teamCountByVersion[v.id] ?? 0) > 0"
                      :class="[
                        'rounded px-1.5 py-0.5 font-mono-data text-[10px] font-bold',
                        v.id === selectedVersion.id
                          ? 'bg-black/20'
                          : 'bg-[var(--rd-inset)] text-[var(--rd-muted)]',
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
          class="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] disabled:opacity-40 cursor-pointer"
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
          class="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] disabled:opacity-40 cursor-pointer"
          :title="t.app.exportJson"
        >
          <Download class="h-3.5 w-3.5" />
          <span class="hidden lg:inline">{{ t.app.exportJson }}</span>
        </button>

        <button
          type="button"
          @click="fileInputRef?.click()"
          class="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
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
          class="inline-flex items-center gap-1.5 rounded-lg border-2 border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 transition hover:bg-rose-500/20 disabled:opacity-40 cursor-pointer"
          :title="t.app.clearTeam"
        >
          <Trash2 class="h-3.5 w-3.5" />
        </button>

        <LanguageSwitcher />

        <button
          type="button"
          @click="emit('toggleTheme')"
          class="inline-flex items-center justify-center rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] p-2 text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
          :title="theme === 'dark' ? t.app.themeLight : t.app.themeDark"
          :aria-label="theme === 'dark' ? t.app.themeLight : t.app.themeDark"
        >
          <Sun v-if="theme === 'dark'" class="h-4 w-4 text-amber-400" />
          <Moon v-else class="h-4 w-4 text-[var(--rd-ink)]" />
        </button>
      </div>
    </div>
  </header>
</template>
