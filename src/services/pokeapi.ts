import {
  getSupplementalEncounters,
  isStarterInVersion,
  isVersionExclusiveExcluded,
  resolveLocationStage,
} from '../data/progression';
import type {
  CampaignStageId,
  EncounterEntry,
  EvolutionProfile,
  GameVersion,
  PokemonAbilitySummary,
  PokemonDetail,
  PokemonMoveOption,
  PokemonSummary,
  PokemonTypeName,
} from '../types';
import { extractIdFromUrl, formatMoveName, formatPokemonName, formatSlugTitle, getOfficialSpriteUrl, getVersionSpriteUrl } from '../utils/format';
import { getEffectiveDamageClass, getTypeMultiplier, STAGE_ORDER } from '../utils/typeChart';
import { getCached, setCached } from './cache';

const BASE_URL = 'https://pokeapi.co/api/v2';
const inFlight = new Map<string, Promise<unknown>>();

async function fetchJsonCached<T>(url: string, ttlMs?: number): Promise<T> {
  const cacheKey = `pokeapi:${url}`;
  const cached = await getCached<T>(cacheKey);
  if (cached !== null) return cached;

  const existing = inFlight.get(cacheKey) as Promise<T> | undefined;
  if (existing) return existing;

  const promise = fetch(url)
    .then(async (res) => {
      if (!res.ok) throw new Error(`PokéAPI ${res.status}: ${url}`);
      const data = (await res.json()) as T;
      await setCached(cacheKey, data, ttlMs);
      return data;
    })
    .finally(() => {
      inFlight.delete(cacheKey);
    });

  inFlight.set(cacheKey, promise);
  return promise;
}

interface RawPokedexResponse {
  pokemon_entries: Array<{
    entry_number: number;
    pokemon_species: { name: string; url: string };
  }>;
}

interface RawPokemonResponse {
  id: number;
  name: string;
  types: Array<{ slot: number; type: { name: PokemonTypeName } }>;
  past_types?: Array<{
    generation: { name: string; url: string };
    types: Array<{ slot: number; type: { name: PokemonTypeName } }>;
  }>;
  stats: Array<{ base_stat: number; stat: { name: string } }>;
  abilities?: Array<{
    is_hidden: boolean;
    slot: number;
    ability: { name: string } | null;
  }>;
  past_abilities?: Array<{
    generation: { name: string; url: string };
    abilities: Array<{
      is_hidden: boolean;
      slot: number;
      ability: { name: string } | null;
    }>;
  }>;
  sprites: {
    front_default: string | null;
    other?: {
      'official-artwork'?: { front_default: string | null };
    };
  };
  moves: Array<{
    move: { name: string; url: string };
    version_group_details: Array<{
      level_learned_at: number;
      move_learn_method: { name: string };
      version_group: { name: string };
    }>;
  }>;
}

interface RawEncounterArea {
  location_area: { name: string; url: string };
  version_details: Array<{
    version: { name: string };
    max_chance: number;
    encounter_details: Array<{
      min_level: number;
      max_level: number;
      chance: number;
      method: { name: string };
      condition_values?: Array<{ name: string }>;
    }>;
  }>;
}

interface RawMoveResponse {
  name: string;
  type: { name: PokemonTypeName };
  power: number | null;
  accuracy: number | null;
  damage_class: { name: 'physical' | 'special' | 'status' };
}

export async function fetchVersionPokedexIds(version: GameVersion): Promise<number[]> {
  try {
    const data = await fetchJsonCached<RawPokedexResponse>(
      `${BASE_URL}/pokedex/${version.pokedexSlug}`,
    );
    const ids = data.pokemon_entries
      .map((e) => extractIdFromUrl(e.pokemon_species.url))
      .filter((id) => id > 0 && id <= version.maxDexId);
    return Array.from(new Set(ids));
  } catch {
    // Fallback to national range for the version's generation
    return Array.from({ length: Math.min(version.maxDexId, 151) }, (_, i) => i + 1);
  }
}

