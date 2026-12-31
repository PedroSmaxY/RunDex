<script setup lang="ts">
import { useI18n } from '../i18n';

const { locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();
</script>

<template>
  <div class="inline-flex rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] p-0.5 text-[11px] font-bold font-mono-data">
    <NuxtLink
      :to="switchLocalePath('pt-BR')"
      :class="[
        'rounded-md px-2 py-1 transition',
        locale === 'pt-BR'
          ? 'bg-[var(--rd-surface)] text-[var(--rd-ink)] shadow-xs'
          : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
      ]"
    >
      PT
    </NuxtLink>
    <NuxtLink
      :to="switchLocalePath('en')"
      :class="[
        'rounded-md px-2 py-1 transition',
        locale === 'en'
          ? 'bg-[var(--rd-surface)] text-[var(--rd-ink)] shadow-xs'
          : 'text-[var(--rd-muted)] hover:text-[var(--rd-ink)]',
      ]"
    >
      EN
    </NuxtLink>
  </div>
</template>
