/**
 * Build-time static catalog & Journey stage generator for RunDex.
 *
 * Precomputes:
 *   1. public/data/pokemon-gen1-5.json  — all 649 Gen 1–5 Pokémon summaries (types, past_types,
 *      abilities, past_abilities, base stats) so opening any game needs 0 PokéAPI calls.
 *   2. public/data/versions-meta.json   — regional Pokédex IDs + precomputed Journey Mode stages
 *      for all curated versions, eliminating the 300+ request "Mapping routes..." hydration wait.
 *
 * Usage:
 *   node scripts/generate-static-catalog.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const ROOT = process.cwd();
const CACHE_DIR = path.join(ROOT, 'node_modules', '.cache', 'pokeapi-static-gen');
const VERIFIER_CACHE_DIR = path.join(ROOT, 'node_modules', '.cache', 'pokeapi-verifier');
const OUT_DIR = path.join(ROOT, 'public', 'data');
const BASE_URL = 'https://pokeapi.co/api/v2';

fs.mkdirSync(CACHE_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

async function bundleAndImport(entryFile) {
  const outFile = path.join(CACHE_DIR, `${path.basename(entryFile, '.ts')}-${Date.now()}.mjs`);
  await build({
    entryPoints: [entryFile],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: outFile,
    logLevel: 'silent',
  });
  const mod = await import(pathToFileURL(outFile).href);
  fs.unlinkSync(outFile);
  return mod;
}

const memCache = new Map();
async function fetchCached(key, url, reuseVerifierPath = null) {
  if (memCache.has(key)) return memCache.get(key);

  if (reuseVerifierPath && fs.existsSync(reuseVerifierPath)) {
    const parsed = JSON.parse(fs.readFileSync(reuseVerifierPath, 'utf8'));
    memCache.set(key, parsed);
    return parsed;
  }

  const diskPath = path.join(CACHE_DIR, `${key}.json`);
  if (fs.existsSync(diskPath)) {
    const parsed = JSON.parse(fs.readFileSync(diskPath, 'utf8'));
    memCache.set(key, parsed);
    return parsed;
  }

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      const data = await res.json();
      fs.writeFileSync(diskPath, JSON.stringify(data));
      memCache.set(key, data);
      return data;
    } catch (err) {
      if (attempt === 4) throw err;
      await new Promise((r) => setTimeout(r, 400 * attempt));
    }
  }
}

async function runPool(items, concurrency, fn) {
  let idx = 0;
  const results = new Array(items.length);
  const workers = Array.from({ length: concurrency }, async () => {
    while (idx < items.length) {
      const i = idx++;
      results[i] = await fn(items[i], i);
    }
  });
  await Promise.all(workers);
  return results;
}

function extractId(url) {
  const m = url?.match(/\/([0-9]+)\/?$/);
  return m ? Number(m[1]) : 0;
}

const NON_CAMPAIGN_AREA_PATTERN =
  /bonus-disc|pokecenter|poke-center|pokemon-center|colosseum|pokemon-box|e-card|mystery-gift|wish-maker|pokemon-channel|pokemon-ranger|wondercard|pcny|distribution/i;

async function main() {
  const t0 = Date.now();
  const [versionsMod, progressionMod, milestonesMod, typeChartMod, pokeapiMod] = await Promise.all([
    bundleAndImport(path.join(ROOT, 'src', 'data', 'versions.ts')),
    bundleAndImport(path.join(ROOT, 'src', 'data', 'progression', 'index.ts')),
    bundleAndImport(path.join(ROOT, 'src', 'data', 'progression', 'milestones.ts')),
    bundleAndImport(path.join(ROOT, 'src', 'utils', 'typeChart.ts')),
    bundleAndImport(path.join(ROOT, 'src', 'services', 'pokeapi.ts')),
  ]);

  const { GAME_VERSIONS } = versionsMod;
  const {
    EVENT_ONLY_MYTHICAL_IDS,
    getSupplementalEncounters,
    isStarterInVersion,
    resolveLocationStage,
  } = progressionMod;
  const { getMilestonesForVersion } = milestonesMod;
  const { STAGE_ORDER } = typeChartMod;
  const { aggregateMethodEncounters } = pokeapiMod;

  const curatedVersions = GAME_VERSIONS.filter((v) => v.curated);
  const maxDex = Math.max(...curatedVersions.map((v) => v.maxDexId));
  const allIds = Array.from({ length: maxDex }, (_, i) => i + 1);

  console.log(`Generating static catalog for ${allIds.length} Pokémon & ${curatedVersions.length} curated versions...`);

  // 1. Fetch all Pokémon summaries
  const rawPokemon = await runPool(allIds, 20, (id) =>
    fetchCached(`pokemon-${id}`, `${BASE_URL}/pokemon/${id}`),
  );

  const staticPokemon = rawPokemon.map((raw) => {
    const statMap = new Map(raw.stats.map((s) => [s.stat.name, s.base_stat]));
    const rec = {
      id: raw.id,
      name: raw.name,
      types: raw.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name),
      abilities: (raw.abilities ?? [])
        .sort((a, b) => a.slot - b.slot)
        .filter((a) => a.ability?.name)
        .map((a) => ({
          slot: a.slot,
          slug: a.ability.name,
          ...(a.is_hidden ? { hidden: true } : {}),
        })),
      stats: [
        statMap.get('hp') ?? 0,
        statMap.get('attack') ?? 0,
        statMap.get('defense') ?? 0,
        statMap.get('special-attack') ?? 0,
        statMap.get('special-defense') ?? 0,
        statMap.get('speed') ?? 0,
      ],
    };

    if (raw.past_types?.length) {
      rec.pastTypes = raw.past_types.map((pt) => ({
        gen: extractId(pt.generation.url),
        types: pt.types.sort((a, b) => a.slot - b.slot).map((t) => t.type.name),
      }));
    }

    if (raw.past_abilities?.length) {
      rec.pastAbilities = raw.past_abilities.map((pa) => ({
        gen: extractId(pa.generation.url),
        abilities: pa.abilities.map((a) => ({
          slot: a.slot,
          slug: a.ability?.name ?? null,
          ...(a.is_hidden ? { hidden: true } : {}),
        })),
      }));
    }

    return rec;
  });

  const pokemonOutPath = path.join(OUT_DIR, 'pokemon-gen1-5.json');
  fs.writeFileSync(pokemonOutPath, JSON.stringify(staticPokemon));
  console.log(
    `Wrote ${path.relative(ROOT, pokemonOutPath)} (${(fs.statSync(pokemonOutPath).size / 1024).toFixed(1)} KB)`,
  );

  // 2. Fetch encounters & evolution chains for all 649 Pokémon
  const rawEncountersById = new Map();
  await runPool(allIds, 20, async (id) => {
    const data = await fetchCached(`encounters-${id}`, `${BASE_URL}/pokemon/${id}/encounters`);
    rawEncountersById.set(id, data);
  });

  const speciesChainIdByPokemon = new Map();
  const chainUrls = new Set();
  await runPool(allIds, 20, async (id) => {
    const sp = await fetchCached(`species-${id}`, `${BASE_URL}/pokemon-species/${id}`);
    const cid = extractId(sp.evolution_chain?.url);
    if (cid > 0) {
      speciesChainIdByPokemon.set(id, cid);
      chainUrls.add(sp.evolution_chain.url);
    }
  });

  const evoInfoByPokemon = new Map();
  await runPool(Array.from(chainUrls), 20, async (url) => {
    const cid = extractId(url);
    const chain = await fetchCached(`evo-chain-${cid}`, url);
    const members = new Map();
    const walk = (node, inheritedMinLevel, parentId) => {
      const id = extractId(node.species.url);
      const detail = node.evolution_details?.[0];
      const detailLevel = detail?.min_level;
      const minLevel =
        detailLevel !== null && detailLevel !== undefined
          ? Math.max(inheritedMinLevel, detailLevel)
          : inheritedMinLevel;
      if (id > 0) {
        members.set(id, { id, minLevel, parentId });
      }
      for (const child of node.evolves_to ?? []) {
        const childDetail = child.evolution_details?.[0];
        const fallbackLevel = childDetail?.item?.name === 'moon-stone' ? 16 : 25;
        const nextInherited = childDetail?.min_level ?? Math.max(minLevel, fallbackLevel);
        walk(child, nextInherited, id);
      }
    };
    walk(chain.chain, 1, undefined);

    for (const [id, info] of members.entries()) {
      const ancestors = [];
      let cur = info.parentId ? members.get(info.parentId) : undefined;
      while (cur) {
        ancestors.push(cur.id);
        cur = cur.parentId ? members.get(cur.parentId) : undefined;
      }
      evoInfoByPokemon.set(id, { minLevel: info.minLevel, ancestors });
    }
  });

  // 3. Fetch regional Pokédexes & compute stage maps for each curated version
  const versionsMeta = {};

  function getDirectEarliest(pokemonId, versionId) {
    if (isStarterInVersion(versionId, pokemonId)) {
      return { stageId: 'starter', stageOrder: STAGE_ORDER.starter };
    }
    const areas = rawEncountersById.get(pokemonId) ?? [];
    const entries = [];
    for (const area of areas) {
      if (NON_CAMPAIGN_AREA_PATTERN.test(area.location_area.name)) continue;
      const vd = area.version_details.find((v) => v.version.name === versionId);
      if (!vd) continue;
      const detailsByMethod = new Map();
      for (const det of vd.encounter_details) {
        const m = det.method.name;
        if (NON_CAMPAIGN_AREA_PATTERN.test(m)) continue;
        const conds = (det.condition_values ?? []).map((c) => c.name);
        if (conds.some((c) => NON_CAMPAIGN_AREA_PATTERN.test(c))) continue;
        const list = detailsByMethod.get(m);
        if (list) list.push(det);
        else detailsByMethod.set(m, [det]);
      }
      for (const [m, rawDetails] of detailsByMethod.entries()) {
        const agg = aggregateMethodEncounters(rawDetails);
        const resolved = resolveLocationStage(versionId, area.location_area.name, m, agg.conditions);
        entries.push({
          stageId: resolved.stageId,
          stageOrder: resolved.stageOrder,
          isPostGame: resolved.isPostGame,
        });
      }
    }

    const supp = getSupplementalEncounters(pokemonId, versionId);
    for (const s of supp) {
      // Curated fossil supersedes PokéAPI revival-lab gift entry
      if (s.method === 'fossil') {
        entries.push({ stageId: s.stageId, stageOrder: s.stageOrder, isPostGame: s.isPostGame });
        continue;
      }
      entries.push({ stageId: s.stageId, stageOrder: s.stageOrder, isPostGame: s.isPostGame });
    }

    if (entries.length === 0) {
      return { stageId: 'unmapped', stageOrder: STAGE_ORDER.unmapped };
    }

    // If curated fossil or curated trade exists, let curated entries supersede raw PokéAPI gift/npc-trade
    const hasCuratedFossil = supp.some((s) => s.method === 'fossil');
    const hasCuratedTrade = supp.some((s) => s.method === 'trade');
    const effectiveEntries = hasCuratedFossil || hasCuratedTrade
      ? supp.map((s) => ({ stageId: s.stageId, stageOrder: s.stageOrder, isPostGame: s.isPostGame }))
      : entries;

    const mainGame = effectiveEntries.filter((e) => !e.isPostGame);
    if (mainGame.length === 0) {
      return { stageId: 'post-game', stageOrder: STAGE_ORDER['post-game'] };
    }
    mainGame.sort((a, b) => a.stageOrder - b.stageOrder);
    return { stageId: mainGame[0].stageId, stageOrder: mainGame[0].stageOrder };
  }

  for (const ver of curatedVersions) {
    const pokedex = await fetchCached(
      `pokedex-${ver.pokedexSlug}`,
      `${BASE_URL}/pokedex/${ver.pokedexSlug}`,
    );
    const pokedexIds = Array.from(
      new Set(
        pokedex.pokemon_entries
          .map((e) => extractId(e.pokemon_species.url))
          .filter((id) => id > 0 && id <= ver.maxDexId),
      ),
    );

    const milestones = getMilestonesForVersion(ver.id);
    const stages = {};

    for (const id of pokedexIds) {
      const direct = getDirectEarliest(id, ver.id);
      if (direct.stageId !== 'unmapped' || EVENT_ONLY_MYTHICAL_IDS.has(id)) {
        stages[id] = direct.stageId;
        continue;
      }

      const evo = evoInfoByPokemon.get(id);
      if (!evo || evo.ancestors.length === 0) {
        stages[id] = direct.stageId;
        continue;
      }

      let bestStageId = 'unmapped';
      let bestStageOrder = STAGE_ORDER.unmapped;
      for (const ancId of evo.ancestors) {
        const anc = getDirectEarliest(ancId, ver.id);
        if (anc.stageOrder < bestStageOrder) {
          bestStageId = anc.stageId;
          bestStageOrder = anc.stageOrder;
        }
      }

      if (bestStageId === 'unmapped') {
        stages[id] = 'unmapped';
        continue;
      }

      if (evo.minLevel > 1) {
        const firstCapStage = milestones.find(
          (m) => m.levelCap >= evo.minLevel && STAGE_ORDER[m.stageId] >= bestStageOrder,
        );
        if (firstCapStage) {
          bestStageId = firstCapStage.stageId;
        }
      }

      stages[id] = bestStageId;
    }

    versionsMeta[ver.id] = { pokedexIds, stages };
  }

  const metaOutPath = path.join(OUT_DIR, 'versions-meta.json');
  fs.writeFileSync(metaOutPath, JSON.stringify(versionsMeta));
  console.log(
    `Wrote ${path.relative(ROOT, metaOutPath)} (${(fs.statSync(metaOutPath).size / 1024).toFixed(1)} KB)`,
  );
  console.log(`Done in ${((Date.now() - t0) / 1000).toFixed(1)}s!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
