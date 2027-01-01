<script setup lang="ts">
import { MapPinOff } from 'lucide-vue-next';
import { computed, ref } from 'vue';
import {
  KANTO_MAP_NODES,
  resolveKantoCoordinate,
  SEVII_ISLANDS,
} from '../../data/maps/kantoCoordinates';
import { useI18n } from '../../i18n';
import type { EncounterEntry } from '../../types';

const props = defineProps<{
  encounters: EncounterEntry[];
  activeSlug: string | null;
  versionId?: string;
  loading?: boolean;
  hideSevii?: boolean;
  embedded?: boolean;
}>();

const emit = defineEmits<{
  selectLocation: [slug: string];
  hoverLocation: [slug: string | null];
}>();

const { t } = useI18n();
const hoveredLabel = ref<string | null>(null);
const isRby = computed(() => props.hideSevii || ['red', 'blue', 'yellow'].includes(props.versionId ?? ''));

const LANDMARKS = [
  { id: 'mt-moon', label: 'Mt. Moon', x: 206, y: 88, labelX: 206, labelY: 75 },
  { id: 'rock-tunnel', label: 'Rock Tunnel', x: 386, y: 108, labelX: 386, labelY: 96 },
  { id: 'viridian-forest', label: 'V. Forest', x: 122, y: 142, labelX: 112, labelY: 145 },
  { id: 'victory-road', label: 'Victory Rd', x: 52, y: 108, labelX: 62, labelY: 111 },
];

const mainlandPath =
  'M 36 52 L 158 52 L 182 42 L 378 34 Q 394 34 406 46 L 416 58 L 416 202 Q 416 212 408 220 L 374 264 L 324 292 L 242 292 L 222 262 L 188 262 L 170 224 L 144 224 L 138 260 L 102 260 L 96 210 L 36 210 Q 30 210 30 202 L 30 58 Q 30 52 36 52 Z';

const pins = computed(() => {
  const seen = new Map<
    string,
    { x: number; y: number; label: string; slugs: string[]; isPostGame: boolean; bestChance: number }
  >();
  for (const enc of props.encounters) {
    const coord = resolveKantoCoordinate(enc.locationAreaSlug);
    if (!coord) continue;
    const key = `${coord.x},${coord.y}`;
    const existing = seen.get(key);
    if (!existing) {
      seen.set(key, {
        x: coord.x,
        y: coord.y,
        label: coord.label,
        slugs: [enc.locationAreaSlug],
        isPostGame: enc.isPostGame,
        bestChance: enc.chance,
      });
    } else {
      existing.slugs.push(enc.locationAreaSlug);
      if (!enc.isPostGame) existing.isPostGame = false;
      existing.bestChance = Math.max(existing.bestChance, enc.chance);
    }
  }
  return Array.from(seen.values());
});

const activePin = computed(() => {
  if (hoveredLabel.value) {
    return pins.value.find((p) => p.label === hoveredLabel.value) ?? null;
  }
  if (props.activeSlug) {
    return pins.value.find((p) => p.slugs.includes(props.activeSlug!)) ?? null;
  }
  return pins.value[0] ?? null;
});

const isMapEmpty = computed(() => !props.loading && pins.value.length === 0);

function onPinEnter(pin: { label: string; slugs: string[] }) {
  hoveredLabel.value = pin.label;
  emit('hoverLocation', pin.slugs[0]);
}

