<script setup lang="ts">
import { computed, ref } from 'vue';
import { resolveUnovaCoords, UNOVA_MAP_NODES } from '../../data/maps/unovaCoordinates';
import { useI18n } from '../../i18n';
import type { EncounterEntry } from '../../types';

const props = defineProps<{
  encounters: EncounterEntry[];
  activeSlug: string | null;
  loading?: boolean;
}>();

const emit = defineEmits<{
  selectLocation: [slug: string];
}>();

const { t } = useI18n();
const hoveredKey = ref<string | null>(null);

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

const CAVE_LANDMARKS = [
  { id: 'desert', label: 'Desert', x: 220, y: 220, lx: 192, ly: 223 },
  { id: 'chargestone', label: 'Chargestone', x: 122, y: 142, lx: 78, ly: 145 },
  { id: 'reversal', label: 'Reversal Mt.', x: 398, y: 152, lx: 398, ly: 140 },
  { id: 'victory', label: 'Victory Rd', x: 272, y: 50, lx: 304, ly: 53 },
];
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d3b66] shadow-inner">
    <div class="relative w-full">
      <svg
        viewBox="0 0 560 350"
        :class="['block h-auto w-full select-none transition-opacity', showEmptyState ? 'opacity-35' : 'opacity-100']"
        role="img"
        aria-label="Unova Region Map (Black 2 / White 2)"
      >
        <defs>
          <pattern id="unova-water-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e5788" stroke-width="0.6" opacity="0.45" />
          </pattern>
        </defs>

        <!-- Ocean -->
        <rect width="560" height="350" fill="#134e7c" />
        <rect width="560" height="350" fill="url(#unova-water-grid)" />

        <!-- Unova Landmasses (West Peninsula + Main Central/North + East Coast) -->
        <path
          d="M 28 210 L 160 210 L 166 286 L 104 314 L 30 314 Z"
          fill="#438d5b"
          stroke="#255a36"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <path
          d="M 92 78 L 154 50 L 316 14 L 404 54 L 494 48 L 512 94 L 486 176 L 502 288 L 462 328 L 320 294 L 222 292 L 194 218 L 128 206 L 86 138 Z"
          fill="#438d5b"
          stroke="#255a36"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- Desert Resort Sand Patch -->
        <rect x="204" y="202" width="44" height="36" rx="6" fill="#d4b475" opacity="0.7" />
        <!-- Giant Chasm / Mountains tint -->
        <rect x="358" y="64" width="48" height="38" rx="6" fill="#2c6b42" opacity="0.75" />

        <!-- Marine Tube & Water Connections -->
        <g stroke="#67c7f5" stroke-width="3" stroke-dasharray="5 3" fill="none" stroke-linecap="round">
          <path d="M 136 258 L 254 266" />
          <path d="M 446 152 L 472 72" />
        </g>

        <!-- Unova Route Network -->
        <g stroke="#e6c48c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 54 292 L 76 244 L 136 258" />
          <path d="M 76 244 L 64 214" />
          <path d="M 254 266 L 254 184 L 162 184 L 112 120 L 184 74 L 272 74 L 272 30" />
          <path d="M 272 74 L 374 84 L 446 152 L 356 152" />
          <path d="M 254 184 L 356 152" />
          <path d="M 446 152 L 446 214 L 410 266 L 342 266 L 254 266" />
          <path d="M 410 266 L 476 304" />
        </g>

        <!-- Cave / Landmark Markers -->
        <g v-for="c in CAVE_LANDMARKS" :key="c.id">
          <circle :cx="c.x" :cy="c.y" r="3" fill="#f59e0b" stroke="#0f172a" stroke-width="1" />
          <text
            :x="c.lx"
            :y="c.ly"
            text-anchor="middle"
            fill="#fef3c7"
            font-size="6.8"
            font-weight="700"
            class="unova-label-shadow"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- City & Town Nodes -->
        <g v-for="node in UNOVA_MAP_NODES" :key="node.id">
          <rect
            :x="node.x - (node.size === 'city' ? 5 : 4)"
            :y="node.y - (node.size === 'city' ? 5 : 4)"
            :width="node.size === 'city' ? 10 : 8"
            :height="node.size === 'city' ? 10 : 8"
            rx="1.5"
            :fill="node.size === 'city' ? '#ef4444' : '#38bdf8'"
            stroke="#f8fafc"
            stroke-width="1.3"
          />
          <text
            :x="node.labelX"
            :y="node.labelY"
            :text-anchor="node.anchor"
            fill="#f8fafc"
            font-size="7.2"
            font-weight="700"
            class="unova-label-shadow"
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
          @mouseenter="hoveredKey = pin.key"
          @mouseleave="hoveredKey = null"
        >
          <circle
            :cx="pin.x"
            :cy="pin.y"
            :r="activePin?.key === pin.key ? 12 : 9"
            :fill="pin.isPostGame ? '#f59e0b' : '#f43f5e'"
            class="unova-pin-ring"
          />
          <circle
            :cx="pin.x"
            :cy="pin.y"
            :r="activePin?.key === pin.key ? 7 : 5.5"
            :fill="pin.isPostGame ? '#f59e0b' : '#f43f5e'"
            stroke="#ffffff"
            stroke-width="2"
          />
          <circle :cx="pin.x" :cy="pin.y" r="2" fill="#ffffff" />
        </g>

        <!-- Active Pin Callout -->
        <g v-if="activePin" class="pointer-events-none">
          <rect
            :x="Math.min(430, Math.max(10, activePin.x - 54))"
            :y="activePin.y > 46 ? activePin.y - 29 : activePin.y + 14"
            width="108"
            height="16"
            rx="4"
            fill="#0f172a"
            fill-opacity="0.92"
            stroke="#f43f5e"
            stroke-width="1"
          />
          <text
            :x="Math.min(484, Math.max(64, activePin.x))"
            :y="activePin.y > 46 ? activePin.y - 18.5 : activePin.y + 24.5"
            text-anchor="middle"
            fill="#ffffff"
            font-size="7.5"
            font-weight="700"
          >
            {{ activePin.label }}
          </text>
        </g>
      </svg>

      <!-- Empty State Overlay -->
      <div
        v-if="showEmptyState"
        class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-slate-950/55 p-4 text-center backdrop-blur-[1px]"
      >
        <p class="text-xs font-extrabold text-white">
          {{ t.pokedexModal.mapEmptyTitle }}
        </p>
        <p class="mt-1 max-w-[260px] text-[10px] font-medium text-slate-300">
          {{ t.pokedexModal.mapEmptySubtitle }}
        </p>
      </div>
    </div>

    <!-- Dedicated Footer Strip -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-t border-slate-700/80 bg-slate-950/90 px-3 py-2 text-[11px]">
      <div v-if="activePin" class="flex items-center gap-2 font-semibold text-white">
        <span
          :class="[
            'inline-block h-2.5 w-2.5 rounded-full',
            activePin.isPostGame ? 'bg-amber-400' : 'bg-rose-500',
          ]"
        />
        <span>{{ activePin.label }}</span>
        <span class="font-bold text-emerald-400">{{ activePin.maxChance }}%</span>
      </div>
      <span v-else class="text-slate-400">Unova (B2W2)</span>

      <div class="flex items-center gap-3 text-[10px] text-slate-400">
        <span class="inline-flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-[2px] bg-red-500" />
          City
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-[2px] bg-sky-400" />
          Town
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="inline-block h-2 w-2 rounded-full bg-amber-500" />
          Landmark
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.unova-label-shadow {
  paint-order: stroke;
  stroke: #0f172a;
  stroke-width: 2.2px;
  stroke-linejoin: round;
}

.unova-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: unova-pin-pulse 1.8s ease-out infinite;
}

@keyframes unova-pin-pulse {
  0% {
    transform: scale(0.8);
    opacity: 0.7;
  }
  70% {
    transform: scale(1.65);
    opacity: 0.15;
  }
  100% {
    transform: scale(1.85);
    opacity: 0;
  }
}
</style>
