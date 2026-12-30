import type { MapNode } from './kantoCoordinates';

// Coordinates on a 560x350 Town Map grid aligned to Pokémon HeartGold / SoulSilver Johto layout
export const JOHTO_MAP_NODES: MapNode[] = [
  // Western Islands & Coast
  { id: 'safari-zone', label: 'Safari Zone', x: 54, y: 174, labelX: 54, labelY: 161, anchor: 'middle', size: 'town' },
  { id: 'cianwood-city', label: 'Cianwood', x: 88, y: 236, labelX: 88, labelY: 252, anchor: 'middle', size: 'city' },
  { id: 'olivine-city', label: 'Olivine', x: 138, y: 166, labelX: 126, labelY: 169, anchor: 'end', size: 'city' },

  // Central-North Johto
  { id: 'ecruteak-city', label: 'Ecruteak', x: 224, y: 112, labelX: 224, labelY: 99, anchor: 'middle', size: 'city' },
  { id: 'mahogany-town', label: 'Mahogany', x: 312, y: 112, labelX: 312, labelY: 99, anchor: 'middle', size: 'town' },
  { id: 'lake-of-rage', label: 'Lake of Rage', x: 312, y: 58, labelX: 312, labelY: 45, anchor: 'middle', size: 'town' },
  { id: 'blackthorn-city', label: 'Blackthorn', x: 396, y: 112, labelX: 396, labelY: 99, anchor: 'middle', size: 'city' },

  // Central-South & Southeast Johto
  { id: 'goldenrod-city', label: 'Goldenrod', x: 192, y: 226, labelX: 180, labelY: 229, anchor: 'end', size: 'city' },
  { id: 'violet-city', label: 'Violet', x: 278, y: 174, labelX: 290, labelY: 177, anchor: 'start', size: 'city' },
  { id: 'azalea-town', label: 'Azalea', x: 234, y: 294, labelX: 234, labelY: 310, anchor: 'middle', size: 'town' },
  { id: 'cherrygrove-city', label: 'Cherrygrove', x: 344, y: 256, labelX: 344, labelY: 272, anchor: 'middle', size: 'town' },
  { id: 'new-bark-town', label: 'New Bark', x: 414, y: 256, labelX: 414, labelY: 272, anchor: 'middle', size: 'town' },

  // Eastern Border (Indigo Plateau, Mt. Silver & Kanto Post-Game)
  { id: 'indigo-plateau', label: 'Indigo Plateau', x: 492, y: 124, labelX: 492, labelY: 110, anchor: 'middle', size: 'city' },
  { id: 'mt-silver', label: 'Mt. Silver', x: 460, y: 186, labelX: 448, labelY: 189, anchor: 'end', size: 'town' },
  { id: 'kanto-postgame', label: 'Kanto (Pós-Game)', x: 506, y: 276, labelX: 506, labelY: 294, anchor: 'middle', size: 'city' },
];