function onPinLeave() {
  hoveredLabel.value = null;
  emit('hoverLocation', null);
}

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
  <div
    :class="
      props.embedded
        ? 'relative overflow-hidden bg-[var(--rd-surface)]'
        : 'relative overflow-hidden rounded-xl border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] shadow-xs'
    "
  >
    <div class="relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="-14 -12 588 374"
        :class="['w-full h-auto block select-none transition', isMapEmpty ? 'opacity-35 grayscale' : '']"
        role="img"
        :aria-label="isRby ? 'Kanto Region Map (Red / Blue / Yellow)' : 'Kanto Region Map (FireRed / LeafGreen)'"
      >
        <defs>
          <pattern id="kanto-atlas-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--rd-map-ocean-grid)" stroke-width="0.65" opacity="0.55" />
          </pattern>
          <clipPath id="kanto-mainland-clip">
            <path :d="mainlandPath" />
          </clipPath>
        </defs>

        <!-- Ocean & Atlas Grid -->
        <rect x="-14" y="-12" width="588" height="374" fill="var(--rd-map-ocean)" />
        <rect x="-14" y="-12" width="588" height="374" fill="url(#kanto-atlas-grid)" />

        <!-- Shallow Coastal Shelf -->
        <g fill="none" stroke="var(--rd-map-shelf)" stroke-linejoin="round" stroke-linecap="round">
          <path :d="mainlandPath" stroke-width="12" />
          <rect x="104" y="298" width="36" height="30" rx="6" stroke-width="10" />
          <ellipse cx="220" cy="318" rx="16" ry="10" stroke-width="9" />
        </g>

        <!-- Subtle Offset Shadow -->
        <g transform="translate(0, 3)">
          <path :d="mainlandPath" fill="var(--rd-map-shadow)" />
          <rect x="104" y="298" width="36" height="30" rx="6" fill="var(--rd-map-shadow)" />
          <ellipse cx="220" cy="318" rx="16" ry="10" fill="var(--rd-map-shadow)" />
        </g>

        <!-- Mainland Kanto -->
        <path
          :d="mainlandPath"
          fill="var(--rd-map-land)"
          stroke="var(--rd-map-coast)"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- Northern Highland Band (clipped cleanly) -->
        <g clip-path="url(#kanto-mainland-clip)">
          <path d="M 28 32 L 420 32 L 420 82 L 348 82 L 256 72 L 166 74 L 114 88 L 28 88 Z" fill="var(--rd-map-land-high)" opacity="0.65" />
        </g>

        <!-- Cinnabar Island & Seafoam Islands -->
        <rect x="104" y="298" width="36" height="30" rx="6" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" />
        <ellipse cx="220" cy="318" rx="16" ry="10" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="2" />

        <!-- Sevii Islands Inset (FRLG only) -->
        <g v-if="!isRby">
          <rect
            x="438"
            y="18"
            width="108"
            height="314"
            rx="10"
            fill="var(--rd-map-shelf)"
            fill-opacity="0.7"
            stroke="var(--rd-map-coast)"
            stroke-width="1.5"
            stroke-dasharray="5 3"
          />
          <text x="492" y="36" text-anchor="middle" fill="var(--rd-map-label)" font-size="8.5" font-weight="800" letter-spacing="0.8">
            SEVII ISLANDS
          </text>
          <g v-for="island in SEVII_ISLANDS" :key="island.id">
            <circle :cx="island.x" :cy="island.y" :r="island.r" fill="var(--rd-map-land)" stroke="var(--rd-map-coast)" stroke-width="1.6" />
            <text
              :x="island.x"
              :y="island.y + 3"
              text-anchor="middle"
              fill="var(--rd-map-label)"
              font-size="8"
              font-weight="800"
              class="pointer-events-none"
            >
              {{ island.num }}
            </text>
          </g>
        </g>

        <!-- Sea Routes -->
        <g stroke="var(--rd-map-water-route)" stroke-width="2.8" stroke-dasharray="5 4" fill="none" stroke-linecap="round">
          <path d="M266,274 L266,318 L122,314 L122,242" />
        </g>

        <!-- Land Routes (Dual-stroke road) -->
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <g stroke="var(--rd-map-road-casing)" stroke-width="6">
            <path d="M122,242 L122,98 L294,88 L294,198" />
            <path d="M122,192 L52,192 L52,74" />
            <path d="M294,88 L294,54 L336,44" />
            <path d="M294,88 L386,88 L386,204 L332,258 L266,274" />
            <path d="M216,138 L386,138" />
            <path d="M294,198 L386,198" />
            <path d="M216,138 L174,138 L174,274 L266,274" />
          </g>
          <g stroke="var(--rd-map-road)" stroke-width="3.2">
            <path d="M122,242 L122,98 L294,88 L294,198" />
            <path d="M122,192 L52,192 L52,74" />
            <path d="M294,88 L294,54 L336,44" />
            <path d="M294,88 L386,88 L386,204 L332,258 L266,274" />
            <path d="M216,138 L386,138" />
            <path d="M294,198 L386,198" />
            <path d="M216,138 L174,138 L174,274 L266,274" />
          </g>
        </g>

        <!-- Minimal Compass Mark -->
        <g transform="translate(18, 22)" opacity="0.78" class="pointer-events-none">
          <circle cx="0" cy="0" r="10" fill="var(--rd-map-shelf)" stroke="var(--rd-map-coast)" stroke-width="1" />
          <path d="M 0 -7 L 2 -1 L 0 -2.2 L -2 -1 Z" fill="#ef4444" />
          <path d="M 0 7 L 2 1 L 0 2.2 L -2 1 Z" fill="var(--rd-map-label)" opacity="0.45" />
          <text x="0" y="-12.5" text-anchor="middle" fill="var(--rd-map-label)" font-size="6.2" font-weight="800">N</text>
        </g>

        <!-- Labeled Caves / Dungeons -->
        <g v-for="lm in LANDMARKS" :key="lm.id">
          <polygon
            :points="`${lm.x},${lm.y - 4.2} ${lm.x + 4.2},${lm.y} ${lm.x},${lm.y + 4.2} ${lm.x - 4.2},${lm.y}`"
            fill="#f59e0b"
            stroke="var(--rd-map-road-casing)"
            stroke-width="1.2"
          />
          <text
            :x="lm.labelX"
            :y="lm.labelY"
            :text-anchor="lm.id === 'viridian-forest' ? 'end' : lm.id === 'victory-road' ? 'start' : 'middle'"
            fill="var(--rd-map-landmark-label)"
            font-size="7.6"
            font-weight="700"
            class="kanto-label-halo pointer-events-none"
          >
            {{ lm.label }}
          </text>
        </g>

        <!-- Towns & Cities -->
        <g v-for="node in KANTO_MAP_NODES" :key="node.id">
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
            class="kanto-label-halo pointer-events-none"
          >
            {{ node.label }}
          </text>
        </g>

        <!-- Encounter Pins -->
        <g
          v-for="pin in pins"
          :key="`${pin.x}-${pin.y}`"
          class="cursor-pointer"
          @mouseenter="onPinEnter(pin)"
          @mouseleave="onPinLeave"
          @click="emit('selectLocation', pin.slugs[0])"
        >
          <circle :cx="pin.x" :cy="pin.y" r="16" fill="transparent" />
          <circle
            :cx="pin.x"
            :cy="pin.y"
            :r="activePin?.label === pin.label ? 13 : 9.5"
            :fill="pin.isPostGame ? '#f59e0b' : '#e11d48'"
            class="pin-pulse-ring"
          />
          <circle
            :cx="pin.x"
            :cy="pin.y"
            :r="activePin?.label === pin.label ? 7.5 : 5.8"
            :fill="pin.isPostGame ? '#f59e0b' : '#e11d48'"
            stroke="#ffffff"
            stroke-width="2"
          />
          <circle :cx="pin.x" :cy="pin.y" r="2.1" fill="#ffffff" class="pointer-events-none" />
        </g>

        <!-- Direct Callout Tag for Active Pin -->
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
        v-if="isMapEmpty"
        class="pointer-events-none absolute inset-0 flex items-center justify-center bg-[var(--rd-surface)]/75 p-4 backdrop-blur-[1px]"
      >
        <div class="max-w-xs rounded-2xl border-2 border-[var(--rd-border)] bg-[var(--rd-surface)] px-4 py-3.5 text-center shadow-sm">
          <MapPinOff class="mx-auto mb-1.5 h-6 w-6 text-amber-500" />
          <p class="text-xs font-bold text-[var(--rd-ink)]">{{ t.pokedexModal.mapEmptyTitle }}</p>
          <p class="mt-0.5 text-[11px] text-[var(--rd-muted)]">{{ t.pokedexModal.mapEmptySubtitle }}</p>
        </div>
      </div>
    </div>

    <!-- Dedicated Map Footer Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--rd-border)] bg-[var(--rd-inset)] px-3.5 py-2 text-[11px]">
      <div class="flex items-center gap-2 font-bold text-[var(--rd-ink)]">
        <template v-if="activePin">
          <span :class="['h-2.5 w-2.5 rounded-full shrink-0', activePin.isPostGame ? 'bg-amber-500' : 'bg-rose-600']" />
          <span>{{ activePin.label }}</span>
          <span class="font-mono-data font-extrabold text-emerald-700 dark:text-emerald-400">{{ activePin.bestChance }}%</span>
        </template>
        <span v-else class="font-mono-data text-[10px] font-bold uppercase tracking-wider text-[var(--rd-muted)]">
          {{ isRby ? 'Kanto' : 'Kanto · Sevii Islands' }}
        </span>
      </div>

      <div class="flex items-center gap-3 text-[10px] font-semibold text-[var(--rd-muted)]">
        <span class="inline-flex items-center gap-1">
          <span class="h-2.5 w-2.5 rounded-[2px] border border-[var(--rd-border)] bg-red-500" /> {{ t.routes.mapLegendCity }}
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="h-2.5 w-2.5 rounded-[2px] border border-[var(--rd-border)] bg-sky-500" /> {{ t.routes.mapLegendTown }}
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="h-2 w-2 rotate-45 border border-[var(--rd-border)] bg-amber-500" /> {{ t.routes.mapLegendCave }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kanto-label-halo {
  paint-order: stroke;
  stroke: var(--rd-map-label-halo);
  stroke-width: 3px;
  stroke-linejoin: round;
}

.pin-pulse-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: kanto-pin-pulse 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

@media (prefers-reduced-motion: reduce) {
  .pin-pulse-ring {
    animation: none;
    opacity: 0.35;
  }
}

@keyframes kanto-pin-pulse {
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
