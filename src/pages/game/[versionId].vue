<script setup lang="ts">
import { Layers, MapPin, Shield, Users } from 'lucide-vue-next';
import { computed, ref } from 'vue';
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
  let param = String(route.params.versionId || '');
  if (!param && import.meta.client) {
    const match = window.location.pathname.match(/\/game\/([^/?#]+)/);
    if (match?.[1]) param = match[1];
  }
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

const routeHash = computed(() => route.hash);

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
} = usePlannerState(versionId, routeHash);

function onChangeVersion(nextVersionId: string) {
  if (nextVersionId === versionId.value) return;
  void navigateTo(localePath(`/game/${nextVersionId}`));
}

function onImportTeam(file: File) {
  void handleImport(file, (targetVerId) => {
    void navigateTo(localePath(`/game/${targetVerId}`));
  });
}

type MobilePlannerTab = 'team' | 'catalog' | 'coverage' | 'routes';
const activeMobileTab = ref<MobilePlannerTab>('team');

function selectMobileTab(tab: MobilePlannerTab) {
  activeMobileTab.value = tab;
  if (import.meta.client) {
    const mainEl = document.getElementById('planner-main');
    if (mainEl) {
      const top = mainEl.getBoundingClientRect().top + window.scrollY - 78;
      if (window.scrollY > top) {
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    }
  }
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

    <!-- Mobile Sticky Top Segmented Tabs (avoids iOS Safari bottom bar conflicts) -->
    <nav
      aria-label="Mobile section navigation"
      class="sticky top-0 z-20 border-b-2 border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs lg:hidden"
    >
      <div class="mx-auto grid max-w-2xl grid-cols-4 gap-1 px-2.5 py-2">
        <button
          type="button"
          :aria-current="activeMobileTab === 'team' ? 'page' : undefined"
          @click="selectMobileTab('team')"
          :class="[
            'flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition cursor-pointer',
            activeMobileTab === 'team'
              ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:bg-[var(--rd-inset)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <span class="flex items-center gap-1">
            <Users class="h-3.5 w-3.5 shrink-0" />
            <span class="font-mono-data text-[10px] font-extrabold">{{ team.length }}/6</span>
          </span>
          <span class="truncate max-w-full leading-tight">{{ t.app.tabTeam }}</span>
        </button>

        <button
          type="button"
          :aria-current="activeMobileTab === 'catalog' ? 'page' : undefined"
          @click="selectMobileTab('catalog')"
          :class="[
            'flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition cursor-pointer',
            activeMobileTab === 'catalog'
              ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:bg-[var(--rd-inset)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <Layers class="h-3.5 w-3.5 shrink-0" />
          <span class="truncate max-w-full leading-tight">{{ t.app.tabCatalog }}</span>
        </button>

        <button
          type="button"
          :aria-current="activeMobileTab === 'coverage' ? 'page' : undefined"
          @click="selectMobileTab('coverage')"
          :class="[
            'flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition cursor-pointer',
            activeMobileTab === 'coverage'
              ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:bg-[var(--rd-inset)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <Shield class="h-3.5 w-3.5 shrink-0" />
          <span class="truncate max-w-full leading-tight">{{ t.app.tabCoverage }}</span>
        </button>

        <button
          type="button"
          :aria-current="activeMobileTab === 'routes' ? 'page' : undefined"
          @click="selectMobileTab('routes')"
          :class="[
            'flex min-h-[42px] flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[11px] font-bold transition cursor-pointer',
            activeMobileTab === 'routes'
              ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:bg-[var(--rd-inset)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <MapPin class="h-3.5 w-3.5 shrink-0" />
          <span class="truncate max-w-full leading-tight">{{ t.app.tabRoutes }}</span>
        </button>
      </div>
    </nav>

    <main id="planner-main" class="mx-auto w-full max-w-[1440px] flex-1 px-3 py-4 pb-8 sm:px-6 sm:py-5 lg:pb-6">
      <div class="grid grid-cols-1 gap-5 lg:grid-cols-[360px_1fr]">
        <div
          id="section-catalog"
          :class="activeMobileTab === 'catalog' ? 'block' : 'hidden lg:block'"
        >
          <CatalogPanel
            :catalog="catalog"
            :team="team"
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
            @remove-pokemon="handleRemovePokemon"
            @inspect-pokemon="inspectingPokemon = $event"
            @open-team="selectMobileTab('team')"
          />
        </div>

        <div class="space-y-5 min-w-0">
          <div
            id="section-team"
            :class="activeMobileTab === 'team' ? 'block' : 'hidden lg:block'"
          >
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
              @open-catalog="selectMobileTab('catalog')"
            />
          </div>

          <div
            v-if="showSuggestions && team.length < 6"
            :class="activeMobileTab === 'team' ? 'block' : 'hidden lg:block'"
          >
            <SuggestionsPanel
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
          </div>

          <div
            id="section-coverage"
            :class="activeMobileTab === 'coverage' ? 'block' : 'hidden lg:block'"
          >
            <CoverageMatrix :team="team" :generation="selectedVersion.generation" />
          </div>

          <div
            id="section-routes"
            :class="activeMobileTab === 'routes' ? 'block' : 'hidden lg:block'"
          >
            <RouteGuide
              :team="team"
              :version="selectedVersion"
              :loading-ids="loadingEncounters"
              @inspect-pokemon="inspectingPokemon = $event"
            />
          </div>
        </div>
      </div>
    </main>

    <AppFooter wide />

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
      :has-existing-team="team.length > 0"
      :loading-preset-id="loadingPresetId"
      @apply="handleApplyPreset"
      @close="showPresetsModal = false"
    />
  </div>
</template>
