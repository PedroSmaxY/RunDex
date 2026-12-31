<script setup lang="ts">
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
  description: seoDescription,
  ogDescription: seoDescription,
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
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-50 dark:bg-[#0b0f19] text-slate-900 dark:text-slate-100">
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

    <main class="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6">
      <div class="grid grid-cols-1 gap-5 lg:grid-cols-[360px_1fr]">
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
          :show-suggestions="showSuggestions"
          :is-curated="selectedVersion.curated"
          @toggle-post-game="showPostGame = !showPostGame"
          @change-stage-filter="stageFilter = $event"
          @toggle-suggestions="showSuggestions = !showSuggestions"
          @add-pokemon="handleAddPokemon"
          @inspect-pokemon="inspectingPokemon = $event"
        />

        <div class="space-y-5 min-w-0">
          <TeamSlots
            :team="team"
            :generation="selectedVersion.generation"
            :loading-auto-moves-id="loadingAutoMovesId"
            :evolve-target-by-pokemon-id="evolveTargetByPokemonId"
            :has-presets="versionPresets.length > 0"
            :rating="teamRating"
            :has-hms="hmProfile.hasHms"
            :consider-hms="considerHms"
            :hm-coverage="hmCoverage"
            :hm-helpers="hmProfile.helpers"
            @remove="handleRemovePokemon"
            @open-moves="editingMovesSlot = $event"
            @auto-moves="handleAutoMoves"
            @inspect-pokemon="inspectingPokemon = $event"
            @evolve-slot="handleEvolveSlot"
            @open-presets="showPresetsModal = true"
            @toggle-consider-hms="considerHms = !considerHms"
          />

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

          <CoverageMatrix :team="team" :generation="selectedVersion.generation" />

          <RouteGuide
            :team="team"
            :loading-ids="loadingEncounters"
            @inspect-pokemon="inspectingPokemon = $event"
          />
        </div>
      </div>
    </main>

    <footer class="border-t border-slate-200/70 dark:border-slate-800/70 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
      {{ t.app.footerNote }}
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
