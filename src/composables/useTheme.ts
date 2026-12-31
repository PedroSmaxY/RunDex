import { computed, onMounted, watch } from 'vue';
import { DEFAULT_VERSION_ID } from '../data/versions';
import { loadSavedState, saveState } from '../utils/storage';

export function useTheme() {
  const theme = useState<'dark' | 'light'>('pokeroute-theme', () => 'dark');

  function applyDomTheme(value: 'dark' | 'light') {
    if (!import.meta.client) return;
    document.documentElement.classList.toggle('dark', value === 'dark');
    const themeColor = value === 'dark' ? '#131B2C' : '#FFFFFF';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', themeColor);
    }
  }

  onMounted(() => {
    const saved = loadSavedState();
    if (saved?.theme === 'light' || saved?.theme === 'dark') {
      theme.value = saved.theme;
    }
    applyDomTheme(theme.value);
  });

  watch(theme, (val) => {
    applyDomTheme(val);
  });

  useHead({
    htmlAttrs: {
      class: computed(() => (theme.value === 'dark' ? 'dark' : '')),
    },
    meta: [
      {
        name: 'theme-color',
        content: computed(() => (theme.value === 'dark' ? '#131B2C' : '#FFFFFF')),
      },
    ],
  });

  function toggleTheme() {
    const next = theme.value === 'dark' ? 'light' : 'dark';
    theme.value = next;
    applyDomTheme(next);

    // Persist immediately so toggling theme on the Home Hub survives reloads
    const existing = loadSavedState();
    saveState({
      versionId: existing?.versionId ?? DEFAULT_VERSION_ID,
      mode: existing?.mode,
      currentStage: existing?.currentStage,
      considerHms: existing?.considerHms,
      team: existing?.team ?? [],
      versions: existing?.versions,
      theme: next,
      locale: existing?.locale ?? 'pt-BR',
    });
  }

  return {
    theme,
    toggleTheme,
  };
}