function resolveTypesForGeneration(
  raw: RawPokemonResponse,
  generation?: number,
): PokemonTypeName[] {
  if (generation !== undefined && raw.past_types && raw.past_types.length > 0) {
    // Find the earliest past_types entry whose generation >= target generation
    const matchingPast = raw.past_types
      .map((pt) => ({
        genNum: extractIdFromUrl(pt.generation.url),
        types: pt.types,
      }))
      .filter((pt) => pt.genNum >= generation)
      .sort((a, b) => a.genNum - b.genNum);

    if (matchingPast.length > 0) {
      return matchingPast[0].types
        .sort((a, b) => a.slot - b.slot)
        .map((t) => t.type.name);
    }
  }
  return raw.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name);
}

function resolveAbilitiesForGeneration(
  raw: RawPokemonResponse,
  generation?: number,
): PokemonAbilitySummary[] {
  const bySlot = new Map<number, { slug: string; isHidden: boolean }>();

  for (const entry of raw.abilities ?? []) {
    if (!entry.ability?.name) continue;
    bySlot.set(entry.slot, { slug: entry.ability.name, isHidden: entry.is_hidden });
  }

  // Apply PokéAPI past_abilities overrides (e.g., Gengar had Levitate in Gen 3–6)
  if (generation !== undefined && raw.past_abilities && raw.past_abilities.length > 0) {
    const matchingPast = raw.past_abilities
      .map((pa) => ({
        genNum: extractIdFromUrl(pa.generation.url),
        abilities: pa.abilities,
      }))
      .filter((pa) => pa.genNum >= generation)
      .sort((a, b) => b.genNum - a.genNum);

    for (const pa of matchingPast) {
      for (const entry of pa.abilities) {
        if (!entry.ability?.name) {
          bySlot.delete(entry.slot);
        } else {
          bySlot.set(entry.slot, { slug: entry.ability.name, isHidden: entry.is_hidden });
        }
      }
    }
  }

  const seen = new Set<string>();
  return Array.from(bySlot.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([, val]) => ({
      slug: val.slug,
      name: formatSlugTitle(val.slug),
      isHidden: val.isHidden,
    }))
    .filter((a) => {
      if (seen.has(a.slug)) return false;
      seen.add(a.slug);
      return true;
    });
}

export async function fetchPokemonSummary(
  idOrName: number | string,
  generation?: number,
  versionId?: string,
): Promise<PokemonSummary> {
  const raw = await fetchJsonCached<RawPokemonResponse>(`${BASE_URL}/pokemon/${idOrName}`);
  const statMap = new Map(raw.stats.map((s) => [s.stat.name, s.base_stat]));
  const stats = {
    hp: statMap.get('hp') ?? 0,
    attack: statMap.get('attack') ?? 0,
    defense: statMap.get('defense') ?? 0,
    specialAttack: statMap.get('special-attack') ?? 0,
    specialDefense: statMap.get('special-defense') ?? 0,
    speed: statMap.get('speed') ?? 0,
  };
  return {
    id: raw.id,
    name: raw.name,
    displayName: formatPokemonName(raw.name),
    sprite: versionId
      ? getVersionSpriteUrl(raw.id, versionId)
      : raw.sprites.other?.['official-artwork']?.front_default ??
        raw.sprites.front_default ??
        getOfficialSpriteUrl(raw.id),
    types: resolveTypesForGeneration(raw, generation),
    abilities: resolveAbilitiesForGeneration(raw, generation),
    stats,
    baseStatTotal:
      stats.hp + stats.attack + stats.defense + stats.specialAttack + stats.specialDefense + stats.speed,
  };
}

export async function fetchPokemonSummariesBatch(
  ids: number[],
  concurrency = 12,
  onProgress?: (loaded: PokemonSummary[]) => void,
  generation?: number,
  versionId?: string,
): Promise<PokemonSummary[]> {
  const orderById = new Map(ids.map((id, idx) => [id, idx]));
  const results: PokemonSummary[] = [];
  for (let i = 0; i < ids.length; i += concurrency) {
    const slice = ids.slice(i, i + concurrency);
    const settled = await Promise.allSettled(
      slice.map((id) => fetchPokemonSummary(id, generation, versionId)),
    );
    for (const item of settled) {
      if (item.status === 'fulfilled') results.push(item.value);
    }
    onProgress?.([...results]);
  }
  return results.sort(
    (a, b) => (orderById.get(a.id) ?? a.id) - (orderById.get(b.id) ?? b.id),
  );
}

