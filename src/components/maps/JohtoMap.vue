<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  isKantoPostGameLocation,
  JOHTO_MAP_NODES,
  resolveJohtoCoords,
} from '../../data/maps/johtoCoordinates';
import { resolveKantoCoordinate } from '../../data/maps/kantoCoordinates';
import { useI18n } from '../../i18n';
import type { EncounterEntry } from '../../types';
import KantoMap from './KantoMap.vue';

const props = defineProps<{
  encounters: EncounterEntry[];
  activeSlug: string | null;
  versionId?: string;
  loading?: boolean;
}>();

const emit = defineEmits<{
  selectLocation: [slug: string];
  hoverLocation: [slug: string | null];
}>();

const { t } = useI18n();
const hoveredKey = ref<string | null>(null);
const activeSubRegion = ref<'johto' | 'kanto'>('johto');
const isGsc = computed(() => ['gold', 'silver', 'crystal'].includes(props.versionId ?? ''));

const visibleMapNodes = computed(() =>
  isGsc.value ? JOHTO_MAP_NODES.filter((n) => n.id !== 'safari-zone') : JOHTO_MAP_NODES,
);

const johtoEncounters = computed(() =>
  props.encounters.filter((enc) => resolveJohtoCoords(enc.locationAreaSlug) !== null),
);

const kantoEncounters = computed(() =>
  props.encounters.filter(
    (enc) =>
      resolveJohtoCoords(enc.locationAreaSlug) === null &&
      (isKantoPostGameLocation(enc.locationAreaSlug) ||
        resolveKantoCoordinate(enc.locationAreaSlug) !== null),
  ),
);

const kantoPinCount = computed(() => {
  const keys = new Set<string>();
  for (const enc of kantoEncounters.value) {
    const coord = resolveKantoCoordinate(enc.locationAreaSlug);
    if (coord) keys.add(`${coord.x},${coord.y}`);
  }
  return keys.size;
});

const westIslandPath =
  'M 34 156 L 86 156 Q 94 156 96 164 L 106 202 L 104 256 Q 104 264 96 264 L 68 266 L 36 226 Q 30 218 30 208 L 30 164 Q 30 156 34 156 Z';

const mainlandPath =
  'M 122 96 L 204 80 L 288 38 Q 298 34 310 36 L 340 42 L 428 84 L 512 96 Q 520 98 520 108 L 520 222 Q 520 232 512 238 L 444 282 L 326 286 L 294 316 L 188 316 Q 180 316 178 306 L 170 218 L 120 188 Q 114 184 114 176 L 116 104 Q 116 98 122 96 Z';

const pins = computed(() => {
  const byCoord = new Map<
    string,
    {
      key: string;
      x: number;
      y: number;
      label: string;
      slug: string;
      isPostGame: boolean;
      maxChance: number;
    }
  >();

  for (const enc of johtoEncounters.value) {
    const coord = resolveJohtoCoords(enc.locationAreaSlug);
    if (!coord) continue;
    const key = `${coord.x},${coord.y}`;
    const prev = byCoord.get(key);
    if (!prev || enc.chance > prev.maxChance) {
      byCoord.set(key, {
        key,
        x: coord.x,
        y: coord.y,
        label: coord.label,
        slug: enc.locationAreaSlug,
        isPostGame: enc.isPostGame,
        maxChance: enc.chance,
      });
    }
  }
  return Array.from(byCoord.values());
});

const activePin = computed(() => {
  if (hoveredKey.value) {
    return pins.value.find((p) => p.key === hoveredKey.value) ?? null;
  }
  if (props.activeSlug) {
    const exact = pins.value.find((p) => p.slug === props.activeSlug);
    if (exact) return exact;
  }
  return pins.value[0] ?? null;
});

const showEmptyState = computed(() => !props.loading && pins.value.length === 0);

