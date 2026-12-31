<script setup lang="ts">
import { Plus, Sparkles, X } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import type { KeyBattle } from '../data/progression/bosses';
import { useI18n } from '../i18n';
import type { PlannerMode, PokemonSummary, PokemonTypeName, SuggestionResult, TeamSlot } from '../types';
import { getTopRecommendedAbility } from '../utils/abilities';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  suggestions: SuggestionResult[];
  gymSuggestions: SuggestionResult[];
  currentGymBattle: KeyBattle | null;
  mode: PlannerMode;
  team?: TeamSlot[];
  generation?: number;
  teamIds: Set<number>;
  teamFull: boolean;
  noTradeEvos: boolean;
}>();

const emit = defineEmits<{
  addPokemon: [pokemon: PokemonSummary];
  inspectPokemon: [pokemon: PokemonSummary];
  toggleNoTradeEvos: [];
  close: [];
}>();

const { t } = useI18n();
const expanded = ref(false);
const perSectionLimit = computed(() => (expanded.value ? 6 : 3));

function formatBossLabel(boss: { name: string; role: string }): string {
  const roleLabel = t.value.bossRoles[boss.role] ?? boss.role;
  return `${roleLabel} (${boss.name})`;
}

function getSuggestedAbility(pokemon: PokemonSummary) {
  return getTopRecommendedAbility(pokemon.abilities, props.generation ?? 9, {
    team: props.team,
    pokemonId: pokemon.id,
  });
}

const nowSuggestions = computed(() =>
  props.suggestions.filter((s) => s.availabilityDelta === 0),
);
const upcomingSuggestions = computed(() =>
  props.suggestions
    .filter((s) => s.availabilityDelta !== undefined && s.availabilityDelta > 0)
    .slice(0, perSectionLimit.value),
);

interface SuggestionSection {
  title: string;
  tone: 'emerald' | 'amber' | 'indigo';
  bossTypes?: PokemonTypeName[];
  items: SuggestionResult[];
}

const sections = computed<SuggestionSection[]>(() => {
  if (props.mode === 'journey') {
    const list: SuggestionSection[] = [];
    const gymIds = new Set(props.gymSuggestions.map((g) => g.pokemon.id));

    // Row 1: Dedicated strict counters for the active Gym
    if (props.currentGymBattle && props.gymSuggestions.length > 0) {
      const gymLabel = `${t.value.bossRoles[props.currentGymBattle.role] ?? props.currentGymBattle.role} — ${props.currentGymBattle.name}`;
      list.push({
        title: t.value.filters.suggestionsGymHeader.replace('{label}', gymLabel),
        tone: 'indigo',
        bossTypes: props.currentGymBattle.types,
        items: props.gymSuggestions,
      });
    }

    // Row 2: Other strong Pokémon available right now (excluding ones already listed above)
    const remainingNow = nowSuggestions.value
      .filter((s) => !gymIds.has(s.pokemon.id))
      .slice(0, perSectionLimit.value);
    if (remainingNow.length > 0) {
      list.push({
        title: t.value.filters.suggestionsNowHeader,
        tone: 'emerald',
        items: remainingNow,
      });
    }

    // Row 3: Upcoming campaign picks
    if (upcomingSuggestions.value.length > 0) {
      list.push({
        title: t.value.filters.suggestionsUpcomingHeader,
        tone: 'amber',
        items: upcomingSuggestions.value,
      });
    }

    if (list.length > 0) return list;
  }

  return [
    {
      title: '',
      tone: 'emerald',
      items: props.suggestions.slice(0, expanded.value ? 12 : 6),
    },
  ];
});

const hasMoreSuggestions = computed(() => {
  if (props.mode === 'journey') {
    return (
      nowSuggestions.value.length > 3 ||
      props.suggestions.filter((s) => s.availabilityDelta !== undefined && s.availabilityDelta > 0)
        .length > 3
    );
  }
  return props.suggestions.length > 6;
});
</script>