const NON_CAMPAIGN_AREA_PATTERN =
  /bonus-disc|pokecenter|poke-center|pokemon-center|colosseum|pokemon-box|e-card|mystery-gift|wish-maker|pokemon-channel|pokemon-ranger|wondercard|pcny|distribution/i;

/**
 * PokéAPI condition values representing the normal/default game state
 * (e.g., no active Swarm, Poké Radar off, no GBA cartridge in DS Slot-2).
 * These are not player requirements and should not be shown as condition pills.
 */
const DEFAULT_ENCOUNTER_CONDITIONS = new Set([
  'swarm-no',
  'radar-off',
  'slot2-none',
  'radio-off',
  'story-progress-none',
  'other-none',
  'item-none',
  'great-marsh-daily-slot-none',
  'backlot-not-mentioned',
  'bug-catching-contest-no',
  'johto-safari-blocks-inactive',
  'weather-normal',
]);

/**
 * Optional hardware or post-game/special gimmick conditions.
 * When a Pokémon already has standard encounter slots in the same area & method,
 * these alternative branches are ignored so they do not pollute tags or inflate chance.
 */
const SPECIAL_ENCOUNTER_CONDITION_PATTERN =
  /^(slot2-|radar-on|swarm-yes|radio-|great-marsh-daily-slot-|backlot-mentioned|johto-safari-blocks-)/;

export interface RawEncounterDetailLike {
  chance: number;
  min_level: number;
  max_level: number;
  condition_values?: Array<{ name: string }>;
}

export function aggregateMethodEncounters(
  details: RawEncounterDetailLike[],
): { chance: number; minLevel: number; maxLevel: number; conditions: string[] } {
  const groups = new Map<
    string,
    { chance: number; minLevel: number; maxLevel: number; conds: string[] }
  >();

  for (const det of details) {
    const activeConds = Array.from(
      new Set(
        (det.condition_values ?? [])
          .map((c) => c.name)
          .filter((c) => !DEFAULT_ENCOUNTER_CONDITIONS.has(c)),
      ),
    ).sort();
    const sig = activeConds.join('|');
    const prev = groups.get(sig);
    if (!prev) {
      groups.set(sig, {
        chance: det.chance,
        minLevel: det.min_level,
        maxLevel: det.max_level,
        conds: activeConds,
      });
    } else {
      prev.chance = Math.min(100, prev.chance + det.chance);
      prev.minLevel = Math.min(prev.minLevel, det.min_level);
      prev.maxLevel = Math.max(prev.maxLevel, det.max_level);
    }
  }

  const allGroups = Array.from(groups.values());
  const isSpecial = (c: string) => SPECIAL_ENCOUNTER_CONDITION_PATTERN.test(c);
  const standardGroups = allGroups.filter((g) => !g.conds.some(isSpecial));
  const activeGroups = standardGroups.length > 0 ? standardGroups : allGroups;

  const baseGroup = activeGroups.find((g) => g.conds.length === 0);
  const conditionalGroups = activeGroups.filter((g) => g.conds.length > 0);

  let chance: number;
  let conditions: string[];

  if (baseGroup) {
    // Available unconditionally: add the highest single time/season bonus slot if any
    const maxBonus = conditionalGroups.reduce((m, g) => Math.max(m, g.chance), 0);
    chance = Math.min(100, baseGroup.chance + maxBonus);
    conditions = [];
  } else {
    // Available only under specific conditions: take best branch chance instead of summing mutually exclusive branches
    chance = activeGroups.reduce((m, g) => Math.max(m, g.chance), 0);
    const condSet = new Set<string>();
    for (const g of activeGroups) {
      for (const c of g.conds) condSet.add(c);
    }
    if (
      condSet.has('time-morning') &&
      condSet.has('time-day') &&
      condSet.has('time-night')
    ) {
      condSet.delete('time-morning');
      condSet.delete('time-day');
      condSet.delete('time-night');
    }
    if (
      condSet.has('season-spring') &&
      condSet.has('season-summer') &&
      condSet.has('season-autumn') &&
      condSet.has('season-winter')
    ) {
      condSet.delete('season-spring');
      condSet.delete('season-summer');
      condSet.delete('season-autumn');
      condSet.delete('season-winter');
    }
    conditions = Array.from(condSet);
  }

  const minLevel = activeGroups.reduce((m, g) => Math.min(m, g.minLevel), Infinity);
  const maxLevel = activeGroups.reduce((m, g) => Math.max(m, g.maxLevel), 0);

  return {
    chance,
    minLevel: Number.isFinite(minLevel) ? minLevel : 1,
    maxLevel,
    conditions,
  };
}

