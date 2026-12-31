import type { MapNode } from './kantoCoordinates';

// Coordinates on a 560x350 Town Map grid aligned to Pokémon Black 2 / White 2 Unova layout
export const UNOVA_MAP_NODES: MapNode[] = [
  // Southwest B2W2 starting peninsula
  { id: 'aspertia-city', label: 'Aspertia', x: 54, y: 292, labelX: 54, labelY: 308, anchor: 'middle', size: 'city' },
  { id: 'floccesy-town', label: 'Floccesy', x: 76, y: 244, labelX: 64, labelY: 247, anchor: 'end', size: 'town' },
  { id: 'virbank-city', label: 'Virbank', x: 136, y: 258, labelX: 136, labelY: 274, anchor: 'middle', size: 'city' },

  // Central-South & Central Unova
  { id: 'castelia-city', label: 'Castelia', x: 254, y: 266, labelX: 254, labelY: 282, anchor: 'middle', size: 'city' },
  { id: 'nimbasa-city', label: 'Nimbasa', x: 254, y: 184, labelX: 266, labelY: 187, anchor: 'start', size: 'city' },
  { id: 'driftveil-city', label: 'Driftveil', x: 162, y: 184, labelX: 162, labelY: 201, anchor: 'middle', size: 'city' },
  { id: 'mistralton-city', label: 'Mistralton', x: 112, y: 120, labelX: 99, labelY: 123, anchor: 'end', size: 'city' },
  { id: 'icirrus-city', label: 'Icirrus', x: 184, y: 74, labelX: 184, labelY: 60, anchor: 'middle', size: 'city' },

  // North & Northeast Unova
  { id: 'opelucid-city', label: 'Opelucid', x: 272, y: 74, labelX: 272, labelY: 91, anchor: 'middle', size: 'city' },
  { id: 'pokemon-league', label: 'League', x: 272, y: 30, labelX: 286, labelY: 33, anchor: 'start', size: 'city' },
  { id: 'lacunosa-town', label: 'Lacunosa', x: 374, y: 84, labelX: 374, labelY: 70, anchor: 'middle', size: 'town' },
  { id: 'humilau-city', label: 'Humilau', x: 472, y: 72, labelX: 472, labelY: 58, anchor: 'middle', size: 'city' },

  // East Unova
  { id: 'lentimas-town', label: 'Lentimas', x: 356, y: 152, labelX: 356, labelY: 138, anchor: 'middle', size: 'town' },
  { id: 'undella-town', label: 'Undella', x: 446, y: 152, labelX: 458, labelY: 155, anchor: 'start', size: 'town' },

  // Southeast Post-Game Loop
  { id: 'black-city', label: 'Black / White', x: 446, y: 214, labelX: 458, labelY: 217, anchor: 'start', size: 'city' },
  { id: 'nacrene-city', label: 'Nacrene', x: 342, y: 266, labelX: 342, labelY: 282, anchor: 'middle', size: 'city' },
  { id: 'striaton-city', label: 'Striaton', x: 410, y: 266, labelX: 410, labelY: 282, anchor: 'middle', size: 'city' },
  { id: 'nuvema-town', label: 'Nuvema', x: 476, y: 304, labelX: 476, labelY: 320, anchor: 'middle', size: 'town' },
];

