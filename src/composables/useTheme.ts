import { computed, onMounted } from 'vue';
import { loadSavedState } from '../utils/storage';

export function useTheme() {
  const theme = useState<'dark' | 'light'>('pokeroute-theme', () => 'dark');

  onMounted(() => {
    const saved = loadSavedState();
    if (saved?.theme === 'light' || saved?.theme === 'dark') {
      theme.value = saved.theme;
    }
  });

  useHead({
    htmlAttrs: {
      lang: 'pt-BR',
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