export async function fetchPokemonEncountersForVersion(
  pokemonId: number,
  version: GameVersion,
): Promise<EncounterEntry[]> {
  const areas = await fetchJsonCached<RawEncounterArea[]>(
    `${BASE_URL}/pokemon/${pokemonId}/encounters`,
  );

  const entries: EncounterEntry[] = [];
  const seenKey = new Set<string>();

  for (const area of areas) {
    if (NON_CAMPAIGN_AREA_PATTERN.test(area.location_area.name)) continue;
    const versionDetail = area.version_details.find((vd) => vd.version.name === version.id);
    if (!versionDetail) continue;

    // Group raw details by method so mutually exclusive condition branches don't stack or leak default flags
    const detailsByMethod = new Map<string, RawEncounterDetailLike[]>();
    for (const det of versionDetail.encounter_details) {
      const m = det.method.name;
      if (NON_CAMPAIGN_AREA_PATTERN.test(m)) continue;
      const conds = (det.condition_values ?? []).map((c) => c.name);
      if (conds.some((c) => NON_CAMPAIGN_AREA_PATTERN.test(c))) continue;
      const list = detailsByMethod.get(m);
      if (list) list.push(det);
      else detailsByMethod.set(m, [det]);
    }

    for (const [method, rawDetails] of detailsByMethod.entries()) {
      const key = `${area.location_area.name}:${method}`;
      if (seenKey.has(key)) continue;
      seenKey.add(key);

      const agg = aggregateMethodEncounters(rawDetails);
      const resolved = resolveLocationStage(
        version.id,
        area.location_area.name,
        method,
        agg.conditions,
      );
      entries.push({
        locationAreaSlug: area.location_area.name,
        locationName: formatSlugTitle(area.location_area.name),
        method,
        chance: agg.chance || versionDetail.max_chance,
        minLevel: agg.minLevel,
        maxLevel: agg.maxLevel,
        stageId: resolved.stageId,
        stageOrder: resolved.stageOrder,
        stageLabelKey: resolved.stageId,
        note: resolved.note,
        isPostGame: resolved.isPostGame,
        isGiftOrSpecial:
          method === 'gift' ||
          method === 'gift-egg' ||
          method === 'only-one' ||
          method === 'static' ||
          method === 'pokeflute' ||
          method === 'trade' ||
          method === 'npc-trade',
        conditions: agg.conditions,
      });
    }
  }

  // Merge curated supplemental encounters for this version (gifts, fossils, Game Corner, trades, statics)
  const supplemental = getSupplementalEncounters(pokemonId, version.id);
  for (const supp of supplemental) {
    const suppPrefix = supp.locationAreaSlug.replace(/-area$|-b\d+f$|-summit$|-7f$/, '');
    const existingIdx = entries.findIndex((e) => {
      // Curated fossil entries supersede PokéAPI's raw revival-lab gift entry
      // (PokéAPI lists the revival city like Rustboro/Oreburgh instead of when the fossil is actually obtainable)
      if (
        supp.method === 'fossil' &&
        e.isGiftOrSpecial &&
        (e.method === 'gift' || e.conditions.some((c) => /fossil|amber/i.test(c)))
      ) {
        return true;
      }
      if (e.locationAreaSlug === supp.locationAreaSlug) {
        return e.method === supp.method || (e.isGiftOrSpecial && supp.isGiftOrSpecial);
      }
      return Boolean(
        e.isGiftOrSpecial &&
          supp.isGiftOrSpecial &&
          e.locationAreaSlug.startsWith(suppPrefix),
      );
    });
    if (existingIdx >= 0) {
      entries[existingIdx] = supp;
    } else {
      entries.push(supp);
    }
  }

  // Sort by campaign stage order, then encounter chance descending
  return entries.sort((a, b) => {
    if (a.stageOrder !== b.stageOrder) return a.stageOrder - b.stageOrder;
    return b.chance - a.chance;
  });
}

