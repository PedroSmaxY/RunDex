<script setup lang="ts">
import {
  ArrowRight,
  Check,
  Compass,
  Layers,
  Moon,
  Search,
  Share2,
  Sun,
  Trash2,
  Upload,
  X,
} from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { getPresetsForVersion } from '../data/presets';
import { getStarterIdsForVersion } from '../data/progression';
import { getMilestoneInfo, getMilestonesForVersion } from '../data/progression/milestones';
import {
  DEFAULT_VERSION_ID,
  GAME_VERSIONS,
  getVersionById,
  getVersionShortCode,
} from '../data/versions';
import { useI18n } from '../i18n';
import type { GameVersion, SavedStateV1, SavedVersionData } from '../types';
import {
  getAnimatedVersionSpriteUrl,
  getContrastTextForHex,
  getGenerationSpriteScaleClass,
  getPixelSpriteUrl,
  getVersionSpriteUrl,
} from '../utils/format';
import {
  decodeStateFromHash,
  encodeStateToHash,
  loadSavedState,
  normalizeSavedVersions,
  saveState,
} from '../utils/storage';

const { t, locale } = useI18n();
const { theme, toggleTheme } = useTheme();
const localePath = useLocalePath();

useSeoMeta({
  title: () => t.value.seo.homeTitle,
  ogTitle: () => t.value.seo.homeTitle,
  twitterTitle: () => t.value.seo.homeTitle,
  description: () => t.value.seo.homeDescription,
  ogDescription: () => t.value.seo.homeDescription,
  twitterDescription: () => t.value.seo.homeDescription,
});

const curatedVersions = GAME_VERSIONS.filter((v) => v.curated);

const VERSION_MASCOT_ID: Record<string, number> = {
  red: 6,
  blue: 9,
  yellow: 25,
  gold: 250,
  silver: 249,
  crystal: 245,
  ruby: 383,
  sapphire: 382,
  emerald: 384,
  firered: 6,
  leafgreen: 3,
  diamond: 483,
  pearl: 484,
  platinum: 487,
  heartgold: 250,
  soulsilver: 249,
  black: 643,
  white: 644,
  'black-2': 10022,
  'white-2': 10023,
};

const STARTER_NAMES: Record<number, string> = {
  1: 'Bulbasaur',
  4: 'Charmander',
  7: 'Squirtle',
  25: 'Pikachu',
  152: 'Chikorita',
  155: 'Cyndaquil',
  158: 'Totodile',
  252: 'Treecko',
  255: 'Torchic',
  258: 'Mudkip',
  387: 'Turtwig',
  390: 'Chimchar',
  393: 'Piplup',
  495: 'Snivy',
  498: 'Tepig',
  501: 'Oshawott',
};

const quickStartVersionIds = ['firered', 'emerald', 'platinum', 'heartgold', 'black-2'] as const;
const quickStartVersionId = ref<string>('firered');
const regionFilter = ref<string>('all');
const gameQuery = ref('');
const savedVersions = ref<Record<string, SavedVersionData>>({});
const copiedVersionId = ref<string | null>(null);
const confirmingDeleteId = ref<string | null>(null);
const fileInputRef = ref<HTMLInputElement | null>(null);

const REGIONS = ['Kanto', 'Johto', 'Hoenn', 'Sinnoh', 'Unova'] as const;

const quickStartVersion = computed(() => getVersionById(quickStartVersionId.value));
const quickStartStarters = computed(() => getStarterIdsForVersion(quickStartVersionId.value));

const savedTeamCards = computed(() => {
  return Object.entries(savedVersions.value)
    .filter(([, data]) => data.team.length > 0)
    .map(([verId, data]) => {
      const version = getVersionById(verId);
      const milestones = getMilestonesForVersion(version.id);
      const milestone = getMilestoneInfo(version.id, data.currentStage ?? 'before-gym-1');
      const stageIdx = Math.max(
        0,
        milestones.findIndex((m) => m.stageId === milestone.stageId),
      );
      const progressPct = Math.round(((stageIdx + 1) / Math.max(1, milestones.length)) * 100);
      const isJourney = data.mode === 'journey';
      return {
        version,
        team: data.team,
        isJourney,
        stageId: milestone.stageId,
        bossName: milestone.bossName,
        levelCap: milestone.levelCap,
        progressPct,
      };
    });
});

