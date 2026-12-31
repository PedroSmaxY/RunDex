<script setup lang="ts">
import { AlertTriangle, ChevronRight, Clock, CloudSun, Loader2, MapPin, Plus, X } from 'lucide-vue-next';
import { computed, ref, watch } from 'vue';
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
import { formatSlugTitle, getOfficialSpriteUrl } from '../utils/format';
import { getRecommendedNatures } from '../utils/natures';
import HoennMap from './maps/HoennMap.vue';
import JohtoMap from './maps/JohtoMap.vue';
import KantoMap from './maps/KantoMap.vue';
import SinnohMap from './maps/SinnohMap.vue';
import UnovaMap from './maps/UnovaMap.vue';
import TypeBadge from './TypeBadge.vue';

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

const { t } = useI18n();
const loading = ref(true);
const encounters = ref<EncounterEntry[]>([]);
const earliestStage = ref<CampaignStageId>('unmapped');
const obtainedFromName = ref<string | undefined>(undefined);
const activeSlug = ref<string | null>(null);
const activeCardKey = ref<string | null>(null);
const evolution = ref<EvolutionProfile | null>(null);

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
      fetchEvolutionProfile(pokemonId),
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

function formatCondition(cond: string): string {
  return t.value.conditions[cond] ?? formatSlugTitle(cond);
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 sm:p-4 backdrop-blur-sm">
    <div class="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl">
      <!-- Header -->
      <div class="flex items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 px-5 py-4">
        <div class="flex items-center gap-3 min-w-0">
          <img :src="pokemon.sprite" :alt="pokemon.displayName" class="h-14 w-14 object-contain drop-shadow-md shrink-0" />
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-slate-400">
                #{{ String(pokemon.id).padStart(3, '0') }}
              </span>
              <h3 class="truncate text-lg font-extrabold text-slate-900 dark:text-white">
                {{ pokemon.displayName }}
              </h3>
              <span class="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                {{ t.stages[earliestStage] }}
              </span>
              <span
                v-if="obtainedFromName"
                class="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300"
              >
                {{ t.routes.obtainViaLabel.replace('{name}', obtainedFromName) }}
              </span>
            </div>
            <div class="mt-1 flex flex-wrap items-center gap-1.5">
              <TypeBadge v-for="type in pokemon.types" :key="type" :type="type" size="xs" />
              <span class="ml-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {{ t.team.bstLabel }}: {{ pokemon.baseStatTotal }}
              </span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            :disabled="inTeam || teamFull"
            @click="emit('addToTeam', pokemon)"
            class="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-45 cursor-pointer"
          >
            <Plus v-if="!inTeam" class="h-3.5 w-3.5" />
            {{ inTeam ? t.filters.inTeam : teamFull ? t.filters.teamFull : t.filters.addToTeam }}
          </button>
          <button
            type="button"
            @click="emit('close')"
            class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 cursor-pointer"
            :aria-label="t.pokedexModal.close"
          >
            <X class="h-5 w-5" />
          </button>
        </div>
      </div>

      <!-- Body -->
      <div class="flex-1 overflow-y-auto p-5 space-y-5">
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
        <div class="grid grid-cols-1 gap-4 md:grid-cols-[1.35fr_1fr]">
          <div>
            <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {{ t.pokedexModal.mapTitle }} ({{ version.name }})
            </p>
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
            <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {{ t.pokedexModal.statsTitle }}
            </p>
            <div class="space-y-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3">
              <div v-for="stat in statRows" :key="stat.label" class="flex items-center gap-2 text-xs">
                <span class="w-8 font-bold text-slate-500 dark:text-slate-400">{{ stat.label }}</span>
                <span class="w-7 text-right font-bold text-slate-800 dark:text-slate-200">{{ stat.value }}</span>
                <div class="h-2 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    :class="`h-full rounded-full ${stat.color}`"
                    :style="{ width: `${Math.min(100, Math.round((stat.value / 160) * 100))}%` }"
                  />
                </div>
              </div>
            </div>

            <!-- Recommended Natures (Gen 3+ only) -->
            <div v-if="recommendedNatures.length > 0" class="mt-3">
              <p class="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {{ t.pokedexModal.recommendedNatures }}
              </p>
              <div class="flex flex-wrap gap-1.5">
                <span
                  v-for="nat in recommendedNatures"
                  :key="nat.name"
                  class="inline-flex items-center gap-1 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2 py-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300"
                >
                  <span>{{ nat.name }}</span>
                  <span class="text-[10px] font-semibold opacity-80">
                    (+{{ nat.plus }} / -{{ nat.minus }})
                  </span>
                </span>
              </div>
            </div>

            <!-- Abilities (Gen 3+ only; Hidden Abilities Gen 5+ only) -->
            <div v-if="recommendedAbilities.length > 0" class="mt-3">
              <p class="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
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
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : ab.isHidden
                        ? 'border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300'
                        : 'border-slate-300/70 bg-slate-100/80 text-slate-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300',
                  ]"
                >
                  <span>{{ ab.name }}</span>
                  <span
                    v-if="ab.recommended"
                    class="rounded bg-emerald-500/20 px-1 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-emerald-700 dark:text-emerald-300"
                  >
                    {{ t.pokedexModal.abilityRecommended }}
                  </span>
                  <span
                    v-else-if="ab.isHidden"
                    class="rounded bg-purple-500/20 px-1 py-0.5 text-[9px] font-bold uppercase tracking-wide text-purple-700 dark:text-purple-300"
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
          <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {{ t.pokedexModal.evolutionTitle }}
          </p>
          <div class="flex flex-wrap items-center justify-center gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5">
            <template v-for="(member, idx) in visibleEvolutionMembers" :key="member.id">
              <ChevronRight
                v-if="idx > 0 && visibleEvolutionMembers[idx - 1]?.nextIds.includes(member.id)"
                class="h-4 w-4 text-slate-400 shrink-0"
              />
              <button
                type="button"
                @click="member.id !== pokemon.id && emit('selectPokemon', member.id)"
                :class="[
                  'flex min-w-[130px] items-center gap-2 rounded-xl border px-3 py-1.5 text-left transition',
                  member.id === pokemon.id
                    ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/30 cursor-default'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 cursor-pointer',
                ]"
              >
                <img
                  :src="getOfficialSpriteUrl(member.id)"
                  :alt="member.name"
                  class="h-9 w-9 object-contain shrink-0"
                  loading="lazy"
                />
                <div class="min-w-0">
                  <p class="truncate text-xs font-bold text-slate-900 dark:text-white">
                    {{ member.name }}
                  </p>
                  <p class="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                    {{ formatEvoMethod(member, idx === 0) }}
                  </p>
                </div>
              </button>
            </template>
          </div>
        </div>

        <!-- Encounters List -->
        <div>
          <p class="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            {{ t.pokedexModal.encountersTitle }}
          </p>

          <div v-if="loading" class="flex items-center gap-2 py-6 text-xs text-slate-500 dark:text-slate-400">
            <Loader2 class="h-4 w-4 animate-spin" />
            {{ t.routes.loadingEncounter }}
          </div>

          <div
            v-else-if="encounters.length === 0"
            class="rounded-xl bg-slate-100/80 dark:bg-slate-950/50 p-4 text-xs text-slate-500 dark:text-slate-400"
          >
            <p class="font-semibold text-slate-700 dark:text-slate-300">{{ t.routes.noEncounterData }}</p>
            <p class="mt-0.5">{{ t.routes.noEncounterHint }}</p>
          </div>

          <div v-else class="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              v-for="enc in encounters"
              :key="encounterKey(enc)"
              type="button"
              @click="selectEncounterCard(enc)"
              :class="[
                'rounded-xl border p-3 text-left transition cursor-pointer',
                activeCardKey === encounterKey(enc)
                  ? 'border-rose-500/70 bg-rose-500/5 ring-1 ring-rose-500/30'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700',
              ]"
            >
              <div class="flex items-start justify-between gap-2">
                <span class="inline-flex items-center gap-1 text-xs font-bold text-slate-900 dark:text-white">
                  <MapPin class="h-3.5 w-3.5 text-rose-500 shrink-0" />
                  {{ enc.locationName }}
                </span>
                <div class="flex items-center gap-1 shrink-0">
                  <span
                    v-if="enc.obtainedPokemonName"
                    class="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300"
                  >
                    {{ enc.obtainedPokemonName }}
                  </span>
                  <span class="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                    {{ t.stages[enc.stageId] }}
                  </span>
                </div>
              </div>

              <div class="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
                <span>{{ t.methods[enc.method] ?? formatSlugTitle(enc.method) }}</span>
                <span class="font-bold text-emerald-600 dark:text-emerald-400">{{ enc.chance }}%</span>
                <span>
                  Lv. {{ enc.minLevel }}{{ enc.maxLevel > enc.minLevel ? `–${enc.maxLevel}` : '' }}
                </span>
              </div>

              <p
                v-if="enc.note"
                class="mt-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300"
              >
                {{ enc.note }}
              </p>

              <!-- Time & Weather Conditions (only for versions that support them or explicit conditions) -->
              <div
                v-if="version.hasTimeOrWeatherEncounters || enc.conditions.length > 0"
                class="mt-2 flex flex-wrap items-center gap-1.5"
              >
                <span
                  v-if="enc.conditions.length === 0 && version.hasTimeOrWeatherEncounters"
                  class="inline-flex items-center gap-1 rounded-md bg-slate-200/70 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-600 dark:text-slate-300"
                >
                  <Clock class="h-2.5 w-2.5" />
                  {{ t.pokedexModal.timeAny }}
                </span>
                <span
                  v-if="enc.conditions.length === 0 && version.hasTimeOrWeatherEncounters"
                  class="inline-flex items-center gap-1 rounded-md bg-slate-200/70 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-600 dark:text-slate-300"
                >
                  <CloudSun class="h-2.5 w-2.5" />
                  {{ t.pokedexModal.weatherStandard }}
                </span>
                <span
                  v-for="cond in enc.conditions"
                  :key="cond"
                  class="inline-flex items-center gap-1 rounded-md bg-sky-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300"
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
