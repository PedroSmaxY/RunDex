import type { MapNode } from './kantoCoordinates';

// Coordinates on a 560x350 Town Map grid aligned to Pokémon Diamond / Pearl / Platinum Sinnoh layout
export const SINNOH_MAP_NODES: MapNode[] = [
  // Southwest starting region
  { id: 'twinleaf-town', label: 'Twinleaf', x: 96, y: 310, labelX: 96, labelY: 326, anchor: 'middle', size: 'town' },
  { id: 'sandgem-town', label: 'Sandgem', x: 136, y: 294, labelX: 148, labelY: 298, anchor: 'start', size: 'town' },
  { id: 'jubilife-city', label: 'Jubilife', x: 136, y: 256, labelX: 124, labelY: 259, anchor: 'end', size: 'city' },
  { id: 'canalave-city', label: 'Canalave', x: 64, y: 256, labelX: 64, labelY: 272, anchor: 'middle', size: 'city' },
  { id: 'oreburgh-city', label: 'Oreburgh', x: 190, y: 256, labelX: 190, labelY: 272, anchor: 'middle', size: 'city' },

  // West & Northwest
  { id: 'floaroma-town', label: 'Floaroma', x: 136, y: 204, labelX: 124, labelY: 207, anchor: 'end', size: 'town' },
  { id: 'eterna-city', label: 'Eterna', x: 190, y: 158, labelX: 190, labelY: 145, anchor: 'middle', size: 'city' },

  // Far North (Snowy Sinnoh)
  { id: 'snowpoint-city', label: 'Snowpoint', x: 244, y: 42, labelX: 258, labelY: 45, anchor: 'start', size: 'city' },

  // Central & South-Central
  { id: 'celestic-town', label: 'Celestic', x: 290, y: 158, labelX: 290, labelY: 145, anchor: 'middle', size: 'town' },
  { id: 'hearthome-city', label: 'Hearthome', x: 280, y: 234, labelX: 280, labelY: 250, anchor: 'middle', size: 'city' },
  { id: 'solaceon-town', label: 'Solaceon', x: 334, y: 206, labelX: 334, labelY: 193, anchor: 'middle', size: 'town' },
  { id: 'veilstone-city', label: 'Veilstone', x: 392, y: 196, labelX: 404, labelY: 199, anchor: 'start', size: 'city' },
  { id: 'pastoria-city', label: 'Pastoria', x: 344, y: 282, labelX: 344, labelY: 298, anchor: 'middle', size: 'city' },

  // East & Pokémon League
  { id: 'sunyshore-city', label: 'Sunyshore', x: 472, y: 254, labelX: 472, labelY: 270, anchor: 'middle', size: 'city' },
  { id: 'pokemon-league', label: 'League', x: 472, y: 184, labelX: 484, labelY: 187, anchor: 'start', size: 'city' },

  // Northeast Battle Zone (Post-Game Island)
  { id: 'fight-area', label: 'Fight Area', x: 392, y: 112, labelX: 380, labelY: 115, anchor: 'end', size: 'town' },
  { id: 'survival-area', label: 'Survival', x: 422, y: 74, labelX: 410, labelY: 77, anchor: 'end', size: 'town' },
  { id: 'resort-area', label: 'Resort', x: 474, y: 112, labelX: 486, labelY: 115, anchor: 'start', size: 'town' },
];

