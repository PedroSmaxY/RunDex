<script setup lang="ts">
import { computed, ref } from 'vue';
import { resolveUnovaCoords, UNOVA_MAP_NODES } from '../../data/maps/unovaCoordinates';
import { useI18n } from '../../i18n';
import type { EncounterEntry } from '../../types';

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
const isBw1 = computed(() => props.versionId === 'black' || props.versionId === 'white');

const B2W2_ONLY_NODE_IDS = new Set([
  'aspertia-city',
  'floccesy-town',
  'virbank-city',
  'lentimas-town',
  'humilau-city',
]);

const visibleMapNodes = computed(() => {
  if (!isBw1.value) return UNOVA_MAP_NODES;
  return [
    ...UNOVA_MAP_NODES.filter((n) => !B2W2_ONLY_NODE_IDS.has(n.id)),
    {
      id: 'accumula-town',
      label: 'Accumula',
      x: 444,
      y: 286,
      labelX: 432,
      labelY: 294,
      anchor: 'end' as const,
      size: 'town' as const,
    },
  ];
});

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
    const coord = resolveUnovaCoords(enc.locationAreaSlug);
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

const visibleLandmarks = computed(() =>
  isBw1.value
    ? [
        { id: 'desert', label: 'Desert Resort', x: 220, y: 220, lx: 220, ly: 236, anchor: 'middle' as const },
        { id: 'chargestone', label: 'Chargestone', x: 132, y: 146, lx: 142, ly: 149, anchor: 'start' as const },
        { id: 'victory', label: 'Victory Rd', x: 272, y: 50, lx: 282, ly: 53, anchor: 'start' as const },
      ]
    : [
        { id: 'desert', label: 'Desert Resort', x: 220, y: 220, lx: 220, ly: 236, anchor: 'middle' as const },
        { id: 'chargestone', label: 'Chargestone', x: 132, y: 146, lx: 142, ly: 149, anchor: 'start' as const },
        { id: 'reversal', label: 'Reversal Mt.', x: 398, y: 152, lx: 398, ly: 168, anchor: 'middle' as const },
        { id: 'victory', label: 'Victory Rd', x: 272, y: 50, lx: 282, ly: 53, anchor: 'start' as const },
      ],
);

// Clean tactical-atlas geometry inspired by the official B2W2 Town Map:
// True water inlets carve Unova's iconic bays around the Castelia peninsula (zero fake painted rivers or blobs).
const swPeninsulaPath =
  'M 38 206 L 154 206 Q 166 206 166 218 L 166 276 Q 166 286 156 290 L 104 312 Q 96 315 88 315 L 40 315 Q 30 315 30 305 L 30 216 Q 30 206 38 206 Z';

