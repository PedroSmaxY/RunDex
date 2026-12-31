export interface MapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
  size: 'city' | 'town';
}

// Coordinates on a 560x350 Town Map grid aligned to FireRed/LeafGreen Kanto layout
export const KANTO_MAP_NODES: MapNode[] = [
  { id: 'indigo-plateau', label: 'Indigo Plateau', x: 52, y: 74, labelX: 52, labelY: 62, anchor: 'middle', size: 'city' },
  { id: 'pewter-city', label: 'Pewter', x: 122, y: 98, labelX: 122, labelY: 86, anchor: 'middle', size: 'city' },
  { id: 'viridian-city', label: 'Viridian', x: 122, y: 192, labelX: 112, labelY: 195, anchor: 'end', size: 'town' },
  { id: 'pallet-town', label: 'Pallet', x: 122, y: 242, labelX: 112, labelY: 245, anchor: 'end', size: 'town' },
  { id: 'cinnabar-island', label: 'Cinnabar', x: 122, y: 314, labelX: 111, labelY: 317, anchor: 'end', size: 'town' },
  { id: 'cerulean-city', label: 'Cerulean', x: 294, y: 88, labelX: 304, labelY: 91, anchor: 'start', size: 'city' },
  { id: 'celadon-city', label: 'Celadon', x: 216, y: 138, labelX: 216, labelY: 152, anchor: 'middle', size: 'city' },
  { id: 'saffron-city', label: 'Saffron', x: 294, y: 138, labelX: 294, labelY: 152, anchor: 'middle', size: 'city' },
  { id: 'vermilion-city', label: 'Vermilion', x: 294, y: 198, labelX: 284, labelY: 201, anchor: 'end', size: 'city' },
  { id: 'lavender-town', label: 'Lavender', x: 386, y: 138, labelX: 396, labelY: 141, anchor: 'start', size: 'town' },
  { id: 'fuchsia-city', label: 'Fuchsia', x: 266, y: 274, labelX: 266, labelY: 288, anchor: 'middle', size: 'city' },
];

export const SEVII_ISLANDS: Array<{ id: string; num: string; x: number; y: number; r: number }> = [
  { id: 'one-island', num: '1', x: 470, y: 68, r: 11 },
  { id: 'two-island', num: '2', x: 516, y: 88, r: 10 },
  { id: 'three-island', num: '3', x: 482, y: 128, r: 12 },
  { id: 'four-island', num: '4', x: 474, y: 178, r: 11 },
  { id: 'five-island', num: '5', x: 516, y: 208, r: 11 },
  { id: 'six-island', num: '6', x: 474, y: 256, r: 12 },
  { id: 'seven-island', num: '7', x: 516, y: 300, r: 12 },
];