export function getEarliestStage(
  pokemonId: number,
  encounters: EncounterEntry[],
  versionId: string,
): { stageId: CampaignStageId; stageOrder: number; isPostGameOnly: boolean } {
  if (isStarterInVersion(versionId, pokemonId)) {
    return { stageId: 'starter', stageOrder: STAGE_ORDER.starter, isPostGameOnly: false };
  }
  if (encounters.length === 0) {
    return { stageId: 'unmapped', stageOrder: STAGE_ORDER.unmapped, isPostGameOnly: false };
  }
  const mainGame = encounters.filter((e) => !e.isPostGame);
  if (mainGame.length === 0) {
    return { stageId: 'post-game', stageOrder: STAGE_ORDER['post-game'], isPostGameOnly: true };
  }
  return {
    stageId: mainGame[0].stageId,
    stageOrder: mainGame[0].stageOrder,
    isPostGameOnly: false,
  };
}

export async function fetchPokemonDetailForVersion(
  pokemonId: number,
  version: GameVersion,
): Promise<PokemonDetail> {
  const [raw, encounters] = await Promise.all([
    fetchJsonCached<RawPokemonResponse>(`${BASE_URL}/pokemon/${pokemonId}`),
    fetchPokemonEncountersForVersion(pokemonId, version),
  ]);

  const summary = await fetchPokemonSummary(pokemonId, version.generation, version.id);
  const earliest = getEarliestStage(pokemonId, encounters, version.id);

  // Extract moves learned in this version_group (level-up & machine prioritized)
  const moveMap = new Map<
    string,
    {
      slug: string;
      name: string;
      learnMethod: 'level-up' | 'machine' | 'tutor' | 'egg';
      levelLearnedAt: number;
    }
  >();

  for (const m of raw.moves) {
    const details = m.version_group_details.filter(
      (d) => d.version_group.name === version.versionGroup,
    );
    if (details.length === 0) continue;

    // Pick level-up first, then machine, then tutor, then egg
    const priority = { 'level-up': 1, machine: 2, tutor: 3, egg: 4 } as Record<string, number>;
    details.sort((a, b) => (priority[a.move_learn_method.name] ?? 9) - (priority[b.move_learn_method.name] ?? 9));
    const best = details[0];
    const learnMethod = (['level-up', 'machine', 'tutor', 'egg'].includes(best.move_learn_method.name)
      ? best.move_learn_method.name
      : 'level-up') as 'level-up' | 'machine' | 'tutor' | 'egg';

    moveMap.set(m.move.name, {
      slug: m.move.name,
      name: formatMoveName(m.move.name),
      learnMethod,
      levelLearnedAt: best.level_learned_at,
    });
  }

  const moves = Array.from(moveMap.values()).sort((a, b) => {
    if (a.learnMethod !== b.learnMethod) {
      const order = { 'level-up': 0, machine: 1, tutor: 2, egg: 3 };
      return order[a.learnMethod] - order[b.learnMethod];
    }
    return a.levelLearnedAt - b.levelLearnedAt || a.name.localeCompare(b.name);
  });

  const excluded = isVersionExclusiveExcluded(version.id, pokemonId);

  return {
    ...summary,
    encounters,
    availableInVersion: !excluded,
    earliestStage: earliest.stageId,
    earliestStageOrder: earliest.stageOrder,
    isPostGameOnly: earliest.isPostGameOnly,
    moves,
  };
}

export async function fetchMoveDetailsBatch(
  moves: Array<{
    slug: string;
    name: string;
    learnMethod: 'level-up' | 'machine' | 'tutor' | 'egg';
    levelLearnedAt: number;
  }>,
  concurrency = 10,
  generation = 9,
): Promise<PokemonMoveOption[]> {
  const result: PokemonMoveOption[] = [];
  for (let i = 0; i < moves.length; i += concurrency) {
    const slice = moves.slice(i, i + concurrency);
    const settled = await Promise.allSettled(
      slice.map(async (m) => {
        const raw = await fetchJsonCached<RawMoveResponse>(`${BASE_URL}/move/${m.slug}`);
        return {
          slug: m.slug,
          name: m.name,
          type: raw.type.name,
          power: raw.power,
          accuracy: raw.accuracy,
          damageClass: getEffectiveDamageClass(raw.type.name, raw.damage_class.name, generation),
          learnMethod: m.learnMethod,
          levelLearnedAt: m.levelLearnedAt,
        } satisfies PokemonMoveOption;
      }),
    );
    for (const s of settled) {
      if (s.status === 'fulfilled') result.push(s.value);
    }
  }
  return result;
}