const mainlandPath = computed(() =>
  isBw1.value
    ? 'M 98 84 L 158 52 L 242 20 Q 272 10 302 20 L 406 60 L 474 122 Q 484 132 484 146 L 484 218 L 502 292 Q 504 308 490 318 L 466 328 Q 456 332 444 328 L 328 292 Q 316 288 314 274 L 310 246 Q 308 232 296 232 Q 284 232 282 246 L 280 274 Q 278 288 266 288 L 236 288 Q 224 288 222 276 L 218 258 Q 216 248 204 248 L 194 248 Q 186 248 184 236 L 182 214 Q 180 202 168 202 L 138 202 Q 126 202 118 190 L 88 140 Q 82 128 86 114 L 92 94 Q 94 88 98 84 Z'
    : 'M 98 84 L 158 52 L 242 20 Q 272 10 302 20 L 398 56 Q 412 60 426 56 L 484 48 Q 502 46 506 64 L 510 92 Q 512 106 502 118 L 486 138 Q 482 146 484 158 L 484 218 L 502 292 Q 504 308 490 318 L 466 328 Q 456 332 444 328 L 328 292 Q 316 288 314 274 L 310 246 Q 308 232 296 232 Q 284 232 282 246 L 280 274 Q 278 288 266 288 L 236 288 Q 224 288 222 276 L 218 258 Q 216 248 204 248 L 194 248 Q 186 248 184 236 L 182 214 Q 180 202 168 202 L 138 202 Q 126 202 118 190 L 88 140 Q 82 128 86 114 L 92 94 Q 94 88 98 84 Z',
);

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
        :class="[
          'block h-auto w-full select-none transition-opacity',
          showEmptyState ? 'opacity-35' : 'opacity-100',
        ]"
        role="img"
        :aria-label="isBw1 ? 'Unova Region Map (Black / White)' : 'Unova Region Map (Black 2 / White 2)'"
      >
        <defs>
          <!-- Clean Cartographic Coordinate Grid -->
          <pattern id="unova-atlas-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--rd-map-ocean-grid)" stroke-width="0.65" opacity="0.55" />
          </pattern>

          <!-- Clip internal terrain bands cleanly to the coastline -->
          <clipPath id="unova-mainland-clip">
            <path :d="mainlandPath" />
          </clipPath>
        </defs>

        <!-- 1. Ocean & Atlas Grid -->
        <rect x="-14" y="-12" width="588" height="374" fill="var(--rd-map-ocean)" />
        <rect x="-14" y="-12" width="588" height="374" fill="url(#unova-atlas-grid)" />

        <!-- 2. Shallow Coastal Shelf (clean single-band coastal ring) -->
        <g fill="none" stroke="var(--rd-map-shelf)" stroke-linejoin="round" stroke-linecap="round">
          <path v-if="!isBw1" :d="swPeninsulaPath" stroke-width="11" />
          <path :d="mainlandPath" stroke-width="12" />
        </g>

        <!-- 3. Subtle Tactile Offset Shadow -->
        <g transform="translate(0, 3)">
          <path v-if="!isBw1" :d="swPeninsulaPath" fill="var(--rd-map-shadow)" />
          <path :d="mainlandPath" fill="var(--rd-map-shadow)" />
        </g>

        <!-- 4. Landmasses -->
        <path
          v-if="!isBw1"
          :d="swPeninsulaPath"
          fill="var(--rd-map-land)"
          stroke="var(--rd-map-coast)"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <path
          :d="mainlandPath"
          fill="var(--rd-map-land)"
          stroke="var(--rd-map-coast)"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- 5. Clean Terrain Zones (clipped to coastline — no floating blobs) -->
        <g clip-path="url(#unova-mainland-clip)">
          <!-- Northern Highland Elevation Band -->
          <path
            d="M 80 112 L 178 92 L 272 86 L 372 96 L 444 116 L 444 8 L 80 8 Z"
            fill="var(--rd-map-land-high)"
            opacity="0.7"
          />

          <!-- Desert Resort Sector (organic sand basin cleanly seated inside the landmass) -->
          <path
            d="M 196 208 C 202 196, 232 196, 244 206 C 252 214, 248 232, 238 238 C 224 244, 200 242, 194 230 C 190 222, 192 214, 196 208 Z"
            fill="var(--rd-map-desert)"
          />
          <g fill="none" stroke="var(--rd-map-desert-line)" stroke-width="1" stroke-linecap="round" opacity="0.65">
            <path d="M 206 212 Q 220 207 234 212" />
            <path d="M 204 224 Q 220 219 236 224" />
          </g>
        </g>

        <!-- 6. Sea & Undersea Routes -->
        <g fill="none" stroke-linecap="round">
          <template v-if="isBw1">
            <path d="M 460 295 L 416 304" stroke="var(--rd-map-water-route)" stroke-width="2.6" stroke-dasharray="5 4" />
          </template>
          <template v-else>
            <!-- Virbank <-> Castelia Ferry -->
            <path d="M 136 258 Q 195 274 254 266" stroke="var(--rd-map-water-route)" stroke-width="2.5" stroke-dasharray="5 4" opacity="0.9" />
            <!-- Marine Tube (Undella <-> Humilau) -->
            <path d="M 446 152 Q 464 112 472 72" stroke="var(--rd-map-water-route)" stroke-width="2.8" stroke-dasharray="4 3.5" />
          </template>
        </g>

        <!-- 7. Route Network (Dual-stroke tactical road + highlighted bridges) -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- Road Casing -->
          <g stroke="var(--rd-map-road-casing)" stroke-width="6">
            <template v-if="!isBw1">
              <path d="M 54 292 L 76 244 L 136 258" />
              <path d="M 76 244 L 64 214" />
              <path d="M 446 152 L 356 152 L 254 184" />
            </template>
            <template v-else>
              <path d="M 446 214 L 352 196 L 254 184" />
            </template>
            <path d="M 254 266 L 254 184 L 162 184 L 112 120 L 184 74 L 272 74 L 272 30" />
            <path d="M 272 74 L 374 84 L 446 152" />
            <path d="M 446 152 L 446 214 L 410 266 L 342 266 L 254 266" />
            <path d="M 410 266 L 476 304" />
          </g>

          <!-- Road Core -->
          <g stroke="var(--rd-map-road)" stroke-width="3.2">
            <template v-if="!isBw1">
              <path d="M 54 292 L 76 244 L 136 258" />
              <path d="M 76 244 L 64 214" />
              <path d="M 446 152 L 356 152 L 254 184" />
            </template>
            <template v-else>
              <path d="M 446 214 L 352 196 L 254 184" />
            </template>
            <path d="M 254 266 L 254 184 L 162 184 L 112 120 L 184 74 L 272 74 L 272 30" />
            <path d="M 272 74 L 374 84 L 446 152" />
            <path d="M 446 152 L 446 214 L 410 266 L 342 266 L 254 266" />
            <path d="M 410 266 L 476 304" />
          </g>

          <!-- Major Bridges (Driftveil Drawbridge & Skyarrow Bridge) -->
          <g stroke="var(--rd-map-bridge)" stroke-width="3.6">
            <path d="M 192 184 L 222 184" />
            <path d="M 284 266 L 314 266" />
          </g>
        </g>

        <!-- 8. Minimal Compass Mark (Top-Left) -->
        <g transform="translate(22, 24)" opacity="0.78" class="pointer-events-none">
          <circle cx="0" cy="0" r="11" fill="var(--rd-map-shelf)" stroke="var(--rd-map-coast)" stroke-width="1" />
          <path d="M 0 -7.5 L 2.2 -1 L 0 -2.5 L -2.2 -1 Z" fill="#ef4444" />
          <path d="M 0 7.5 L 2.2 1 L 0 2.5 L -2.2 1 Z" fill="var(--rd-map-label)" opacity="0.45" />
          <text x="0" y="-13.5" text-anchor="middle" fill="var(--rd-map-label)" font-size="6.5" font-weight="800">N</text>
        </g>

        <!-- 9. Landmarks -->
        <g v-for="c in visibleLandmarks" :key="c.id">
          <polygon
            :points="`${c.x},${c.y - 4.2} ${c.x + 4.2},${c.y} ${c.x},${c.y + 4.2} ${c.x - 4.2},${c.y}`"
            fill="#f59e0b"
            stroke="var(--rd-map-road-casing)"
            stroke-width="1.2"
          />
          <text
            :x="c.lx"
            :y="c.ly"
            :text-anchor="c.anchor"
            fill="var(--rd-map-landmark-label)"
            font-size="7.6"
            font-weight="700"
            class="unova-label-halo"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- 10. City & Town Nodes -->
        <g v-for="node in visibleMapNodes" :key="node.id">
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
            class="unova-label-halo"
          >
            {{ node.label }}
          </text>
        </g>

        <!-- 11. Interactive Encounter Pins (with generous invisible touch target r=16 for mobile) -->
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
            class="unova-pin-ring"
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

        <!-- 12. Active Pin Callout -->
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

    <!-- Native RunDex Theme-Aware Footer Strip -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--rd-border)] bg-[var(--rd-inset)] px-3.5 py-2 text-[11px]">
      <div v-if="activePin" class="flex items-center gap-2 font-bold text-[var(--rd-ink)]">
        <span
          :class="[
            'inline-block h-2.5 w-2.5 rounded-full shrink-0',
            activePin.isPostGame ? 'bg-amber-500' : 'bg-rose-600',
          ]"
        />
        <span>{{ activePin.label }}</span>
        <span class="font-mono-data font-extrabold text-emerald-700 dark:text-emerald-400">{{ activePin.maxChance }}%</span>
      </div>
      <span v-else class="font-mono-data text-[10px] font-bold uppercase tracking-wider text-[var(--rd-muted)]">
        {{ isBw1 ? 'Unova · BW' : 'Unova · B2W2' }}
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
.unova-label-halo {
  paint-order: stroke;
  stroke: var(--rd-map-label-halo);
  stroke-width: 3px;
  stroke-linejoin: round;
}

.unova-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: unova-pin-pulse 1.8s ease-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .unova-pin-ring {
    animation: none;
    opacity: 0.35;
  }
}

@keyframes unova-pin-pulse {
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
