<script setup lang="ts">
import { AlertTriangle, ChevronRight, Clock, CloudSun, Loader2, MapPin, Maximize2, Minimize2, Plus, X } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';
import { useBodyScrollLock } from '../composables/useBodyScrollLock';
import { EVENT_ONLY_MYTHICAL_IDS, getVersionExclusivityOwner } from '../data/progression';
import { useI18n } from '../i18n';
import {
  fetchCampaignEncountersWithPreEvolutions,
  fetchEvolutionProfile,
} from '../services/pokeapi';
import type {
  CampaignStageId,
  EncounterEntry,
  EvolutionProfile,
  GameVersion,
  PokemonSummary,
  TeamSlot,
} from '../types';
import { getRecommendedAbilities } from '../utils/abilities';
import {
  formatSlugTitle,
  getAnimatedVersionSpriteUrl,
  getGenerationSpriteScaleClass,
  getVersionSpriteUrl,
  localizeEncounterNote,
} from '../utils/format';
import { getRecommendedNatures } from '../utils/natures';
import { TYPE_COLORS } from '../utils/typeChart';
import HoennMap from './maps/HoennMap.vue';
import JohtoMap from './maps/JohtoMap.vue';
import KantoMap from './maps/KantoMap.vue';
import SinnohMap from './maps/SinnohMap.vue';
import UnovaMap from './maps/UnovaMap.vue';

const props = defineProps<{
  pokemon: PokemonSummary;
  version: GameVersion;
  team?: TeamSlot[];
  inTeam: boolean;
  teamFull: boolean;
}>();

const emit = defineEmits<{
  close: [];
  addToTeam: [pokemon: PokemonSummary];
  selectPokemon: [pokemonId: number];
}>();

const { t, locale } = useI18n();
useBodyScrollLock();
const loading = ref(true);
const encounters = ref<EncounterEntry[]>([]);
const earliestStage = ref<CampaignStageId>('unmapped');
const obtainedFromName = ref<string | undefined>(undefined);
const activeSlug = ref<string | null>(null);
const activeCardKey = ref<string | null>(null);
const evolution = ref<EvolutionProfile | null>(null);
const mapExpanded = ref(false);

function encounterKey(enc: EncounterEntry): string {
  return `${enc.locationAreaSlug}-${enc.method}-${enc.obtainedPokemonId ?? props.pokemon.id}`;
}

function selectMapLocation(slug: string) {
  activeSlug.value = slug;
  const firstMatch = encounters.value.find((e) => e.locationAreaSlug === slug);
  activeCardKey.value = firstMatch ? encounterKey(firstMatch) : null;
}

function selectEncounterCard(enc: EncounterEntry) {
  activeSlug.value = enc.locationAreaSlug;
  activeCardKey.value = encounterKey(enc);
}

const isKantoVersion = computed(() =>
  ['firered', 'leafgreen', 'red', 'blue', 'yellow'].includes(props.version.id),
);
const isHoennVersion = computed(() =>
  ['ruby', 'sapphire', 'emerald', 'omega-ruby', 'alpha-sapphire'].includes(props.version.id),
);
const isSinnohVersion = computed(() =>
  ['diamond', 'pearl', 'platinum', 'brilliant-diamond', 'shining-pearl'].includes(props.version.id),
);
const isJohtoVersion = computed(() =>
  ['heartgold', 'soulsilver', 'gold', 'silver', 'crystal'].includes(props.version.id),
);
const isUnovaVersion = computed(() =>
  ['black-2', 'white-2', 'black', 'white'].includes(props.version.id),
);

const exclusiveOwner = computed(() =>
  getVersionExclusivityOwner(props.version.id, props.pokemon.id),
);

const isMythicalUnavailable = computed(() =>
  EVENT_ONLY_MYTHICAL_IDS.has(props.pokemon.id),
);

const visibleEvolutionMembers = computed(() => {
  if (!evolution.value) return [];
  return evolution.value.members.filter(
    (m) => m.id <= props.version.maxDexId || m.id === props.pokemon.id,
  );
});

