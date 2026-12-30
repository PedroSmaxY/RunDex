<script setup lang="ts">
import { useI18n } from '../i18n';

const { locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();
</script>

<template>
  <div class="inline-flex rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900 p-0.5 text-[11px] font-bold">
    <NuxtLink
      :to="switchLocalePath('pt-BR')"
      :class="[
        'rounded-lg px-2 py-1 transition',
        locale === 'pt-BR'
          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
      ]"
    >
      PT
    </NuxtLink>
    <NuxtLink
      :to="switchLocalePath('en')"
      :class="[
        'rounded-lg px-2 py-1 transition',
        locale === 'en'
          ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
          : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200',
      ]"
    >
      EN
    </NuxtLink>
  </div>
</template>
