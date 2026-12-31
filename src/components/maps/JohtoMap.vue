<script setup lang="ts">
import { computed, ref } from 'vue';
import { JOHTO_MAP_NODES, resolveJohtoCoords } from '../../data/maps/johtoCoordinates';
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
}>();

const { t } = useI18n();
const hoveredKey = ref<string | null>(null);
const isGsc = computed(() => ['gold', 'silver', 'crystal'].includes(props.versionId ?? ''));

const visibleMapNodes = computed(() =>
  isGsc.value ? JOHTO_MAP_NODES.filter((n) => n.id !== 'safari-zone') : JOHTO_MAP_NODES,
);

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

const CAVE_LANDMARKS = [
  { id: 'mt-mortar', label: 'Mt. Mortar', x: 268, y: 112, lx: 268, ly: 100 },
  { id: 'ice-path', label: 'Ice Path', x: 374, y: 112, lx: 364, ly: 127 },
  { id: 'union-cave', label: 'Union Cave', x: 278, y: 284, lx: 312, ly: 292 },
  { id: 'whirl', label: 'Whirl Isl.', x: 142, y: 244, lx: 148, ly: 260 },
];
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d3b66] shadow-inner">
    <div class="relative w-full">
      <svg
        viewBox="0 0 560 350"
        :class="['block h-auto w-full select-none transition-opacity', showEmptyState ? 'opacity-35' : 'opacity-100']"
        role="img"
        :aria-label="isGsc ? 'Johto Region Map (Gold / Silver / Crystal)' : 'Johto Region Map (HeartGold / SoulSilver)'"
      >
        <defs>
          <pattern id="johto-water-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e5788" stroke-width="0.6" opacity="0.45" />
          </pattern>
        </defs>

        <!-- Ocean -->
        <rect width="560" height="350" fill="#134e7c" />
        <rect width="560" height="350" fill="url(#johto-water-grid)" />

        <!-- Western Cianwood / Safari Zone Island -->
        <path
          d="M 28 156 L 90 156 L 106 202 L 104 260 L 66 266 L 34 224 Z"
          fill="#438d5b"
          stroke="#255a36"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- Whirl Islands Cluster -->
        <circle cx="142" cy="244" r="14" fill="#3a7d52" stroke="#255a36" stroke-width="1.5" />

        <!-- Johto Mainland + Indigo / Mt. Silver Corridor -->
        <path
          d="M 118 96 L 204 80 L 290 36 L 340 42 L 428 84 L 516 96 L 520 226 L 444 282 L 326 286 L 294 316 L 184 316 L 170 218 L 116 186 Z"
          fill="#438d5b"
          stroke="#255a36"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- Lake of Rage Water Patch -->
        <ellipse cx="312" cy="58" rx="18" ry="11" fill="#1e6ba3" stroke="#164e78" stroke-width="1.2" />

        <!-- Kanto Post-Game Inset Box -->
        <rect
          x="458"
          y="246"
          width="92"
          height="62"
          rx="8"
          fill="#2d6a4f"
          stroke="#94a3b8"
          stroke-width="1.5"
          stroke-dasharray="4 2"
        />

        <!-- Sea Routes (Olivine <-> Cianwood / Whirl Islands & New Bark -> Route 27) -->
        <g stroke="#67c7f5" stroke-width="3" stroke-dasharray="5 3" fill="none" stroke-linecap="round">
          <path d="M 138 166 L 120 200 L 120 236 L 88 236" />
          <path d="M 120 236 L 142 244" />
          <path d="M 414 256 L 454 256" />
        </g>

        <!-- Johto Land Route Network -->
        <g stroke="#e6c48c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <!-- New Bark -> Cherrygrove -> Violet -> Azalea -> Goldenrod -> Ecruteak -->
          <path d="M 414 256 L 344 256 L 344 174 L 278 174 L 278 284 L 234 294 L 198 294 L 192 226 L 192 164 L 234 164 L 224 112" />
          <!-- Violet <-> Route 36 -->
          <path d="M 278 174 L 234 164" />
          <!-- Ecruteak -> Olivine -->
          <path d="M 224 112 L 138 112 L 138 166" />
          <!-- Cianwood -> Safari Zone (HGSS only) -->
          <path v-if="!isGsc" d="M 88 236 L 64 214 L 54 174" />
          <!-- Ecruteak -> Mahogany -> Lake of Rage / Blackthorn -->
          <path d="M 224 112 L 312 112 L 396 112" />
          <path d="M 312 112 L 312 58" />
          <!-- Blackthorn -> Route 45 -> Route 46 -> Route 29 -->
          <path d="M 396 112 L 396 222 L 380 256" />
          <!-- Route 27 -> Route 26 -> Indigo Plateau & Mt. Silver -->
          <path d="M 454 256 L 492 214 L 492 124" />
          <path d="M 492 186 L 460 186" />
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
            class="johto-label-shadow"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- City & Town Nodes -->
        <g v-for="node in visibleMapNodes" :key="node.id">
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
            class="johto-label-shadow"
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
            class="johto-pin-ring"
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
      <span v-else class="text-slate-400">{{ isGsc ? 'Johto (GSC)' : 'Johto (HGSS)' }}</span>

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
.johto-label-shadow {
  paint-order: stroke;
  stroke: #0f172a;
  stroke-width: 2.2px;
  stroke-linejoin: round;
}

.johto-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: johto-pin-pulse 1.8s ease-out infinite;
}

@keyframes johto-pin-pulse {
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