// Auto-switch to Kanto when the selected encounter is in Kanto or the Pokémon only appears in Kanto
watch(
  [() => props.activeSlug, () => pins.value.length, kantoPinCount],
  ([slug, johtoCount, kCount]) => {
    if (slug && resolveJohtoCoords(slug) === null && resolveKantoCoordinate(slug) !== null) {
      activeSubRegion.value = 'kanto';
      return;
    }
    if (johtoCount === 0 && kCount > 0) {
      activeSubRegion.value = 'kanto';
    } else if (johtoCount > 0 && kCount === 0) {
      activeSubRegion.value = 'johto';
    }
  },
  { immediate: true },
);

function onPinEnter(pin: { key: string; slug: string }) {
  hoveredKey.value = pin.key;
  emit('hoverLocation', pin.slug);
}

function onPinLeave() {
  hoveredKey.value = null;
  emit('hoverLocation', null);
}

const CAVE_LANDMARKS = [
  { id: 'mt-mortar', label: 'Mt. Mortar', x: 268, y: 112, lx: 268, ly: 99 },
  { id: 'ice-path', label: 'Ice Path', x: 374, y: 112, lx: 364, ly: 128 },
  { id: 'union-cave', label: 'Union Cave', x: 278, y: 284, lx: 314, ly: 294 },
  { id: 'whirl', label: 'Whirl Isl.', x: 142, y: 244, lx: 148, ly: 262 },
];

const calloutWidth = computed(() => {
  if (!activePin.value) return 108;
  return Math.min(220, Math.max(96, Math.round(activePin.value.label.length * 5.6 + 22)));
});

const calloutX = computed(() => {
  if (!activePin.value) return 0;
  const w = calloutWidth.value;
  return Math.min(566 - w, Math.max(-6, activePin.value.x - w / 2));
});

const calloutAbove = computed(() => (activePin.value ? activePin.value.y > 48 : true));
</script>

