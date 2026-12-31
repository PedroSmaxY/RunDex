<script setup lang="ts">
import { ArrowUpCircle, Award, Check, Compass, HelpCircle, Layers, Loader2, Plus, Sparkles, Swords, X } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useI18n } from '../i18n';
import type {
  HmCoverageItem,
  HmHelperTip,
  PokemonSummary,
  TeamRank,
  TeamRatingResult,
  TeamSlot,
} from '../types';
import { getTopRecommendedAbility } from '../utils/abilities';
import {
  formatSlugTitle,
  getAnimatedVersionSpriteUrl,
  getGenerationSpriteScaleClass,
  getVersionSpriteUrl,
} from '../utils/format';
import { TYPE_COLORS } from '../utils/typeChart';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  team: TeamSlot[];
  versionId?: string;
  generation?: number;
  loadingAutoMovesId: number | null;
  evolveTargetByPokemonId: Record<number, PokemonSummary>;
  hasPresets: boolean;
  rating: TeamRatingResult | null;
  hasHms: boolean;
  considerHms: boolean;
  hmCoverage: HmCoverageItem[];
  hmHelpers: HmHelperTip[];
  showSuggestions?: boolean;
}>();

const emit = defineEmits<{
  remove: [pokemonId: number];
  openMoves: [slot: TeamSlot];
  autoMoves: [slot: TeamSlot];
  inspectPokemon: [pokemon: TeamSlot['pokemon']];
  evolveSlot: [fromId: number, target: PokemonSummary];
  openPresets: [];
  toggleConsiderHms: [];
  toggleSuggestions: [];
  openCatalog: [];
}>();

const { t } = useI18n();
const showBreakdown = ref(false);
const showHmHelpers = ref(false);
const slots = computed(() => Array.from({ length: 6 }, (_, i) => props.team[i] ?? null));

function getSlotSprite(slot: TeamSlot): string {
  return props.versionId
    ? getAnimatedVersionSpriteUrl(slot.pokemon.id, props.versionId)
    : slot.pokemon.sprite;
}