const CAMPAIGN_MOVE_PENALTIES: Record<string, number> = {
  explosion: -220,
  'self-destruct': -220,
  'focus-punch': -140,
  'dream-eater': -140,
  'last-resort': -140,
  'hyper-beam': -110,
  'giga-impact': -110,
  'frenzy-plant': -110,
  'blast-burn': -110,
  'hydro-cannon': -110,
  'solar-beam': -75,
  'sky-attack': -90,
  'skull-bash': -80,
  'razor-wind': -90,
  'double-edge': -25,
  submission: -30,
  'take-down': -25,
  overheat: -25,
  'leaf-storm': -25,
  'draco-meteor': -25,
};

export async function autoSuggestBestMoves(
  pokemon: PokemonSummary,
  version: GameVersion,
  maxLevel?: number,
  preferredHms: string[] = [],
): Promise<PokemonMoveOption[]> {
  const detail = await fetchPokemonDetailForVersion(pokemon.id, version);
  const candidates = detail.moves
    .filter((m) => {
      if (m.learnMethod === 'level-up') {
        return maxLevel === undefined || m.levelLearnedAt <= maxLevel;
      }
      if (m.learnMethod === 'machine') {
        return maxLevel === undefined || maxLevel >= 30;
      }
      return false;
    })
    .slice(0, 120);

  const moveOptions = await fetchMoveDetailsBatch(candidates, 16, version.generation);
  const damaging = moveOptions.filter(
    (m) => m.damageClass !== 'status' && (m.power ?? 0) >= 40,
  );

  // Score moves prioritizing STAB, ATK/SPA stat alignment (Gen 1-3 aware), accuracy, and type diversity
  const picked: PokemonMoveOption[] = [];
  const usedTypes = new Set<PokemonTypeName>();
  const maxOffense = Math.max(pokemon.stats.attack, pokemon.stats.specialAttack, 1);

  const scoreMove = (m: PokemonMoveOption) => {
    const isStab = pokemon.types.includes(m.type);
    const power = m.power ?? 0;
    const acc = (m.accuracy ?? 100) / 100;
    const offensiveStat =
      m.damageClass === 'physical' ? pokemon.stats.attack : pokemon.stats.specialAttack;
    const statFit = 0.55 + 0.45 * (offensiveStat / maxOffense);
    const effective = power * (isStab ? 1.5 : 1) * acc * statFit;
    const penalty = CAMPAIGN_MOVE_PENALTIES[m.slug] ?? 0;
    const diversityBonus = usedTypes.has(m.type) ? -85 : 22;
    const methodBonus = m.learnMethod === 'level-up' ? 6 : 0;

    // Campaign HM preference: only boost Surf/Fly/Waterfall when the move fits this Pokémon's stats/STAB
    let hmBonus = 0;
    if (preferredHms.includes(m.slug)) {
      if (m.slug === 'surf' && (isStab || pokemon.stats.specialAttack >= 75)) {
        hmBonus = 45;
      } else if (m.slug === 'fly' && (isStab || pokemon.stats.attack >= 80)) {
        hmBonus = 42;
      } else if (
        m.slug === 'waterfall' &&
        isStab &&
        (version.generation >= 4 ? pokemon.stats.attack >= 75 : pokemon.stats.specialAttack >= 75)
      ) {
        hmBonus = 38;
      }
    }

    return effective + penalty + diversityBonus + methodBonus + hmBonus;
  };

  while (picked.length < 4 && damaging.length > 0) {
    damaging.sort((a, b) => scoreMove(b) - scoreMove(a));
    const next = damaging.shift();
    if (!next) break;
    picked.push(next);
    usedTypes.add(next.type);
  }

  return picked;
}