<template>
  <section class="rounded-2xl border border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-950/25 p-4 sm:p-5 shadow-sm">
    <div class="mb-3 flex flex-wrap items-start justify-between gap-3">
      <div class="flex items-start gap-2">
        <Sparkles class="mt-0.5 h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
        <div>
          <h2 class="text-sm font-bold text-indigo-950 dark:text-indigo-100">
            {{ t.filters.suggestionsTitle }}
          </h2>
          <p class="text-xs text-indigo-700/80 dark:text-indigo-300/80">
            {{ t.filters.suggestionsSubtitle }}
          </p>
        </div>
      </div>
      <div class="flex items-center gap-3 shrink-0">
        <button
          v-if="hasMoreSuggestions"
          type="button"
          @click="expanded = !expanded"
          class="rounded-lg bg-indigo-500/15 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 transition hover:bg-indigo-500/25 cursor-pointer"
        >
          {{ expanded ? t.filters.showLess : t.filters.loadMore }}
        </button>
        <label class="flex items-center gap-1.5 text-[11px] font-semibold text-indigo-800 dark:text-indigo-200 cursor-pointer select-none">
          <input
            type="checkbox"
            :checked="noTradeEvos"
            @change="emit('toggleNoTradeEvos')"
            class="h-3.5 w-3.5 rounded border-indigo-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>{{ t.filters.noTradeEvosToggle }}</span>
        </label>
        <button
          type="button"
          @click="emit('close')"
          class="rounded-lg p-1 text-slate-400 hover:bg-indigo-500/15 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          :aria-label="t.pokedexModal.close"
        >
          <X class="h-4 w-4" />
        </button>
      </div>
    </div>

    <p
      v-if="suggestions.length === 0 && gymSuggestions.length === 0"
      class="py-4 text-center text-xs text-slate-600 dark:text-slate-400"
    >
      {{ t.filters.noSuggestions }}
    </p>

    <div v-else class="space-y-4">
      <div v-for="(section, sIdx) in sections" :key="sIdx" class="space-y-2">
        <div v-if="section.title" class="flex flex-wrap items-center gap-2">
          <p
            class="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide"
            :class="
              section.tone === 'indigo'
                ? 'text-indigo-700 dark:text-indigo-300'
                : section.tone === 'emerald'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
            "
          >
            <span
              class="h-2 w-2 rounded-full"
              :class="
                section.tone === 'indigo'
                  ? 'bg-indigo-500'
                  : section.tone === 'emerald'
                    ? 'bg-emerald-500'
                    : 'bg-amber-500'
              "
            />
            {{ section.title }}
          </p>
          <div v-if="section.bossTypes" class="flex items-center gap-1">
            <TypeBadge v-for="bt in section.bossTypes" :key="bt" :type="bt" size="xs" />
          </div>
        </div>

        <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
          <div
            v-for="s in section.items"
            :key="s.pokemon.id"
            @click="emit('inspectPokemon', s.pokemon)"
            class="flex items-center gap-2.5 rounded-xl border border-indigo-200/80 dark:border-indigo-800/60 bg-white dark:bg-slate-900/90 p-2.5 text-left transition hover:border-indigo-400 cursor-pointer"
          >
            <img
              :src="s.pokemon.sprite"
              :alt="s.pokemon.displayName"
              class="h-11 w-11 object-contain shrink-0 drop-shadow-sm"
            />
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-1">
                <div class="flex min-w-0 items-center gap-1.5">
                  <span class="truncate text-xs font-bold text-slate-900 dark:text-white">
                    {{ s.pokemon.displayName }}
                  </span>
                  <span
                    v-if="getSuggestedAbility(s.pokemon)"
                    :title="
                      getSuggestedAbility(s.pokemon)?.synergyKey
                        ? `${getSuggestedAbility(s.pokemon)?.name} — ${t.pokedexModal.abilitySynergy[getSuggestedAbility(s.pokemon)!.synergyKey!]}`
                        : `${t.pokedexModal.abilitiesTitle}: ${getSuggestedAbility(s.pokemon)?.name}`
                    "
                    :class="[
                      'truncate rounded px-1 py-0.5 text-[9px] font-bold shrink-0',
                      getSuggestedAbility(s.pokemon)?.synergyKey
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
                    ]"
                  >
                    {{ getSuggestedAbility(s.pokemon)?.name }}
                  </span>
                </div>
                <span
                  v-if="s.availabilityDelta !== undefined && s.availabilityDelta > 0"
                  class="rounded bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 dark:text-amber-300 shrink-0"
                >
                  {{ t.filters.upcomingTag.replace('{steps}', String(s.availabilityDelta)) }}
                </span>
              </div>

              <!-- Boss chips (wrap cleanly, never truncated) -->
              <div
                v-if="s.helpsAgainstBosses && s.helpsAgainstBosses.length > 0"
                class="mt-1 flex flex-wrap items-center gap-1"
              >
                <span
                  v-for="boss in s.helpsAgainstBosses"
                  :key="`${boss.role}-${boss.name}`"
                  :class="[
                    'inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-bold',
                    boss.isCurrentGym
                      ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'bg-emerald-500/10 text-emerald-700/90 dark:text-emerald-400',
                  ]"
                >
                  {{ formatBossLabel(boss) }}
                </span>
              </div>

              <!-- Resist / Offensive Coverage badges -->
              <div
                v-if="s.coversWeaknesses.length > 0"
                class="mt-1 flex flex-wrap items-center gap-1"
              >
                <span class="text-[9px] font-semibold text-slate-500 dark:text-slate-400">
                  {{ t.filters.resistsPrefix }}
                </span>
                <TypeBadge
                  v-for="w in s.coversWeaknesses.slice(0, 3)"
                  :key="w"
                  :type="w"
                  size="xs"
                />
              </div>
              <div
                v-else-if="s.addsOffensiveCoverage.length > 0"
                class="mt-1 flex flex-wrap items-center gap-1"
              >
                <span class="text-[9px] font-semibold text-slate-500 dark:text-slate-400">
                  {{ t.filters.coversPrefix }}
                </span>
                <TypeBadge
                  v-for="c in s.addsOffensiveCoverage.slice(0, 3)"
                  :key="c"
                  :type="c"
                  size="xs"
                />
              </div>
            </div>
            <button
              type="button"
              :disabled="teamIds.has(s.pokemon.id) || teamFull"
              @click.stop="emit('addPokemon', s.pokemon)"
              :title="t.filters.addToTeam"
              class="shrink-0 rounded-lg bg-indigo-500/15 p-1.5 text-indigo-700 dark:text-indigo-300 transition hover:bg-indigo-600 hover:text-white disabled:opacity-40 cursor-pointer"
            >
              <Plus class="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