const LOCATION_RULES: Array<{ pattern: RegExp; x: number; y: number; label: string }> = [
  { pattern: /pallet-town/i, x: 122, y: 242, label: 'Pallet Town' },
  { pattern: /kanto-route-1-/i, x: 122, y: 217, label: 'Route 1' },
  { pattern: /viridian-city/i, x: 122, y: 192, label: 'Viridian City' },
  { pattern: /kanto-route-22-/i, x: 82, y: 192, label: 'Route 22' },
  { pattern: /kanto-route-23-/i, x: 52, y: 138, label: 'Route 23' },
  { pattern: /kanto-victory-road/i, x: 52, y: 108, label: 'Victory Road' },
  { pattern: /indigo-plateau/i, x: 52, y: 74, label: 'Indigo Plateau' },
  { pattern: /kanto-route-2-/i, x: 122, y: 164, label: 'Route 2' },
  { pattern: /viridian-forest/i, x: 122, y: 142, label: 'Viridian Forest' },
  { pattern: /pewter-city/i, x: 122, y: 98, label: 'Pewter City' },
  { pattern: /kanto-route-3-/i, x: 166, y: 98, label: 'Route 3' },
  { pattern: /mt-moon/i, x: 206, y: 88, label: 'Mt. Moon' },
  { pattern: /kanto-route-4-/i, x: 248, y: 88, label: 'Route 4' },
  { pattern: /cerulean-city/i, x: 294, y: 88, label: 'Cerulean City' },
  { pattern: /cerulean-cave/i, x: 262, y: 68, label: 'Cerulean Cave' },
  { pattern: /kanto-route-24-/i, x: 294, y: 54, label: 'Route 24' },
  { pattern: /kanto-route-25-/i, x: 336, y: 44, label: 'Route 25' },
  { pattern: /kanto-route-5-/i, x: 294, y: 112, label: 'Route 5' },
  { pattern: /kanto-route-6-/i, x: 294, y: 168, label: 'Route 6' },
  { pattern: /vermilion-city|ss-anne/i, x: 294, y: 198, label: 'Vermilion City' },
  { pattern: /digletts-cave/i, x: 318, y: 184, label: "Diglett's Cave" },
  { pattern: /kanto-route-11-/i, x: 342, y: 198, label: 'Route 11' },
  { pattern: /kanto-route-9-/i, x: 342, y: 88, label: 'Route 9' },
  { pattern: /kanto-route-10-/i, x: 386, y: 92, label: 'Route 10' },
  { pattern: /rock-tunnel/i, x: 386, y: 108, label: 'Rock Tunnel' },
  { pattern: /power-plant/i, x: 406, y: 102, label: 'Power Plant' },
  { pattern: /lavender-town|pokemon-tower/i, x: 386, y: 138, label: 'Lavender / Tower' },
  { pattern: /kanto-route-8-/i, x: 340, y: 138, label: 'Route 8' },
  { pattern: /saffron-city|silph-co|fighting-dojo|kanto-underground-path/i, x: 294, y: 138, label: 'Saffron / Underground Path' },
  { pattern: /kanto-route-7-/i, x: 255, y: 138, label: 'Route 7' },
  { pattern: /celadon-city/i, x: 216, y: 138, label: 'Celadon City' },
  { pattern: /kanto-route-16-/i, x: 182, y: 138, label: 'Route 16' },
  { pattern: /kanto-route-17-/i, x: 174, y: 204, label: 'Route 17 (Cycling Rd)' },
  { pattern: /kanto-route-18-/i, x: 214, y: 274, label: 'Route 18' },
  { pattern: /kanto-route-12-/i, x: 386, y: 198, label: 'Route 12' },
  { pattern: /kanto-route-13-/i, x: 364, y: 242, label: 'Route 13' },
  { pattern: /kanto-route-14-/i, x: 332, y: 258, label: 'Route 14' },
  { pattern: /kanto-route-15-/i, x: 300, y: 274, label: 'Route 15' },
  { pattern: /fuchsia-city/i, x: 266, y: 274, label: 'Fuchsia City' },
  { pattern: /safari-zone/i, x: 266, y: 242, label: 'Safari Zone' },
  { pattern: /kanto-(?:sea-)?route-19/i, x: 266, y: 314, label: 'Route 19' },
  { pattern: /kanto-(?:sea-)?route-20/i, x: 196, y: 318, label: 'Route 20' },
  { pattern: /seafoam-islands/i, x: 220, y: 318, label: 'Seafoam Islands' },
  { pattern: /cinnabar-island|pokemon-mansion/i, x: 122, y: 314, label: 'Cinnabar Island' },
  { pattern: /kanto-(?:sea-)?route-21/i, x: 122, y: 278, label: 'Route 21' },

  // Sevii Islands (Inset on right side)
  { pattern: /one-island|kindle-road|mt-ember|treasure-beach/i, x: 470, y: 68, label: 'One Island' },
  { pattern: /two-island|cape-brink/i, x: 516, y: 88, label: 'Two Island' },
  { pattern: /three-island|bond-bridge|berry-forest/i, x: 482, y: 128, label: 'Three Island' },
  { pattern: /four-island|icefall-cave/i, x: 474, y: 178, label: 'Four Island' },
  { pattern: /five-island|five-isle|water-labyrinth|resort-gorgeous|lost-cave|memorial-pillar/i, x: 516, y: 208, label: 'Five Island' },
  { pattern: /six-island|water-path|ruin-valley|dotted-hole|pattern-bush|altering-cave|outcast-island|green-path/i, x: 474, y: 256, label: 'Six Island' },
  { pattern: /seven-island|sevault-canyon|canyon-entrance|tanoby|trainer-tower/i, x: 516, y: 300, label: 'Seven Island' },
];

export function resolveKantoCoordinate(locationAreaSlug: string): { x: number; y: number; label: string } | null {
  for (const rule of LOCATION_RULES) {
    if (rule.pattern.test(locationAreaSlug)) {
      return { x: rule.x, y: rule.y, label: rule.label };
    }
  }
  return null;
}
