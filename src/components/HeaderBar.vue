<script setup lang="ts">
import { Check, ChevronDown, Compass, Download, Layers, Moon, MoreHorizontal, Share2, Sun, Trash2, Upload } from 'lucide-vue-next';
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
const moreMenuOpen = ref(false);
const moreMenuRef = ref<HTMLElement | null>(null);
const groupedVersions = getVersionsGroupedByGeneration(true);
const milestones = computed(() => getMilestonesForVersion(props.selectedVersion.id));
const activeMilestone = computed(
  () => milestones.value.find((m) => m.stageId === props.currentStage) ?? milestones.value[0],
);

function toggleVersionMenu() {
  milestoneMenuOpen.value = false;
  moreMenuOpen.value = false;
  versionMenuOpen.value = !versionMenuOpen.value;
}

function toggleMilestoneMenu() {
  versionMenuOpen.value = false;
  moreMenuOpen.value = false;
  milestoneMenuOpen.value = !milestoneMenuOpen.value;
}

function toggleMoreMenu() {
  versionMenuOpen.value = false;
  milestoneMenuOpen.value = false;
  moreMenuOpen.value = !moreMenuOpen.value;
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
  if (moreMenuRef.value && !moreMenuRef.value.contains(target)) {
    moreMenuOpen.value = false;
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    versionMenuOpen.value = false;
    milestoneMenuOpen.value = false;
    moreMenuOpen.value = false;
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
      <NuxtLink :to="localePath('/')" class="order-1 group flex items-center gap-2.5 focus:outline-none">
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

      <!-- Mode Switcher + Milestone Selector (Row 2 on mobile, inline on desktop) -->
      <div class="order-3 lg:order-2 flex w-full flex-col gap-2 lg:ml-auto lg:w-auto lg:flex-row lg:items-center">
        <!-- Free vs Live Journey Toggle -->
        <div class="grid w-full grid-cols-2 rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] p-0.5 lg:inline-flex lg:w-auto">
          <button
            type="button"
            @click="emit('changeMode', 'free')"
            :class="[
              'inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition cursor-pointer',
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
              'inline-flex items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-bold transition cursor-pointer',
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
        <div v-if="mode === 'journey'" ref="milestoneMenuRef" class="relative w-full lg:w-auto">
          <button
            id="journey-milestone-select"
            type="button"
            :aria-label="t.app.currentMilestoneLabel"
            :aria-expanded="milestoneMenuOpen"
            aria-haspopup="listbox"
            @click="toggleMilestoneMenu"
            class="inline-flex w-full items-center justify-between gap-2 rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] px-3 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:bg-[var(--rd-surface)] cursor-pointer lg:w-auto lg:justify-start"
          >
            <span class="truncate">
              {{ t.stages[currentStage] }}{{ activeMilestone?.bossName ? ` (${activeMilestone.bossName})` : '' }}
            </span>
            <span class="flex items-center gap-1.5 shrink-0">
              <span
                class="rounded bg-[var(--rd-accent)] px-1.5 py-0.5 font-mono-data text-[10px] font-bold text-[var(--rd-accent-fg)] shrink-0"
              >
                {{ t.app.levelCapLabel }} {{ activeLevelCap }}
              </span>
              <ChevronDown
                class="h-3.5 w-3.5 text-[var(--rd-muted)] transition-transform duration-150 shrink-0"
                :class="{ 'rotate-180': milestoneMenuOpen }"
              />
            </span>
          </button>

          <div
            v-if="milestoneMenuOpen"
            role="listbox"
            class="rd-card absolute left-0 right-0 lg:left-auto lg:right-0 mt-2 lg:w-80 max-h-[70svh] overflow-y-auto overscroll-contain rounded-xl p-2 z-50"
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

      </div>

      <!-- Version Selector + Actions (Row 1 right on mobile, right side on desktop) -->
      <div class="order-2 lg:order-3 flex items-center gap-2 ml-auto lg:ml-0">
        <!-- Version Selector (Curated Games Only) -->
        <div ref="versionMenuRef" class="relative">
          <button
            id="game-version-select"
            type="button"
            :aria-label="t.app.versionLabel"
            :aria-expanded="versionMenuOpen"
            aria-haspopup="listbox"
            @click="toggleVersionMenu"
            class="rd-btn-tactile inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold cursor-pointer"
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
            class="rd-card absolute right-0 mt-2 w-64 max-w-[calc(100vw-1.5rem)] max-h-[70svh] overflow-y-auto overscroll-contain rounded-xl p-2 z-50"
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

        <!-- Desktop Utility Actions (hidden on mobile; grouped inside "..." menu below) -->
        <div class="hidden lg:flex items-center gap-2">
          <button
            type="button"
            :disabled="teamCount === 0"
            @click="emit('shareTeam')"
            class="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] disabled:opacity-40 cursor-pointer"
            :title="t.app.shareLink"
          >
            <Check v-if="copiedLink" class="h-3.5 w-3.5 text-emerald-500" />
            <Share2 v-else class="h-3.5 w-3.5" />
            <span>{{ copiedLink ? t.app.copiedLink : t.app.shareLink }}</span>
          </button>

          <button
            type="button"
            :disabled="teamCount === 0"
            @click="emit('exportTeam')"
            class="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] disabled:opacity-40 cursor-pointer"
            :title="t.app.exportJson"
          >
            <Download class="h-3.5 w-3.5" />
            <span>{{ t.app.exportJson }}</span>
          </button>

          <button
            type="button"
            @click="fileInputRef?.click()"
            class="inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
            :title="t.app.importJson"
          >
            <Upload class="h-3.5 w-3.5" />
            <span>{{ t.app.importJson }}</span>
          </button>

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

        <!-- Mobile Overflow Menu ("...") -->
        <div ref="moreMenuRef" class="relative lg:hidden">
          <button
            type="button"
            @click="toggleMoreMenu"
            :aria-expanded="moreMenuOpen"
            :aria-label="t.app.moreActions"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
          >
            <MoreHorizontal class="h-4 w-4" />
          </button>

          <div
            v-if="moreMenuOpen"
            class="rd-card absolute right-0 mt-2 w-56 max-w-[calc(100vw-1.5rem)] rounded-xl p-2 z-50 space-y-1"
          >
            <button
              type="button"
              :disabled="teamCount === 0"
              @click="emit('shareTeam'); moreMenuOpen = false"
              class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-bold text-[var(--rd-ink)] hover:bg-[var(--rd-inset)] disabled:opacity-40 cursor-pointer"
            >
              <Check v-if="copiedLink" class="h-4 w-4 text-emerald-500 shrink-0" />
              <Share2 v-else class="h-4 w-4 text-[var(--rd-muted)] shrink-0" />
              <span>{{ copiedLink ? t.app.copiedLink : t.app.shareLink }}</span>
            </button>

            <button
              type="button"
              :disabled="teamCount === 0"
              @click="emit('exportTeam'); moreMenuOpen = false"
              class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-bold text-[var(--rd-ink)] hover:bg-[var(--rd-inset)] disabled:opacity-40 cursor-pointer"
            >
              <Download class="h-4 w-4 text-[var(--rd-muted)] shrink-0" />
              <span>{{ t.app.exportJson }}</span>
            </button>

            <button
              type="button"
              @click="fileInputRef?.click(); moreMenuOpen = false"
              class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-bold text-[var(--rd-ink)] hover:bg-[var(--rd-inset)] cursor-pointer"
            >
              <Upload class="h-4 w-4 text-[var(--rd-muted)] shrink-0" />
              <span>{{ t.app.importJson }}</span>
            </button>

            <div class="my-1 border-t border-[var(--rd-border-soft)]" />

            <button
              type="button"
              @click="emit('toggleTheme'); moreMenuOpen = false"
              class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-bold text-[var(--rd-ink)] hover:bg-[var(--rd-inset)] cursor-pointer"
            >
              <Sun v-if="theme === 'dark'" class="h-4 w-4 text-amber-400 shrink-0" />
              <Moon v-else class="h-4 w-4 text-[var(--rd-muted)] shrink-0" />
              <span>{{ theme === 'dark' ? t.app.themeLight : t.app.themeDark }}</span>
            </button>

            <div class="flex items-center justify-between px-3 py-1.5">
              <LanguageSwitcher />
            </div>

            <div class="my-1 border-t border-[var(--rd-border-soft)]" />

            <button
              type="button"
              :disabled="teamCount === 0"
              @click="emit('clearTeam'); moreMenuOpen = false"
              class="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 disabled:opacity-40 cursor-pointer"
            >
              <Trash2 class="h-4 w-4 shrink-0" />
              <span>{{ t.app.clearTeam }}</span>
            </button>
          </div>
        </div>

        <input
          ref="fileInputRef"
          type="file"
          accept="application/json"
          class="hidden"
          @change="onFileChange"
        />
      </div>
    </div>
  </header>
</template>
