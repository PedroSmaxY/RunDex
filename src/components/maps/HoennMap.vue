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

const CAVE_LANDMARKS = [
  { id: 'chimney', label: 'Mt. Chimney', x: 162, y: 112, lx: 162, ly: 99 },
  { id: 'desert', label: 'Desert', x: 186, y: 108, lx: 214, ly: 111 },
  { id: 'mt-pyre', label: 'Mt. Pyre', x: 320, y: 156, lx: 320, ly: 170 },
  { id: 'sky-pillar', label: 'Sky Pillar', x: 368, y: 238, lx: 368, ly: 226 },
];
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-slate-700/80 bg-[#0d3b66] shadow-inner">
    <div class="relative w-full">
      <svg
        viewBox="0 0 560 350"
        :class="['block h-auto w-full select-none transition-opacity', showEmptyState ? 'opacity-35' : 'opacity-100']"
        role="img"
        aria-label="Hoenn Region Map (Ruby / Sapphire / Emerald)"
      >
        <defs>
          <pattern id="hoenn-water-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1e5788" stroke-width="0.6" opacity="0.45" />
          </pattern>
        </defs>

        <!-- Hoenn Ocean -->
        <rect width="560" height="350" fill="#134e7c" />
        <rect width="560" height="350" fill="url(#hoenn-water-grid)" />

        <!-- Main Hoenn Western/Northern Landmass -->
        <path
          d="M 38 74 L 90 36 L 222 36 L 316 44 L 380 102 L 372 146 L 316 144 L 296 190 L 210 198 L 204 268 L 166 268 L 154 234 L 130 280 L 92 280 L 82 246 L 44 246 L 36 164 Z"
          fill="#438d5b"
          stroke="#255a36"
          stroke-width="2"
          stroke-linejoin="round"
        />

        <!-- Route 111 Desert Sand Patch -->
        <rect x="174" y="84" width="26" height="44" rx="5" fill="#d4b475" opacity="0.78" />
        <!-- Mt. Chimney Volcanic Tint -->
        <circle cx="160" cy="110" r="14" fill="#7c5040" opacity="0.65" />

        <!-- Dewford Island -->
        <ellipse cx="68" cy="306" rx="22" ry="15" fill="#438d5b" stroke="#255a36" stroke-width="1.8" />
        <!-- Mt. Pyre Island -->
        <ellipse cx="320" cy="156" rx="14" ry="11" fill="#3a7d50" stroke="#255a36" stroke-width="1.5" />
        <!-- Mossdeep Island -->
        <ellipse cx="468" cy="138" rx="24" ry="16" fill="#438d5b" stroke="#255a36" stroke-width="1.8" />
        <!-- Shoal Cave Islet -->
        <ellipse cx="468" cy="100" rx="12" ry="8" fill="#5e9c76" stroke="#255a36" stroke-width="1.3" />
        <!-- Sootopolis Crater Island -->
        <circle cx="422" cy="196" r="16" fill="#438d5b" stroke="#255a36" stroke-width="1.8" />
        <circle cx="422" cy="196" r="7" fill="#134e7c" />
        <!-- Pacifidlog Wooden Rafts -->
        <rect x="320" y="238" width="24" height="16" rx="4" fill="#8b6b43" stroke="#4a3721" stroke-width="1.5" />
        <!-- Ever Grande Island -->
        <rect x="502" y="198" width="28" height="54" rx="10" fill="#438d5b" stroke="#255a36" stroke-width="1.8" />
        <!-- Battle Frontier Island -->
        <ellipse cx="454" cy="304" rx="24" ry="15" fill="#438d5b" stroke="#255a36" stroke-width="1.8" />

        <!-- Sea Routes (Dashed Cyan) -->
        <g stroke="#67c7f5" stroke-width="3" stroke-dasharray="5 3" fill="none" stroke-linecap="round">
          <path d="M 64 230 L 46 272 L 68 310 L 186 298 L 186 248" />
          <path d="M 356 122 L 468 138 L 468 224 L 516 224" />
          <path d="M 468 138 L 422 196 L 468 224" />
          <path d="M 468 224 L 404 246 L 332 246 L 186 248" />
          <path d="M 468 138 L 468 102" />
        </g>

        <!-- Land Routes -->
        <g stroke="#e6c48c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M 112 266 L 112 230 L 64 230 L 54 158 L 92 158 L 122 174 L 186 174 L 186 248" />
          <path d="M 112 230 L 146 218 L 186 212" />
          <path d="M 54 158 L 54 96 L 96 56 L 186 56 L 186 174" />
          <path d="M 186 112 L 142 112" />
          <path d="M 186 174 L 236 174 L 236 66 L 266 66 L 294 122 L 356 122" />
          <path d="M 294 122 L 294 174 L 236 174" />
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
            class="hoenn-label-shadow"
          >
            {{ c.label }}
          </text>
        </g>

        <!-- City & Town Nodes -->
        <g v-for="node in HOENN_MAP_NODES" :key="node.id">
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
            font-size="7.1"
            font-weight="700"
            class="hoenn-label-shadow"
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
            class="hoenn-pin-ring"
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
      <span v-else class="text-slate-400">Hoenn (RSE)</span>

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
.hoenn-label-shadow {
  paint-order: stroke;
  stroke: #0f172a;
  stroke-width: 2.2px;
  stroke-linejoin: round;
}

.hoenn-pin-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: hoenn-pin-pulse 1.8s ease-out infinite;
}

@keyframes hoenn-pin-pulse {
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
