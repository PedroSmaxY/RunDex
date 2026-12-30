import type { PresetTeam } from '../../types';
import { KANTO_FRLG_PRESETS } from './kantoFrlg';
import { SINNOH_DPPT_PRESETS } from './sinnohDpPt';
import { UNOVA_B2W2_PRESETS } from './unovaB2w2';

export const ALL_PRESETS: PresetTeam[] = [
  ...KANTO_FRLG_PRESETS,
  ...SINNOH_DPPT_PRESETS,
  ...UNOVA_B2W2_PRESETS,
];

export function getPresetsForVersion(versionId: string): PresetTeam[] {
  return ALL_PRESETS.filter((p) => p.versionIds.includes(versionId));
}
