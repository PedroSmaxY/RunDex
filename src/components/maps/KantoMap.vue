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
}>();

const emit = defineEmits<{
  selectLocation: [slug: string];
}>();

const { t } = useI18n();
const hoveredLabel = ref<string | null>(null);
const isRby = computed(() => ['red', 'blue', 'yellow'].includes(props.versionId ?? ''));

const LANDMARKS = [
  { id: 'mt-moon', label: 'Mt. Moon', x: 206, y: 88, labelX: 206, labelY: 78 },
  { id: 'rock-tunnel', label: 'Rock Tunnel', x: 386, y: 108, labelX: 386, labelY: 98 },
  { id: 'viridian-forest', label: 'V. Forest', x: 122, y: 142, labelX: 112, labelY: 145 },
  { id: 'victory-road', label: 'Victory Rd', x: 52, y: 108, labelX: 62, labelY: 111 },
];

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
  return null;
});

const isMapEmpty = computed(() => !props.loading && pins.value.length === 0);
</script>

<template>
  <div class="relative overflow-hidden rounded-xl border border-slate-300 dark:border-slate-700 bg-[#1a4971] shadow-inner">
    <div class="relative">
      <svg
        viewBox="0 0 560 350"
        :class="['w-full h-auto block select-none transition', isMapEmpty ? 'opacity-35 grayscale' : '']"
      >
        <defs>
          <pattern id="kanto-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1" />
          </pattern>
          <filter id="pin-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#000000" flood-opacity="0.55" />
          </filter>
        </defs>

        <!-- Ocean & Town Map Grid -->
        <rect width="560" height="350" fill="#1b4d7a" />
        <rect width="560" height="350" fill="url(#kanto-grid)" />

        <!-- Mainland Kanto Silhouette -->
        <path
          d="M32,52 L160,52 L182,42 L380,34 L416,58 L416,204 L374,264 L322,292 L242,292 L222,262 L188,262 L170,224 L144,224 L138,260 L102,260 L96,210 L32,210 Z"
          fill="#48935c"
          stroke="#8ce09b"
          stroke-width="2.5"
          stroke-linejoin="round"
        />
        <!-- Northern Mountains -->
        <path
          d="M40,56 L110,56 L110,90 L40,90 Z M174,56 L248,56 L248,80 L174,80 Z M354,62 L408,62 L408,118 L354,118 Z"
          fill="#397a4b"
          fill-opacity="0.65"
        />

        <!-- Cinnabar Island & Seafoam Islands -->
        <rect x="104" y="298" width="36" height="30" rx="6" fill="#48935c" stroke="#8ce09b" stroke-width="2" />
        <ellipse cx="220" cy="318" rx="16" ry="10" fill="#48935c" stroke="#8ce09b" stroke-width="2" />

        <!-- Sevii Islands Inset (FRLG only) -->
        <g v-if="!isRby">
          <rect x="438" y="18" width="108" height="314" rx="10" fill="#133859" stroke="#5b9bd5" stroke-width="1.5" stroke-dasharray="5 3" />
          <text x="492" y="36" text-anchor="middle" fill="#bae6fd" font-size="9" font-weight="800" letter-spacing="0.8">
            SEVII ISLANDS
          </text>
          <g v-for="island in SEVII_ISLANDS" :key="island.id">
            <circle :cx="island.x" :cy="island.y" :r="island.r" fill="#48935c" stroke="#8ce09b" stroke-width="1.5" />
            <text
              :x="island.x"
              :y="island.y + 3"
              text-anchor="middle"
              fill="#e2e8f0"
              font-size="8"
              font-weight="700"
              class="pointer-events-none"
            >
              {{ island.num }}
            </text>
          </g>
        </g>

        <!-- Land Routes -->
        <g stroke="#e6c88a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M122,242 L122,98 L294,88 L294,198" />
          <path d="M122,192 L52,192 L52,74" />
          <path d="M294,88 L294,54 L336,44" />
          <path d="M294,88 L386,88 L386,204 L332,258 L266,274" />
          <path d="M216,138 L386,138" />
          <path d="M294,198 L386,198" />
          <!-- Cycling Road -->
          <path d="M216,138 L174,138 L174,274 L266,274" />
        </g>

        <!-- Sea Routes -->
        <g stroke="#7dd3fc" stroke-width="4" stroke-dasharray="6 4" fill="none" stroke-linecap="round">
          <path d="M266,274 L266,318 L122,314 L122,242" />
        </g>

        <!-- Labeled Caves / Dungeons -->
        <g v-for="lm in LANDMARKS" :key="lm.id">
          <circle
            :cx="lm.x"
            :cy="lm.y"
            r="3.5"
            fill="#f59e0b"
            stroke="#fef3c7"
            stroke-width="1.2"
          />
          <text
            :x="lm.labelX"
            :y="lm.labelY"
            :text-anchor="lm.labelX < lm.x ? 'end' : lm.labelX > lm.x ? 'start' : 'middle'"
            fill="#fde68a"
            stroke="#0f172a"
            stroke-width="2.4"
            paint-order="stroke"
            font-size="6.8"
            font-weight="600"
            class="pointer-events-none"
          >
            {{ lm.label }}
          </text>
        </g>

        <!-- Towns & Cities -->
        <g v-for="node in KANTO_MAP_NODES" :key="node.id">
          <rect
            :x="node.x - (node.size === 'city' ? 5.5 : 4.5)"
            :y="node.y - (node.size === 'city' ? 5.5 : 4.5)"
            :width="node.size === 'city' ? 11 : 9"
            :height="node.size === 'city' ? 11 : 9"
            rx="2.5"
            :fill="node.size === 'city' ? '#ef4444' : '#38bdf8'"
            stroke="#ffffff"
            stroke-width="1.5"
          />
          <text
            :x="node.labelX"
            :y="node.labelY"
            :text-anchor="node.anchor"
            fill="#ffffff"
            stroke="#0f172a"
            stroke-width="3"
            paint-order="stroke"
            font-size="7.5"
            font-weight="700"
            class="pointer-events-none"
          >
            {{ node.label }}
          </text>
        </g>

        <!-- Encounter Pins -->
        <g
          v-for="pin in pins"
          :key="`${pin.x}-${pin.y}`"
          class="cursor-pointer"
          @mouseenter="hoveredLabel = pin.label"
          @mouseleave="hoveredLabel = null"
          @click="emit('selectLocation', pin.slugs[0])"
        >
          <circle
            :cx="pin.x"
            :cy="pin.y"
            r="11"
            :fill="pin.slugs.includes(activeSlug ?? '') ? '#fb7185' : pin.isPostGame ? '#fbbf24' : '#ff3b5c'"
            class="pin-pulse-ring"
          />
          <circle
            :cx="pin.x"
            :cy="pin.y"
            r="6.5"
            :fill="pin.slugs.includes(activeSlug ?? '') ? '#f43f5e' : pin.isPostGame ? '#f59e0b' : '#ef4444'"
            stroke="#ffffff"
            stroke-width="2"
            filter="url(#pin-shadow)"
          />
          <circle
            :cx="pin.x"
            :cy="pin.y"
            r="2"
            fill="#ffffff"
            class="pointer-events-none"
          />
        </g>

        <!-- Direct Callout Tag for Active Pin -->
        <g v-if="activePin" class="pointer-events-none">
          <rect
            :x="Math.min(430, Math.max(8, activePin.x - 42))"
            :y="activePin.y > 46 ? activePin.y - 29 : activePin.y + 13"
            width="84"
            height="17"
            rx="5"
            fill="#0f172a"
            fill-opacity="0.92"
            stroke="#fb7185"
            stroke-width="1"
          />
          <text
            :x="Math.min(472, Math.max(50, activePin.x))"
            :y="activePin.y > 46 ? activePin.y - 17.5 : activePin.y + 24.5"
            text-anchor="middle"
            fill="#ffffff"
            font-size="7.5"
            font-weight="700"
          >
            {{ activePin.label }}
          </text>
        </g>
      </svg>

      <!-- Empty State Overlay when Pokemon has no wild encounters -->
      <div
        v-if="isMapEmpty"
        class="absolute inset-0 flex items-center justify-center p-4"
      >
        <div class="max-w-xs rounded-2xl border border-slate-600/70 bg-slate-950/90 px-4 py-3.5 text-center shadow-xl backdrop-blur-sm">
          <MapPinOff class="mx-auto mb-1.5 h-6 w-6 text-amber-400" />
          <p class="text-xs font-bold text-white">{{ t.pokedexModal.mapEmptyTitle }}</p>
          <p class="mt-0.5 text-[11px] text-slate-300">{{ t.pokedexModal.mapEmptySubtitle }}</p>
        </div>
      </div>
    </div>

    <!-- Dedicated Map Footer Bar -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-t border-slate-700/70 bg-slate-950/90 px-3 py-2 text-[11px] text-slate-200">
      <div class="flex items-center gap-2 font-semibold">
        <template v-if="activePin">
          <span class="h-2.5 w-2.5 rounded-full bg-rose-500 shrink-0" />
          <span>{{ activePin.label }}</span>
          <span class="text-emerald-400 font-bold">{{ activePin.bestChance }}%</span>
        </template>
        <span v-else class="text-slate-400">{{ isRby ? 'Kanto' : 'Kanto • Sevii Islands' }}</span>
      </div>

      <div class="flex items-center gap-3 text-[10px] text-slate-400">
        <span class="inline-flex items-center gap-1">
          <span class="h-2 w-2 rounded-xs bg-red-500" /> City
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="h-2 w-2 rounded-xs bg-sky-400" /> Town
        </span>
        <span class="inline-flex items-center gap-1">
          <span class="h-2 w-2 rounded-full bg-amber-500" /> Cave
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pin-pulse-ring {
  transform-box: fill-box;
  transform-origin: center;
  animation: kanto-pin-pulse 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}

@keyframes kanto-pin-pulse {
  0% {
    transform: scale(0.9);
    opacity: 0.75;
  }
  75% {
    transform: scale(2.0);
    opacity: 0;
  }
  100% {
    transform: scale(2.0);
    opacity: 0;
  }
}
</style>
