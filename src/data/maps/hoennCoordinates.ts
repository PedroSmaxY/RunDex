import type { MapNode } from './kantoCoordinates';

// Coordinates on a 560x350 Town Map grid aligned to Pokémon Ruby / Sapphire / Emerald Hoenn layout
export const HOENN_MAP_NODES: MapNode[] = [
  // Southwest Starting Area
  { id: 'littleroot-town', label: 'Littleroot', x: 112, y: 266, labelX: 112, labelY: 282, anchor: 'middle', size: 'town' },
  { id: 'oldale-town', label: 'Oldale', x: 112, y: 230, labelX: 124, labelY: 233, anchor: 'start', size: 'town' },
  { id: 'petalburg-city', label: 'Petalburg', x: 64, y: 230, labelX: 52, labelY: 233, anchor: 'end', size: 'city' },
  { id: 'dewford-town', label: 'Dewford', x: 68, y: 310, labelX: 68, labelY: 326, anchor: 'middle', size: 'town' },

  // Northwest & Central-West Hoenn
  { id: 'rustboro-city', label: 'Rustboro', x: 54, y: 158, labelX: 42, labelY: 161, anchor: 'end', size: 'city' },
  { id: 'verdanturf-town', label: 'Verdanturf', x: 122, y: 174, labelX: 122, labelY: 190, anchor: 'middle', size: 'town' },
  { id: 'mauville-city', label: 'Mauville', x: 186, y: 174, labelX: 198, labelY: 177, anchor: 'start', size: 'city' },
  { id: 'slateport-city', label: 'Slateport', x: 186, y: 248, labelX: 198, labelY: 251, anchor: 'start', size: 'city' },

  // Northern Hoenn (Volcano & Highlands)
  { id: 'fallarbor-town', label: 'Fallarbor', x: 96, y: 56, labelX: 96, labelY: 43, anchor: 'middle', size: 'town' },
  { id: 'lavaridge-town', label: 'Lavaridge', x: 142, y: 112, labelX: 130, labelY: 115, anchor: 'end', size: 'town' },
  { id: 'fortree-city', label: 'Fortree', x: 266, y: 66, labelX: 266, labelY: 53, anchor: 'middle', size: 'city' },

  // East Coast & Hoenn Sea
  { id: 'lilycove-city', label: 'Lilycove', x: 356, y: 122, labelX: 356, labelY: 109, anchor: 'middle', size: 'city' },
  { id: 'mossdeep-city', label: 'Mossdeep', x: 468, y: 138, labelX: 468, labelY: 125, anchor: 'middle', size: 'city' },
  { id: 'sootopolis-city', label: 'Sootopolis', x: 422, y: 196, labelX: 422, labelY: 212, anchor: 'middle', size: 'city' },
  { id: 'pacifidlog-town', label: 'Pacifidlog', x: 332, y: 246, labelX: 332, labelY: 262, anchor: 'middle', size: 'town' },
  { id: 'ever-grande-city', label: 'Ever Grande', x: 516, y: 224, labelX: 504, labelY: 227, anchor: 'end', size: 'city' },
  { id: 'battle-frontier', label: 'Frontier', x: 454, y: 304, labelX: 454, labelY: 320, anchor: 'middle', size: 'city' },
];

