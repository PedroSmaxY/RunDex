import type { CampaignStageId } from '../../types';

// Curated Sinnoh route/area progression (Platinum)
export const PLATINUM_PROGRESSION: Array<{ pattern: RegExp; stage: CampaignStageId; note?: string }> = [
  // Before Gym 1 (Roark - Rock)
  { pattern: /sinnoh-route-201-|sinnoh-route-202-|sinnoh-route-203-|sinnoh-route-204-|oreburgh-gate|oreburgh-mine|sinnoh-route-207-/i, stage: 'before-gym-1' },

  // Before Gym 2 (Gardenia - Grass)
  { pattern: /ravaged-path|floaroma|valley-windworks|sinnoh-route-205-|eterna-forest|sinnoh-route-211-|old-chateau/i, stage: 'before-gym-2' },

  // Before Gym 3 (Fantina - Ghost)
  { pattern: /sinnoh-route-206-|wayward-cave|sinnoh-route-208-|mt-coronet-1f-route-207|hearthome|amity-square/i, stage: 'before-gym-3' },

  // Before Gym 4 (Maylene - Fighting)
  { pattern: /sinnoh-route-209-|lost-tower|solaceon-ruins|sinnoh-route-210-|sinnoh-route-215-|veilstone/i, stage: 'before-gym-4' },

  // Before Gym 5 (Crasher Wake - Water)
  { pattern: /sinnoh-route-214-|maniac-tunnel|ruin-maniac|sinnoh-route-213-|valor-lakefront|sinnoh-route-212-|great-marsh|pastoria|trophy-garden/i, stage: 'before-gym-5' },

  // Before Gym 6 (Byron - Steel)
  { pattern: /celestic|fuego-ironworks|sinnoh-route-218-|iron-island|canalave|lake-verity/i, stage: 'before-gym-6' },

  // Before Gym 7 (Candice - Ice)
  { pattern: /lake-valor|sinnoh-route-216-|sinnoh-route-217-|acuity-lakefront|lake-acuity|snowpoint/i, stage: 'before-gym-7' },

  // Before Gym 8 (Volkner - Electric)
  { pattern: /mt-coronet|spear-pillar|distortion-world|sendoff-spring|turnback-cave|sinnoh-route-222-|sunyshore/i, stage: 'before-gym-8' },

  // Before Pokemon League
  { pattern: /sinnoh-route-223-|sinnoh-victory-road|pokemon-league/i, stage: 'before-league' },

  // Post-game
  {
    pattern:
      /sinnoh-route-224-|sinnoh-route-225-|sinnoh-route-226-|sinnoh-route-227-|sinnoh-route-228-|sinnoh-route-229-|sinnoh-route-230-|stark-mountain|survival-area|resort-area|fight-area|fullmoon-island|newmoon-island|flower-paradise|snowpoint-temple/i,
    stage: 'post-game',
  },
];

export const PLATINUM_STARTERS = new Set([387, 390, 393]);
