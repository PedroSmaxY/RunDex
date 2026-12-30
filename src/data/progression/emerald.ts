import type { CampaignStageId } from '../../types';

// Curated Hoenn route/area progression (Emerald)
export const EMERALD_PROGRESSION: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }> = [
  // Before Gym 1 (Roxanne - Rock)
  { pattern: /hoenn-route-101-|hoenn-route-102-|hoenn-route-103-|hoenn-route-104-|petalburg-woods|hoenn-route-116-|rusturf-tunnel/i, stage: 'before-gym-1' },

  // Before Gym 2 (Brawly - Fighting)
  { pattern: /hoenn-route-106-|hoenn-route-107-|dewford-town|granite-cave/i, stage: 'before-gym-2' },

  // Before Gym 3 (Wattson - Electric)
  { pattern: /hoenn-route-109-|hoenn-route-110-|new-mauville/i, stage: 'before-gym-3' },

  // Before Gym 4 (Flannery - Fire)
  { pattern: /hoenn-route-117-|hoenn-route-111-|hoenn-route-112-|fiery-path|hoenn-route-113-|hoenn-route-114-|meteor-falls|jagged-pass|mt-chimney/i, stage: 'before-gym-4' },

  // Before Gym 5 (Norman - Normal)
  { pattern: /petalburg-city|hoenn-route-115-|hoenn-route-105-|hoenn-route-108-|abandoned-ship/i, stage: 'before-gym-5' },

  // Before Gym 6 (Winona - Flying)
  { pattern: /hoenn-route-118-|hoenn-route-119-|hoenn-route-120-|weather-institute|scorched-slab/i, stage: 'before-gym-6' },

  // Before Gym 7 (Tate & Liza - Psychic)
  { pattern: /hoenn-route-121-|hoenn-route-122-|mt-pyre|hoenn-route-123-|lilycove|safari-zone|hoenn-route-124-|hoenn-route-125-|shoal-cave|mossdeep/i, stage: 'before-gym-7' },

  // Before Gym 8 (Juan - Water)
  { pattern: /hoenn-route-126-|hoenn-route-127-|hoenn-route-128-|seafloor-cavern|cave-of-origin|sootopolis|sky-pillar/i, stage: 'before-gym-8' },

  // Before Pokemon League
  { pattern: /hoenn-route-129-|hoenn-route-130-|hoenn-route-131-|hoenn-route-132-|hoenn-route-133-|hoenn-route-134-|ever-grande|hoenn-victory-road/i, stage: 'before-league' },

  // Post-game
  { pattern: /artisan-cave|desert-underpass|altering-cave|terra-cave|marine-cave|southern-island|birth-island|faraway-island|navel-rock|mirage-island|battle-frontier/i, stage: 'post-game' },
];

export const EMERALD_STARTERS = new Set([252, 255, 258]);