const HOENN_LOCATION_RULES: Array<{ pattern: RegExp; x: number; y: number; label: string }> = [
  { pattern: /littleroot-town/i, x: 112, y: 266, label: 'Littleroot Town' },
  { pattern: /hoenn-route-101-/i, x: 112, y: 248, label: 'Route 101' },
  { pattern: /oldale-town/i, x: 112, y: 230, label: 'Oldale Town' },
  { pattern: /hoenn-route-103-/i, x: 146, y: 218, label: 'Route 103' },
  { pattern: /hoenn-route-102-/i, x: 88, y: 230, label: 'Route 102' },
  { pattern: /petalburg-city/i, x: 64, y: 230, label: 'Petalburg City' },
  { pattern: /hoenn-route-104-|petalburg-woods/i, x: 54, y: 196, label: 'Route 104 / Petalburg Woods' },
  { pattern: /rustboro-city/i, x: 54, y: 158, label: 'Rustboro City' },
  { pattern: /hoenn-route-116-|rusturf-tunnel/i, x: 92, y: 158, label: 'Route 116 / Rusturf Tunnel' },
  { pattern: /hoenn-route-115-/i, x: 54, y: 116, label: 'Route 115' },
  { pattern: /hoenn-route-105-|island-cave/i, x: 46, y: 272, label: 'Route 105 / Island Cave' },
  { pattern: /hoenn-route-106-|granite-cave/i, x: 64, y: 294, label: 'Route 106 / Granite Cave' },
  { pattern: /dewford-town/i, x: 68, y: 310, label: 'Dewford Town' },
  { pattern: /hoenn-route-107-|hoenn-route-108-|abandoned-ship/i, x: 126, y: 306, label: 'Routes 107–108 / Abandoned Ship' },
  { pattern: /hoenn-route-109-/i, x: 186, y: 282, label: 'Route 109' },
  { pattern: /slateport-city/i, x: 186, y: 248, label: 'Slateport City' },
  { pattern: /hoenn-route-110-|new-mauville/i, x: 186, y: 212, label: 'Route 110 / New Mauville' },
  { pattern: /mauville-city/i, x: 186, y: 174, label: 'Mauville City' },
  { pattern: /hoenn-route-117-|verdanturf-town/i, x: 150, y: 174, label: 'Route 117 / Verdanturf' },
  { pattern: /hoenn-route-111-|mirage-tower|desert-ruins/i, x: 186, y: 108, label: 'Route 111 / Desert' },
  { pattern: /hoenn-route-112-|fiery-path|jagged-pass|mt-chimney/i, x: 162, y: 112, label: 'Mt. Chimney / Fiery Path' },
  { pattern: /lavaridge-town/i, x: 142, y: 112, label: 'Lavaridge Town' },
  { pattern: /hoenn-route-113-/i, x: 142, y: 56, label: 'Route 113' },
  { pattern: /fallarbor-town|desert-underpass/i, x: 96, y: 56, label: 'Fallarbor / Desert Underpass' },
  { pattern: /hoenn-route-114-|meteor-falls/i, x: 64, y: 84, label: 'Route 114 / Meteor Falls' },
  { pattern: /hoenn-route-118-/i, x: 222, y: 174, label: 'Route 118' },
  { pattern: /hoenn-route-119-|weather-institute/i, x: 236, y: 116, label: 'Route 119 / Weather Institute' },
  { pattern: /fortree-city/i, x: 266, y: 66, label: 'Fortree City' },
  { pattern: /hoenn-route-120-|scorched-slab|ancient-tomb/i, x: 294, y: 98, label: 'Route 120 / Scorched Slab' },
  { pattern: /hoenn-route-121-|safari-zone/i, x: 322, y: 122, label: 'Route 121 / Safari Zone' },
  { pattern: /hoenn-route-122-|mt-pyre/i, x: 320, y: 156, label: 'Route 122 / Mt. Pyre' },
  { pattern: /hoenn-route-123-/i, x: 274, y: 174, label: 'Route 123' },
  { pattern: /lilycove|aqua-hideout|magma-hideout/i, x: 356, y: 122, label: 'Lilycove City / Hideout' },
  { pattern: /hoenn-route-124-/i, x: 416, y: 132, label: 'Route 124' },
  { pattern: /hoenn-route-125-|shoal-cave/i, x: 468, y: 102, label: 'Route 125 / Shoal Cave' },
  { pattern: /mossdeep/i, x: 468, y: 138, label: 'Mossdeep City' },
  { pattern: /hoenn-route-126-|sootopolis|cave-of-origin/i, x: 422, y: 196, label: 'Sootopolis / Cave of Origin' },
  { pattern: /hoenn-route-127-/i, x: 468, y: 184, label: 'Route 127' },
  { pattern: /hoenn-route-128-|seafloor-cavern/i, x: 468, y: 224, label: 'Route 128 / Seafloor Cavern' },
  { pattern: /hoenn-route-129-|hoenn-route-130-|mirage-island/i, x: 404, y: 246, label: 'Routes 129–130' },
  { pattern: /hoenn-route-131-|sky-pillar/i, x: 368, y: 238, label: 'Route 131 / Sky Pillar' },
  { pattern: /pacifidlog/i, x: 332, y: 246, label: 'Pacifidlog Town' },
  { pattern: /hoenn-route-132-|hoenn-route-133-|hoenn-route-134-|sealed-chamber/i, x: 256, y: 248, label: 'Routes 132–134 / Sealed Chamber' },
  { pattern: /ever-grande|hoenn-victory-road|pokemon-league/i, x: 516, y: 224, label: 'Ever Grande / Victory Road' },
  { pattern: /battle-frontier|battle-tower|artisan-cave|altering-cave|southern-island|terra-cave|marine-cave/i, x: 454, y: 304, label: 'Battle Frontier / Post-Game' },
];

export function resolveHoennCoords(
  locationAreaSlug: string,
): { x: number; y: number; label: string } | null {
  for (const rule of HOENN_LOCATION_RULES) {
    if (rule.pattern.test(locationAreaSlug)) {
      return { x: rule.x, y: rule.y, label: rule.label };
    }
  }
  return null;
}
