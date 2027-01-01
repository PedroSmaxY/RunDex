import { computed, onMounted, watch } from 'vue';
import { DEFAULT_VERSION_ID } from '../data/versions';
import { loadSavedState, saveState } from '../utils/storage';

export function useTheme() {
  const theme = useState<'dark' | 'light'>('pokeroute-theme', () => 'light');

  function applyDomTheme(value: 'dark' | 'light') {
    if (!import.meta.client) return;
    document.documentElement.classList.toggle('dark', value === 'dark');
    const themeColor = value === 'dark' ? '#131B2C' : '#FFFFFF';
    // Remove and re-insert the single theme-color meta tag so iOS Safari repaints the status bar immediately
    document.querySelectorAll('meta[name="theme-color"]').forEach((el) => el.remove());
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = themeColor;
    document.head.appendChild(meta);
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
