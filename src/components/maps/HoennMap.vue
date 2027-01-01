<script setup lang="ts">
import { computed, ref } from 'vue';
import { HOENN_MAP_NODES, resolveHoennCoords } from '../../data/maps/hoennCoordinates';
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
  'M 42 74 L 86 40 Q 94 36 104 36 L 222 36 L 312 44 Q 322 46 330 52 L 376 98 Q 382 104 380 114 L 372 146 L 316 144 L 296 190 L 210 198 L 204 264 Q 204 268 198 268 L 166 268 L 154 234 L 130 280 L 92 280 L 82 246 L 44 246 L 36 164 L 38 82 Q 38 76 42 74 Z';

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
    const coord = resolveHoennCoords(enc.locationAreaSlug);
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
  { id: 'chimney', label: 'Mt. Chimney', x: 162, y: 112, lx: 158, ly: 98 },
  { id: 'desert', label: 'Desert', x: 186, y: 108, lx: 214, ly: 111 },
  { id: 'mt-pyre', label: 'Mt. Pyre', x: 320, y: 156, lx: 320, ly: 173 },
  { id: 'sky-pillar', label: 'Sky Pillar', x: 368, y: 238, lx: 368, ly: 224 },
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
        aria-label="Hoenn Region Map (Ruby / Sapphire / Emerald)"
      >
        <defs>
          <pattern id="hoenn-atlas-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--rd-map-ocean-grid)" stroke-width="0.65" opacity="0.55" />
          </pattern>
          <clipPath id="hoenn-mainland-clip">
            <path :d="mainlandPath" />
          </clipPath>
        </defs>

        <!-- Ocean & Grid -->
        <rect x="-14" y="-12" width="588" height="374" fill="var(--rd-map-ocean)" />
        <rect x="-14" y="-12" width="588" height="374" fill="url(#hoenn-atlas-grid)" />

        <!-- Shallow Coastal Shelf -->
        <g fill="none" stroke="var(--rd-map-shelf)" stroke-linejoin="round" stroke-linecap="round">
          <path :d="mainlandPath" stroke-width="12" />
          <ellipse cx="68" cy="306" rx="22" ry="15" stroke-width="10" />
          <ellipse cx="320" cy="156" rx="14" ry="11" stroke-width="9" />
          <ellipse cx="468" cy="138" rx="24" ry="16" stroke-width="10" />
          <ellipse cx="468" cy="100" rx="12" ry="8" stroke-width="8" />
          <circle cx="422" cy="196" r="16" stroke-width="10" />
          <rect x="502" y="198" width="28" height="54" rx="10" stroke-width="10" />
          <ellipse cx="454" cy="304" rx="24" ry="15" stroke-width="10" />
        </g>

        <!-- Offset Shadow -->
        <g transform="translate(0, 3)">
          <path :d="mainlandPath" fill="var(--rd-map-shadow)" />
          <ellipse cx="68" cy="306" rx="22" ry="15" fill="var(--rd-map-shadow)" />
          <ellipse cx="320" cy="156" rx="14" ry="11" fill="var(--rd-map-shadow)" />
          <ellipse cx="468" cy="138" rx="24" ry="16" fill="var(--rd-map-shadow)" />
          <ellipse cx="468" cy="100" rx="12" ry="8" fill="var(--rd-map-shadow)" />
          <circle cx="422" cy="196" r="16" fill="var(--rd-map-shadow)" />
          <rect x="502" y="198" width="28" height="54" rx="10" fill="var(--rd-map-shadow)" />
          <ellipse cx="454" cy="304" rx="24" ry="15" fill="var(--rd-map-shadow)" />
        </g>

        <!-- Main Hoenn Landmass -->
        <path :d="mainlandPath" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" stroke-linejoin="round" />

        <!-- Route 111 Desert Sector (clipped cleanly) -->
        <g clip-path="url(#hoenn-mainland-clip)">
          <rect x="174" y="84" width="26" height="44" rx="6" fill="var(--rd-map-desert)" />
          <path d="M 180 98 Q 187 95 194 98 M 180 112 Q 187 109 194 112" fill="none" stroke="var(--rd-map-desert-line)" stroke-width="1" />
        </g>

        <!-- Islands -->
        <ellipse cx="68" cy="306" rx="22" ry="15" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" />
        <ellipse cx="320" cy="156" rx="14" ry="11" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="1.8" />
        <ellipse cx="468" cy="138" rx="24" ry="16" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" />
        <ellipse cx="468" cy="100" rx="12" ry="8" fill="var(--rd-map-land-high)" stroke="var(--rd-map-coast)" stroke-width="1.5" />
        <circle cx="422" cy="196" r="16" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" />
        <circle cx="422" cy="196" r="7" fill="var(--rd-map-ocean)" stroke="var(--rd-map-coast)" stroke-width="1" />
        <rect x="320" y="238" width="24" height="16" rx="4" fill="var(--rd-map-desert)" stroke="var(--rd-map-desert-line)" stroke-width="1.5" />
        <rect x="502" y="198" width="28" height="54" rx="10" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" />
        <ellipse cx="454" cy="304" rx="24" ry="15" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" />

        <!-- Sea Routes -->
        <g stroke="var(--rd-map-water-route)" stroke-width="2.6" stroke-dasharray="5 4" fill="none" stroke-linecap="round">
          <path d="M 64 230 L 46 272 L 68 310 L 186 298 L 186 248" />
          <path d="M 356 122 L 468 138 L 468 224 L 516 224" />
          <path d="M 468 138 L 422 196 L 468 224" />
          <path d="M 468 224 L 404 246 L 332 246 L 186 248" />
          <path d="M 468 138 L 468 102" />
        </g>

        <!-- Land Routes (Dual-stroke road) -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <g stroke="var(--rd-map-road-casing)" stroke-width="6">
            <path d="M 112 266 L 112 230 L 64 230 L 54 158 L 92 158 L 122 174 L 186 174 L 186 248" />
            <path d="M 112 230 L 146 218 L 186 212" />
            <path d="M 54 158 L 54 96 L 96 56 L 186 56 L 186 174" />
            <path d="M 186 112 L 142 112" />
            <path d="M 186 174 L 236 174 L 236 66 L 266 66 L 294 122 L 356 122" />
            <path d="M 294 122 L 294 174 L 236 174" />
          </g>
          <g stroke="var(--rd-map-road)" stroke-width="3.2">
            <path d="M 112 266 L 112 230 L 64 230 L 54 158 L 92 158 L 122 174 L 186 174 L 186 248" />
            <path d="M 112 230 L 146 218 L 186 212" />
            <path d="M 54 158 L 54 96 L 96 56 L 186 56 L 186 174" />
            <path d="M 186 112 L 142 112" />
            <path d="M 186 174 L 236 174 L 236 66 L 266 66 L 294 122 L 356 122" />
            <path d="M 294 122 L 294 174 L 236 174" />
          </g>
        </g>

        <!-- Minimal Compass Mark -->
        <g transform="translate(20, 22)" opacity="0.78" class="pointer-events-none">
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
            class="hoenn-label-halo"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- City & Town Nodes -->
        <g v-for="node in HOENN_MAP_NODES" :key="node.id">
          <rect
            :x="node.x - (node.size === 'city' ? 5.5 : 4.2)"
            :y="node.y - (node.size === 'city' ? 5.5 : 4.2)"
            :width="node.size === 'city' ? 11 : 8.4"
            :height="node.size === 'city' ? 11 : 8.4"
            :rx="node.size === 'city' ? 2.6 : 2"
            :fill="node.id === 'ever-grande-city' ? '#f59e0b' : node.size === 'city' ? '#ef4444' : '#0ea5e9'"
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
            class="hoenn-label-halo"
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
            class="hoenn-pin-ring"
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
        Hoenn · RSE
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
.hoenn-label-halo {
  paint-order: stroke;
  stroke: var(--rd-map-label-halo);
  stroke-width: 3px;
  stroke-linejoin: round;
}

.hoenn-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: hoenn-pin-pulse 1.8s ease-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .hoenn-pin-ring {
    animation: none;
    opacity: 0.35;
  }
}

@keyframes hoenn-pin-pulse {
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
