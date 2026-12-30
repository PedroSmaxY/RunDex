import { computed, ref, type Ref } from 'vue';
import { en } from './locales/en';
import { ptBR } from './locales/pt-BR';
import type { TranslationDictionary } from './types';

export type SupportedLocale = 'pt-BR' | 'en';

const LOCALES: Record<SupportedLocale, TranslationDictionary> = {
  'pt-BR': ptBR,
  en,
};

const fallbackLocale = ref<SupportedLocale>('pt-BR');

export function useI18n() {
  // Use @nuxtjs/i18n's SSR-safe runtime when inside Nuxt, with a safe fallback for standalone Vitest runs
  let nuxtI18n: { locale: Ref<string>; setLocale?: (code: SupportedLocale) => Promise<void> | void } | null = null;
  try {
    const nuxtApp = useNuxtApp();
    if (nuxtApp?.$i18n) {
      nuxtI18n = nuxtApp.$i18n as unknown as {
        locale: Ref<string>;
        setLocale?: (code: SupportedLocale) => Promise<void> | void;
      };
    }
  } catch {
    // Outside Nuxt runtime (e.g. unit tests)
  }

  const locale = computed<SupportedLocale>(() => {
    const raw = nuxtI18n ? nuxtI18n.locale.value : fallbackLocale.value;
    return raw === 'en' ? 'en' : 'pt-BR';
  });

  const t = computed<TranslationDictionary>(() => LOCALES[locale.value]);

  const setLocale = (next: SupportedLocale) => {
    if (nuxtI18n?.setLocale) {
      void nuxtI18n.setLocale(next);
    } else {
      fallbackLocale.value = next;
    }
  };

  return {
    locale,
    setLocale,
    t,
  };
}
