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

const CAVE_LANDMARKS = [
  { id: 'coronet', label: 'Mt. Coronet', x: 244, y: 184, lx: 244, ly: 173 },
  { id: 'eterna-forest', label: 'Eterna Forest', x: 162, y: 158, lx: 120, ly: 161 },
  { id: 'iron-island', label: 'Iron Island', x: 64, y: 184, lx: 64, ly: 171 },
  { id: 'stark', label: 'Stark Mt.', x: 452, y: 50, lx: 486, ly: 53 },
  { id: 'victory', label: 'Victory Rd', x: 472, y: 204, lx: 512, ly: 207 },
];
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d3b66] shadow-inner">
    <div class="relative w-full">
      <svg
        viewBox="0 0 560 350"
        :class="['block h-auto w-full select-none transition-opacity', showEmptyState ? 'opacity-35' : 'opacity-100']"
        role="img"
        aria-label="Sinnoh Region Map (Diamond / Pearl / Platinum)"
      >
        <defs>
          <pattern id="sinnoh-water-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e5788" stroke-width="0.6" opacity="0.45" />
          </pattern>
        </defs>

        <!-- Ocean -->
        <rect width="560" height="350" fill="#134e7c" />
        <rect width="560" height="350" fill="url(#sinnoh-water-grid)" />

        <!-- Offshore Islands (Iron Island, Fullmoon/Newmoon Islands) -->
        <ellipse cx="64" cy="184" rx="18" ry="14" fill="#438d5b" stroke="#255a36" stroke-width="1.8" />
        <ellipse cx="46" cy="128" rx="14" ry="10" fill="#438d5b" stroke="#255a36" stroke-width="1.5" />

        <!-- Main Sinnoh Landmass -->
        <path
          d="M 50 236 L 116 232 L 118 144 L 184 128 L 204 28 L 288 26 L 288 124 L 354 148 L 420 170 L 424 234 L 494 234 L 496 276 L 404 284 L 364 304 L 266 300 L 186 290 L 160 326 L 74 328 L 46 280 Z"
          fill="#438d5b"
          stroke="#255a36"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- Snowy North (Route 216, 217, Snowpoint) -->
        <path
          d="M 204 28 L 288 26 L 288 118 L 204 120 Z"
          fill="#cbd5e1"
          opacity="0.72"
        />

        <!-- Mt. Coronet Spine -->
        <path
          d="M 232 118 L 258 118 L 262 246 L 230 246 Z"
          fill="#64748b"
          opacity="0.58"
        />

        <!-- Pokémon League Island -->
        <path
          d="M 454 166 L 502 162 L 508 214 L 456 212 Z"
          fill="#438d5b"
          stroke="#255a36"
          stroke-width="1.8"
          stroke-linejoin="round"
        />

        <!-- Battle Zone (Northeast Post-Game Island) -->
        <path
          d="M 374 92 L 426 36 L 486 42 L 500 124 L 444 134 L 376 126 Z"
          fill="#4d8b55"
          stroke="#255a36"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <!-- Stark Mountain Crater Tint -->
        <circle cx="452" cy="50" r="14" fill="#9a3412" opacity="0.55" />

        <!-- Three Sinnoh Lakes -->
        <circle cx="78" cy="294" r="8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.2" />
        <circle cx="224" cy="68" r="8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.2" />
        <circle cx="392" cy="258" r="8" fill="#38bdf8" stroke="#0c4a6e" stroke-width="1.2" />

        <!-- Water / Ferry Connections -->
        <g stroke="#67c7f5" stroke-width="3" stroke-dasharray="5 3" fill="none" stroke-linecap="round">
          <path d="M 64 256 L 64 184" />
          <path d="M 472 254 L 472 184" />
          <path d="M 244 42 L 392 112" />
          <path d="M 136 294 L 164 316" />
        </g>

        <!-- Sinnoh Land Route Network -->
        <g stroke="#e6c48c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 96 310 L 136 294 L 136 256 L 64 256" />
          <path d="M 136 256 L 190 256 L 190 158 L 136 204 L 136 256" />
          <path d="M 190 158 L 290 158 L 334 206 L 392 196 L 392 258 L 344 282 L 280 234 L 190 256" />
          <path d="M 280 234 L 334 206" />
          <path d="M 392 258 L 472 254" />
          <path d="M 244 158 L 224 108 L 224 68 L 244 42" />
          <path d="M 392 112 L 422 74 L 452 50" />
          <path d="M 422 74 L 474 112 L 392 112" />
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
            class="sinnoh-label-shadow"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- City & Town Nodes -->
        <g v-for="node in SINNOH_MAP_NODES" :key="node.id">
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
            class="sinnoh-label-shadow"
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
            class="sinnoh-pin-ring"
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
            :x="Math.min(430, Math.max(10, activePin.x - 58))"
            :y="activePin.y > 46 ? activePin.y - 29 : activePin.y + 14"
            width="116"
            height="16"
            rx="4"
            fill="#0f172a"
            fill-opacity="0.92"
            stroke="#f43f5e"
            stroke-width="1"
          />
          <text
            :x="Math.min(488, Math.max(68, activePin.x))"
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
      <span v-else class="text-slate-400">Sinnoh (DPPt)</span>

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
.sinnoh-label-shadow {
  paint-order: stroke;
  stroke: #0f172a;
  stroke-width: 2.2px;
  stroke-linejoin: round;
}

.sinnoh-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: sinnoh-pin-pulse 1.8s ease-out infinite;
}

@keyframes sinnoh-pin-pulse {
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
