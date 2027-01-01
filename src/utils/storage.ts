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
  // URL-safe Base64 without padding (=) so chat apps (WhatsApp, Discord, Telegram) never corrupt the link
  const encoded = btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
  return `#team=${encoded}`;
}

export function decodeStateFromHash(hash: string): Pick<SavedStateV1, 'versionId' | 'team'> | null {
  if (!hash) return null;
  const cleaned = hash.trim();
  const prefix = cleaned.startsWith('#team=')
    ? '#team='
    : cleaned.startsWith('team=')
      ? 'team='
      : null;
  if (!prefix) return null;

  try {
    let raw = cleaned.slice(prefix.length);
    if (raw.includes('%')) {
      try {
        raw = decodeURIComponent(raw);
      } catch {
        // Keep raw value if already decoded
      }
    }
    // Strip trailing non-base64 punctuation occasionally appended by chat linkifiers
    raw = raw.replace(/[^A-Za-z0-9+/_=-]+$/g, '');
    // Normalize URL-safe Base64 back to standard Base64 and restore missing padding
    let b64 = raw.replace(/-/g, '+').replace(/_/g, '/').replace(/\s+/g, '+');
    const padLen = (4 - (b64.length % 4)) % 4;
    if (padLen > 0) b64 += '='.repeat(padLen);

    const json = decodeURIComponent(escape(atob(b64)));
    const parsed = JSON.parse(json) as {
      v?: string;
      t?: Array<{ pokemonId: number; moveSlugs: string[] }>;
    };
    if (!parsed.v || !Array.isArray(parsed.t)) return null;
    return {
      versionId: parsed.v,
      team: parsed.t
        .slice(0, 6)
        .filter((item) => item && typeof item.pokemonId === 'number')
        .map((item) => ({
          pokemonId: item.pokemonId,
          moveSlugs: Array.isArray(item.moveSlugs) ? item.moveSlugs : [],
        })),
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
