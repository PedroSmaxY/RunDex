import type {
  CampaignStageId,
  GameVersion,
  PokemonAbilitySummary,
  PokemonSummary,
  PokemonTypeName,
} from '../types';
import { formatPokemonName, formatSlugTitle, getVersionSpriteUrl } from '../utils/format';
import { STAGE_ORDER } from '../utils/typeChart';

interface StaticPokemonRecord {
  id: number;
  name: string;
  types: PokemonTypeName[];
  pastTypes?: Array<{ gen: number; types: PokemonTypeName[] }>;
  abilities: Array<{ slot: number; slug: string; hidden?: boolean }>;
  pastAbilities?: Array<{
    gen: number;
    abilities: Array<{ slot: number; slug: string | null; hidden?: boolean }>;
  }>;
  stats: [number, number, number, number, number, number];
}

interface StaticVersionMeta {
  pokedexIds: number[];
  stages: Record<string, CampaignStageId>;
}

let pokemonPromise: Promise<Map<number, StaticPokemonRecord> | null> | null = null;
let versionsMetaPromise: Promise<Record<string, StaticVersionMeta> | null> | null = null;

async function loadStaticPokemonMap(): Promise<Map<number, StaticPokemonRecord> | null> {
  if (!pokemonPromise) {
    pokemonPromise = fetch('/data/pokemon-gen1-5.json')
      .then(async (res) => {
        if (!res.ok) return null;
        const list = (await res.json()) as StaticPokemonRecord[];
        return new Map(list.map((r) => [r.id, r]));
      })
      .catch(() => null);
  }
  return pokemonPromise;
}

async function loadStaticVersionsMeta(): Promise<Record<string, StaticVersionMeta> | null> {
  if (!versionsMetaPromise) {
    versionsMetaPromise = fetch('/data/versions-meta.json')
      .then(async (res) => {
        if (!res.ok) return null;
        return (await res.json()) as Record<string, StaticVersionMeta>;
      })
      .catch(() => null);
  }
  return versionsMetaPromise;
}

function resolveStaticTypes(rec: StaticPokemonRecord, generation: number): PokemonTypeName[] {
  if (rec.pastTypes && rec.pastTypes.length > 0) {
    const matching = rec.pastTypes
      .filter((pt) => pt.gen >= generation)
      .sort((a, b) => a.gen - b.gen);
    if (matching.length > 0) return matching[0].types;
  }
  return rec.types;
}

function resolveStaticAbilities(
  rec: StaticPokemonRecord,
  generation: number,
): PokemonAbilitySummary[] {
  const bySlot = new Map<number, { slug: string; isHidden: boolean }>();
  for (const a of rec.abilities) {
    bySlot.set(a.slot, { slug: a.slug, isHidden: Boolean(a.hidden) });
  }

  if (rec.pastAbilities && rec.pastAbilities.length > 0) {
    const matching = rec.pastAbilities
      .filter((pa) => pa.gen >= generation)
      .sort((a, b) => b.gen - a.gen);
    for (const pa of matching) {
      for (const entry of pa.abilities) {
        if (!entry.slug) bySlot.delete(entry.slot);
        else bySlot.set(entry.slot, { slug: entry.slug, isHidden: Boolean(entry.hidden) });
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

function toPokemonSummary(rec: StaticPokemonRecord, version: GameVersion): PokemonSummary {
  const [hp, attack, defense, specialAttack, specialDefense, speed] = rec.stats;
  return {
    id: rec.id,
    name: rec.name,
    displayName: formatPokemonName(rec.name),
    sprite: getVersionSpriteUrl(rec.id, version.id),
    types: resolveStaticTypes(rec, version.generation),
    abilities: resolveStaticAbilities(rec, version.generation),
    stats: { hp, attack, defense, specialAttack, specialDefense, speed },
    baseStatTotal: hp + attack + defense + specialAttack + specialDefense + speed,
  };
}

/**
 * Loads the prebuilt static catalog & Journey stage map for a curated version.
 * Returns null if static bundles are unavailable or the version is not prebuilt,
 * allowing callers to fall back seamlessly to live PokéAPI.
 */
export async function loadStaticVersionCatalog(version: GameVersion): Promise<{
  catalog: PokemonSummary[];
  stageByPokemonId: Record<
    number,
    { stageId: CampaignStageId; stageOrder: number; isPostGameOnly: boolean }
  >;
} | null> {
  const [pokemonMap, metaByVersion] = await Promise.all([
    loadStaticPokemonMap(),
    loadStaticVersionsMeta(),
  ]);
  if (!pokemonMap || !metaByVersion) return null;

  const meta = metaByVersion[version.id];
  if (!meta) return null;

  const catalog: PokemonSummary[] = [];
  for (const id of meta.pokedexIds) {
    const rec = pokemonMap.get(id);
    if (rec) catalog.push(toPokemonSummary(rec, version));
  }
  if (catalog.length === 0) return null;

  const stageByPokemonId: Record<
    number,
    { stageId: CampaignStageId; stageOrder: number; isPostGameOnly: boolean }
  > = {};
  for (const [idStr, stageId] of Object.entries(meta.stages)) {
    const id = Number(idStr);
    stageByPokemonId[id] = {
      stageId,
      stageOrder: STAGE_ORDER[stageId] ?? STAGE_ORDER.unmapped,
      isPostGameOnly: stageId === 'post-game',
    };
  }

  return { catalog, stageByPokemonId };
}