const statRows = computed(() => [
  { label: 'HP', value: props.pokemon.stats.hp, color: 'bg-emerald-500' },
  { label: 'ATK', value: props.pokemon.stats.attack, color: 'bg-rose-500' },
  { label: 'DEF', value: props.pokemon.stats.defense, color: 'bg-amber-500' },
  { label: 'SPA', value: props.pokemon.stats.specialAttack, color: 'bg-sky-500' },
  { label: 'SPD', value: props.pokemon.stats.specialDefense, color: 'bg-indigo-500' },
  { label: 'SPE', value: props.pokemon.stats.speed, color: 'bg-pink-500' },
]);

const recommendedNatures = computed(() =>
  getRecommendedNatures(props.pokemon.stats, props.version.generation),
);

const recommendedAbilities = computed(() => {
  const slot = props.team?.find((s) => s.pokemon.id === props.pokemon.id);
  return getRecommendedAbilities(props.pokemon.abilities, props.version.generation, {
    team: props.team,
    selectedMoves: slot?.selectedMoves,
    pokemonId: props.pokemon.id,
  });
});

async function loadPokemonData(pokemonId: number) {
  loading.value = true;
  activeSlug.value = null;
  activeCardKey.value = null;
  try {
    const [resolved, evo] = await Promise.all([
      fetchCampaignEncountersWithPreEvolutions(pokemonId, props.version),
      fetchEvolutionProfile(pokemonId, props.version.id),
    ]);
    encounters.value = resolved.encounters;
    earliestStage.value = resolved.stageId;
    obtainedFromName.value = resolved.obtainedFromName;
    evolution.value = evo;
    if (resolved.encounters[0]) {
      activeSlug.value = resolved.encounters[0].locationAreaSlug;
      activeCardKey.value = encounterKey(resolved.encounters[0]);
    }
  } finally {
    loading.value = false;
  }
}

watch(() => props.pokemon.id, loadPokemonData, { immediate: true });

function formatEvoMethod(member: EvolutionProfile['members'][number], isBase: boolean): string {
  if (isBase) return t.value.pokedexModal.evoBase;
  if (member.item) return formatSlugTitle(member.item);
  if (member.trigger === 'trade') {
    return member.heldItem
      ? `${t.value.pokedexModal.evoTrade} (${formatSlugTitle(member.heldItem)})`
      : t.value.pokedexModal.evoTrade;
  }
  if (member.minHappiness) {
    return `${t.value.pokedexModal.evoHappiness}${member.timeOfDay ? ` (${formatSlugTitle(member.timeOfDay)})` : ''}`;
  }
  if (member.explicitMinLevel) return `Lv. ${member.explicitMinLevel}`;
  if (member.location) return formatSlugTitle(member.location);
  if (member.knownMoveType) return `Move: ${formatSlugTitle(member.knownMoveType)}`;
  if (member.knownMove) return `Move: ${formatSlugTitle(member.knownMove)}`;
  if (member.heldItem) return formatSlugTitle(member.heldItem);
  if (member.minAffection) return `Affection`;
  if (member.trigger) return formatSlugTitle(member.trigger);
  return '—';
}