function onSlotSpriteError(event: Event, slot: TeamSlot) {
  const img = event.target as HTMLImageElement | null;
  if (!img || img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = '1';
  img.src = slot.pokemon.sprite;
}

function getSlotAbility(slot: TeamSlot) {
  return getTopRecommendedAbility(slot.pokemon.abilities, props.generation ?? 9, {
    team: props.team,
    selectedMoves: slot.selectedMoves,
    pokemonId: slot.pokemon.id,
  });
}

function rankBadgeClass(rank: TeamRank): string {
  if (rank === 'S') return 'bg-amber-300 text-stone-950 border-[var(--rd-border)]';
  if (rank === 'A') return 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border-emerald-500/45';
  if (rank === 'B') return 'bg-sky-500/20 text-sky-800 dark:text-sky-300 border-sky-500/45';
  return 'bg-[var(--rd-inset)] text-[var(--rd-ink)] border-[var(--rd-border-soft)]';
}

const pillarRows = computed(() => {
  if (!props.rating) return [];
  return [
    { label: t.value.team.pillarDefense, value: props.rating.pillars.defense, color: 'bg-emerald-500' },
    { label: t.value.team.pillarOffense, value: props.rating.pillars.offense, color: 'bg-rose-500' },
    { label: t.value.team.pillarBosses, value: props.rating.pillars.bosses, color: 'bg-sky-500' },
    { label: t.value.team.pillarBalance, value: props.rating.pillars.balance, color: 'bg-amber-500' },
  ];
});
</script>

<template>
  <section class="rd-card rounded-2xl p-4 sm:p-5">
    <div class="mb-4 flex flex-col gap-3 pb-3 border-b border-[var(--rd-border-soft)] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
      <div class="flex items-start justify-between gap-2">
        <div>
          <h2 class="font-display text-base font-extrabold text-[var(--rd-ink)]">{{ t.team.title }}</h2>
          <p class="text-xs text-[var(--rd-muted)]">{{ t.team.subtitle }}</p>
        </div>
        <span class="sm:hidden shrink-0 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1 font-mono-data text-xs font-bold text-[var(--rd-ink)]">
          {{ team.length }}/6
        </span>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button
          v-if="rating"
          type="button"
          @click="showBreakdown = !showBreakdown"
          :class="[
            'inline-flex items-center gap-1.5 rounded-lg border-2 px-2.5 py-1.5 font-mono-data text-xs font-extrabold transition cursor-pointer hover:opacity-90',
            rankBadgeClass(rating.rank),
          ]"
          :title="t.team.ratingLabel"
        >
          <Award class="h-3.5 w-3.5" />
          <span>Rank {{ rating.rank }}</span>
          <span class="opacity-70">·</span>
          <span>{{ rating.score.toFixed(1) }}/10</span>
          <span v-if="rating.isPartial" class="text-[10px] font-semibold opacity-75">
            ({{ t.team.ratingPartial }})
          </span>
        </button>
        <button
          v-if="team.length < 6"
          type="button"
          :disabled="team.length === 0"
          @click="emit('toggleSuggestions')"
          :class="[
            'rd-btn-tactile inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer disabled:opacity-40',
            showSuggestions
              ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)]'
              : 'bg-[var(--rd-inset)] text-[var(--rd-ink)] hover:bg-[var(--rd-surface)]',
          ]"
        >
          <Sparkles class="h-3.5 w-3.5" />
          {{ t.filters.suggestMember }}
        </button>
        <button
          v-if="hasPresets"
          type="button"
          @click="emit('openPresets')"
          class="rd-btn-tactile inline-flex items-center gap-1.5 rounded-lg bg-[var(--rd-inset)] px-3 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:bg-[var(--rd-surface)] cursor-pointer"
        >
          <Layers class="h-3.5 w-3.5" />
          {{ t.presets.openBtn }}
        </button>
        <span class="hidden sm:inline-flex rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2.5 py-1 font-mono-data text-xs font-bold text-[var(--rd-ink)]">
          {{ team.length }}/6
        </span>
      </div>
    </div>

    <!-- Expandable 4-pillar rating breakdown -->
    <div
      v-if="rating && showBreakdown"
      class="mb-4 grid grid-cols-2 gap-2.5 rounded-xl rd-inset p-3 sm:grid-cols-4"
    >
      <div v-for="p in pillarRows" :key="p.label" class="space-y-1">
        <div class="flex items-center justify-between text-[11px]">
          <span class="font-semibold text-[var(--rd-muted)]">{{ p.label }}</span>
          <span class="font-mono-data font-bold text-[var(--rd-ink)]">{{ p.value.toFixed(1) }}/2.5</span>
        </div>
        <div class="h-1.5 w-full overflow-hidden rounded-full bg-[var(--rd-surface)]">
          <div
            :class="`h-full rounded-full ${p.color}`"
            :style="{ width: `${Math.min(100, Math.round((p.value / 2.5) * 100))}%` }"
          />
        </div>
      </div>
    </div>

    <!-- Campaign HM Coverage Bar (Gen 1–6 only, once team has at least 1 Pokémon) -->
    <div
      v-if="hasHms && team.length > 0"
      class="mb-4 rounded-xl rd-inset px-3 py-2.5 space-y-2"
    >
      <div class="flex items-center justify-between gap-2">
        <button
          type="button"
          @click="emit('toggleConsiderHms')"
          :class="[
            'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono-data text-[11px] font-bold transition cursor-pointer',
            considerHms
              ? 'border-[var(--rd-border)] bg-[var(--rd-surface)] text-[var(--rd-ink)]'
              : 'border-[var(--rd-border-soft)] bg-transparent text-[var(--rd-muted)]',
          ]"
        >
          <Compass class="h-3.5 w-3.5" />
          <span>{{ t.team.hmToggleLabel }}: {{ considerHms ? 'ON' : 'OFF' }}</span>
        </button>

        <button
          v-if="considerHms && hmHelpers.length > 0"
          type="button"
          @click="showHmHelpers = !showHmHelpers"
          class="inline-flex items-center gap-1 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2.5 py-1 text-[11px] font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer shrink-0"
        >
          <HelpCircle class="h-3.5 w-3.5" />
          {{ t.team.hmHelperBtn }}
        </button>
      </div>

      <div v-if="considerHms" class="flex flex-wrap items-center gap-1.5">
        <span
          v-for="hm in hmCoverage"
          :key="hm.slug"
          :class="[
            'inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono-data text-[11px] font-bold',
            hm.status === 'equipped'
              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
              : hm.status === 'learnable'
                ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-500/40'
                : 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/40',
          ]"
        >
          <Check v-if="hm.status === 'equipped'" class="h-3 w-3" />
          <span>{{ formatSlugTitle(hm.slug) }}</span>
          <span class="opacity-65">·</span>
          <span v-if="hm.status === 'equipped'">{{ hm.ownerName }}</span>
          <span v-else-if="hm.status === 'learnable'">
            {{ hm.ownerName }} ({{ t.team.hmStatusLearnable }})
          </span>
          <span v-else>{{ t.team.hmStatusMissing }}</span>
        </span>
      </div>
      <p v-else class="text-[11px] text-[var(--rd-muted)]">
        {{ t.team.hmToggleOffHint }}
      </p>

      <div
        v-if="considerHms && showHmHelpers && hmHelpers.length > 0"
        class="mt-2.5 border-t border-[var(--rd-border-soft)] pt-2.5"
      >
        <p class="text-[11px] font-bold text-[var(--rd-ink)]">
          {{ t.team.hmHelperTitle }}
        </p>
        <p class="mt-0.5 text-[11px] text-[var(--rd-muted)]">
          {{ t.team.hmHelperSubtitle }}
        </p>
        <div class="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div
            v-for="helper in hmHelpers"
            :key="helper.pokemonId"
            class="flex items-start gap-2.5 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-2"
          >
            <img
              :src="getVersionSpriteUrl(helper.pokemonId, props.versionId ?? '')"
              :alt="helper.pokemonName"
              class="h-10 w-10 shrink-0 object-contain"
              loading="lazy"
            />
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-xs font-extrabold text-[var(--rd-ink)]">
                  {{ helper.pokemonName }}
                </span>
                <span
                  v-for="mv in helper.hmMoves"
                  :key="mv"
                  class="rounded border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-1.5 py-0.5 font-mono-data text-[10px] font-bold text-[var(--rd-ink)]"
                >
                  {{ mv }}
                </span>
              </div>
              <p class="mt-0.5 text-[11px] text-[var(--rd-muted)]">
                {{ t.team.hmHelperTips[helper.tipKey] ?? '' }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
      <template v-for="(slot, index) in slots" :key="slot ? slot.pokemon.id : `empty-${index}`">
        <button
          v-if="!slot"
          type="button"
          @click="emit('openCatalog')"
          class="flex min-h-[76px] sm:min-h-[188px] w-full flex-row sm:flex-col items-center justify-start sm:justify-center gap-3 sm:gap-0 rounded-xl border-2 border-dashed border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/60 px-4 py-3 sm:p-4 text-left sm:text-center transition hover:border-[var(--rd-border)] hover:bg-[var(--rd-inset)] cursor-pointer lg:cursor-default"
        >
          <div class="sm:mb-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] text-[var(--rd-muted)]">
            <Plus class="h-5 w-5" />
          </div>
          <div class="min-w-0">
            <p class="font-mono-data text-xs font-bold text-[var(--rd-ink)]">
              {{ t.team.emptySlot }} #{{ index + 1 }}
            </p>
            <p class="mt-0.5 text-xs text-[var(--rd-muted)] lg:hidden">
              {{ t.team.emptySlotMobileHint }}
            </p>
            <p class="mt-0.5 hidden text-xs text-[var(--rd-muted)] lg:block">
              {{ t.team.emptySlotHint }}
            </p>
          </div>
        </button>

        <div
          v-else
          class="group relative flex flex-col justify-between overflow-hidden rounded-xl border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs transition hover:-translate-y-0.5"
        >
          <!-- Almanac Type-Colored Header Band -->
          <div
            class="flex items-center justify-between gap-2 border-b-2 border-[var(--rd-border)] px-3 py-1.5"
            :style="{
              backgroundColor: TYPE_COLORS[slot.pokemon.types[0]].bg,
              color: TYPE_COLORS[slot.pokemon.types[0]].text,
            }"
          >
            <button
              type="button"
              @click="emit('inspectPokemon', slot.pokemon)"
              class="flex items-center gap-1.5 min-w-0 text-left cursor-pointer"
            >
              <span class="font-mono-data text-[10px] font-bold opacity-85">
                #{{ String(slot.pokemon.id).padStart(3, '0') }}
              </span>
              <h3 class="truncate font-display text-sm font-extrabold">
                {{ slot.pokemon.displayName }}
              </h3>
            </button>
            <button
              type="button"
              @click="emit('remove', slot.pokemon.id)"
              class="rounded-md p-1.5 sm:p-0.5 opacity-80 transition hover:bg-black/20 hover:opacity-100 cursor-pointer shrink-0"
              :title="t.team.remove"
              :aria-label="t.team.remove"
            >
              <X class="h-4 w-4" />
            </button>
          </div>

          <div class="flex flex-1 flex-col justify-between p-3 bg-[var(--rd-inset)]/45">
            <div class="flex items-start gap-3 cursor-pointer" @click="emit('inspectPokemon', slot.pokemon)">
              <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-1">
                <img
                  :src="getSlotSprite(slot)"
                  :alt="slot.pokemon.displayName"
                  class="max-h-full max-w-full object-contain transition-transform group-hover:scale-105"
                  @error="onSlotSpriteError($event, slot)"
                />
              </div>
              <div class="min-w-0 flex-1 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex flex-wrap gap-1 min-w-0">
                    <TypeBadge v-for="type in slot.pokemon.types" :key="type" :type="type" size="xs" />
                  </div>
                  <span class="shrink-0 font-mono-data text-[11px] font-bold text-[var(--rd-ink)]">
                    {{ t.team.bstLabel }} {{ slot.pokemon.baseStatTotal }}
                  </span>
                </div>

                <div class="truncate text-[11px] font-medium text-[var(--rd-muted)]">
                  <template v-if="slot.obtainedFromName">
                    {{ slot.obtainedFromName }} · {{ t.stages[slot.earliestStage] }}
                  </template>
                  <template v-else>
                    {{ t.stages[slot.earliestStage] }}
                  </template>
                </div>

                <div
                  v-if="getSlotAbility(slot)"
                  class="flex items-center gap-1.5 text-[11px] min-w-0"
                  :title="
                    getSlotAbility(slot)?.synergyKey
                      ? `${getSlotAbility(slot)?.name} — ${t.pokedexModal.abilitySynergy[getSlotAbility(slot)!.synergyKey!]}`
                      : `${t.team.abilityLabel}: ${getSlotAbility(slot)?.name}`
                  "
                >
                  <span class="shrink-0 text-[var(--rd-muted)]">{{ t.team.abilityLabel }}:</span>
                  <span
                    :class="[
                      'truncate font-bold',
                      getSlotAbility(slot)?.synergyKey
                        ? 'rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35'
                        : 'text-[var(--rd-ink)]',
                    ]"
                  >
                    {{ getSlotAbility(slot)?.name }}
                  </span>
                </div>
              </div>
            </div>

            <div
              @click="emit('openMoves', slot)"
              class="mt-3 min-h-[62px] rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-2 flex flex-col justify-center cursor-pointer transition hover:border-[var(--rd-border)]"
            >
              <p v-if="slot.selectedMoves.length === 0" class="text-[11px] text-[var(--rd-muted)] italic text-center">
                {{ t.team.noMovesSelected }}
              </p>
              <div v-else class="grid grid-cols-2 gap-1.5">
                <div
                  v-for="move in slot.selectedMoves"
                  :key="move.slug"
                  :title="`${move.name} (${t.types[move.type]}${move.power ? ` · ${move.power}` : ''})`"
                  class="flex min-w-0 items-center gap-1.5 rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-1 text-[11px] font-semibold text-[var(--rd-ink)]"
                >
                  <span
                    class="h-2 w-2 rounded-full shrink-0"
                    :style="{ backgroundColor: TYPE_COLORS[move.type].bg }"
                  />
                  <span class="truncate">{{ move.name }}</span>
                </div>
              </div>
            </div>

            <div class="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                @click="emit('openMoves', slot)"
                class="inline-flex min-h-[40px] sm:min-h-0 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:border-[var(--rd-border)] cursor-pointer"
              >
                <Swords class="h-3.5 w-3.5" />
                {{ t.team.movesBtn }} ({{ slot.selectedMoves.length }}/4)
              </button>
              <button
                type="button"
                :disabled="loadingAutoMovesId === slot.pokemon.id"
                @click="emit('autoMoves', slot)"
                class="inline-flex min-h-[40px] sm:min-h-0 items-center justify-center gap-1 rounded-lg border border-[var(--rd-border)] bg-[var(--rd-surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--rd-ink)] transition hover:bg-[var(--rd-inset)] disabled:opacity-50 cursor-pointer"
                :title="t.team.autoMovesBtn"
              >
                <Loader2 v-if="loadingAutoMovesId === slot.pokemon.id" class="h-3.5 w-3.5 animate-spin" />
                <Sparkles v-else class="h-3.5 w-3.5" />
                {{ loadingAutoMovesId === slot.pokemon.id ? t.team.autoMovesLoading : t.team.autoMovesBtn }}
              </button>
              <button
                v-if="evolveTargetByPokemonId[slot.pokemon.id]"
                type="button"
                @click="emit('evolveSlot', slot.pokemon.id, evolveTargetByPokemonId[slot.pokemon.id])"
                class="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-emerald-500/45 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 transition hover:bg-emerald-500/25 cursor-pointer"
              >
                <ArrowUpCircle class="h-3.5 w-3.5" />
                {{ t.team.evolveToBtn.replace('{name}', evolveTargetByPokemonId[slot.pokemon.id].displayName) }}
              </button>
            </div>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>
