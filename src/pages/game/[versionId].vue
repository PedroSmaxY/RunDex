<script setup lang="ts">
import { Layers, MapPin, Shield, Users } from 'lucide-vue-next';
import { computed } from 'vue';
import CatalogPanel from '../../components/CatalogPanel.vue';
import CoverageMatrix from '../../components/CoverageMatrix.vue';
import HeaderBar from '../../components/HeaderBar.vue';
import MovePickerModal from '../../components/MovePickerModal.vue';
import PokemonDetailModal from '../../components/PokemonDetailModal.vue';
import PresetTeamsModal from '../../components/PresetTeamsModal.vue';
import RouteGuide from '../../components/RouteGuide.vue';
import SuggestionsPanel from '../../components/SuggestionsPanel.vue';
import TeamSlots from '../../components/TeamSlots.vue';
import { DEFAULT_VERSION_ID, GAME_VERSIONS, getVersionById } from '../../data/versions';
import { useI18n } from '../../i18n';
import { getContrastTextForHex, getSafeVersionAccent } from '../../utils/format';

const route = useRoute();
const { t } = useI18n();
const { theme, toggleTheme } = useTheme();
const localePath = useLocalePath();

const versionId = computed(() => {
  const param = String(route.params.versionId || DEFAULT_VERSION_ID);
  const exists = GAME_VERSIONS.some((v) => v.id === param);
  return exists ? param : DEFAULT_VERSION_ID;
});

const versionInfo = computed(() => getVersionById(versionId.value));
const safeAccent = computed(() => getSafeVersionAccent(versionInfo.value.accentColor, theme.value));
const safeAccentFg = computed(() => getContrastTextForHex(safeAccent.value));

const seoTitle = computed(() =>
  t.value.seo.plannerTitle.replace('{version}', versionInfo.value.name),
);
const seoDescription = computed(() =>
  t.value.seo.plannerDescription
    .replace('{version}', versionInfo.value.name)
    .replace('{generation}', versionInfo.value.generationLabel),
);

useSeoMeta({
  title: seoTitle,
  ogTitle: seoTitle,
  twitterTitle: seoTitle,
  description: seoDescription,
  ogDescription: seoDescription,
  twitterDescription: seoDescription,
});

const {
  selectedVersion,
  mode,
  currentStage,
  considerHms,
  activeLevelCap,
  currentStageOrder,
  catalog,
  loadingCatalog,
  excludedIds,
  stageByPokemonId,
  hydrationProgress,
  team,
  teamIds,
  teamCountByVersion,
  loadingEncounters,
  loadingAutoMovesId,
  loadingPresetId,
  editingMovesSlot,
  inspectingPokemon,
  showPostGame,
  stageFilter,
  showSuggestions,
  noTradeEvos,
  showPresetsModal,
  copiedLink,
  versionPresets,
  hmProfile,
  hmCoverage,
  teamRating,
  presetRatings,
  activeTeamStarterId,
  evolveTargetByPokemonId,
  currentGymBattle,
  gymSuggestions,
  suggestions,
  handleAddPokemon,
  handleRemovePokemon,
  handleEvolveSlot,
  handleSaveMoves,
  handleAutoMoves,
  handleApplyPreset,
  handleInspectPokemonById,
  handleExport,
  handleImport,
  handleShare,
} = usePlannerState(versionId);

function onChangeVersion(nextVersionId: string) {
  if (nextVersionId === versionId.value) return;
  void navigateTo(localePath(`/game/${nextVersionId}`));
}

function onImportTeam(file: File) {
  void handleImport(file, (targetVerId) => {
    void navigateTo(localePath(`/game/${targetVerId}`));
  });
}