const SINNOH_LOCATION_RULES: Array<{ pattern: RegExp; x: number; y: number; label: string }> = [
  // Post-game Battle Zone & Special Islands (checked first)
  { pattern: /stark-mountain|sinnoh-route-227-/i, x: 452, y: 50, label: 'Stark Mountain / Route 227' },
  { pattern: /survival-area|sinnoh-route-226-/i, x: 422, y: 74, label: 'Survival Area / Route 226' },
  { pattern: /sinnoh-route-225-/i, x: 404, y: 92, label: 'Route 225' },
  { pattern: /fight-area|battle-park|battle-frontier/i, x: 392, y: 112, label: 'Fight Area / Battle Zone' },
  { pattern: /sinnoh-route-228-|sinnoh-route-229-|resort-area|sinnoh-route-230-/i, x: 474, y: 112, label: 'Resort Area / Route 228–230' },
  { pattern: /fullmoon-island|newmoon-island/i, x: 46, y: 128, label: 'Fullmoon / Newmoon Island' },
  { pattern: /snowpoint-temple/i, x: 244, y: 30, label: 'Snowpoint Temple' },
  { pattern: /flower-paradise|seabreak-path|sinnoh-route-224-/i, x: 508, y: 162, label: 'Route 224 / Flower Paradise' },
  { pattern: /sendoff-spring|turnback-cave|spring-path/i, x: 416, y: 234, label: 'Sendoff Spring / Turnback Cave' },

  // Southwest & Starting Area
  { pattern: /twinleaf-town/i, x: 96, y: 310, label: 'Twinleaf Town' },
  { pattern: /lake-verity/i, x: 78, y: 294, label: 'Lake Verity' },
  { pattern: /sinnoh-route-201-/i, x: 116, y: 300, label: 'Route 201' },
  { pattern: /sandgem-town/i, x: 136, y: 294, label: 'Sandgem Town' },
  { pattern: /sinnoh-route-219-|sinnoh-route-220-|sinnoh-route-221-|pal-park/i, x: 164, y: 316, label: 'Route 219–221 / Pal Park' },
  { pattern: /sinnoh-route-202-/i, x: 136, y: 274, label: 'Route 202' },
  { pattern: /jubilife-city/i, x: 136, y: 256, label: 'Jubilife City' },
  { pattern: /sinnoh-route-218-/i, x: 100, y: 256, label: 'Route 218' },
  { pattern: /canalave-city/i, x: 64, y: 256, label: 'Canalave City' },
  { pattern: /iron-island/i, x: 64, y: 184, label: 'Iron Island' },
  { pattern: /sinnoh-route-203-|oreburgh-gate/i, x: 164, y: 256, label: 'Route 203 / Oreburgh Gate' },
  { pattern: /oreburgh-city|oreburgh-mine/i, x: 190, y: 256, label: 'Oreburgh City / Mine' },
  { pattern: /sinnoh-route-207-/i, x: 204, y: 234, label: 'Route 207' },

  // Northwest (Floaroma / Eterna)
  { pattern: /sinnoh-route-204-|ravaged-path/i, x: 136, y: 230, label: 'Route 204 / Ravaged Path' },
  { pattern: /floaroma/i, x: 136, y: 204, label: 'Floaroma Town / Meadow' },
  { pattern: /valley-windworks|fuego-ironworks/i, x: 162, y: 196, label: 'Valley Windworks / Fuego Ironworks' },
  { pattern: /sinnoh-route-205-/i, x: 152, y: 178, label: 'Route 205' },
  { pattern: /eterna-forest|old-chateau/i, x: 162, y: 158, label: 'Eterna Forest / Old Chateau' },
  { pattern: /eterna-city/i, x: 190, y: 158, label: 'Eterna City' },
  { pattern: /sinnoh-route-206-|wayward-cave/i, x: 190, y: 196, label: 'Route 206 / Wayward Cave' },
  { pattern: /sinnoh-route-211-/i, x: 224, y: 158, label: 'Route 211' },

  // Mt. Coronet & North (Snowpoint)
  { pattern: /spear-pillar|distortion-world/i, x: 244, y: 184, label: 'Spear Pillar / Distortion World' },
  { pattern: /mt-coronet/i, x: 244, y: 158, label: 'Mt. Coronet' },
  { pattern: /sinnoh-route-216-/i, x: 224, y: 108, label: 'Route 216' },
  { pattern: /sinnoh-route-217-|acuity-lakefront|lake-acuity/i, x: 224, y: 68, label: 'Route 217 / Lake Acuity' },
  { pattern: /snowpoint-city/i, x: 244, y: 42, label: 'Snowpoint City' },

  // Central & South-Central
  { pattern: /celestic/i, x: 290, y: 158, label: 'Celestic Town' },
  { pattern: /sinnoh-route-208-/i, x: 254, y: 234, label: 'Route 208' },
  { pattern: /hearthome|amity-square/i, x: 280, y: 234, label: 'Hearthome City' },
  { pattern: /sinnoh-route-209-|lost-tower/i, x: 310, y: 224, label: 'Route 209 / Lost Tower' },
  { pattern: /solaceon/i, x: 334, y: 206, label: 'Solaceon Town / Ruins' },
  { pattern: /sinnoh-route-210-/i, x: 334, y: 174, label: 'Route 210' },
  { pattern: /sinnoh-route-215-/i, x: 364, y: 196, label: 'Route 215' },
  { pattern: /veilstone/i, x: 392, y: 196, label: 'Veilstone City' },
  { pattern: /sinnoh-route-214-|maniac-tunnel|ruin-maniac/i, x: 392, y: 230, label: 'Route 214 / Maniac Tunnel' },
  { pattern: /valor-lakefront|lake-valor/i, x: 392, y: 258, label: 'Valor Lakefront / Lake Valor' },
  { pattern: /sinnoh-route-213-/i, x: 374, y: 282, label: 'Route 213' },
  { pattern: /pastoria|great-marsh/i, x: 344, y: 282, label: 'Pastoria City / Great Marsh' },
  { pattern: /sinnoh-route-212-|trophy-garden/i, x: 296, y: 274, label: 'Route 212 / Trophy Garden' },

  // East & League
  { pattern: /sinnoh-route-222-/i, x: 432, y: 258, label: 'Route 222' },
  { pattern: /sunyshore/i, x: 472, y: 254, label: 'Sunyshore City' },
  { pattern: /sinnoh-route-223-/i, x: 472, y: 220, label: 'Route 223' },
  { pattern: /sinnoh-victory-road|pokemon-league/i, x: 472, y: 184, label: 'Victory Road / League' },
];

export function resolveSinnohCoords(
  locationAreaSlug: string,
): { x: number; y: number; label: string } | null {
  for (const rule of SINNOH_LOCATION_RULES) {
    if (rule.pattern.test(locationAreaSlug)) {
      return { x: rule.x, y: rule.y, label: rule.label };
    }
  }
  return null;
}
