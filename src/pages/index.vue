<script setup lang="ts">
import { ArrowRight, Compass, Layers, Map as MapIcon, Moon, Sparkles, Sun } from 'lucide-vue-next';
import { computed, onMounted, ref } from 'vue';
import { getPresetsForVersion } from '../data/presets';
import { getVersionById, getVersionsGroupedByGeneration } from '../data/versions';
import { useI18n } from '../i18n';
import type { SavedVersionData } from '../types';
import { decodeStateFromHash, loadSavedState, normalizeSavedVersions } from '../utils/storage';

const { t, locale } = useI18n();
const { theme, toggleTheme } = useTheme();
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();

useSeoMeta({
  title: () => t.value.seo.homeTitle,
  ogTitle: () => t.value.seo.homeTitle,
  description: () => t.value.seo.homeDescription,
  ogDescription: () => t.value.seo.homeDescription,
});

const groupedVersions = getVersionsGroupedByGeneration(true);
const savedVersions = ref<Record<string, SavedVersionData>>({});

const savedTeamCards = computed(() => {
  return Object.entries(savedVersions.value)
    .filter(([, data]) => data.team.length > 0)
    .map(([verId, data]) => ({
      version: getVersionById(verId),
      team: data.team,
      stageId: data.currentStage,
    }));
});

function spriteUrl(pokemonId: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;
}

onMounted(() => {
  // Preserve backward compatibility with legacy shared links like /#team=...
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
  <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100">
    <!-- Top Bar -->
    <header class="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#0b0f19]/85 backdrop-blur-md">
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-slate-900 shadow-md ring-1 ring-white/20">
            <svg viewBox="0 0 24 24" class="h-6 w-6 text-white" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h6m6 0h6" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <div>
            <h1 class="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              {{ t.app.title }}
            </h1>
            <p class="text-xs text-slate-500 dark:text-slate-400">{{ t.app.subtitle }}</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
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
            @click="toggleTheme"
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

    <main class="mx-auto w-full max-w-6xl flex-1 space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <!-- Compact Welcome Hero -->
      <section class="rounded-3xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 sm:p-8 shadow-sm">
        <div class="max-w-2xl space-y-4">
          <h2 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {{ t.home.heroTitle }}
          </h2>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {{ t.home.heroSubtitle }}
          </p>
          <div class="flex flex-wrap items-center gap-2 pt-1">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/25">
              <Compass class="h-3.5 w-3.5" />
              {{ t.home.pillJourney }}
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/25">
              <Sparkles class="h-3.5 w-3.5" />
              {{ t.home.pillPresets }}
            </span>
            <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/25">
              <MapIcon class="h-3.5 w-3.5" />
              {{ t.home.pillRoutes }}
            </span>
          </div>
        </div>
      </section>

      <!-- Saved Teams (Client-hydrated) -->
      <section v-if="savedTeamCards.length > 0" class="space-y-4">
        <div class="flex items-center gap-2">
          <Layers class="h-4 w-4 text-indigo-500" />
          <h3 class="text-base font-bold text-slate-900 dark:text-white">
            {{ t.home.savedTeamsTitle }}
          </h3>
        </div>
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink
            v-for="item in savedTeamCards"
            :key="item.version.id"
            :to="localePath(`/game/${item.version.id}`)"
            class="group flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm transition hover:border-indigo-500/60 hover:shadow-md"
          >
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 min-w-0">
                <span
                  class="h-3 w-3 rounded-full shrink-0 ring-1 ring-black/15 dark:ring-white/25"
                  :style="{ backgroundColor: item.version.accentColor }"
                />
                <span class="font-bold text-sm text-slate-900 dark:text-white truncate">
                  Pokémon {{ item.version.name }}
                </span>
              </div>
              <span class="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:text-slate-300 tabular-nums">
                {{ item.team.length }}/6
              </span>
            </div>

            <div class="flex items-center gap-1 min-h-[44px]">
              <img
                v-for="member in item.team"
                :key="member.pokemonId"
                :src="spriteUrl(member.pokemonId)"
                :alt="`#${member.pokemonId}`"
                loading="lazy"
                class="h-11 w-11 object-contain drop-shadow-sm"
              />
            </div>

            <div class="flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <span class="text-slate-500 dark:text-slate-400 font-medium">
                {{ item.version.generationLabel }}
              </span>
              <span class="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition">
                {{ t.home.savedTeamsContinue }}
                <ArrowRight class="h-3.5 w-3.5" />
              </span>
            </div>
          </NuxtLink>
        </div>
      </section>

      <!-- Curated Games Grid -->
      <section class="space-y-6">
        <div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white">
            {{ t.home.chooseGameTitle }}
          </h3>
          <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {{ t.home.chooseGameSubtitle }}
          </p>
        </div>

        <div class="space-y-6">
          <div v-for="group in groupedVersions" :key="group.label" class="space-y-3">
            <h4 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {{ group.label }}
            </h4>
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <NuxtLink
                v-for="ver in group.versions"
                :key="ver.id"
                :to="localePath(`/game/${ver.id}`)"
                class="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm transition hover:border-indigo-500/60 hover:shadow-md"
              >
                <div
                  class="absolute inset-x-0 top-0 h-1 opacity-85"
                  :style="{ backgroundColor: ver.accentColor }"
                />
                <div class="flex items-center justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <span
                      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white font-black text-xs shadow-sm ring-1 ring-black/10 dark:ring-white/15"
                      :style="{ background: `linear-gradient(135deg, ${ver.accentColor}, #1e293b)` }"
                    >
                      {{ ver.name.slice(0, 2).toUpperCase() }}
                    </span>
                    <div class="min-w-0">
                      <div class="font-bold text-sm text-slate-900 dark:text-white truncate">
                        Pokémon {{ ver.name }}
                      </div>
                      <div class="text-[11px] text-slate-500 dark:text-slate-400">
                        {{ t.home.presetsCount.replace('{count}', String(getPresetsForVersion(ver.id).length)) }}
                      </div>
                    </div>
                  </div>
                  <ArrowRight class="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-500" />
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-slate-200/70 dark:border-slate-800/70 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
      {{ t.app.footerNote }}
    </footer>
  </div>
</template>