const UNOVA_LOCATION_RULES: Array<{ pattern: RegExp; x: number; y: number; label: string }> = [
  { pattern: /aspertia-city/i, x: 54, y: 292, label: 'Aspertia City' },
  { pattern: /unova-route-19-/i, x: 64, y: 268, label: 'Route 19' },
  { pattern: /floccesy-town/i, x: 76, y: 244, label: 'Floccesy Town' },
  { pattern: /floccesy-ranch/i, x: 64, y: 214, label: 'Floccesy Ranch' },
  { pattern: /unova-route-20-/i, x: 106, y: 248, label: 'Route 20' },
  { pattern: /virbank-city|virbank-complex/i, x: 136, y: 258, label: 'Virbank City / Complex' },
  { pattern: /castelia-city|castelia-sewers|castelia-park/i, x: 254, y: 266, label: 'Castelia City / Sewers' },
  { pattern: /unova-route-4-|join-avenue/i, x: 254, y: 224, label: 'Route 4' },
  { pattern: /desert-resort|relic-castle/i, x: 220, y: 220, label: 'Desert Resort / Relic Castle' },
  { pattern: /nimbasa-city/i, x: 254, y: 184, label: 'Nimbasa City' },
  { pattern: /unova-route-16-|lostlorn-forest/i, x: 294, y: 184, label: 'Route 16 / Lostlorn Forest' },
  { pattern: /unova-route-5-|driftveil-drawbridge/i, x: 208, y: 184, label: 'Route 5 / Drawbridge' },
  { pattern: /driftveil-city|cold-storage|relic-passage|clay-tunnel|underground-ruins/i, x: 162, y: 184, label: 'Driftveil / Cold Storage' },
  { pattern: /unova-route-6-/i, x: 138, y: 156, label: 'Route 6' },
  { pattern: /chargestone-cave/i, x: 132, y: 146, label: 'Chargestone Cave' },
  { pattern: /mistralton-city|mistralton-cave|guidance-chamber/i, x: 112, y: 120, label: 'Mistralton City / Cave' },
  { pattern: /unova-route-7-|celestial-tower/i, x: 144, y: 98, label: 'Route 7 / Celestial Tower' },
  { pattern: /twist-mountain/i, x: 166, y: 88, label: 'Twist Mountain' },
  { pattern: /icirrus-city|moor-of-icirrus|dragonspiral-tower|unova-route-8-/i, x: 184, y: 74, label: 'Icirrus / Route 8 / Dragonspiral' },
  { pattern: /unova-route-9-|challengers-cave/i, x: 228, y: 74, label: 'Route 9 / Challenger Cave' },
  { pattern: /opelucid-city/i, x: 272, y: 74, label: 'Opelucid City' },
  { pattern: /unova-route-10-|unova-route-23-|unova-victory-road|trial-chamber|pokemon-league|ns-castle/i, x: 272, y: 46, label: 'Victory Road / League' },
  { pattern: /unova-route-11-|village-bridge/i, x: 322, y: 80, label: 'Route 11 / Village Bridge' },
  { pattern: /lacunosa-town|giant-chasm/i, x: 374, y: 84, label: 'Lacunosa / Giant Chasm' },
  { pattern: /unova-route-12-/i, x: 408, y: 110, label: 'Route 12' },
  { pattern: /unova-route-13-/i, x: 446, y: 116, label: 'Route 13' },
  { pattern: /lentimas-town|strange-house/i, x: 356, y: 152, label: 'Lentimas / Strange House' },
  { pattern: /reversal-mountain/i, x: 398, y: 152, label: 'Reversal Mountain' },
  { pattern: /undella-town|undella-bay|marine-tube/i, x: 446, y: 152, label: 'Undella Town / Bay' },
  { pattern: /humilau-city|seaside-cave|unova-route-21-|unova-route-22-/i, x: 472, y: 72, label: 'Humilau / Route 21–22' },
  { pattern: /unova-route-14-|abundant-shrine/i, x: 446, y: 184, label: 'Route 14 / Abundant Shrine' },
  { pattern: /black-city|white-forest|unova-route-15-/i, x: 446, y: 214, label: 'Black City / White Forest' },
  { pattern: /marvelous-bridge/i, x: 352, y: 196, label: 'Marvelous Bridge' },
  { pattern: /pinwheel-forest|nacrene-city/i, x: 342, y: 266, label: 'Nacrene / Pinwheel Forest' },
  { pattern: /unova-route-3-|wellspring-cave/i, x: 376, y: 266, label: 'Route 3 / Wellspring Cave' },
  { pattern: /striaton-city|dreamyard/i, x: 410, y: 266, label: 'Striaton / Dreamyard' },
  { pattern: /unova-route-17-|unova-route-18-|p2-laboratory/i, x: 416, y: 304, label: 'Routes 17–18 / P2 Lab' },
  { pattern: /accumula-town|unova-route-2-/i, x: 444, y: 286, label: 'Accumula / Route 2' },
  { pattern: /unova-route-1-|nuvema-town/i, x: 476, y: 304, label: 'Nuvema / Route 1' },
];

export function resolveUnovaCoords(
  locationAreaSlug: string,
): { x: number; y: number; label: string } | null {
  for (const rule of UNOVA_LOCATION_RULES) {
    if (rule.pattern.test(locationAreaSlug)) {
      return { x: rule.x, y: rule.y, label: rule.label };
    }
  }
  return null;
}
