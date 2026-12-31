<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next';
import { useI18n } from '../i18n';

const props = withDefaults(
  defineProps<{
    wide?: boolean;
  }>(),
  { wide: false },
);

const { t } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <footer class="mt-8 border-t-2 border-[var(--rd-border)] bg-[var(--rd-surface)] pb-[max(3.25rem,calc(env(safe-area-inset-bottom)+1.5rem))] sm:pb-[env(safe-area-inset-bottom)]">
    <div
      :class="[
        'mx-auto flex flex-col gap-5 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between',
        props.wide ? 'max-w-[1440px]' : 'max-w-6xl',
      ]"
    >
      <!-- Anchored Brand Lockup -->
      <NuxtLink :to="localePath('/')" class="group flex w-fit items-center gap-3 focus:outline-none">
        <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--rd-border)] bg-[var(--rd-inset)] text-[var(--rd-ink)] transition group-hover:scale-105">
          <svg viewBox="0 0 24 24" class="h-4.5 w-4.5" fill="none">
            <path d="M4 12a8 8 0 0 1 16 0" fill="var(--rd-accent)" />
            <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2" />
            <path d="M4 12h5.2m5.6 0H20" stroke="currentColor" stroke-width="2" />
            <circle cx="12" cy="12" r="2.6" fill="var(--rd-surface)" stroke="currentColor" stroke-width="2" />
          </svg>
        </div>
        <div>
          <div class="font-display text-sm font-extrabold tracking-tight text-[var(--rd-ink)] leading-none">
            Run<span class="text-[var(--rd-accent)]">Dex</span>
          </div>
          <p class="mt-1 text-xs text-[var(--rd-muted)] leading-snug">
            {{ t.app.subtitle }}
          </p>
        </div>
      </NuxtLink>

      <!-- Editorial Links & Attribution -->
      <div class="flex flex-col gap-1.5 md:items-end">
        <div class="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-semibold text-[var(--rd-ink)]">
          <span class="text-[var(--rd-muted)] font-medium">
            {{ t.app.builtBy }}
            <a
              href="https://github.com/PedroSmaxY"
              target="_blank"
              rel="noopener noreferrer"
              class="font-bold text-[var(--rd-ink)] underline-offset-4 transition hover:text-[var(--rd-accent)] hover:underline"
            >
              PedroSmaxY
            </a>
          </span>

          <span class="text-[var(--rd-border-soft)]" aria-hidden="true">/</span>

          <a
            href="https://github.com/PedroSmaxY/RunDex"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-1.5 text-[var(--rd-ink)] underline-offset-4 transition hover:text-[var(--rd-accent)] hover:underline"
          >
            <svg viewBox="0 0 24 24" class="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span>GitHub</span>
            <ArrowUpRight class="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <span class="text-[var(--rd-border-soft)]" aria-hidden="true">/</span>

          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noopener noreferrer"
            class="group inline-flex items-center gap-1 text-[var(--rd-muted)] underline-offset-4 transition hover:text-[var(--rd-ink)] hover:underline"
          >
            <span>PokéAPI</span>
            <ArrowUpRight class="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <p class="text-[11px] text-[var(--rd-muted)] md:text-right">
          {{ t.app.footerNote }}
        </p>
      </div>
    </div>
  </footer>
</template>