const JOHTO_LOCATION_RULES: Array<{ pattern: RegExp; x: number; y: number; label: string }> = [
  // Kanto Post-Game Inset (checked first)
  {
    pattern:
      /kanto-route-(?:[1-9]|1\d|2[0-5]|28)-|pallet-town|viridian-city|viridian-forest|pewter-city|mt-moon|cerulean-city|cerulean-cave|vermilion-city|ss-aqua|digletts-cave|rock-tunnel|kanto-power-plant|lavender-town|celadon-city|saffron-city|fuchsia-city|kanto-safari-zone|kanto-sea-route-19|kanto-sea-route-20|kanto-sea-route-21|seafoam-islands|cinnabar-island|roaming-kanto/i,
    x: 506,
    y: 276,
    label: 'Kanto (Post-Game)',
  },
  { pattern: /mt-silver/i, x: 460, y: 186, label: 'Mt. Silver' },

  // Starting Corridor & Violet
  { pattern: /new-bark-town/i, x: 414, y: 256, label: 'New Bark Town' },
  { pattern: /johto-route-29/i, x: 380, y: 256, label: 'Route 29' },
  { pattern: /johto-route-46/i, x: 386, y: 222, label: 'Route 46' },
  { pattern: /cherrygrove-city/i, x: 344, y: 256, label: 'Cherrygrove City' },
  { pattern: /johto-route-30/i, x: 344, y: 214, label: 'Route 30' },
  { pattern: /johto-route-31/i, x: 318, y: 174, label: 'Route 31' },
  { pattern: /dark-cave/i, x: 362, y: 174, label: 'Dark Cave' },
  { pattern: /violet-city|sprout-tower/i, x: 278, y: 174, label: 'Violet City / Sprout Tower' },

  // Ruins of Alph, Union Cave & Azalea
  { pattern: /ruins-of-alph/i, x: 256, y: 194, label: 'Ruins of Alph' },
  { pattern: /johto-route-32/i, x: 278, y: 230, label: 'Route 32' },
  { pattern: /union-cave/i, x: 278, y: 284, label: 'Union Cave' },
  { pattern: /johto-route-33/i, x: 256, y: 294, label: 'Route 33' },
  { pattern: /azalea-town|slowpoke-well/i, x: 234, y: 294, label: 'Azalea Town / Slowpoke Well' },
  { pattern: /ilex-forest/i, x: 198, y: 294, label: 'Ilex Forest' },
  { pattern: /johto-route-34/i, x: 192, y: 262, label: 'Route 34' },

  // Goldenrod, National Park & Ecruteak
  { pattern: /goldenrod-city|goldenrod-tunnel|radio-tower/i, x: 192, y: 226, label: 'Goldenrod City' },
  { pattern: /johto-route-35/i, x: 192, y: 192, label: 'Route 35' },
  { pattern: /national-park|pokeathlon-dome/i, x: 192, y: 164, label: 'National Park / Pokéathlon' },
  { pattern: /johto-route-36/i, x: 234, y: 164, label: 'Route 36' },
  { pattern: /johto-route-37/i, x: 224, y: 140, label: 'Route 37' },
  { pattern: /ecruteak-city|burned-tower|bell-tower|bellchime-trail/i, x: 224, y: 112, label: 'Ecruteak / Bell & Burned Towers' },

  // Olivine, Cianwood, Whirl Islands & Safari Zone
  { pattern: /johto-route-38/i, x: 174, y: 112, label: 'Route 38' },
  { pattern: /johto-route-39/i, x: 138, y: 136, label: 'Route 39' },
  { pattern: /olivine-city|johto-lighthouse|frontier-access/i, x: 138, y: 166, label: 'Olivine City' },
  { pattern: /johto-sea-route-40/i, x: 120, y: 200, label: 'Route 40' },
  { pattern: /johto-sea-route-41/i, x: 120, y: 236, label: 'Route 41' },
  { pattern: /whirl-islands/i, x: 142, y: 244, label: 'Whirl Islands' },
  { pattern: /cianwood-city/i, x: 88, y: 236, label: 'Cianwood City' },
  { pattern: /cliff-edge-gate|johto-route-47|cliff-cave|embedded-tower/i, x: 64, y: 214, label: 'Route 47 / Cliff Cave' },
  { pattern: /johto-route-48|safari-zone-gate|johto-safari-zone/i, x: 54, y: 174, label: 'Route 48 / Johto Safari Zone' },

  // Mahogany, Lake of Rage, Ice Path & Blackthorn
  { pattern: /johto-route-42|mt-mortar/i, x: 268, y: 112, label: 'Route 42 / Mt. Mortar' },
  { pattern: /mahogany-town|team-rocket-hq/i, x: 312, y: 112, label: 'Mahogany Town / Rocket HQ' },
  { pattern: /johto-route-43/i, x: 312, y: 84, label: 'Route 43' },
  { pattern: /lake-of-rage/i, x: 312, y: 58, label: 'Lake of Rage' },
  { pattern: /johto-route-44/i, x: 348, y: 112, label: 'Route 44' },
  { pattern: /ice-path/i, x: 374, y: 112, label: 'Ice Path' },
  { pattern: /blackthorn-city|dragons-den/i, x: 396, y: 112, label: "Blackthorn City / Dragon's Den" },
  { pattern: /johto-route-45/i, x: 396, y: 176, label: 'Route 45' },

  // Road to Indigo Plateau & Roaming Johto
  { pattern: /tohjo-falls|kanto-route-27/i, x: 454, y: 256, label: 'Route 27 / Tohjo Falls' },
  { pattern: /kanto-route-26/i, x: 492, y: 214, label: 'Route 26' },
  { pattern: /kanto-victory-road|indigo-plateau/i, x: 492, y: 124, label: 'Victory Road / Indigo Plateau' },
  { pattern: /roaming-johto/i, x: 250, y: 146, label: 'Roaming Johto Routes' },
];

export function resolveJohtoCoords(
  locationAreaSlug: string,
): { x: number; y: number; label: string } | null {
  for (const rule of JOHTO_LOCATION_RULES) {
    if (rule.pattern.test(locationAreaSlug)) {
      return { x: rule.x, y: rule.y, label: rule.label };
    }
  }
  return null;
}
