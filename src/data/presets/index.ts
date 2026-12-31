import type { PresetTeam } from '../../types';
import { HOENN_RSE_PRESETS } from './hoennRse';
import { JOHTO_GSC_PRESETS } from './johtoGsc';
import { JOHTO_HGSS_PRESETS } from './johtoHgss';
import { KANTO_FRLG_PRESETS } from './kantoFrlg';
import { KANTO_RBY_PRESETS } from './kantoRby';
import { SINNOH_DPPT_PRESETS } from './sinnohDpPt';
import { UNOVA_B2W2_PRESETS } from './unovaB2w2';
import { UNOVA_BW_PRESETS } from './unovaBw';

export const ALL_PRESETS: PresetTeam[] = [
  ...KANTO_RBY_PRESETS,
  ...KANTO_FRLG_PRESETS,
  ...HOENN_RSE_PRESETS,
  ...SINNOH_DPPT_PRESETS,
  ...JOHTO_GSC_PRESETS,
  ...JOHTO_HGSS_PRESETS,
  ...UNOVA_BW_PRESETS,
  ...UNOVA_B2W2_PRESETS,
];

export function getPresetsForVersion(versionId: string): PresetTeam[] {
  return ALL_PRESETS.filter((p) => p.versionIds.includes(versionId));
}