function scrollToSection(id: string) {
  if (!import.meta.client) return;
  const el = document.getElementById(id);
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
</script>

<template>
  <div
    class="min-h-screen flex flex-col rd-canvas"
    :style="{ '--rd-accent': safeAccent, '--rd-accent-fg': safeAccentFg }"
  >
    <HeaderBar
      :selected-version="selectedVersion"
      :mode="mode"
      :current-stage="currentStage"
      :active-level-cap="activeLevelCap"
      :theme="theme"
      :copied-link="copiedLink"
      :team-count="team.length"
      :team-count-by-version="teamCountByVersion"
      @change-version="onChangeVersion"
      @change-mode="mode = $event"
      @change-stage="currentStage = $event"
      @toggle-theme="toggleTheme"
      @export-team="handleExport"
      @import-team="onImportTeam"
      @share-team="handleShare"
      @clear-team="team = []"
    />

    <main class="mx-auto w-full max-w-[1440px] flex-1 px-3 py-4 pb-24 sm:px-6 sm:py-5 lg:pb-6">
      <div class="grid grid-cols-1 gap-5 lg:grid-cols-[360px_1fr]">
        <div id="section-catalog" class="scroll-mt-4">
          <CatalogPanel
            :catalog="catalog"
            :loading="loadingCatalog"
            :generation="selectedVersion.generation"
            :team-ids="teamIds"
            :team-full="team.length >= 6"
            :excluded-ids="excludedIds"
            :mode="mode"
            :current-stage="currentStage"
            :current-stage-order="currentStageOrder"
            :active-level-cap="activeLevelCap"
            :hydration-progress="hydrationProgress"
            :show-post-game="showPostGame"
            :stage-filter="stageFilter"
            :stage-by-pokemon-id="stageByPokemonId"
            :is-curated="selectedVersion.curated"
            @toggle-post-game="showPostGame = !showPostGame"
            @change-stage-filter="stageFilter = $event"
            @add-pokemon="handleAddPokemon"
            @inspect-pokemon="inspectingPokemon = $event"
          />
        </div>

        <div class="space-y-5 min-w-0">
          <div id="section-team" class="scroll-mt-4">
            <TeamSlots
              :team="team"
              :version-id="selectedVersion.id"
              :generation="selectedVersion.generation"
              :loading-auto-moves-id="loadingAutoMovesId"
              :evolve-target-by-pokemon-id="evolveTargetByPokemonId"
              :has-presets="versionPresets.length > 0"
              :rating="teamRating"
              :has-hms="hmProfile.hasHms"
              :consider-hms="considerHms"
              :hm-coverage="hmCoverage"
              :hm-helpers="hmProfile.helpers"
              :show-suggestions="showSuggestions"
              @remove="handleRemovePokemon"
              @open-moves="editingMovesSlot = $event"
              @auto-moves="handleAutoMoves"
              @inspect-pokemon="inspectingPokemon = $event"
              @evolve-slot="handleEvolveSlot"
              @open-presets="showPresetsModal = true"
              @toggle-consider-hms="considerHms = !considerHms"
              @toggle-suggestions="showSuggestions = !showSuggestions"
            />
          </div>

          <SuggestionsPanel
            v-if="showSuggestions"
            :suggestions="suggestions"
            :gym-suggestions="gymSuggestions"
            :current-gym-battle="currentGymBattle"
            :mode="mode"
            :team="team"
            :generation="selectedVersion.generation"
            :team-ids="teamIds"
            :team-full="team.length >= 6"
            :no-trade-evos="noTradeEvos"
            @add-pokemon="handleAddPokemon"
            @inspect-pokemon="inspectingPokemon = $event"
            @toggle-no-trade-evos="noTradeEvos = !noTradeEvos"
            @close="showSuggestions = false"
          />

          <div id="section-coverage" class="scroll-mt-4">
            <CoverageMatrix :team="team" :generation="selectedVersion.generation" />
          </div>

          <div id="section-routes" class="scroll-mt-4">
            <RouteGuide
              :team="team"
              :loading-ids="loadingEncounters"
              @inspect-pokemon="inspectingPokemon = $event"
            />
          </div>
        </div>
      </div>
    </main>

    <!-- Mobile Thumb-Zone Quick Nav Bar (hidden on desktop) -->
    <nav
      aria-label="Mobile section navigation"
      class="fixed inset-x-0 bottom-0 z-30 border-t-2 border-[var(--rd-border)] bg-[var(--rd-surface)]/95 backdrop-blur-md lg:hidden"
    >
      <div class="mx-auto grid max-w-lg grid-cols-4 gap-1 px-2 py-1.5">
        <button
          type="button"
          @click="scrollToSection('section-catalog')"
          class="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-bold text-[var(--rd-ink)] active:bg-[var(--rd-inset)] cursor-pointer"
        >
          <Layers class="h-4 w-4 text-[var(--rd-accent)]" />
          <span class="truncate max-w-full">{{ t.filters.title.split(' ')[0] }}</span>
        </button>
        <button
          type="button"
          @click="scrollToSection('section-team')"
          class="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-bold text-[var(--rd-ink)] active:bg-[var(--rd-inset)] cursor-pointer"
        >
          <Users class="h-4 w-4 text-[var(--rd-accent)]" />
          <span class="font-mono-data">{{ team.length }}/6</span>
        </button>
        <button
          type="button"
          @click="scrollToSection('section-coverage')"
          class="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-bold text-[var(--rd-ink)] active:bg-[var(--rd-inset)] cursor-pointer"
        >
          <Shield class="h-4 w-4 text-[var(--rd-accent)]" />
          <span class="truncate max-w-full">{{ t.coverage.defensiveTab.split(' ')[0] }}</span>
        </button>
        <button
          type="button"
          @click="scrollToSection('section-routes')"
          class="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-bold text-[var(--rd-ink)] active:bg-[var(--rd-inset)] cursor-pointer"
        >
          <MapPin class="h-4 w-4 text-[var(--rd-accent)]" />
          <span class="truncate max-w-full">{{ t.routes.stageLabel }}</span>
        </button>
      </div>
    </nav>

    <footer class="border-t border-[var(--rd-border-soft)] bg-[var(--rd-surface)]/80 py-5">
      <div class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 text-xs text-[var(--rd-muted)] sm:px-6">
        <span class="font-display font-bold text-[var(--rd-ink)]">
          Run<span class="text-[var(--rd-accent)]">Dex</span>
        </span>
        <span>{{ t.app.footerNote }}</span>
      </div>
    </footer>

    <MovePickerModal
      v-if="editingMovesSlot"
      :slot="editingMovesSlot"
      :version="selectedVersion"
      :level-cap="mode === 'journey' ? activeLevelCap : undefined"
      @save="handleSaveMoves"
      @close="editingMovesSlot = null"
    />

    <PokemonDetailModal
      v-if="inspectingPokemon"
      :pokemon="inspectingPokemon"
      :version="selectedVersion"
      :team="team"
      :in-team="teamIds.has(inspectingPokemon.id)"
      :team-full="team.length >= 6"
      @add-to-team="handleAddPokemon"
      @select-pokemon="handleInspectPokemonById"
      @close="inspectingPokemon = null"
    />

    <PresetTeamsModal
      v-if="showPresetsModal"
      :version="selectedVersion"
      :presets="versionPresets"
      :preset-ratings="presetRatings"
      :initial-starter-id="activeTeamStarterId"
      :loading-preset-id="loadingPresetId"
      @apply="handleApplyPreset"
      @close="showPresetsModal = false"
    />
  </div>
</template>
