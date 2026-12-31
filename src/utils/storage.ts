import type { SavedStateV1, SavedVersionData } from '../types';

const STORAGE_KEY = 'pokeroute-planner:state:v1';

export function normalizeSavedVersions(state: SavedStateV1 | null): Record<string, SavedVersionData> {
  if (!state) return {};
  const map: Record<string, SavedVersionData> = {};
  if (state.versions && typeof state.versions === 'object') {
    for (const [verId, data] of Object.entries(state.versions)) {
      if (!data || !Array.isArray(data.team)) continue;
      map[verId] = {
        team: data.team
          .slice(0, 6)
          .filter((item) => item && typeof item.pokemonId === 'number')
          .map((item) => ({
            pokemonId: item.pokemonId,
            moveSlugs: Array.isArray(item.moveSlugs) ? item.moveSlugs : [],
          })),
        mode: data.mode ?? (verId === state.versionId ? state.mode : undefined),
        currentStage: data.currentStage,
      };
    }
  }
  // Backward-compatible migration: ensure the active version's team is present in the map
  if (!map[state.versionId] && Array.isArray(state.team) && state.team.length > 0) {
    map[state.versionId] = {
      team: state.team.slice(0, 6).filter((item) => item && typeof item.pokemonId === 'number'),
      mode: state.mode,
      currentStage: state.currentStage,
    };
  }
  return map;
}

export function loadSavedState(): SavedStateV1 | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedStateV1;
    if (!parsed || typeof parsed.versionId !== 'string' || !Array.isArray(parsed.team)) {
      return null;
    }
    return {
      ...parsed,
      versions: normalizeSavedVersions(parsed),
    };
  } catch {
    return null;
  }
}

export function saveState(state: SavedStateV1): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function encodeStateToHash(state: SavedStateV1): string {
  const json = JSON.stringify({ v: state.versionId, t: state.team });
  const encoded = btoa(unescape(encodeURIComponent(json)));
  return `#team=${encoded}`;
}

export function decodeStateFromHash(hash: string): Pick<SavedStateV1, 'versionId' | 'team'> | null {
  if (!hash.startsWith('#team=')) return null;
  try {
    const b64 = hash.slice('#team='.length);
    const json = decodeURIComponent(escape(atob(b64)));
    const parsed = JSON.parse(json) as {
      v?: string;
      t?: Array<{ pokemonId: number; moveSlugs: string[] }>;
    };
    if (!parsed.v || !Array.isArray(parsed.t)) return null;
    return {
      versionId: parsed.v,
      team: parsed.t.slice(0, 6).filter((item) => typeof item.pokemonId === 'number'),
    };
  } catch {
    return null;
  }
}

export function downloadTeamJson(state: SavedStateV1): void {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `pokeroute-${state.versionId}-team.json`;
  a.click();
  URL.revokeObjectURL(url);
}
