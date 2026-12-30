import { computed, ref } from 'vue';
import { ptBR } from './locales/pt-BR';
import type { TranslationDictionary } from './types';

export type SupportedLocale = 'pt-BR';

const LOCALES: Record<SupportedLocale, TranslationDictionary> = {
  'pt-BR': ptBR,
};

const currentLocale = ref<SupportedLocale>('pt-BR');

export function useI18n() {
  const t = computed(() => LOCALES[currentLocale.value]);
  const setLocale = (locale: SupportedLocale) => {
    currentLocale.value = locale;
  };
  return {
    locale: currentLocale,
    setLocale,
    t,
  };
}