interface RawSpeciesResponse {
  evolution_chain: { url: string };
}

interface RawEvolutionChainNode {
  species: { name: string; url: string };
  evolution_details: Array<{
    min_level: number | null;
    trigger?: { name: string };
    item?: { name: string } | null;
    held_item?: { name: string } | null;
    min_happiness?: number | null;
    min_affection?: number | null;
    time_of_day?: string;
    location?: { name: string } | null;
    known_move?: { name: string } | null;
    known_move_type?: { name: string } | null;
  }>;
  evolves_to: RawEvolutionChainNode[];
}

interface RawEvolutionChainResponse {
  id: number;
  chain: RawEvolutionChainNode;
}

function getEvoLocationPatternForVersion(versionId?: string): RegExp | undefined {
  if (!versionId) return undefined;
  if (/^(black|white)(-2)?$/i.test(versionId)) {
    return /chargestone-cave|pinwheel-forest|twist-mountain/i;
  }
  if (/^(diamond|pearl|platinum|brilliant-diamond|shining-pearl)$/i.test(versionId)) {
    return /mt-coronet|eterna-forest|sinnoh-route-217/i;
  }
  if (/^(x|y)$/i.test(versionId)) {
    return /kalos-route-13|kalos-route-20|frost-cavern/i;
  }
  if (/^(omega-ruby|alpha-sapphire)$/i.test(versionId)) {
    return /new-mauville|petalburg-woods|shoal-cave/i;
  }
  return undefined;
}

function pickEvolutionDetail(
  details: RawEvolutionChainNode['evolution_details'] | undefined,
  versionId?: string,
): RawEvolutionChainNode['evolution_details'][number] | undefined {
  if (!details || details.length === 0) return undefined;
  if (details.length > 1 && versionId) {
    const pattern = getEvoLocationPatternForVersion(versionId);
    if (pattern) {
      const regionMatch = details.find((d) => d.location?.name && pattern.test(d.location.name));
      if (regionMatch) return regionMatch;
    }
  }
  return details[0];
}

export async function fetchEvolutionProfile(
  pokemonId: number,
  versionId?: string,
): Promise<EvolutionProfile | null> {
  try {
    const species = await fetchJsonCached<RawSpeciesResponse>(
      `${BASE_URL}/pokemon-species/${pokemonId}`,
    );
    const chain = await fetchJsonCached<RawEvolutionChainResponse>(species.evolution_chain.url);

    const members: EvolutionProfile['members'] = [];
    const walk = (node: RawEvolutionChainNode, inheritedMinLevel: number, parentId?: number) => {
      const id = extractIdFromUrl(node.species.url);
      const detail = pickEvolutionDetail(node.evolution_details, versionId);
      const detailLevel = detail?.min_level;
      const minLevel =
        detailLevel !== null && detailLevel !== undefined
          ? Math.max(inheritedMinLevel, detailLevel)
          : inheritedMinLevel;
      const nextIds = (node.evolves_to ?? [])
        .map((c) => extractIdFromUrl(c.species.url))
        .filter((cid) => cid > 0);
      if (id > 0) {
        members.push({
          id,
          name: formatPokemonName(node.species.name),
          minLevel,
          explicitMinLevel: detailLevel ?? undefined,
          parentId,
          nextIds,
          trigger: detail?.trigger?.name,
          item: detail?.item?.name ?? undefined,
          heldItem: detail?.held_item?.name ?? undefined,
          minHappiness: detail?.min_happiness ?? undefined,
          minAffection: detail?.min_affection ?? undefined,
          timeOfDay: detail?.time_of_day || undefined,
          location: detail?.location?.name ?? undefined,
          knownMove: detail?.known_move?.name ?? undefined,
          knownMoveType: detail?.known_move_type?.name ?? undefined,
        });
      }
      for (const child of node.evolves_to ?? []) {
        const childDetail = pickEvolutionDetail(child.evolution_details, versionId);
        const fallbackLevel = childDetail?.item?.name === 'moon-stone' ? 16 : 25;
        const nextInherited =
          childDetail?.min_level ?? Math.max(minLevel, fallbackLevel);
        walk(child, nextInherited, id);
      }
    };

    walk(chain.chain, 1, undefined);
    const self = members.find((m) => m.id === pokemonId);
    return {
      chainId: chain.id,
      pokemonId,
      minLevel: self?.minLevel ?? 1,
      members,
    };
  } catch {
    return null;
  }
}

