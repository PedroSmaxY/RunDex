<script setup lang="ts">
import { computed, ref } from 'vue';
import { resolveSinnohCoords, SINNOH_MAP_NODES } from '../../data/maps/sinnohCoordinates';
import { useI18n } from '../../i18n';
import type { EncounterEntry } from '../../types';

const props = defineProps<{
  encounters: EncounterEntry[];
  activeSlug: string | null;
  loading?: boolean;
}>();

const emit = defineEmits<{
  selectLocation: [slug: string];
  hoverLocation: [slug: string | null];
}>();

const { t } = useI18n();
const hoveredKey = ref<string | null>(null);

const mainlandPath =
  'M 54 236 L 116 232 L 118 148 Q 118 142 126 140 L 184 128 L 204 34 Q 206 26 216 26 L 280 26 Q 288 26 288 34 L 288 124 L 354 148 L 420 170 L 424 234 L 490 234 Q 496 234 496 242 L 496 270 Q 496 276 488 276 L 404 284 L 364 304 L 266 300 L 186 290 L 160 326 L 78 328 Q 72 328 68 320 L 46 280 L 48 242 Q 48 236 54 236 Z';

const leagueIslandPath = 'M 454 166 L 502 162 L 508 214 L 456 212 Z';
const battleZonePath = 'M 374 92 L 426 36 L 486 42 L 500 124 L 444 134 L 376 126 Z';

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

  for (const enc of props.encounters) {
    const coord = resolveSinnohCoords(enc.locationAreaSlug);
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

function onPinEnter(pin: { key: string; slug: string }) {
  hoveredKey.value = pin.key;
  emit('hoverLocation', pin.slug);
}

function onPinLeave() {
  hoveredKey.value = null;
  emit('hoverLocation', null);
}

const CAVE_LANDMARKS = [
  { id: 'coronet', label: 'Mt. Coronet', x: 244, y: 184, lx: 244, ly: 171 },
  { id: 'eterna-forest', label: 'Eterna Forest', x: 162, y: 158, lx: 120, ly: 161 },
  { id: 'iron-island', label: 'Iron Island', x: 64, y: 184, lx: 64, ly: 169 },
  { id: 'stark', label: 'Stark Mt.', x: 452, y: 50, lx: 486, ly: 53 },
  { id: 'victory', label: 'Victory Rd', x: 472, y: 204, lx: 512, ly: 207 },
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
    <div class="relative w-full">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-14 -12 588 374"
        :class="['block h-auto w-full select-none transition-opacity', showEmptyState ? 'opacity-35' : 'opacity-100']"
        role="img"
        aria-label="Sinnoh Region Map (Diamond / Pearl / Platinum)"
      >
        <defs>
          <pattern id="sinnoh-atlas-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--rd-map-ocean-grid)" stroke-width="0.65" opacity="0.55" />
          </pattern>
          <clipPath id="sinnoh-mainland-clip">
            <path :d="mainlandPath" />
          </clipPath>
        </defs>

        <!-- Ocean & Grid -->
        <rect x="-14" y="-12" width="588" height="374" fill="var(--rd-map-ocean)" />
        <rect x="-14" y="-12" width="588" height="374" fill="url(#sinnoh-atlas-grid)" />

        <!-- Coastal Shelf -->
        <g fill="none" stroke="var(--rd-map-shelf)" stroke-linejoin="round" stroke-linecap="round">
          <ellipse cx="64" cy="184" rx="18" ry="14" stroke-width="9" />
          <ellipse cx="46" cy="128" rx="14" ry="10" stroke-width="8" />
          <path :d="mainlandPath" stroke-width="12" />
          <path :d="leagueIslandPath" stroke-width="10" />
          <path :d="battleZonePath" stroke-width="11" />
        </g>

        <!-- Offset Shadow -->
        <g transform="translate(0, 3)">
          <ellipse cx="64" cy="184" rx="18" ry="14" fill="var(--rd-map-shadow)" />
          <ellipse cx="46" cy="128" rx="14" ry="10" fill="var(--rd-map-shadow)" />
          <path :d="mainlandPath" fill="var(--rd-map-shadow)" />
          <path :d="leagueIslandPath" fill="var(--rd-map-shadow)" />
          <path :d="battleZonePath" fill="var(--rd-map-shadow)" />
        </g>

        <!-- Islands & Mainland -->
        <ellipse cx="64" cy="184" rx="18" ry="14" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="1.8" />
        <ellipse cx="46" cy="128" rx="14" ry="10" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="1.6" />
        <path :d="mainlandPath" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" stroke-linejoin="round" />

        <!-- Snowy North & Mt. Coronet Spine (clipped cleanly to mainland) -->
        <g clip-path="url(#sinnoh-mainland-clip)">
          <path d="M 198 22 L 294 22 L 294 118 L 198 118 Z" fill="#e2e8f0" opacity="0.58" />
          <path d="M 232 118 L 258 118 L 262 246 L 230 246 Z" fill="var(--rd-map-land-high)" opacity="0.85" />
        </g>

        <!-- League Island & Battle Zone -->
        <path :d="leagueIslandPath" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" stroke-linejoin="round" />
        <path :d="battleZonePath" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" stroke-linejoin="round" />

        <!-- Three Sinnoh Lakes -->
        <circle cx="78" cy="294" r="8" fill="var(--rd-map-ocean)" stroke="var(--rd-map-coast)" stroke-width="1.4" />
        <circle cx="224" cy="68" r="8" fill="var(--rd-map-ocean)" stroke="var(--rd-map-coast)" stroke-width="1.4" />
        <circle cx="392" cy="258" r="8" fill="var(--rd-map-ocean)" stroke="var(--rd-map-coast)" stroke-width="1.4" />

        <!-- Water / Ferry Connections -->
        <g stroke="var(--rd-map-water-route)" stroke-width="2.6" stroke-dasharray="5 4" fill="none" stroke-linecap="round">
          <path d="M 64 256 L 64 184" />
          <path d="M 472 254 L 472 184" />
          <path d="M 244 42 L 392 112" />
          <path d="M 136 294 L 164 316" />
        </g>

        <!-- Sinnoh Land Route Network (Dual-stroke road) -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <g stroke="var(--rd-map-road-casing)" stroke-width="6">
            <path d="M 96 310 L 136 294 L 136 256 L 64 256" />
            <path d="M 136 256 L 190 256 L 190 158 L 136 204 L 136 256" />
            <path d="M 190 158 L 290 158 L 334 206 L 392 196 L 392 258 L 344 282 L 280 234 L 190 256" />
            <path d="M 280 234 L 334 206" />
            <path d="M 392 258 L 472 254" />
            <path d="M 244 158 L 224 108 L 224 68 L 244 42" />
            <path d="M 392 112 L 422 74 L 452 50" />
            <path d="M 422 74 L 474 112 L 392 112" />
          </g>
          <g stroke="var(--rd-map-road)" stroke-width="3.2">
            <path d="M 96 310 L 136 294 L 136 256 L 64 256" />
            <path d="M 136 256 L 190 256 L 190 158 L 136 204 L 136 256" />
            <path d="M 190 158 L 290 158 L 334 206 L 392 196 L 392 258 L 344 282 L 280 234 L 190 256" />
            <path d="M 280 234 L 334 206" />
            <path d="M 392 258 L 472 254" />
            <path d="M 244 158 L 224 108 L 224 68 L 244 42" />
            <path d="M 392 112 L 422 74 L 452 50" />
            <path d="M 422 74 L 474 112 L 392 112" />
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
            class="sinnoh-label-halo"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- City & Town Nodes -->
        <g v-for="node in SINNOH_MAP_NODES" :key="node.id">
          <rect
            :x="node.x - (node.size === 'city' ? 5.5 : 4.2)"
            :y="node.y - (node.size === 'city' ? 5.5 : 4.2)"
            :width="node.size === 'city' ? 11 : 8.4"
            :height="node.size === 'city' ? 11 : 8.4"
            :rx="node.size === 'city' ? 2.6 : 2"
            :fill="node.id === 'pokemon-league' ? '#f59e0b' : node.size === 'city' ? '#ef4444' : '#0ea5e9'"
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
            class="sinnoh-label-halo"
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
            class="sinnoh-pin-ring"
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
        Sinnoh · DPPt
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
  </div>
</template>

<style scoped>
.sinnoh-label-halo {
  paint-order: stroke;
  stroke: var(--rd-map-label-halo);
  stroke-width: 3px;
  stroke-linejoin: round;
}

.sinnoh-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: sinnoh-pin-pulse 1.8s ease-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .sinnoh-pin-ring {
    animation: none;
    opacity: 0.35;
  }
}

@keyframes sinnoh-pin-pulse {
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
