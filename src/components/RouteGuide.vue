<script setup lang="ts">
import { ChevronDown, ChevronUp, Compass, Loader2, MapPin } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import { useI18n } from '../i18n';
import type { TeamSlot } from '../types';
import { formatSlugTitle } from '../utils/format';
import { TYPE_COLORS } from '../utils/typeChart';
import TypeBadge from './TypeBadge.vue';

const props = defineProps<{
  team: TeamSlot[];
  loadingIds: Set<number>;
}>();

const emit = defineEmits<{
  inspectPokemon: [pokemon: TeamSlot['pokemon']];
}>();

const { t } = useI18n();
const expandedIds = ref<Set<number>>(new Set());

const sortedTeam = computed(() =>
  [...props.team].sort((a, b) => {
    if (a.earliestStageOrder !== b.earliestStageOrder) {
      return a.earliestStageOrder - b.earliestStageOrder;
    }
    return a.pokemon.id - b.pokemon.id;
  }),
);

function toggleExpand(id: number) {
  const next = new Set(expandedIds.value);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  expandedIds.value = next;
}
</script>

<template>
  <section class="rd-card rounded-2xl p-4 sm:p-5">
    <div class="mb-4 pb-2.5 border-b border-[var(--rd-border-soft)]">
      <div class="flex items-center gap-2">
        <Compass class="h-5 w-5 text-[var(--rd-accent)]" />
        <h2 class="font-display text-base font-extrabold text-[var(--rd-ink)]">{{ t.routes.title }}</h2>
      </div>
      <p class="text-xs text-[var(--rd-muted)]">{{ t.routes.subtitle }}</p>
    </div>

    <div
      v-if="sortedTeam.length === 0"
      class="rounded-xl border-2 border-dashed border-[var(--rd-border-soft)] bg-[var(--rd-inset)]/50 py-10 text-center text-xs text-[var(--rd-muted)]"
    >
      {{ t.routes.emptyState }}
    </div>

    <div v-else class="space-y-5">
      <!-- Visual Journey Timeline -->
      <div class="rd-inset rounded-xl p-3.5 sm:p-4">
        <p class="mb-3 font-mono-data text-[11px] font-bold uppercase tracking-wide text-[var(--rd-muted)]">
          {{ t.routes.timelineTitle }}
        </p>

        <!-- Mobile Vertical Connected Timeline (clean alignment, zero uneven wrapping) -->
        <div class="relative space-y-2.5 sm:hidden">
          <div
            v-if="sortedTeam.length > 1"
            class="pointer-events-none absolute left-[13px] top-4 bottom-4 w-0.5 opacity-35"
            style="background-color: var(--rd-accent)"
          />
          <button
            v-for="(slot, idx) in sortedTeam"
            :key="`mob-tl-${slot.pokemon.id}`"
            type="button"
            @click="emit('inspectPokemon', slot.pokemon)"
            class="relative z-10 flex w-full items-center gap-3 text-left cursor-pointer group"
          >
            <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] font-mono-data text-xs font-extrabold text-[var(--rd-ink)]">
              {{ idx + 1 }}
            </span>
            <div class="flex flex-1 min-w-0 items-center justify-between gap-2 rounded-xl border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2.5 py-2 transition group-active:border-[var(--rd-border)]">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] p-0.5">
                  <img :src="slot.pokemon.sprite" :alt="slot.pokemon.displayName" class="max-h-full max-w-full object-contain" />
                </div>
                <div class="min-w-0">
                  <p class="truncate text-sm font-bold text-[var(--rd-ink)]">
                    {{ slot.pokemon.displayName }}
                  </p>
                  <p
                    v-if="slot.obtainedFromName"
                    class="truncate text-[11px] font-semibold text-amber-700 dark:text-amber-300"
                  >
                    {{ t.routes.obtainViaLabel.replace('{name}', slot.obtainedFromName) }}
                  </p>
                </div>
              </div>
              <span class="shrink-0 rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-inset)] px-2 py-1 text-[10px] font-bold text-[var(--rd-muted)]">
                {{ t.stages[slot.earliestStage] }}
              </span>
            </div>
          </button>
        </div>

        <!-- Desktop Horizontal Timeline (generous top padding so step numbers never clip) -->
        <div class="relative hidden sm:flex sm:flex-nowrap sm:justify-between sm:gap-2 overflow-x-auto pt-2 pb-1 px-2">
          <div
            class="pointer-events-none hidden sm:block absolute left-8 right-8 top-9 h-0.5 opacity-35"
            style="background-color: var(--rd-accent)"
          />
          <div
            v-for="(slot, idx) in sortedTeam"
            :key="slot.pokemon.id"
            @click="emit('inspectPokemon', slot.pokemon)"
            class="group relative z-10 flex min-w-[96px] flex-1 flex-col items-center text-center cursor-pointer"
          >
            <span class="mb-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-[var(--rd-border)] bg-[var(--rd-surface)] px-1.5 font-mono-data text-[11px] font-extrabold text-[var(--rd-ink)]">
              {{ idx + 1 }}
            </span>
            <div class="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs transition group-hover:scale-105">
              <img :src="slot.pokemon.sprite" :alt="slot.pokemon.displayName" class="h-10 w-10 object-contain" />
            </div>
            <p class="mt-1.5 max-w-[104px] truncate text-xs font-bold text-[var(--rd-ink)]">
              {{ slot.pokemon.displayName }}
            </p>
            <span
              v-if="slot.obtainedFromName"
              class="mt-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300"
            >
              {{ t.routes.obtainViaLabel.replace('{name}', slot.obtainedFromName) }}
            </span>
            <span class="mt-1 rounded-md border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--rd-muted)]">
              {{ t.stages[slot.earliestStage] }}
            </span>
          </div>
        </div>
      </div>

      <!-- Route Cards (Almanac type-colored top bar + structured encounter details) -->
      <div class="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        <div
          v-for="slot in sortedTeam"
          :key="slot.pokemon.id"
          class="overflow-hidden rounded-xl border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs"
        >
          <!-- Type-colored compact header -->
          <div
            class="flex items-center justify-between gap-2 border-b-2 border-[var(--rd-border)] px-3 py-1.5 cursor-pointer"
            :style="{
              backgroundColor: TYPE_COLORS[slot.pokemon.types[0]].bg,
              color: TYPE_COLORS[slot.pokemon.types[0]].text,
            }"
            @click="emit('inspectPokemon', slot.pokemon)"
          >
            <h3 class="font-display text-sm font-extrabold truncate">
              {{ slot.pokemon.displayName }}
            </h3>
            <span class="rounded-md bg-black/20 px-2 py-0.5 text-[11px] font-bold shrink-0">
              {{ t.stages[slot.earliestStage] }}
            </span>
          </div>

          <div class="p-3.5 bg-[var(--rd-inset)]/45 space-y-3">
            <div
              class="flex items-center gap-3 cursor-pointer"
              @click="emit('inspectPokemon', slot.pokemon)"
            >
              <div class="flex h-13 w-13 shrink-0 items-center justify-center rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)]">
                <img :src="slot.pokemon.sprite" :alt="slot.pokemon.displayName" class="h-12 w-12 object-contain pixelated transition-transform hover:scale-105" />
              </div>
              <div class="min-w-0 flex-1 flex flex-wrap items-center gap-1.5">
                <TypeBadge v-for="type in slot.pokemon.types" :key="type" :type="type" size="xs" />
                <span
                  v-if="slot.obtainedFromName"
                  class="rounded-md bg-amber-500/15 border border-amber-500/35 px-1.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300"
                >
                  {{ t.routes.obtainViaLabel.replace('{name}', slot.obtainedFromName) }}
                </span>
              </div>
            </div>

            <div>
              <div v-if="loadingIds.has(slot.pokemon.id)" class="flex items-center gap-2 text-xs text-[var(--rd-muted)]">
                <Loader2 class="h-3.5 w-3.5 animate-spin" />
                {{ t.routes.loadingEncounter }}
              </div>

              <div
                v-else-if="!slot.encounters[0]"
                class="rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-2.5 text-xs text-[var(--rd-muted)]"
              >
                <p class="font-bold text-[var(--rd-ink)]">{{ t.routes.noEncounterData }}</p>
                <p class="mt-0.5">{{ t.routes.noEncounterHint }}</p>
              </div>

              <div v-else class="space-y-2">
                <div class="rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-3 text-xs">
                  <div class="flex items-start justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 font-bold text-[var(--rd-ink)]">
                      <MapPin class="h-3.5 w-3.5 text-rose-500 shrink-0" />
                      {{ slot.encounters[0].locationName }}
                    </span>
                    <span
                      v-if="slot.encounters[0].isPostGame"
                      class="rounded bg-amber-500/20 px-1.5 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300"
                    >
                      {{ t.routes.postGameTag }}
                    </span>
                    <span
                      v-if="slot.encounters[0].isGiftOrSpecial"
                      class="rounded bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-bold text-sky-700 dark:text-sky-300"
                    >
                      {{ t.routes.giftTag }}
                    </span>
                  </div>
                  <div class="mt-2 grid grid-cols-3 gap-2 border-t border-[var(--rd-border-soft)] pt-2 text-[11px]">
                    <div>
                      <span class="block font-semibold text-[var(--rd-muted)]">{{ t.routes.methodLabel }}</span>
                      <span class="font-bold text-[var(--rd-ink)]">{{ t.methods[slot.encounters[0].method] ?? formatSlugTitle(slot.encounters[0].method) }}</span>
                    </div>
                    <div>
                      <span class="block font-semibold text-[var(--rd-muted)]">{{ t.routes.chanceLabel }}</span>
                      <span class="font-mono-data font-extrabold text-emerald-600 dark:text-emerald-400">
                        {{ slot.encounters[0].chance }}%
                      </span>
                    </div>
                    <div>
                      <span class="block font-semibold text-[var(--rd-muted)]">{{ t.routes.levelRangeLabel }}</span>
                      <span class="font-mono-data font-bold text-[var(--rd-ink)]">
                        Lv. {{ slot.encounters[0].minLevel }}
                        <template v-if="slot.encounters[0].maxLevel > slot.encounters[0].minLevel">
                          –{{ slot.encounters[0].maxLevel }}
                        </template>
                      </span>
                    </div>
                  </div>
                  <p
                    v-if="slot.encounters[0].note"
                    class="mt-2 text-[11px] font-medium text-[var(--rd-muted)]"
                  >
                    {{ slot.encounters[0].note }}
                  </p>
                  <div
                    v-if="slot.encounters[0].conditions.length > 0"
                    class="mt-1.5 flex flex-wrap items-center gap-1"
                  >
                    <span
                      v-for="cond in slot.encounters[0].conditions"
                      :key="cond"
                      class="inline-flex items-center rounded bg-sky-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300"
                    >
                      {{ t.conditions[cond] ?? formatSlugTitle(cond) }}
                    </span>
                  </div>
                </div>

                <div v-if="slot.encounters.slice(1, 8).length > 0">
                  <button
                    type="button"
                    @click="toggleExpand(slot.pokemon.id)"
                    class="inline-flex items-center gap-1 text-xs font-bold text-[var(--rd-ink)] hover:underline cursor-pointer"
                  >
                    <ChevronUp v-if="expandedIds.has(slot.pokemon.id)" class="h-3.5 w-3.5" />
                    <ChevronDown v-else class="h-3.5 w-3.5" />
                    {{
                      expandedIds.has(slot.pokemon.id)
                        ? t.routes.hideLocations
                        : t.routes.moreLocations.replace('{count}', String(slot.encounters.slice(1, 8).length))
                    }}
                  </button>

                  <div v-if="expandedIds.has(slot.pokemon.id)" class="mt-2 space-y-1.5">
                    <div
                      v-for="enc in slot.encounters.slice(1, 8)"
                      :key="`${enc.locationAreaSlug}-${enc.method}`"
                      class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] px-2.5 py-1.5 text-[11px]"
                    >
                      <span class="font-bold text-[var(--rd-ink)]">{{ enc.locationName }}</span>
                      <span class="font-mono-data text-[var(--rd-muted)]">
                        {{ t.methods[enc.method] ?? formatSlugTitle(enc.method) }} ·
                        <strong class="text-emerald-600 dark:text-emerald-400">{{ enc.chance }}%</strong>
                        · Lv. {{ enc.minLevel }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
