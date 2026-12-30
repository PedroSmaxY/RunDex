import { computed, onMounted } from 'vue';
import { useI18n } from '../i18n';
import { loadSavedState } from '../utils/storage';

export function useTheme() {
  const { locale } = useI18n();
  const theme = useState<'dark' | 'light'>('pokeroute-theme', () => 'dark');

  onMounted(() => {
    const saved = loadSavedState();
    if (saved?.theme === 'light' || saved?.theme === 'dark') {
      theme.value = saved.theme;
    }
  });

  useHead({
    htmlAttrs: {
      lang: computed(() => locale.value),
      class: computed(() => (theme.value === 'dark' ? 'dark' : '')),
    },
  });

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
  }

  return {
    theme,
    toggleTheme,
  };
}
