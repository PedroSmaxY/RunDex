import type { PresetTeam } from '../../types';
import { KANTO_FRLG_PRESETS } from './kantoFrlg';

export const ALL_PRESETS: PresetTeam[] = [...KANTO_FRLG_PRESETS];

export function getPresetsForVersion(versionId: string): PresetTeam[] {
  return ALL_PRESETS.filter((p) => p.versionIds.includes(versionId));
}