<template>
  <div class="overflow-hidden rounded-xl border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs">
    <!-- Scalable Sub-Region Switcher Bar (Johto | Kanto Post-Game) -->
    <div class="flex items-center justify-between gap-2 border-b-2 border-[var(--rd-border)] bg-[var(--rd-inset)] px-2.5 py-1.5">
      <div class="inline-flex rounded-lg border border-[var(--rd-border-soft)] bg-[var(--rd-surface)] p-0.5">
        <button
          type="button"
          @click="activeSubRegion = 'johto'"
          :class="[
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition cursor-pointer',
            activeSubRegion === 'johto'
              ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <span>Johto</span>
          <span
            v-if="pins.length > 0"
            :class="[
              'rounded px-1 font-mono-data text-[10px] font-extrabold',
              activeSubRegion === 'johto' ? 'bg-black/20' : 'bg-[var(--rd-inset)] text-[var(--rd-ink)]',
            ]"
          >
            {{ pins.length }}
          </span>
        </button>
        <button
          type="button"
          @click="activeSubRegion = 'kanto'"
          :class="[
            'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-bold transition cursor-pointer',
            activeSubRegion === 'kanto'
              ? 'bg-[var(--rd-accent)] text-[var(--rd-accent-fg)] shadow-xs'
              : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
          ]"
        >
          <span>Kanto</span>
          <span
            v-if="kantoPinCount > 0"
            :class="[
              'rounded px-1 font-mono-data text-[10px] font-extrabold',
              activeSubRegion === 'kanto' ? 'bg-black/20' : 'bg-amber-500/20 text-amber-800 dark:text-amber-300',
            ]"
          >
            {{ kantoPinCount }}
          </span>
        </button>
      </div>
      <span class="font-mono-data text-[10px] font-bold uppercase tracking-wider text-[var(--rd-muted)]">
        {{ activeSubRegion === 'kanto' ? t.routes.postGameTag : isGsc ? 'GSC' : 'HGSS' }}
      </span>
    </div>

    <!-- Full Kanto Sub-Region Map -->
    <KantoMap
      v-if="activeSubRegion === 'kanto'"
      :encounters="kantoEncounters"
      :active-slug="activeSlug"
      :loading="loading"
      hide-sevii
      embedded
      @select-location="emit('selectLocation', $event)"
      @hover-location="emit('hoverLocation', $event)"
    />

    <!-- Johto Mainland Map -->
    <template v-else>
    <div class="relative w-full">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-14 -12 588 374"
        :class="['block h-auto w-full select-none transition-opacity', showEmptyState ? 'opacity-35' : 'opacity-100']"
        role="img"
        :aria-label="isGsc ? 'Johto Region Map (Gold / Silver / Crystal)' : 'Johto Region Map (HeartGold / SoulSilver)'"
      >
        <defs>
          <pattern id="johto-atlas-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--rd-map-ocean-grid)" stroke-width="0.65" opacity="0.55" />
          </pattern>
          <clipPath id="johto-mainland-clip">
            <path :d="mainlandPath" />
          </clipPath>
        </defs>

        <!-- Ocean & Grid -->
        <rect x="-14" y="-12" width="588" height="374" fill="var(--rd-map-ocean)" />
        <rect x="-14" y="-12" width="588" height="374" fill="url(#johto-atlas-grid)" />

        <!-- Coastal Shelf -->
        <g fill="none" stroke="var(--rd-map-shelf)" stroke-linejoin="round" stroke-linecap="round">
          <path :d="westIslandPath" stroke-width="11" />
          <circle cx="142" cy="244" r="14" stroke-width="9" />
          <path :d="mainlandPath" stroke-width="12" />
        </g>

        <!-- Offset Shadow -->
        <g transform="translate(0, 3)">
          <path :d="westIslandPath" fill="var(--rd-map-shadow)" />
          <circle cx="142" cy="244" r="14" fill="var(--rd-map-shadow)" />
          <path :d="mainlandPath" fill="var(--rd-map-shadow)" />
        </g>

        <!-- Landmasses -->
        <path :d="westIslandPath" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" stroke-linejoin="round" />
        <circle cx="142" cy="244" r="14" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="1.8" />
        <path :d="mainlandPath" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" stroke-linejoin="round" />

        <!-- Northern Highland & Lake of Rage -->
        <g clip-path="url(#johto-mainland-clip)">
          <path d="M 110 30 L 526 30 L 526 106 L 380 96 L 240 94 L 110 104 Z" fill="var(--rd-map-land-high)" opacity="0.65" />
          <ellipse cx="312" cy="58" rx="18" ry="11" fill="var(--rd-map-ocean)" stroke="var(--rd-map-coast)" stroke-width="1.3" />
        </g>

        <!-- Clickable East Gateway to Full Kanto Map -->
        <g class="cursor-pointer" @click="activeSubRegion = 'kanto'">
          <rect
            x="466"
            y="246"
            width="82"
            height="28"
            rx="7"
            fill="var(--rd-map-shelf)"
            stroke="var(--rd-map-coast)"
            stroke-width="1.4"
            stroke-dasharray="4 2.5"
          />
          <text
            x="507"
            y="263"
            text-anchor="middle"
            fill="var(--rd-map-label)"
            font-size="8.2"
            font-weight="800"
          >
            Kanto →
          </text>
        </g>

        <!-- Sea Routes -->
        <g stroke="var(--rd-map-water-route)" stroke-width="2.8" stroke-dasharray="5 4" fill="none" stroke-linecap="round">
          <path d="M 138 166 L 120 200 L 120 236 L 88 236" />
          <path d="M 120 236 L 142 244" />
          <path d="M 414 256 L 454 256" />
        </g>

        <!-- Johto Land Route Network (Dual-stroke road) -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <g stroke="var(--rd-map-road-casing)" stroke-width="6">
            <path d="M 414 256 L 344 256 L 344 174 L 278 174 L 278 284 L 234 294 L 198 294 L 192 226 L 192 164 L 234 164 L 224 112" />
            <path d="M 278 174 L 234 164" />
            <path d="M 224 112 L 138 112 L 138 166" />
            <path v-if="!isGsc" d="M 88 236 L 64 214 L 54 174" />
            <path d="M 224 112 L 312 112 L 396 112" />
            <path d="M 312 112 L 312 58" />
            <path d="M 396 112 L 396 222 L 380 256" />
            <path d="M 454 256 L 492 214 L 492 124" />
            <path d="M 492 186 L 460 186" />
          </g>
          <g stroke="var(--rd-map-road)" stroke-width="3.2">
            <path d="M 414 256 L 344 256 L 344 174 L 278 174 L 278 284 L 234 294 L 198 294 L 192 226 L 192 164 L 234 164 L 224 112" />
            <path d="M 278 174 L 234 164" />
            <path d="M 224 112 L 138 112 L 138 166" />
            <path v-if="!isGsc" d="M 88 236 L 64 214 L 54 174" />
            <path d="M 224 112 L 312 112 L 396 112" />
            <path d="M 312 112 L 312 58" />
            <path d="M 396 112 L 396 222 L 380 256" />
            <path d="M 454 256 L 492 214 L 492 124" />
            <path d="M 492 186 L 460 186" />
          </g>
        </g>

        <!-- Minimal Compass Mark -->
        <g transform="translate(22, 24)" opacity="0.78" class="pointer-events-none">
          <circle cx="0" cy="0" r="10" fill="var(--rd-map-shelf)" stroke="var(--rd-map-coast)" stroke-width="1" />
          <path d="M 0 -7 L 2 -1 L 0 -2.2 L -2 -1 Z" fill="#ef4444" />
          <path d="M 0 7 L 2 1 L 0 2.2 L -2 1 Z" fill="var(--rd-map-label)" opacity="0.45" />
          <text x="0" y="-12.5" text-anchor="middle" fill="var(--rd-map-label)" font-size="6.2" font-weight="800">N</text>
        </g>

        <!-- Cave / Landmark Markers -->
        <g v-for="c in CAVE_LANDMARKS" :key="c.id">
          <polygon
            :points="`${c.x},${c.y - 4.2} ${c.x + 4.2},${c.y} ${c.x},${c.y + 4.2} ${c.x - 4.2},${c.y}`"
            fill="#f59e0b"
            stroke="var(--rd-map-road-casing)"
            stroke-width="1.2"
          />
          <text
            :x="c.lx"
            :y="c.ly"
            text-anchor="middle"
            fill="var(--rd-map-landmark-label)"
            font-size="7.6"
            font-weight="700"
            class="johto-label-halo"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- City & Town Nodes -->
        <g v-for="node in visibleMapNodes" :key="node.id">
          <rect
            :x="node.x - (node.size === 'city' ? 5.5 : 4.2)"
            :y="node.y - (node.size === 'city' ? 5.5 : 4.2)"
            :width="node.size === 'city' ? 11 : 8.4"
            :height="node.size === 'city' ? 11 : 8.4"
            :rx="node.size === 'city' ? 2.6 : 2"
            :fill="node.id === 'indigo-plateau' ? '#f59e0b' : node.size === 'city' ? '#ef4444' : '#0ea5e9'"
            stroke="var(--rd-map-road-casing)"
            stroke-width="1.6"
          />
          <rect
            :x="node.x - (node.size === 'city' ? 2.2 : 1.6)"
            :y="node.y - (node.size === 'city' ? 2.2 : 1.6)"
            :width="node.size === 'city' ? 4.4 : 3.2"
            :height="node.size === 'city' ? 4.4 : 3.2"
            rx="1"
            fill="#ffffff"
          />
          <text
            :x="node.labelX"
            :y="node.labelY"
            :text-anchor="node.anchor"
            fill="var(--rd-map-label)"
            font-size="8.6"
            font-weight="800"
            class="johto-label-halo"
          >
            {{ node.label }}
          </text>
        </g>

        <!-- Encounter Pins -->
        <g
          v-for="pin in pins"
          :key="pin.key"
          class="cursor-pointer"
          @click="emit('selectLocation', pin.slug)"
          @mouseenter="onPinEnter(pin)"
          @mouseleave="onPinLeave"
        >
          <circle :cx="pin.x" :cy="pin.y" r="16" fill="transparent" />
          <circle
            :cx="pin.x"
            :cy="pin.y"
            :r="activePin?.key === pin.key ? 13 : 9.5"
            :fill="pin.isPostGame ? '#f59e0b' : '#e11d48'"
            class="johto-pin-ring"
          />
          <circle
            :cx="pin.x"
            :cy="pin.y"
            :r="activePin?.key === pin.key ? 7.5 : 5.8"
            :fill="pin.isPostGame ? '#f59e0b' : '#e11d48'"
            stroke="#ffffff"
            stroke-width="2"
          />
          <circle :cx="pin.x" :cy="pin.y" r="2.1" fill="#ffffff" />
        </g>

        <!-- Active Pin Callout -->
        <g v-if="activePin" class="pointer-events-none">
          <rect
            :x="calloutX"
            :y="calloutAbove ? activePin.y - 33 : activePin.y + 15"
            :width="calloutWidth"
            height="19"
            rx="5"
            fill="#151922"
            fill-opacity="0.95"
            :stroke="activePin.isPostGame ? '#f59e0b' : '#f43f5e'"
            stroke-width="1.2"
          />
          <polygon
            v-if="calloutAbove"
            :points="`${activePin.x - 4},${activePin.y - 14} ${activePin.x + 4},${activePin.y - 14} ${activePin.x},${activePin.y - 9.5}`"
            fill="#151922"
          />
          <polygon
            v-else
            :points="`${activePin.x - 4},${activePin.y + 15} ${activePin.x + 4},${activePin.y + 15} ${activePin.x},${activePin.y + 10.5}`"
            fill="#151922"
          />
          <text
            :x="calloutX + calloutWidth / 2"
            :y="calloutAbove ? activePin.y - 20.5 : activePin.y + 27.5"
            text-anchor="middle"
            fill="#ffffff"
            font-size="8.5"
            font-weight="700"
          >
            {{ activePin.label }}
          </text>
        </g>
      </svg>

      <!-- Empty State Overlay -->
      <div
        v-if="showEmptyState"
        class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[var(--rd-surface)]/75 p-4 text-center backdrop-blur-[1px]"
      >
        <p class="text-xs font-extrabold text-[var(--rd-ink)]">
          {{ t.pokedexModal.mapEmptyTitle }}
        </p>
        <p class="mt-1 max-w-[260px] text-[10px] font-medium text-[var(--rd-muted)]">
          {{ t.pokedexModal.mapEmptySubtitle }}
        </p>
      </div>
    </div>

    <!-- Dedicated Footer Strip -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--rd-border)] bg-[var(--rd-inset)] px-3.5 py-2 text-[11px]">
      <div v-if="activePin" class="flex items-center gap-2 font-bold text-[var(--rd-ink)]">
        <span :class="['inline-block h-2.5 w-2.5 rounded-full shrink-0', activePin.isPostGame ? 'bg-amber-500' : 'bg-rose-600']" />
        <span>{{ activePin.label }}</span>
        <span class="font-mono-data font-extrabold text-emerald-700 dark:text-emerald-400">{{ activePin.maxChance }}%</span>
      </div>
      <span v-else class="font-mono-data text-[10px] font-bold uppercase tracking-wider text-[var(--rd-muted)]">
        {{ isGsc ? 'Johto · GSC' : 'Johto · HGSS' }}
      </span>

      <div class="flex items-center gap-3 text-[10px] font-semibold text-[var(--rd-muted)]">
        <span class="inline-flex items-center gap-1">
          <span class="inline-block h-2.5 w-2.5 rounded-[2px] border border-[var(--rd-border)] bg-red-500" />
          {{ t.routes.mapLegendCity }}
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="inline-block h-2.5 w-2.5 rounded-[2px] border border-[var(--rd-border)] bg-sky-500" />
          {{ t.routes.mapLegendTown }}
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="inline-block h-2 w-2 rotate-45 border border-[var(--rd-border)] bg-amber-500" />
          {{ t.routes.mapLegendLandmark }}
        </span>
      </div>
    </div>
    </template>
  </div>
</template>

<style scoped>
.johto-label-halo {
  paint-order: stroke;
  stroke: var(--rd-map-label-halo);
  stroke-width: 3px;
  stroke-linejoin: round;
}

.johto-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: johto-pin-pulse 1.8s ease-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .johto-pin-ring {
    animation: none;
    opacity: 0.35;
  }
}

@keyframes johto-pin-pulse {
  0% {
    transform: scale(0.75);
    opacity: 0.7;
  }
  100% {
    transform: scale(1.6);
    opacity: 0;
  }
}
</style>