function onHeaderSpriteError(event: Event) {
  const img = event.target as HTMLImageElement | null;
  if (!img || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = props.pokemon.sprite;
}

function formatCondition(cond: string): string {
  return t.value.conditions[cond] ?? formatSlugTitle(cond);
}
</script>

<template>
  <div
    class="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-4 backdrop-blur-sm"
    @click.self="emit('close')"
  >
    <div class="rd-card flex max-h-[92svh] sm:max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl max-sm:border-b-0 sm:rounded-2xl">
      <!-- Type-Colored Almanac Header Band (matches 6-slot Team cards) -->
      <div
        class="relative flex flex-col gap-3 border-b-2 border-[var(--rd-border)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3.5"
        :style="{
          backgroundColor: TYPE_COLORS[pokemon.types[0]].bg,
          color: TYPE_COLORS[pokemon.types[0]].text,
        }"
      >
        <div class="flex items-center gap-3 min-w-0 pr-11 sm:pr-0">
          <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] p-1.5 shadow-xs">
            <img
              :src="getAnimatedVersionSpriteUrl(pokemon.id, version.id)"
              :alt="pokemon.displayName"
              class="max-h-full max-w-full object-contain"
              @error="onHeaderSpriteError"
            />
          </div>
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono-data text-xs font-bold opacity-85">
                #{{ String(pokemon.id).padStart(3, '0') }}
              </span>
              <h3 class="truncate font-display text-lg font-extrabold">
                {{ pokemon.displayName }}
              </h3>
              <span class="rounded-md bg-black/20 px-2 py-0.5 text-[11px] font-bold">
                {{ t.stages[earliestStage] }}
              </span>
              <span
                v-if="obtainedFromName"
                class="rounded-md bg-black/20 px-2 py-0.5 text-[11px] font-bold"
              >
                {{ t.routes.obtainViaLabel.replace('{name}', obtainedFromName) }}
              </span>
            </div>
            <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
              <span
                v-for="type in pokemon.types"
                :key="type"
                class="inline-flex items-center gap-1.5 rounded-md border border-[var(--rd-border)] bg-[var(--rd-surface)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--rd-ink)]"
              >
                <span
                  class="h-2 w-2 rounded-full shrink-0"
                  :style="{ backgroundColor: TYPE_COLORS[type].bg }"
                />
                {{ t.types[type] }}
              </span>
              <span class="ml-1 font-mono-data text-[11px] font-bold opacity-90">
                {{ t.team.bstLabel }} {{ pokemon.baseStatTotal }}
              </span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            :disabled="inTeam || teamFull"
            @click="emit('addToTeam', pokemon)"
            class="rd-btn-tactile inline-flex w-full sm:w-auto min-h-[42px] sm:min-h-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--rd-surface)] px-3 py-2 text-xs font-bold text-[var(--rd-ink)] transition hover:opacity-95 disabled:opacity-50 cursor-pointer"
          >
            <Plus v-if="!inTeam" class="h-3.5 w-3.5" />
            {{ inTeam ? t.filters.inTeam : teamFull ? t.filters.teamFull : t.filters.addToTeam }}
          </button>
          <button
            type="button"
            @click="emit('close')"
            class="absolute right-3 top-3 sm:static inline-flex h-10 w-10 sm:h-auto sm:w-auto items-center justify-center rounded-lg bg-black/15 p-1.5 transition hover:bg-black/25 cursor-pointer"
            :aria-label="t.pokedexModal.close"
          >
            <X class="h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Body -->
      <div class="flex-1 overflow-y-auto overscroll-contain p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-5 space-y-5">
        <!-- Version Exclusivity / Unavailability Notice -->
        <div
          v-if="exclusiveOwner"
          class="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200"
        >
          <AlertTriangle class="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <p class="font-bold">
              {{ t.pokedexModal.exclusiveTitle.replace('{version}', exclusiveOwner) }}
            </p>
            <p class="mt-0.5 opacity-90">
              {{
                t.pokedexModal.exclusiveDescription
                  .replace('{current}', version.name)
                  .replace('{version}', exclusiveOwner)
              }}
            </p>
          </div>
        </div>
        <div
          v-else-if="isMythicalUnavailable"
          class="flex items-start gap-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-800/60 p-3 text-xs text-slate-700 dark:text-slate-300"
        >
          <AlertTriangle class="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
          <p class="font-medium">{{ t.pokedexModal.unavailableMythicalNote }}</p>
        </div>

        <!-- Map + Stats Grid -->
        <div :class="['grid grid-cols-1 gap-4', mapExpanded ? 'md:grid-cols-1' : 'md:grid-cols-[1.45fr_1fr]']">
          <div>
            <div class="mb-2 flex items-center justify-between gap-2">
              <p class="font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
                {{ t.pokedexModal.mapTitle }} ({{ version.name }})
              </p>
              <button
                type="button"
                @click="mapExpanded = !mapExpanded"
                class="hidden md:inline-flex items-center gap-1 rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-0.5 text-[10px] font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
                :title="mapExpanded ? 'Restore map size' : 'Expand map'"
              >
                <Minimize2 v-if="mapExpanded" class="h-3 w-3" />
                <Maximize2 v-else class="h-3 w-3" />
              </button>
            </div>
            <KantoMap
              v-if="isKantoVersion"
              :encounters="encounters"
              :active-slug="activeSlug"
              :version-id="version.id"
              :loading="loading"
              @select-location="selectMapLocation"
            />
            <HoennMap
              v-else-if="isHoennVersion"
              :encounters="encounters"
              :active-slug="activeSlug"
              :loading="loading"
              @select-location="selectMapLocation"
            />
            <SinnohMap
              v-else-if="isSinnohVersion"
              :encounters="encounters"
              :active-slug="activeSlug"
              :loading="loading"
              @select-location="selectMapLocation"
            />
            <JohtoMap
              v-else-if="isJohtoVersion"
              :encounters="encounters"
              :active-slug="activeSlug"
              :version-id="version.id"
              :loading="loading"
              @select-location="selectMapLocation"
            />
            <UnovaMap
              v-else-if="isUnovaVersion"
              :encounters="encounters"
              :active-slug="activeSlug"
              :version-id="version.id"
              :loading="loading"
              @select-location="selectMapLocation"
            />
            <div
              v-else
              class="flex h-44 items-center justify-center rounded-xl border border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/40 p-4 text-center text-xs text-slate-500 dark:text-slate-400"
            >
              {{ t.pokedexModal.mapFallbackNote }}
            </div>
          </div>

          <div>
            <p class="mb-2 font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
              {{ t.pokedexModal.statsTitle }}
            </p>
            <div class="space-y-2 rounded-xl rd-inset p-3">
              <div v-for="stat in statRows" :key="stat.label" class="flex items-center gap-2 text-xs">
                <span class="w-8 font-mono-data font-bold text-[var(--rd-muted)]">{{ stat.label }}</span>
                <span class="w-7 text-right font-mono-data font-bold text-[var(--rd-ink)]">{{ stat.value }}</span>
                <div class="h-2 flex-1 overflow-hidden rounded-full bg-[var(--rd-surface)]">
                  <div
                    :class="`h-full rounded-full ${stat.color}`"
                    :style="{ width: `${Math.min(100, Math.round((stat.value / 160) * 100))}%` }"
                  />
                </div>
              </div>
            </div>

            <!-- Recommended Natures (Gen 3+ only) -->
            <div v-if="recommendedNatures.length > 0" class="mt-3">
              <p class="mb-1.5 font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
                {{ t.pokedexModal.recommendedNatures }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="nat in recommendedNatures"
                  :key="nat.name"
                  class="inline-flex items-center gap-1 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-1 text-[11px] font-bold text-[var(--rd-ink)]"
                >
                  <span>{{ nat.name }}</span>
                  <span class="font-mono-data text-[11px] font-semibold text-[var(--rd-muted)]">
                    (+{{ nat.plus }} / -{{ nat.minus }})
                  </span>
                </span>
              </div>
            </div>

            <!-- Abilities (Gen 3+ only; Hidden Abilities Gen 5+ only) -->
            <div v-if="recommendedAbilities.length > 0" class="mt-3">
              <p class="mb-1.5 font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
                {{ t.pokedexModal.abilitiesTitle }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="ab in recommendedAbilities"
                  :key="ab.slug"
                  :title="
                    ab.synergyKey
                      ? `${ab.name} — ${t.pokedexModal.abilitySynergy[ab.synergyKey]}`
                      : undefined
                  "
                  :class="[
                    'inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold',
                    ab.recommended
                      ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                      : ab.isHidden
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300'
                        : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)] text-[var(--rd-ink)]',
                  ]"
                >
                  <span>{{ ab.name }}</span>
                  <span
                    v-if="ab.recommended"
                    class="rounded bg-emerald-500/20 px-1 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-300"
                  >
                    {{ t.pokedexModal.abilityRecommended }}
                  </span>
                  <span
                    v-else-if="ab.isHidden"
                    class="rounded bg-amber-500/20 px-1 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800 dark:text-amber-300"
                  >
                    {{ t.pokedexModal.abilityHidden }}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Evolutionary Line -->
        <div v-if="visibleEvolutionMembers.length > 0">
          <p class="mb-2 font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
            {{ t.pokedexModal.evolutionTitle }}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-2.5 rounded-xl rd-inset p-3.5">
            <template v-for="(member, idx) in visibleEvolutionMembers" :key="member.id">
              <ChevronRight
                v-if="idx > 0 && visibleEvolutionMembers[idx - 1]?.nextIds.includes(member.id)"
                class="h-4 w-4 text-[var(--rd-muted)] shrink-0"
              />
              <button
                type="button"
                @click="member.id !== pokemon.id && emit('selectPokemon', member.id)"
                :class="[
                  'flex min-w-[130px] items-center gap-2 rounded-xl border-2 px-3 py-1.5 text-left transition',
                  member.id === pokemon.id
                    ? 'border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs cursor-default'
                    : 'border-[var(--rd-border-soft)] bg-[var(--rd-surface)]/80 hover:border-[var(--rd-border)] cursor-pointer',
                ]"
              >
                <span class="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden">
                  <img
                    :src="getVersionSpriteUrl(member.id, version.id)"
                    :alt="member.name"
                    :class="[
                      'h-full w-full object-contain',
                      getGenerationSpriteScaleClass(version.generation),
                    ]"
                    loading="lazy"
                  />
                </span>
                <div class="min-w-0">
                  <p class="truncate text-xs font-bold text-[var(--rd-ink)]">
                    {{ member.name }}
                  </p>
                  <p class="font-mono-data text-[11px] font-semibold text-[var(--rd-muted)]">
                    {{ formatEvoMethod(member, idx === 0) }}
                  </p>
                </div>
              </button>
            </template>
          </div>
        </div>

        <!-- Encounters List -->
        <div>
          <p class="mb-2 font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
            {{ t.pokedexModal.encountersTitle }}
          </p>

          <div v-if="loading" class="flex items-center gap-2 py-6 text-xs text-[var(--rd-muted)]">
            <Loader2 class="h-4 w-4 animate-spin" />
            {{ t.routes.loadingEncounter }}
          </div>

          <div
            v-else-if="encounters.length === 0"
            class="rounded-xl rd-inset p-4 text-xs text-[var(--rd-muted)]"
          >
            <p class="font-semibold text-[var(--rd-ink)]">{{ t.routes.noEncounterData }}</p>
            <p class="mt-0.5">{{ t.routes.noEncounterHint }}</p>
          </div>

          <div v-else class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              v-for="enc in encounters"
              :key="encounterKey(enc)"
              type="button"
              @click="selectEncounterCard(enc)"
              :class="[
                'rounded-xl border-2 p-3 text-left transition cursor-pointer',
                activeCardKey === encounterKey(enc)
                  ? 'border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs'
                  : 'border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/70 hover:border-[var(--rd-border)]',
              ]"
            >
              <div class="flex items-start justify-between gap-2">
                <span class="inline-flex items-center gap-1 text-xs font-bold text-[var(--rd-ink)]">
                  <MapPin class="h-3.5 w-3.5 text-rose-500 shrink-0" />
                  {{ enc.locationName }}
                </span>
                <div class="flex items-center gap-1 shrink-0">
                  <span
                    v-if="enc.obtainedPokemonName"
                    class="rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300"
                  >
                    {{ enc.obtainedPokemonName }}
                  </span>
                  <span class="rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--rd-ink)]">
                    {{ t.stages[enc.stageId] }}
                  </span>
                </div>
              </div>

              <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-data text-[11px] text-[var(--rd-muted)]">
                <span>{{ t.methods[enc.method] ?? formatSlugTitle(enc.method) }}</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ enc.chance }}%</span>
                <span>
                  Lv. {{ enc.minLevel }}{{ enc.maxLevel > enc.minLevel ? `–${enc.maxLevel}` : '' }}
                </span>
              </div>

              <p
                v-if="enc.note"
                class="mt-1.5 text-[11px] font-medium text-[var(--rd-ink)]"
              >
                {{ localizeEncounterNote(enc.note, locale) }}
              </p>

              <!-- Time & Weather Conditions (only for versions that support them or explicit conditions) -->
              <div
                v-if="version.hasTimeOrWeatherEncounters || enc.conditions.length > 0"
                class="mt-2 flex flex-wrap items-center gap-1.5"
              >
                <span
                  v-if="enc.conditions.length === 0 && version.hasTimeOrWeatherEncounters"
                  class="inline-flex items-center gap-1 rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-1.5 py-0.5 text-[11px] text-[var(--rd-muted)]"
                >
                  <Clock class="h-2.5 w-2.5" />
                  {{ t.pokedexModal.timeAny }}
                </span>
                <span
                  v-if="enc.conditions.length === 0 && version.hasTimeOrWeatherEncounters"
                  class="inline-flex items-center gap-1 rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-1.5 py-0.5 text-[11px] text-[var(--rd-muted)]"
                >
                  <CloudSun class="h-2.5 w-2.5" />
                  {{ t.pokedexModal.weatherStandard }}
                </span>
                <span
                  v-for="cond in enc.conditions"
                  :key="cond"
                  class="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300"
                >
                  {{ formatCondition(cond) }}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