export async function fetchCampaignEncountersWithPreEvolutions(
  pokemonId: number,
  version: GameVersion,
): Promise<{
  encounters: EncounterEntry[];
  stageId: CampaignStageId;
  stageOrder: number;
  obtainedFromName?: string;
}> {
  const [direct, evo] = await Promise.all([
    fetchPokemonEncountersForVersion(pokemonId, version),
    fetchEvolutionProfile(pokemonId, version.id),
  ]);
  const directEarliest = getEarliestStage(pokemonId, direct, version.id);

  if (!evo) {
    return {
      encounters: direct,
      stageId: directEarliest.stageId,
      stageOrder: directEarliest.stageOrder,
    };
  }

  const byId = new Map(evo.members.map((m) => [m.id, m]));
  const selfNode = byId.get(pokemonId);
  const selfName = selfNode?.name;

  // Walk true ancestors only (prevents branched siblings like Vaporeon/Jolteon from cross-contaminating)
  const preMembers: EvolutionProfile['members'] = [];
  let cursor = selfNode?.parentId ? byId.get(selfNode.parentId) : undefined;
  while (cursor) {
    preMembers.push(cursor);
    cursor = cursor.parentId ? byId.get(cursor.parentId) : undefined;
  }

  // Base forms or single-stage Pokémon only have direct encounters
  if (preMembers.length === 0) {
    return {
      encounters: direct,
      stageId: directEarliest.stageId,
      stageOrder: directEarliest.stageOrder,
    };
  }

  const mergedEncounters: EncounterEntry[] = direct.map((enc) => ({
    ...enc,
    obtainedPokemonId: pokemonId,
    obtainedPokemonName: selfName,
  }));

  let earliestStageId: CampaignStageId = directEarliest.stageId;
  let earliestStageOrder = directEarliest.stageOrder;
  let earliestObtainedName: string | undefined =
    direct.length > 0 ? undefined : undefined;

  // preMembers is ordered immediate-parent -> base-form, so the last element is the base form
  const baseAncestorId = preMembers[preMembers.length - 1]?.id;

  for (const member of preMembers) {
    const preEnc = await fetchPokemonEncountersForVersion(member.id, version);
    const isStarter = isStarterInVersion(version.id, member.id);
    if (preEnc.length === 0 && !isStarter) continue;

    const preEarliest = getEarliestStage(member.id, preEnc, version.id);
    const strictlyEarlier = preEarliest.stageOrder < earliestStageOrder;
    const tiedWithPreEvo =
      preEarliest.stageOrder === earliestStageOrder && Boolean(earliestObtainedName);
    if (strictlyEarlier || tiedWithPreEvo || (direct.length === 0 && !earliestObtainedName)) {
      earliestStageId = preEarliest.stageId;
      earliestStageOrder = preEarliest.stageOrder;
      earliestObtainedName = member.name;
    }

    for (const enc of preEnc) {
      mergedEncounters.push({
        ...enc,
        obtainedPokemonId: member.id,
        obtainedPokemonName: member.name,
      });
    }
  }

  mergedEncounters.sort((a, b) => {
    if (a.stageOrder !== b.stageOrder) return a.stageOrder - b.stageOrder;
    const aIsBase = a.obtainedPokemonId === baseAncestorId ? 0 : 1;
    const bIsBase = b.obtainedPokemonId === baseAncestorId ? 0 : 1;
    if (aIsBase !== bIsBase) return aIsBase - bIsBase;
    return b.chance - a.chance;
  });

  if (mergedEncounters.length > 0 || earliestObtainedName) {
    return {
      encounters: mergedEncounters,
      stageId: earliestStageId,
      stageOrder: earliestStageOrder,
      obtainedFromName: earliestObtainedName,
    };
  }

  return {
    encounters: [],
    stageId: directEarliest.stageId,
    stageOrder: directEarliest.stageOrder,
  };
}

// Re-export helper for type chart convenience
export { getTypeMultiplier };