const filteredVersions = computed(() => {
  const q = gameQuery.value.trim().toLowerCase();
  return curatedVersions.filter((ver) => {
    if (regionFilter.value !== 'all' && !ver.generationLabel.includes(regionFilter.value)) {
      return false;
    }
    if (q) {
      const hay = `${ver.name} ${ver.generationLabel}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
});

const groupedFilteredVersions = computed(() => {
  const groups = new Map<number, GameVersion[]>();
  for (const ver of filteredVersions.value) {
    const list = groups.get(ver.generation) ?? [];
    list.push(ver);
    groups.set(ver.generation, list);
  }
  return Array.from(groups.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([generation, versions]) => ({ generation, versions }));
});

function starterScaleClass(generation: number): string {
  if (generation >= 5) return 'scale-[1.6]';
  if (generation === 4) return 'scale-[1.35]';
  if (generation === 3) return 'scale-[1.12]';
  return 'scale-100';
}

function mascotSpriteUrl(versionId: string): string {
  const id = VERSION_MASCOT_ID[versionId] ?? 25;
  return getAnimatedVersionSpriteUrl(id, versionId);
}

function spriteUrl(pokemonId: number, versionId?: string): string {
  return versionId ? getVersionSpriteUrl(pokemonId, versionId) : getPixelSpriteUrl(pokemonId);
}

function onSpriteError(event: Event, pokemonId: number, versionId?: string) {
  const img = event.target as HTMLImageElement | null;
  if (!img || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = versionId ? getVersionSpriteUrl(pokemonId, versionId) : getPixelSpriteUrl(pokemonId);
}

function buildTeamUrl(versionId: string, members: Array<{ pokemonId: number; moveSlugs: string[] }>): string {
  const hash = encodeStateToHash({
    versionId,
    team: members,
    theme: theme.value,
    locale: locale.value,
  });
  return `${localePath(`/game/${versionId}`)}${hash}`;
}

function starterQuickUrl(versionId: string, starterId: number): string {
  return buildTeamUrl(versionId, [{ pokemonId: starterId, moveSlugs: [] }]);
}

function copySavedShareLink(verId: string, team: SavedVersionData['team']) {
  if (!import.meta.client) return;
  const hash = encodeStateToHash({
    versionId: verId,
    team,
    theme: theme.value,
    locale: locale.value,
  });
  const url = `${window.location.origin}${localePath(`/game/${verId}`)}${hash}`;
  void navigator.clipboard?.writeText(url);
  copiedVersionId.value = verId;
  setTimeout(() => {
    if (copiedVersionId.value === verId) copiedVersionId.value = null;
  }, 2000);
}

function deleteSavedTeam(verId: string) {
  if (!import.meta.client) return;
  const nextVersions: Record<string, SavedVersionData> = { ...savedVersions.value };
  delete nextVersions[verId];
  savedVersions.value = nextVersions;
  confirmingDeleteId.value = null;

  const existing = loadSavedState();
  const remainingVerIds = Object.keys(nextVersions);
  const nextActiveId =
    existing?.versionId === verId
      ? remainingVerIds[0] ?? DEFAULT_VERSION_ID
      : existing?.versionId ?? DEFAULT_VERSION_ID;

  saveState({
    versionId: nextActiveId,
    mode: nextVersions[nextActiveId]?.mode ?? existing?.mode,
    currentStage: nextVersions[nextActiveId]?.currentStage ?? existing?.currentStage,
    considerHms: existing?.considerHms,
    team: nextVersions[nextActiveId]?.team ?? [],
    versions: nextVersions,
    theme: theme.value,
    locale: locale.value,
  });
}

function onImportFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = '';
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result)) as SavedStateV1;
      if (!parsed || typeof parsed.versionId !== 'string' || !Array.isArray(parsed.team)) return;
      const target = getVersionById(parsed.versionId);
      const url = buildTeamUrl(
        target.id,
        parsed.team.slice(0, 6).map((m) => ({
          pokemonId: m.pokemonId,
          moveSlugs: Array.isArray(m.moveSlugs) ? m.moveSlugs : [],
        })),
      );
      void navigateTo(url);
    } catch {
      // Ignore malformed JSON files
    }
  };
  reader.readAsText(file);
}

onMounted(() => {
  const hashState = decodeStateFromHash(window.location.hash);
  if (hashState?.versionId) {
    const target = getVersionById(hashState.versionId);
    void navigateTo(`${localePath(`/game/${target.id}`)}${window.location.hash}`, { replace: true });
    return;
  }

  savedVersions.value = normalizeSavedVersions(loadSavedState());
});
</script>

<template>
  <div class="min-h-screen flex flex-col rd-canvas">
    <!-- Header -->
    <header class="sticky top-0 z-30 border-b-2 border-[var(--rd-border)] bg-[var(--rd-surface)]/95 backdrop-blur-md">
      <div class="h-1 w-full bg-[var(--rd-accent)]" />
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div class="flex items-center gap-3">
          <div class="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] text-[var(--rd-ink)]">
            <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none">
              <path d="M4 12a8 8 0 0 1 16 0" fill="var(--rd-accent)" />
              <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" />
              <path d="M4 12h5.2m5.6 0H20" stroke="currentColor" stroke-width="2" />
              <circle cx="12" cy="12" r="2.6" fill="var(--rd-surface)" stroke="currentColor" stroke-width="2" />
            </svg>
          </div>
          <div class="flex items-baseline gap-2.5">
            <h1 class="font-display text-xl font-extrabold tracking-tight text-[var(--rd-ink)] leading-none">
              Run<span class="text-[var(--rd-accent)]">Dex</span>
            </h1>
            <p class="hidden sm:block text-xs text-[var(--rd-muted)]">{{ t.app.subtitle }}</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <input
            ref="fileInputRef"
            type="file"
            accept="application/json"
            class="hidden"
            @change="onImportFileChange"
          />
          <button
            type="button"
            @click="fileInputRef?.click()"
            class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
            :title="t.app.importJson"
          >
            <Upload class="h-3.5 w-3.5" />
            <span class="hidden sm:inline">{{ t.app.importJson }}</span>
          </button>

          <span class="h-5 w-px bg-[var(--rd-border-soft)]" aria-hidden="true" />

          <LanguageSwitcher />

          <button
            type="button"
            @click="toggleTheme"
            class="inline-flex items-center justify-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] p-2 text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
            :title="theme === 'dark' ? t.app.themeLight : t.app.themeDark"
            :aria-label="theme === 'dark' ? t.app.themeLight : t.app.themeDark"
          >
            <Sun v-if="theme === 'dark'" class="h-4 w-4 text-amber-400" />
            <Moon v-else class="h-4 w-4 text-[var(--rd-ink)]" />
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto w-full max-w-6xl flex-1 space-y-10 px-4 py-8 sm:px-6">
      <!-- Top Launchpad: Hero + Quick Start with Starter -->
      <section class="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div class="lg:col-span-6 rd-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div class="space-y-3">
            <h2 class="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--rd-ink)] leading-tight">
              {{ t.home.heroTitle }}
            </h2>
            <p class="text-sm sm:text-base text-[var(--rd-muted)] leading-relaxed">
              {{ t.home.heroSubtitle }}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1 text-xs font-semibold text-[var(--rd-ink)]">
              <Compass class="h-3.5 w-3.5 text-[#DC2626]" />
              {{ t.home.pillJourney }}
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1 text-xs font-semibold text-[var(--rd-ink)]">
              <Layers class="h-3.5 w-3.5 text-[#059669]" />
              {{ t.home.pillPresets }}
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1 text-xs font-semibold text-[var(--rd-ink)]">
              <ArrowRight class="h-3.5 w-3.5 text-[#0284C7]" />
              {{ t.home.pillRoutes }}
            </span>
          </div>
        </div>

        <!-- Quick Start by Starter -->
        <div class="lg:col-span-6 rd-card rounded-2xl overflow-hidden flex flex-col">
          <div
            class="h-1.5 w-full transition-colors"
            :style="{ backgroundColor: quickStartVersion.accentColor }"
          />
          <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
            <div class="space-y-1">
              <h2 class="font-display text-lg font-extrabold text-[var(--rd-ink)]">
                {{ t.home.quickStartTitle }}
              </h2>
              <p class="text-xs text-[var(--rd-muted)]">
                {{ t.home.quickStartSubtitle }}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5">
              <button
                v-for="verId in quickStartVersionIds"
                :key="verId"
                type="button"
                @click="quickStartVersionId = verId"
                :class="[
                  'rounded-lg border-2 px-2.5 py-1 text-xs font-bold transition cursor-pointer',
                  quickStartVersionId === verId
                    ? 'border-[var(--rd-border)] shadow-xs'
                    : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
                ]"
                :style="
                  quickStartVersionId === verId
                    ? {
                        backgroundColor: getVersionById(verId).accentColor,
                        color: getContrastTextForHex(getVersionById(verId).accentColor),
                      }
                    : undefined
                "
              >
                {{ getVersionById(verId).name }}
              </button>
            </div>

            <div class="grid grid-cols-3 gap-2 sm:gap-2.5">
              <NuxtLink
                v-for="starterId in quickStartStarters"
                :key="starterId"
                :to="starterQuickUrl(quickStartVersion.id, starterId)"
                class="group rd-inset rounded-xl p-2.5 sm:p-3 flex flex-col items-center justify-center gap-1 transition hover:border-[var(--rd-border)] hover:-translate-y-0.5 text-center"
              >
                <div class="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center transition-transform duration-150 group-hover:scale-110">
                  <img
                    :src="spriteUrl(starterId, quickStartVersion.id)"
                    :alt="STARTER_NAMES[starterId] ?? `#${starterId}`"
                    loading="lazy"
                    :class="[
                      'h-full w-full object-contain',
                      starterScaleClass(quickStartVersion.generation),
                    ]"
                    @error="onSpriteError($event, starterId)"
                  />
                </div>
                <span class="font-display text-xs font-bold text-[var(--rd-ink)] leading-tight">
                  {{ STARTER_NAMES[starterId] ?? `#${String(starterId).padStart(3, '0')}` }}
                </span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>

      <!-- Continue Saved Campaigns (Client-hydrated, with inline Delete) -->
      <section v-if="savedTeamCards.length > 0" class="space-y-4">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-display text-lg font-extrabold text-[var(--rd-ink)]">
            {{ t.home.savedTeamsTitle }}
          </h2>
          <span class="font-mono-data text-xs font-semibold text-[var(--rd-muted)]">
            {{ savedTeamCards.length }}
          </span>
        </div>

        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="item in savedTeamCards"
            :key="item.version.id"
            class="rd-card rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div class="h-1.5 w-full" :style="{ backgroundColor: item.version.accentColor }" />
            <div class="p-4 flex flex-col justify-between gap-3.5 flex-1">
              <div class="space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span
                      class="rounded-md px-1.5 py-0.5 font-mono-data text-[11px] font-bold shrink-0"
                      :style="{
                        backgroundColor: item.version.accentColor,
                        color: getContrastTextForHex(item.version.accentColor),
                      }"
                    >
                      {{ getVersionShortCode(item.version.id, item.version.name) }}
                    </span>
                    <span class="font-display font-bold text-sm text-[var(--rd-ink)] truncate">
                      Pokémon {{ item.version.name }}
                    </span>
                  </div>
                  <span class="rounded-md bg-[var(--rd-inset)] border border-[var(--rd-border-soft)] px-2 py-0.5 font-mono-data text-[11px] font-bold text-[var(--rd-ink)]">
                    {{ item.team.length }}/6
                  </span>
                </div>

                <!-- Milestone (Journey Mode) OR Free Mode badge -->
                <div v-if="item.isJourney" class="space-y-1">
                  <div class="flex items-center justify-between font-mono-data text-[11px] text-[var(--rd-muted)]">
                    <span class="truncate">
                      {{
                        t.home.savedMilestoneLabel
                          .replace('{boss}', item.bossName ?? '')
                          .replace('{cap}', String(item.levelCap))
                      }}
                    </span>
                    <span>{{ item.progressPct }}%</span>
                  </div>
                  <div class="h-1.5 w-full overflow-hidden rounded-full bg-[var(--rd-inset)]">
                    <div
                      class="h-full rounded-full transition-all"
                      :style="{
                        width: `${item.progressPct}%`,
                        backgroundColor: item.version.accentColor,
                      }"
                    />
                  </div>
                </div>
                <div v-else class="flex items-center gap-1.5">
                  <span class="inline-flex items-center gap-1 rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-0.5 font-mono-data text-[11px] font-semibold text-[var(--rd-muted)]">
                    <Layers class="h-3 w-3" />
                    {{ t.app.modeFree }}
                  </span>
                </div>
              </div>

              <!-- Team Sprites -->
              <div class="grid grid-cols-6 gap-1 rounded-xl bg-[var(--rd-inset)] p-1.5 border border-[var(--rd-border-soft)]">
                <div
                  v-for="idx in 6"
                  :key="idx"
                  class="flex h-10 items-center justify-center overflow-hidden rounded-lg bg-[var(--rd-surface)]/80"
                >
                  <img
                    v-if="item.team[idx - 1]"
                    :src="spriteUrl(item.team[idx - 1].pokemonId, item.version.id)"
                    :alt="`#${item.team[idx - 1].pokemonId}`"
                    loading="lazy"
                    :class="[
                      'h-10 w-10 object-contain',
                      getGenerationSpriteScaleClass(item.version.generation),
                    ]"
                    @error="onSpriteError($event, item.team[idx - 1].pokemonId)"
                  />
                  <span v-else class="font-mono-data text-[11px] text-[var(--rd-muted)]/50">—</span>
                </div>
              </div>

              <!-- Actions (with inline delete confirmation) -->
              <div class="flex items-center justify-between gap-2 pt-1">
                <div v-if="confirmingDeleteId === item.version.id" class="flex items-center gap-1.5">
                  <button
                    type="button"
                    @click="deleteSavedTeam(item.version.id)"
                    class="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-rose-500 cursor-pointer"
                  >
                    {{ t.home.savedDeleteConfirm }}
                  </button>
                  <button
                    type="button"
                    @click="confirmingDeleteId = null"
                    class="rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-1.5 text-xs font-semibold text-[var(--rd-muted)] hover:text-[var(--rd-ink)] cursor-pointer"
                  >
                    {{ t.team.cancel }}
                  </button>
                </div>

                <div v-else class="flex items-center gap-1.5">
                  <button
                    type="button"
                    @click="copySavedShareLink(item.version.id, item.team)"
                    class="inline-flex items-center gap-1 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1.5 text-xs font-semibold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
                  >
                    <Check v-if="copiedVersionId === item.version.id" class="h-3.5 w-3.5 text-emerald-500" />
                    <Share2 v-else class="h-3.5 w-3.5" />
                    <span>{{ copiedVersionId === item.version.id ? t.home.savedShareCopied : t.app.shareLink }}</span>
                  </button>

                  <button
                    type="button"
                    @click="confirmingDeleteId = item.version.id"
                    class="inline-flex items-center justify-center rounded-lg border border-rose-500/35 bg-rose-500/10 p-1.5 text-rose-600 dark:text-rose-400 transition hover:bg-rose-500/20 cursor-pointer"
                    :title="t.home.savedDeleteBtn"
                    :aria-label="t.home.savedDeleteBtn"
                  >
                    <Trash2 class="h-3.5 w-3.5" />
                  </button>
                </div>

                <NuxtLink
                  :to="localePath(`/game/${item.version.id}`)"
                  class="rd-btn-tactile inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold"
                  :style="{
                    backgroundColor: item.version.accentColor,
                    color: getContrastTextForHex(item.version.accentColor),
                  }"
                >
                  <span>{{ t.home.savedTeamsContinue }}</span>
                  <ArrowRight class="h-3.5 w-3.5" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Collectible Cartridges Grouped by Generation -->
      <section id="section-games" class="space-y-6 scroll-mt-20">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 class="font-display text-lg font-extrabold text-[var(--rd-ink)]">
              {{ t.home.chooseGameTitle }}
            </h2>
            <p class="text-xs sm:text-sm text-[var(--rd-muted)]">
              {{ t.home.chooseGameSubtitle }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <div class="flex flex-wrap gap-1">
              <button
                type="button"
                @click="regionFilter = 'all'"
                :class="[
                  'rounded-lg border-2 px-2.5 py-1 font-mono-data text-xs font-bold transition cursor-pointer',
                  regionFilter === 'all'
                    ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
                    : 'border-[var(--rd-border-soft)] bg-[var(--rd-surface)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
                ]"
              >
                {{ t.home.regionAll }}
              </button>
              <button
                v-for="reg in REGIONS"
                :key="reg"
                type="button"
                @click="regionFilter = reg"
                :class="[
                  'rounded-lg border-2 px-2.5 py-1 font-mono-data text-xs font-bold transition cursor-pointer',
                  regionFilter === reg
                    ? 'border-[var(--rd-border)] bg-[var(--rd-ink)] text-[var(--rd-surface)]'
                    : 'border-[var(--rd-border-soft)] bg-[var(--rd-surface)] text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
                ]"
              >
                {{ reg }}
              </button>
            </div>

            <div class="relative w-full sm:w-auto">
              <Search class="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--rd-muted)]" />
              <input
                v-model="gameQuery"
                type="text"
                :placeholder="t.home.searchGamePlaceholder"
                class="w-full sm:w-44 rounded-lg border-2 border-[var(--rd-border-soft)] bg-[var(--rd-surface)] py-1.5 pl-8 pr-7 text-base sm:text-xs font-medium text-[var(--rd-ink)] placeholder:text-[var(--rd-muted)] focus:border-[var(--rd-border)] focus:outline-none"
              />
              <button
                v-if="gameQuery"
                type="button"
                @click="gameQuery = ''"
                class="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--rd-muted)] hover:text-[var(--rd-ink)] cursor-pointer"
                :aria-label="t.filters.clearFilters"
              >
                <X class="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div
          v-if="groupedFilteredVersions.length === 0"
          class="rd-card-soft rounded-2xl p-8 text-center text-sm text-[var(--rd-muted)]"
        >
          {{ t.home.noGamesFound }}
        </div>

        <div v-else class="space-y-7">
          <div v-for="group in groupedFilteredVersions" :key="group.generation" class="space-y-3">
            <div class="flex items-center gap-3">
              <h3 class="font-mono-data text-xs font-extrabold uppercase tracking-wider text-[var(--rd-muted)] shrink-0">
                {{ t.home.generationLabel.replace('{gen}', String(group.generation)) }}
              </h3>
              <span class="h-px flex-1 bg-[var(--rd-border-soft)]" aria-hidden="true" />
            </div>

            <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              <NuxtLink
                v-for="ver in group.versions"
                :key="ver.id"
                :to="localePath(`/game/${ver.id}`)"
                class="group rd-card rounded-xl overflow-hidden transition hover:-translate-y-0.5 flex flex-col"
              >
                <div class="flex items-center justify-between border-b border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-3 py-1.5">
                  <span class="h-1 w-7 rounded-full bg-[var(--rd-muted)]/30" />
                  <span class="font-mono-data text-[11px] font-bold text-[var(--rd-muted)]">
                    {{ ver.generationLabel.split('·')[1]?.trim() ?? ver.generationLabel }}
                  </span>
                </div>

                <div class="flex flex-1 flex-col justify-between gap-2.5 p-3">
                  <div
                    class="relative flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 overflow-hidden border border-black/15"
                    :style="{
                      backgroundColor: ver.accentColor,
                      backgroundImage: 'radial-gradient(circle at 86% 45%, rgba(255,255,255,0.24), transparent 55%)',
                      color: getContrastTextForHex(ver.accentColor),
                    }"
                  >
                    <svg
                      viewBox="0 0 64 64"
                      class="pointer-events-none absolute -right-2 -bottom-3 h-20 w-20 opacity-15"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="3"
                      aria-hidden="true"
                    >
                      <circle cx="32" cy="32" r="24" />
                      <path d="M8 32h16m16 0h16" />
                      <circle cx="32" cy="32" r="7" />
                    </svg>

                    <div class="min-w-0 z-10">
                      <span class="block font-display text-sm font-extrabold truncate leading-tight">
                        {{ ver.name }}
                      </span>
                      <span class="font-mono-data text-[11px] font-bold">
                        {{ getVersionShortCode(ver.id, ver.name) }}
                      </span>
                    </div>
                    <img
                      :src="mascotSpriteUrl(ver.id)"
                      :alt="ver.name"
                      loading="lazy"
                      class="relative z-10 h-14 w-14 shrink-0 object-contain pixelated drop-shadow-sm transition-transform group-hover:scale-110"
                      @error="onSpriteError($event, VERSION_MASCOT_ID[ver.id] ?? 25, ver.id)"
                    />
                  </div>

                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-0.5">
                      <span
                        v-for="sid in getStarterIdsForVersion(ver.id)"
                        :key="sid"
                        class="flex h-8 w-8 items-center justify-center overflow-hidden"
                      >
                        <img
                          :src="spriteUrl(sid, ver.id)"
                          :alt="STARTER_NAMES[sid] ?? `#${sid}`"
                          loading="lazy"
                          :class="[
                            'h-full w-full object-contain pixelated',
                            starterScaleClass(ver.generation),
                          ]"
                          @error="onSpriteError($event, sid)"
                        />
                      </span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span
                        v-if="savedVersions[ver.id]?.team?.length"
                        class="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono-data text-[11px] font-bold text-emerald-700 dark:text-emerald-300"
                      >
                        {{ savedVersions[ver.id].team.length }}/6
                      </span>
                      <span class="font-mono-data text-[11px] font-semibold text-[var(--rd-muted)]">
                        {{ t.home.presetsCount.replace('{count}', String(getPresetsForVersion(ver.id).length)) }}
                      </span>
                    </div>
                  </div>
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </main>

    <!-- Tactile Editorial Footer -->
    <footer class="mt-8 border-t-2 border-[var(--rd-border)] bg-[var(--rd-surface)]">
      <div class="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div class="flex items-center gap-3">
          <div class="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] text-[var(--rd-ink)]">
            <svg viewBox="0 0 24 24" class="h-4 w-4" fill="none">
              <path d="M4 12a8 8 0 0 1 16 0" fill="var(--rd-accent)" />
              <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" />
              <path d="M4 12h5.2m5.6 0H20" stroke="currentColor" stroke-width="2" />
              <circle cx="12" cy="12" r="2.6" fill="var(--rd-surface)" stroke="currentColor" stroke-width="2" />
            </svg>
          </div>
          <div>
            <div class="font-display text-sm font-extrabold text-[var(--rd-ink)] leading-none">
              Run<span class="text-[var(--rd-accent)]">Dex</span>
            </div>
            <p class="mt-0.5 text-xs text-[var(--rd-muted)]">{{ t.app.subtitle }}</p>
          </div>
        </div>

        <p class="text-[11px] text-[var(--rd-muted)] md:text-right">{{ t.app.footerNote }}</p>
      </div>
    </footer>
  </div>
</template>
