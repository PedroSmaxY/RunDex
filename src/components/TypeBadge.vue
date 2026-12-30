<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from '../i18n';
import type { PokemonTypeName } from '../types';
import { TYPE_COLORS } from '../utils/typeChart';

const props = withDefaults(
  defineProps<{
    type: PokemonTypeName;
    size?: 'xs' | 'sm' | 'md';
  }>(),
  {
    size: 'sm',
  },
);

const { t } = useI18n();
const colors = computed(() => TYPE_COLORS[props.type]);
const sizeClass = computed(() =>
  props.size === 'xs'
    ? 'text-[10px] px-1.5 py-0.5 leading-none'
    : props.size === 'md'
      ? 'text-xs px-2.5 py-1 leading-none'
      : 'text-[11px] px-2 py-0.5 leading-none',
);
</script>

<template>
  <span
    :class="`inline-flex items-center justify-center rounded-full font-semibold uppercase tracking-wide shadow-sm ${sizeClass}`"
    :style="{ backgroundColor: colors.bg, color: colors.text }"
  >
    {{ t.types[type] }}
  </span>
</template>
